export const translations = {
  tags: {
    maintenance: "Maintenance",
  },
  post: {
    title: "Deleted Thread Files",
    titleShort: "Thread File Sweep",
    description:
      "Find files whose chat thread no longer exists and delete them. Tombstoned threads always go; untracked ones only with the opt-in.",
    container: {
      title: "Deleted Thread Files",
      description: "Preview or delete leftover thread files",
    },
    fields: {
      dryRun: {
        label: "Dry run",
        description: "Count orphaned files without deleting them",
      },
      includeUntracked: {
        label: "Include untracked",
        description:
          "Also delete account-owned files in folders no thread, Studio result or API job points to",
      },
      minAgeDays: {
        label: "Minimum age (days)",
        description: "Untracked files must be at least this old",
      },
      maxNamespaces: {
        label: "Max folders per run",
        description: "Stop deleting after this many thread folders",
      },
    },
    response: {
      namespacesScanned: "Folders scanned",
      storedThreads: "Existing threads",
      tombstonedOrphans: "Deleted threads with files",
      untrackedOrphans: "Untracked folders",
      skipped: "Skipped folders",
      filesMatched: "Orphaned files",
      bytesMatched: "Orphaned bytes",
      namespacesDeleted: "Folders emptied",
      filesDeleted: "Files deleted",
      bytesDeleted: "Bytes deleted",
      failed: "Failed",
      limitReached: "Limit reached",
      scanComplete: "Scan complete",
      executionTimeMs: "Execution time (ms)",
    },
    success: {
      title: "Sweep done",
      description: "Thread file sweep finished",
    },
  },
  errors: {
    failed: "Thread file sweep failed: {{error}}",
    server: {
      title: "Sweep error",
      description: "Thread file sweep failed",
    },
  },
  task: {
    name: "Deleted Thread Files",
    description:
      "Daily removal of files that belong to chat threads deleted on this instance",
  },
};
