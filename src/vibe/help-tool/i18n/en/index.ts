export const translations = {
  taskHome: {
    startView: "Task areas",
    all: "All tasks",
    accountant: "Accounting",
    ceo: "Business performance",
    support: "Sales and support",
    nextTasks: "Start a task",
    moreTasks: "More tasks",
    noTasks: "No tasks are available in this view.",
    selectCompany: "Choose a company to open this task.",
    searchPlaceholder: "Search tasks, e.g. refund",
    today: "Till activity today (UTC)",
    orders: "Completed sales",
    refunds: "Refunds",
    sales: "Sales by currency",
    todayError: "Today’s till activity is unavailable.",
    platformToday: "Platform today (UTC)",
    platformScope: "Platform-wide",
    collections: "Gross collections (USD)",
    signups: "New signups",
    firstChats: "First chats",
    metricUnavailable: "Unavailable",
    platformTodayError: "Today’s platform summary is unavailable.",
    recentHint: "Open a task and it will appear here.",
    jobs: {
      checkTrialBalance: {
        title: "Check the trial balance",
        terms: "trial balance, debit credit, ledger balances",
      },
      closeTill: {
        title: "Close a till and count cash",
        terms: "close register, till count, cash variance, end shift",
      },
      exportJournal: {
        title: "Export the journal",
        terms: "journal CSV, journal export, handing off accounts",
      },
      findCustomer: {
        title: "Find a customer",
        terms: "account lookup, customer email, support, user",
      },
      findInvoice: {
        title: "Find a customer invoice",
        terms: "invoice list, commercial invoice, invoices, invoice number",
      },
      findJournal: {
        title: "Find a document’s journal entry",
        terms: "journal list, journal entry, posting, source document",
      },
      findReceipt: {
        title: "Find a till sale or receipt",
        terms:
          "POS receipt, till receipt number, completed sale, return, till refund",
      },
      findSubscription: {
        title: "Find a customer subscription",
        terms: "billing plan, subscription status, membership, renewal",
      },
      grantCredits: {
        title: "Grant credits to a customer",
        terms: "credit adjustment, add credits, give credits, wallet",
      },
      importBank: {
        title: "Import a bank statement",
        terms: "statement upload, bank import, CSV, bank feed import",
      },
      openTill: {
        title: "Open a till for the shift",
        terms: "open register, start shift, cash drawer",
      },
      prepareVat: {
        title: "Prepare a VAT return",
        terms: "VAT draft, tax export, VAT filing, sales tax",
      },
      reconcileBank: {
        title: "Reconcile bank transactions",
        terms:
          "match bank statement, reconcile bank, bank feed, unmatched transactions",
      },
      recordBill: {
        title: "Book a supplier invoice",
        terms:
          "book invoice, book a bill, enter vendor invoice, accounts payable",
        description:
          "Open the supplier bill, or create one from the source document.",
      },
      refundPayment: {
        title: "Find a payment or start a refund",
        terms:
          "refund, refund payment, payment failed, charge, transaction, Stripe",
        description:
          "Choose a transaction to check whether it can be refunded.",
      },
      refundTill: {
        title: "Refund a till sale",
        terms: "cash refund, POS return, till refund, return goods",
        description: "Find the receipt before starting a return.",
      },
      revenueRefunds: {
        title: "Check refunds this month",
        terms: "monthly refunds, refund comparison, returned payments",
      },
      reviewAcquisition: {
        title: "Check where customers came from",
        terms: "acquisition, source, attribution, signups, conversions",
      },
      reviewBooks: {
        title: "Check company cash and balances",
        terms: "accounting dashboard, cash on hand, business bank balances",
      },
      reviewBusiness: {
        title: "See today’s sales and activity",
        terms: "business overview, KPIs, performance dashboard, today",
      },
      reviewPayables: {
        title: "Check outstanding supplier bills",
        terms: "payables aging, AP aging, overdue bills, outstanding bills",
      },
      reviewPeriod: {
        title: "Review or close a period",
        terms: "month-end, month close, fiscal period, lock period",
      },
      reviewProfit: {
        title: "See this month’s profit and loss",
        terms: "P&L, posted profit, income statement, earnings",
      },
      reviewReceivables: {
        title: "Check overdue customer invoices",
        terms: "receivables, AR aging, unpaid sales invoices, outstanding",
      },
      reviewRevenue: {
        title: "See collections this month",
        terms: "revenue report, monthly collections, payments, MRR",
      },
      reviewSubscriptions: {
        title: "Count active paid subscriptions",
        terms: "renewals, active subscriptions, churn, portfolio",
      },
      takePayment: {
        title: "Start a sale and take payment",
        terms: "POS, cash register, card tender, cash sale",
        description: "Open the till to start a sale or review its shift.",
      },
      topCustomers: {
        title: "Rank customers by lifetime payments (USD)",
        terms: "best customers, top customers, ranked by spending, total paid",
        description:
          "Platform customers ranked by lifetime collections in USD.",
      },
    },
  },
  category: "Help & Documentation",
  tag: "Help",
  uncategorized: "Other",
  admin: {
    recordBackTo: "Back to {{section}}",
    recordAccessDenied: "You don’t have access to this record",
    overviewLoadError: "The overview could not load",
    accountMenu: "Account settings",
    homeDescription: "Manage the platform and see what needs attention.",
    new: "New",
    destinations: "Lists and reports",
    noDestinations: "No lists or reports are available in this area.",
    automations: "Automations",
    developer: "Developer tools",
    openDeveloper: "Open developer catalog",
    title: "What do you want to do?",
    workspaces: "Workspaces",
    pinned: "Pinned tools",
    categoryTools: "Tools in this workspace",
    results: "Search results",
    resultsForOne: "1 result for “{{query}}”",
    resultsFor: "{{count}} results for “{{query}}”",
    jumpTo: "Or open a workspace",
    tool: "Tool",
  },
  erp: {
    navigation: {
      sales: "Sales",
      purchases: "Purchases",
      invoices: "Invoices",
      estimates: "Quotes",
      bills: "Supplier bills",
    },
    overview: {
      noCompany: "Create or join a company to use this tool.",
      chooseCompany: "Choose a company to view its report.",
      loading: "Loading the company overview",
      loadError: "The company overview could not load",
    },
    home: "Home",
    title: "Accounting workspace",
    description:
      "Set up your company, manage invoices and keep your books ready for month-end.",
    companies: "Manage companies",
    activeDescription: "Review your books and start your next invoice.",
    newInvoice: "New invoice",
    createCompany: "Set up your company",
    companySwitch: {
      label: "Accounting company",
      select: "Select company",
      current: "Current company: {{name}}",
    },
    workflows: "Common workflows",
    sales: {
      title: "Invoice a customer",
      description:
        "Create a draft invoice, or open an existing invoice to record a payment.",
      primary: "Create invoice",
      secondary: "View invoices",
    },
    expenses: {
      title: "Record a supplier bill",
      description:
        "Capture what you owe suppliers and track payment from the bill.",
      primary: "Create bill",
      secondary: "View bills",
    },
    receivables: {
      title: "Check who owes you",
      description:
        "See unpaid customer balances grouped by how long they are overdue.",
      primary: "View receivables",
    },
    payables: {
      title: "Check what you owe suppliers",
      description:
        "See unpaid supplier balances, bills to approve and disputed amounts.",
      primary: "View payables",
    },
    bank: {
      title: "Import bank activity",
      description:
        "Import a CSV statement, then review unmatched transactions.",
      primary: "Import bank statement",
      secondary: "View unmatched transactions",
    },
    stock: {
      title: "Review your inventory",
      description: "Check stock levels and see what needs replenishing.",
      primary: "Open inventory",
    },
    tax: {
      title: "Review VAT",
      description: "Check tax totals for the reporting period before filing.",
      primary: "Open tax report",
    },
    exports: {
      title: "Review and export the journal",
      description:
        "Check posting issues or download posted journal entries as a CSV.",
      primary: "Review postings",
      secondary: "Open journal export",
    },
    close: {
      title: "Close an accounting period",
      description: "Review the trial balance before closing the period.",
      primary: "View periods",
      secondary: "Open trial balance",
    },
  },
  catalog: {
    homeTitle: "Administration",
    openDestination: "Open {{title}}",
    sectionLabel: "Manage {{title}}",
    navigation: "Tool navigation",
    breadcrumbs: "Tool location",
    favorites: "Favorites",
    viewFavorites: "View all",
    noFavorites: "No favorite tools yet",
    recent: "Recently opened",
    noRecent: "No recently opened tools",
    rolePreview:
      "Catalog preview for {{role}}. Tools run with your signed-in permissions.",
    hidden: "Hidden tools",
    restoreTool: "Restore",
    toolOptions: "Tool options",
    unfavoriteTool: "Remove from favorites",
    favoriteTool: "Add to favorites",
    hideTool: "Hide tool",
    disableAi: "Disable for AI",
    enableAi: "Enable for AI",
    aiRestricted: "Restricted by the current AI profile",
    preferenceError: "Could not save the tool preference. Try again.",
    moreMatches: "More results ({{count}})",
    title: "Tool catalog",
    searchLabel: "Search the tool catalog",
    searchAction: "Search tools",
    clearSearch: "Clear tool search",
    overview: "Business overview",
    allTools: "All tools",
    selectRecord: "Select a record to see its details.",
    openRecord: "Open record",
    findRecord: "Find a record",
    recordPlaceholder: "Name, email or reference",
    loadError: "The catalog could not load",
    retry: "Try again",
    noTools: "No tools available in this view",
    noMatches: "No tools match “{{query}}”. Try another tool name.",
    openPrimary: "Open {{title}}",
    allInCategory: "All tools",
    general: "General",
    toolUnavailable: "Available on another platform",
    previous: "Previous",
    next: "Next",
    page: "Page {{page}} of {{total}}",
    openSidebar: "Open tool sidebar",
    browse: "Browse tools",
    backHome: "Go to admin home",
    toolUnavailableHint:
      "This link may be out of date, or your role may not have access. Browse the tools available to you.",
    openError: "This tool could not open",
    toolNotFound: "This tool is unavailable",
    localInstance: "Local instance",
    allowTool: "Allow AI to call this tool",
    blockTool: "Block AI from calling this tool",
    pinWeb: "Pin to sidebar",
    unpinWeb: "Unpin from sidebar",
    webSidebar: "Web sidebar",
    webSidebarHint: "Tools pinned to your sidebar.",
  },
  groups: {
    ai: "AI",
    analytics: "Growth",
    business: "Business",
    system: "Operations",
    comms: "Comms",
    platform: "Platform",
    people: "People & CRM",
    billing: "Billing",
    content: "Content",
  },
  get: {
    title: "Tool Help - Discover Available Tools",
    titleShort: "Tool Help",
    description:
      "Search and discover all tools available to you. Call with no params to list all tools and categories. Use query to search by name/description/alias. Use toolName to get full parameter schema for a specific tool. Use category to filter by category. Supports pagination via page/pageSize. Default page size for AI/MCP is 100.",
    tags: {
      tools: "tools",
    },
    fields: {
      interactive: {
        label: "Interactive",
        description: "Open the full interactive tool browser",
      },
      query: {
        label: "Search Query (optional)",
        description:
          "Filter tools by keyword. Space-separated words are all required (e.g. 'fetch url' matches tools with both words). Case-insensitive match across name, aliases, description, tags - name/alias matches rank higher. Exact name/alias match auto-shows full detail. Omit to list all tools.",
        placeholder: "e.g. fetch url, image gen, memory...",
      },
      category: {
        label: "Category Filter",
        description:
          "Filter tools by category or sub-category name (case-insensitive). Accepts a parent category key (e.g. 'ai') or a sub-category name (e.g. 'Search'). Omit to see all categories.",
      },
      toolName: {
        label: "Tool Name (Detail)",
        description:
          "Get full parameter schema for a specific tool by its exact toolName (e.g. agent_search_brave_GET) or alias. Use this before calling an unfamiliar tool.",
      },
      page: {
        label: "Page",
        description: "Page number for paginated results (default: 1)",
        title: "Current page number",
      },
      pageSize: {
        label: "Page Size",
        description:
          "Number of results per page. AI/MCP default: 100. Web/CLI default: 800. Max: 1000.",
        title: "Effective page size",
      },
      tools: {
        title: "Available Tools",
      },
      totalCount: {
        title: "Total tool count",
      },
      matchedCount: {
        title: "Matched tool count",
      },
      categories: {
        title: "Tool categories",
      },
      hint: {
        title: "Usage hint",
      },
      pinnedCount: {
        title: "Pinned tool count",
      },
      allowedCount: {
        title: "Allowed tool count",
      },
      webPinnedCount: {
        title: "Web-pinned tool count",
      },
      currentPage: {
        title: "Current page",
      },
      effectivePageSize: {
        title: "Effective page size",
      },
      totalPages: {
        title: "Total pages",
      },
      parameters: {
        title: "Parameters",
      },
      aliases: {
        title: "Aliases",
      },
      openTool: {
        label: "Open Tool",
      },
      platform: {
        label: "Platform",
        description:
          "Filter tools by platform (admin only). Shows tools available on the selected platform. Use 'all' to see tools across all platforms.",
      },
      includeProdOnly: {
        label: "Include Production-Only Tools",
        description:
          "When true, includes tools marked as production-only (admin only). Use 'all' platform filter to see tools across all platforms.",
      },
      platforms: {
        title: "Available platforms",
      },
      viewAsRole: {
        label: "View as Role",
        description:
          "See what tools are visible to a specific user role (admin only)",
        options: {
          admin: "Admin",
          customer: "Customer",
          public: "Public",
        },
      },
      instanceId: {
        label: "Instance ID",
        description:
          "Optional. Filter to tools from a specific remote instance only. Omit to search local tools.",
      },
      pinnedToolIds: {
        label: "Pinned Tool IDs",
        description:
          "Optional list of tool IDs the user has pinned. When provided, server filters to these tools only but still returns the full totalCount.",
      },
      statsFilter: {
        label: "Tool Filter",
        description: "Show all tools, only pinned tools, or only allowed tools",
      },
    },
    hints: {
      noCapabilitySnapshot:
        'No capability snapshot for instance "{{instanceId}}". Connect the instance and wait for a sync pulse.',
      remoteFullSchema:
        'Full schema for {{count}} tool(s) from "{{instanceId}}". Call via: execute-tool toolName="{{instanceId}}__<name>" input={...}.',
      remoteList:
        '{{matched}} of {{total}} tools from remote instance "{{instanceId}}". Narrow search to ≤{{detailThreshold}} results for full schemas, or pass toolName= for a specific tool.{{pagination}}',
      toolNotFound:
        'Tool "{{name}}" not found. Use query to search by keyword.',
      detailMode:
        'Call as: execute-tool toolName="{{name}}"{{aliases}}. CLI: vibe {{name}} [--field=value].',
      detailModeAliases: " (aliases: {{aliases}})",
      noToolsMatched:
        "No tools matched. Try a broader query or call without params to see all categories.",
      compactFullSchema:
        'Full schema for {{count}} tool(s). Call via: execute-tool toolName="<name>" input={...}.',
      compactCategoryOnly:
        '{{matched}} tools across {{categories}} categories. Use category="<name>" to narrow results (accepts parent category or sub-category). Under {{listThreshold}} results shows tool names; under {{detailThreshold}} shows full schemas.',
      compactList:
        '{{matched}} tools. Narrow to ≤{{detailThreshold}} for full schemas, or pass toolName="<name>" for detail. Call any tool: execute-tool toolName="<name>".{{pagination}}',
      cliFullDetail:
        "Showing full detail for {{count}} tool(s). CLI: vibe <name> [--field=value].",
      cliList:
        "Page {{page}}/{{total}} - {{matched}} tools match. Use vibe help <name> for full details.",
      cliListSingle:
        "{{matched}} tools matched. Use vibe help <name> for full details.",
      pagination: " Page {{page}}/{{total}} - pass page={{next}} to continue.",
      paginationCli: " - vibe help --page={{next}}",
    },
    success: {
      title: "Tools fetched successfully",
      description: "Available tools retrieved",
    },
    errors: {
      validation: {
        title: "Validation Error",
        description: "Invalid request parameters",
      },
      network: {
        title: "Network Error",
        description: "Failed to connect to the server",
      },
      unauthorized: {
        title: "Unauthorized",
        description: "Authentication required",
      },
      forbidden: {
        title: "Forbidden",
        description: "You don't have permission to access tools",
      },
      notFound: {
        title: "Not Found",
        description: "Tools endpoint not found",
      },
      server: {
        title: "Server Error",
        description: "Failed to fetch tools",
      },
      unknown: {
        title: "Unknown Error",
        description: "An unexpected error occurred",
      },
      unsavedChanges: {
        title: "Unsaved Changes",
        description: "You have unsaved changes",
      },
      conflict: {
        title: "Conflict",
        description: "A conflict occurred while fetching tools",
      },
    },
  },
  interactive: {
    post: {
      title: "Interactive Mode",
      description:
        "Start interactive file explorer mode for navigating and executing routes",
      category: "System Help",
      tags: {
        system: "system",
        help: "help",
      },
      summary: "Start interactive mode",
    },
    ui: {
      title: "Interactive API Explorer",
      description: "Browse and execute all",
      availableEndpoints: "available endpoints",
      endpointsLabel: "Endpoints",
      aliasesLabel: "Aliases:",
      selectEndpoint: "Select an endpoint from the list to get started",
    },
    response: {
      started: "Interactive mode started successfully",
    },
    errors: {
      cliOnly: {
        title: "CLI Only",
        description: "Interactive mode is only available from CLI",
      },
      unauthorized: {
        title: "Unauthorized",
        description: "Authentication required for interactive mode",
      },
      server: {
        title: "Server Error",
        description: "Failed to start interactive mode",
      },
    },
    success: {
      title: "Success",
      description: "Interactive mode started successfully",
    },
    grouping: {
      category: "Category",
      tags: "Tags",
      path: "Path",
    },
  },
  post: {
    title: "Show Help Information",
    description: "Display help information about CLI commands",
    form: {
      title: "Help Options",
      description: "Get help for specific commands or general usage",
    },
    errors: {
      validation: {
        title: "Validation Error",
        description: "Invalid help command parameters",
      },
      network: {
        title: "Network Error",
        description: "Failed to fetch help information",
      },
      unauthorized: {
        title: "Unauthorized",
        description: "You are not authorized to view help",
      },
      forbidden: {
        title: "Forbidden",
        description: "You do not have permission to view help",
      },
      notFound: {
        title: "Command Not Found",
        description: "The specified command was not found",
      },
      server: {
        title: "Server Error",
        description: "Failed to generate help information",
      },
      unknown: {
        title: "Unknown Error",
        description: "An unexpected error occurred while generating help",
      },
      conflict: {
        title: "Conflict",
        description: "Help generation conflict detected",
      },
    },
    success: {
      title: "Help Generated",
      description: "Successfully generated help information",
    },
  },
  fields: {
    command: {
      label: "Command",
      description:
        "Specific command to get help for (leave empty for general help)",
      placeholder: "e.g., check, list, db:ping",
    },
    header: {
      title: "Header",
      description: "Header Description",
    },
    title: {
      label: "Title",
    },
    description: {
      label: "Description",
    },
    usage: {
      title: "Usage",
      patterns: {
        item: "Pattern",
      },
    },
    commonCommands: {
      title: "Common Commands",
      items: "Commands",
      command: "Command",
      description: "Description",
    },
    options: {
      title: "Options",
      items: "Options",
      flag: "Flag",
      description: "Description",
    },
    examples: {
      title: "Examples",
      items: "Examples",
      command: "Command",
      description: "Description",
    },
    details: {
      title: "Details",
      category: {
        content: "Category",
      },
      path: {
        content: "Path",
      },
      method: {
        content: "Method",
      },
      aliases: {
        content: "Aliases",
      },
    },
  },
  aiTools: {
    modal: {
      webPinnedLabel: "web pins",
      webPinnedTooltip: "Tools pinned to the sidebar for quick access",
      pinnedLabel: "pinned",
      pinnedTooltip:
        "Pinned tools are always in context - the AI sees them every turn",
      enabledLabel: "AI allowed",
      enabledTooltip:
        "AI-allowed tools can be called on demand when help is enabled",
      totalLabel: "total",
      totalTooltip: "Show all tools - click to clear filter",
      searchPlaceholder: "Search tools...",
      chipWeb: "Web",
      chipAiPins: "AI pins",
      chipAiAllowed: "AI allowed",
      chipAll: "All",
      chipCli: "CLI",
      chipMcpPinned: "MCP vis",
      chipMcpAllowed: "MCP all",
      searchNoResults: "No results",
      searchResultOne: "1 result",
      searchResultMany: "{{count}} results",
      expandAll: "Expand All",
      collapseAll: "Collapse All",
      deselectAll: "Deselect All",
      selectAll: "Select All",
      resetToDefault: "Reset to Default",
      loading: "Loading...",
      noToolsFound: "No tools match your search",
      noToolsAvailable: "No AI tools available",
      legendActive: "Always in context (pinned)",
      legendConfirm: "Asks before running",
      legendWebPin: "Pinned in sidebar",
      stats: "{{pinned}} of {{total}} tools pinned",
      activeOn: "Always in AI context — unpin to make on-demand only",
      activeOff: "Not in context — pin to include in every AI turn",
      confirmOn: "AI asks you before running — click to auto-approve",
      confirmOff: "Runs without asking — click to require your approval",
      closeSidebar: "Close tools sidebar",
      selectTool: "Select a tool",
      selectToolHint: "Choose a tool from the sidebar to get started",
      allPlatforms: "All platforms",
      prodOnly: "Prod only",
      adminFilters: "Admin filters",
      resetPins: "Reset pins to defaults",
      aiPinsTitle: "AI Tool Pins",
      aiPinsDescription:
        "These tools are active in every AI conversation. The AI can call them automatically — no prompting needed.",
      resetToDefaults: "Reset to defaults",
      noPinnedTools: "No pinned tools yet",
      noPinnedToolsHint:
        "Browse all tools and pin the ones you want the AI to use",
      webPinsDescription:
        "Sidebar shortcuts. Quick-launch tools pinned to your admin panel.",
      aiAllowedDescription:
        "Tools the AI may call on demand. Anything here can be invoked when the AI decides it's needed.",
      noAllowedTools: "No allowed tools",
    },

    platformFilter: {
      all: "All Platforms",
      cli: "CLI",
      cliPackage: "CLI Pkg",
      mcp: "MCP",
      ai: "AI",
      web: "Web",
      cron: "Cron",
      electron: "Desktop",
      frame: "Frame",
      skill: "Skill",
      nextPage: "Next Page",
      nextApi: "Next API",
    },
    envFilter: {
      development: "Development",
      production: "Production",
    },
  },
  list: {
    post: {
      title: "List Available Commands",
      description:
        "Show all available CLI commands with their descriptions and aliases",
      form: {
        title: "Command List Options",
        description: "Configure how commands are displayed",
      },
      errors: {
        validation: {
          title: "Validation Error",
          description: "Invalid list command parameters",
        },
        network: {
          title: "Network Error",
          description: "Failed to fetch command list",
        },
        unauthorized: {
          title: "Unauthorized",
          description: "You are not authorized to list commands",
        },
        forbidden: {
          title: "Forbidden",
          description: "You do not have permission to list commands",
        },
        notFound: {
          title: "Not Found",
          description: "Command list not found",
        },
        server: {
          title: "Server Error",
          description: "Failed to generate command list",
          errorLoading: "Error loading commands: {{error}}",
        },
        unknown: {
          title: "Unknown Error",
          description: "An unexpected error occurred while listing commands",
        },
        conflict: {
          title: "Conflict",
          description: "Command list conflict detected",
        },
      },
      success: {
        title: "Commands Listed",
        description: "Successfully retrieved command list",
      },
    },
    tag: "Help",
    fields: {
      category: {
        label: "Filter by Category",
        description: "Show only commands in this category",
        placeholder: "e.g., system, database, user",
      },
      format: {
        label: "Output Format",
        description: "How to display the command list",
        options: {
          tree: "Tree View (nested hierarchy)",
          flat: "Flat List (simple listing)",
          json: "JSON Format (for parsing)",
        },
      },
      showAliases: {
        label: "Show Aliases",
        description: "Display all available command aliases",
      },
      showDescriptions: {
        label: "Show Descriptions",
        description: "Include command descriptions in the output",
      },
      success: {
        label: "Success",
      },
      totalCommands: {
        label: "Total Commands",
        description: "Number of available commands",
      },
      commandsText: {
        label: "Available Commands",
        description: "Formatted list of all available commands",
      },
      commands: {
        alias: "Command Alias",
        message: "Command Message",
        description: "Command Description",
        category: "Command Category",
        aliases: "Command Aliases",
        rule: "Command Rule",
      },
    },
    response: {
      commands: {
        title: "Available Commands",
        emptyState: {
          description: "No commands found",
        },
        alias: "Command",
        path: "API Path",
        method: "HTTP Method",
        category: "Category",
        description: "Description",
        aliases: "Aliases",
      },
    },
  },
};
