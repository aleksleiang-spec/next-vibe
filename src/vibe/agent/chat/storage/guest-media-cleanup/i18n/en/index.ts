export const translations = {
  tags: {
    maintenance: "Maintenance",
  },
  post: {
    title: "Incognito and Guest Media Cleanup",
    titleShort: "Media retention",
    description:
      "Remove media from incognito chats and guest tool runs after four months. The same cutoff applies to incognito files created while signed in.",
    container: {
      title: "Incognito and Guest Media Cleanup",
      description: "Preview the scheduled cleanup",
    },
    fields: {
      batchSize: {
        label: "Max deletions",
        description:
          "Upper limit of files deleted per run. The rest waits for the next run.",
      },
      dryRun: {
        label: "Dry run",
        description: "Count all eligible files and bytes without deleting them",
      },
    },
    response: {
      cutoff: "Cutoff",
      namespacesScanned: "Namespaces scanned",
      storedThreadNamespaces: "Saved threads skipped",
      filesScanned: "Files scanned",
      eligibleFiles: "Eligible files",
      eligibleBytes: "Eligible bytes",
      filesDeleted: "Files deleted",
      bytesDeleted: "Bytes deleted",
      skippedTooNew: "Kept: inside retention",
      skippedUserOwned: "Kept: account-owned",
      skippedUnowned: "Kept: no owner",
      skippedAccountLead: "Kept: Studio media linked to an account",
      deferred: "Deferred to next run",
      failed: "Failed",
      rowsDeleted: "Studio rows deleted",
      scanComplete: "Scan complete",
      executionTimeMs: "Execution time (ms)",
    },
    success: {
      title: "Cleanup done",
      description: "Media retention scan finished",
    },
  },
  errors: {
    scheduledOnly: "Only the scheduled production task can delete files.",
    failed: "Media cleanup failed: {{error}}",
    server: {
      title: "Cleanup error",
      description: "Media cleanup failed",
    },
  },
  task: {
    name: "Incognito and Guest Media Cleanup",
    description:
      "Daily cleanup of expired media from incognito chats and guest tool runs",
  },
};
