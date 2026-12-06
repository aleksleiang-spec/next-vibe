/**
 * Packages the desktop installer (`vibe electron:build --app=installer`).
 *
 * 1. Vite builds the React renderer (next-vibe-ui + globals.css tokens) into
 *    a static page loaded over file://.
 * 2. bun compiles main (ESM) and preload (CommonJS, required by the sandbox).
 * 3. A clean stage dir (no dependencies) is handed to electron-builder, with
 *    scripts/install bundled as extraResources.
 */

/* eslint-disable i18next/no-literal-string */
// Build tooling: paths, config keys and log lines for the developer.

import { execFileSync, spawnSync } from "node:child_process";
import {
  copyFileSync,
  cpSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";

import { z } from "zod";

const INSTALLER_DIR = "src/vibe/platforms/electron/installer";
const ELECTRON_BUILDER = "electron-builder@26.18.0";
export const INSTALLER_STAGE_DIR = "dist/installer-stage";
export const INSTALLER_RELEASE_DIR = "dist/installer-release";

export type InstallerPlatform = "current" | "linux" | "mac" | "win" | "all";

const PLATFORM_FLAGS: Record<InstallerPlatform, string[]> = {
  current: [],
  linux: ["--linux"],
  mac: ["--mac"],
  win: ["--win"],
  all: ["--linux", "--mac", "--win"],
};

const packageJsonSchema = z.object({ version: z.string() });

/** electron-builder edits the .exe (icon, version info) through wine on Linux/macOS. */
function canEditWindowsExe(): boolean {
  if (process.platform === "win32") {
    return true;
  }
  return spawnSync("wine", ["--version"], { stdio: "ignore" }).status === 0;
}

async function buildRenderer(root: string, outDir: string): Promise<void> {
  const [{ build: viteBuild }, { default: react }, { default: tailwindcss }] =
    await Promise.all([
      import("vite"),
      import("@vitejs/plugin-react"),
      import("@tailwindcss/vite"),
    ]);
  const src = path.join(root, "src");
  // The vibe CLI runs with NODE_ENV=development, which makes the React
  // plugin emit the dev JSX runtime. The renderer ships as a production build.
  const previousNodeEnv = process.env.NODE_ENV;
  Reflect.set(process.env, "NODE_ENV", "production");
  try {
    await viteBuild({
      configFile: false,
      mode: "production",
      root: path.join(root, INSTALLER_DIR, "renderer"),
      base: "./",
      publicDir: false,
      logLevel: "warn",
      plugins: [react(), tailwindcss()],
      resolve: {
        alias: [
          // next/image is not available outside Next.js: plain <img>.
          {
            find: /^next-vibe\/ui\/components\/image$/,
            replacement: path.join(
              src,
              "vibe/ui/tanstack/components/image.tsx",
            ),
          },
          {
            find: /^next-vibe\/ui\/(.*)$/,
            replacement: `${src}/vibe/ui/web/$1`,
          },
          { find: /^next-vibe\/(.*)$/, replacement: `${src}/vibe/$1` },
          { find: /^@\/(.*)$/, replacement: `${src}/$1` },
        ],
      },
      define: {
        "process.env.NODE_ENV": JSON.stringify("production"),
        "process.env": "{}",
      },
      build: {
        outDir,
        emptyOutDir: true,
        assetsInlineLimit: 0,
        chunkSizeWarningLimit: 4000,
        target: "chrome130",
      },
    });
  } finally {
    Reflect.set(process.env, "NODE_ENV", previousNodeEnv);
  }
}

/** Builds and packages the installer. Returns log lines for the CLI output. */
export async function buildInstallerApp(
  platform: InstallerPlatform,
  output: string[],
): Promise<void> {
  const root = process.cwd();
  const stage = path.join(root, INSTALLER_STAGE_DIR);
  const appDir = path.join(stage, "dist", "installer");

  output.push("1️⃣  Building installer renderer (Vite)...");
  await buildRenderer(root, path.join(appDir, "renderer"));
  output.push("   ✅ renderer built");

  output.push("2️⃣  Compiling installer main + preload...");
  const bun = process.execPath;
  execFileSync(
    bun,
    [
      "build",
      path.join(INSTALLER_DIR, "main.ts"),
      `--outdir=${appDir}`,
      "--target=node",
      "--format=esm",
      "--external=electron",
    ],
    { cwd: root, stdio: "pipe" },
  );
  execFileSync(
    bun,
    [
      "build",
      path.join(INSTALLER_DIR, "preload.ts"),
      `--outdir=${appDir}`,
      "--target=node",
      "--format=cjs",
      "--external=electron",
    ],
    { cwd: root, stdio: "pipe" },
  );
  renameSync(path.join(appDir, "preload.js"), path.join(appDir, "preload.cjs"));
  output.push("   ✅ main.js + preload.cjs compiled");

  output.push("3️⃣  Staging...");
  const assetsDir = path.join(stage, "dist", "assets");
  mkdirSync(assetsDir, { recursive: true });
  copyFileSync(
    path.join(root, "src/vibe/platforms/electron/assets/icon.png"),
    path.join(assetsDir, "icon.png"),
  );
  cpSync(
    path.join(root, "scripts/install"),
    path.join(stage, "scripts/install"),
    {
      recursive: true,
    },
  );
  const rootPkg = packageJsonSchema.parse(
    JSON.parse(readFileSync(path.join(root, "package.json"), "utf-8")),
  );
  writeFileSync(
    path.join(stage, "package.json"),
    JSON.stringify(
      {
        name: "unbottled-ai-installer",
        productName: "unbottled.ai Installer",
        version: rootPkg.version,
        description:
          "Installs and starts unbottled.ai (built on next-vibe) on your computer",
        author: "next-vibe",
        homepage: "https://unbottled.ai",
        main: "dist/installer/main.js",
        type: "module",
        dependencies: {},
      },
      null,
      2,
    ),
  );
  const electronVersion = packageJsonSchema.parse(
    JSON.parse(
      readFileSync(
        path.join(root, "node_modules/electron/package.json"),
        "utf-8",
      ),
    ),
  ).version;
  const macWithoutDeveloperId =
    process.env.CSC_IDENTITY_AUTO_DISCOVERY === "false" &&
    !process.env.CSC_LINK &&
    !process.env.CSC_NAME;
  const builderConfig = {
    appId: "ai.unbottled.next-vibe.installer",
    productName: "unbottled.ai Installer",
    executableName: "unbottled-ai-installer",
    // oxlint-disable-next-line no-template-curly-in-string -- electron-builder macros
    artifactName: "unbottled-ai-installer-${version}-${os}-${arch}.${ext}",
    electronVersion,
    directories: { output: path.join(root, INSTALLER_RELEASE_DIR) },
    asar: true,
    npmRebuild: false,
    files: ["dist/**", "package.json"],
    extraResources: [{ from: "scripts/install", to: "install" }],
    linux: {
      target: [{ target: "AppImage", arch: ["x64"] }],
      category: "Development",
      icon: "dist/assets/icon.png",
      synopsis: "Installs and starts unbottled.ai",
    },
    mac: {
      target: [{ target: "dmg", arch: ["x64", "arm64"] }],
      category: "public.app-category.developer-tools",
      icon: "dist/assets/icon.png",
      gatekeeperAssess: false,
      hardenedRuntime: !macWithoutDeveloperId,
      // Ad-hoc signing lets the app run on Apple Silicon without a Developer ID.
      ...(macWithoutDeveloperId && { identity: "-", notarize: false }),
    },
    win: {
      target: [{ target: "nsis", arch: ["x64"] }],
      icon: "dist/assets/icon.png",
      // rcedit (icon + version info) runs through wine off Windows.
      signAndEditExecutable: canEditWindowsExe(),
    },
    nsis: {
      oneClick: true,
      perMachine: false,
      runAfterFinish: true,
      createDesktopShortcut: true,
      shortcutName: "unbottled.ai",
    },
  };
  const configPath = path.join(stage, "electron-builder.json");
  writeFileSync(configPath, JSON.stringify(builderConfig, null, 2));
  output.push(`   ✅ staged to ${INSTALLER_STAGE_DIR}/`);

  output.push(`4️⃣  Packaging with electron-builder (${platform})...`);
  execFileSync(
    bun,
    [
      "x",
      ELECTRON_BUILDER,
      "--config",
      configPath,
      "--projectDir",
      stage,
      ...PLATFORM_FLAGS[platform],
    ],
    { cwd: root, stdio: ["ignore", process.stderr, "inherit"] },
  );
  output.push(`   ✅ installer packaged → ${INSTALLER_RELEASE_DIR}/`);
}
