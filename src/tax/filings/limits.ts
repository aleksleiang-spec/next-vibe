export const MAX_FILING_FILE_BYTES = 2 * 1024 * 1024;
export const MAX_FILING_BASE64_LENGTH =
  Math.ceil(MAX_FILING_FILE_BYTES / 3) * 4;
export const FILING_PAGE_SIZE = 25;
