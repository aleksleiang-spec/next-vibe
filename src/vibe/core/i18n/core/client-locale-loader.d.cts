declare function clientLocaleLoader(source: string): string;

declare namespace clientLocaleLoader {
  interface DevSsrLocaleTargets {
    scopeDir: string;
    language: string;
    enEntry: string;
    scopeEntry: string;
  }

  function getDevSsrLocaleTargets(filePath: string): DevSsrLocaleTargets | null;
  function transformClientLocaleSource(
    source: string,
    options?: { hmrDispose?: boolean },
  ): string;
  function transformDevSsrLocaleSource(source: string): string;
  function transformViteClientLocaleSource(source: string, id: string): string;
}

export = clientLocaleLoader;
