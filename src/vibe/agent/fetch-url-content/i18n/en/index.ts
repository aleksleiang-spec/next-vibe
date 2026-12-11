export const translations = {
  category: "Information",
  get: {
    title: "Fetch URL Content",
    titleShort: "Fetch URL",
    description:
      "Fetch and extract content from any URL, converting it to readable markdown format. Use this when you need to read or analyze web page content.",
    form: {
      title: "URL Fetch Parameters",
      description: "Configure the URL to fetch content from",
    },
    fields: {
      url: {
        title: "URL",
        description:
          "The complete URL to fetch (must include http:// or https://)",
        placeholder: "https://example.com",
      },
      query: {
        title: "Search Query (optional)",
        description:
          "Regex filter applied after fetching. Only paragraphs matching the pattern are returned, ranked by match count, up to the character limit. Omit to get the full page (middle-truncated if large). Syntax: any JS regex - 'authentication', '(login|signup)', 'class\\s+\\w+'. Invalid regex falls back to literal match.",
        placeholder: "authentication",
      },
    },
    response: {
      message: {
        title: "Message",
        description: "Status message about the fetch operation",
      },
      content: {
        title: "Content",
        description: "The extracted content in markdown format",
      },
      truncated: {
        title: "Truncated",
        description: "Whether the content was truncated due to size",
      },
      truncatedNote: {
        title: "Truncation Note",
        description: "Details about truncation and how to get more content",
      },
      url: {
        title: "View Original",
        description: "The URL that was fetched",
      },
      statusCode: {
        title: "Status Code",
        description: "HTTP status code of the response",
      },
      timeElapsed: {
        title: "Time Elapsed (ms)",
        description: "Time taken to fetch the content in milliseconds",
      },
    },
    errors: {
      validation: {
        title: "Validation Error",
        description: "The URL is invalid or missing",
      },
      internal: {
        title: "Fetch Error",
        description: "An error occurred while fetching the URL",
        // Dedicated key: `title` doubles as the generic errorTypes label, so the
        // detail placeholder lives here instead of leaking into those labels.
        detail: "Fetch Error: {{message}}",
      },
      scraperUnavailable:
        "The service could not fetch this page. Try again later or use another source.",
      target: {
        noContent:
          "This URL returned no content (HTTP 204). Use a link that opens the page you want to read.",
        httpStatus:
          "The site returned HTTP {{status}}. Try another source or retry later.",
        network: {
          timeout:
            "The connection to the site timed out. Try another source or retry later.",
          dns: "The site address could not be resolved. Check the URL or try another source.",
          tls: "A secure connection to the site could not be established. Check the URL or try another source.",
          reset:
            "The site connection was reset. Try another source or retry later.",
        },
        badRequest:
          "The site rejected the request (HTTP 400). Check the link and its parameters.",
        authenticationRequired:
          "The site requires sign-in (HTTP 401). Use a public link to the content.",
        accessDenied:
          "The site denied access (HTTP 403). Try a public link or another source.",
        notFound:
          "The site could not find this page (HTTP 404). Check the link or use its current address.",
        methodNotAllowed:
          "The site rejected the GET request (HTTP 405). Use a link that opens the content directly in a browser.",
      },
      notConfigured: {
        title:
          "{{label}} API key not configured. Add {{envKey}}=<your-key> to your .env file. Get your key at {{url}}",
        description: "Set up {{label}} to fetch web pages",
      },
      timeout: {
        title: "Fetch Timeout",
        description: "The URL fetch timed out",
        detail:
          "Fetching {{url}} timed out. The page may be too slow or unavailable.",
      },
    },
    success: {
      title: "Fetch Successful",
      description: "The URL content was fetched successfully",
      detail: "Fetched {{url}}",
    },
  },
  tags: {
    scraping: "Scraping",
    web: "Web",
    content: "Content",
  },
  cleanup: {
    post: {
      title: "URL Cache Cleanup",
      titleShort: "URL Cache Cleanup",
      description: "Delete stale URL cache files older than 7 days",
      container: {
        title: "Cleanup Results",
        description: "Summary of deleted cache files",
      },
      response: {
        deletedCount: "Deleted Files",
        totalScanned: "Total Scanned",
        retentionDays: "Retention Days",
      },
      success: {
        title: "Cache Cleaned",
        description: "Stale URL cache files have been removed",
      },
    },
    errors: {
      server: {
        title: "Cleanup Error",
        description: "An error occurred while cleaning up the URL cache",
      },
    },
    name: "URL Cache Cleanup",
    description: "Weekly cleanup of stale URL fetch cache files",
  },
};
