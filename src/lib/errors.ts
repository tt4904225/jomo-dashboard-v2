export type ErrorCode =
  | 'SHEETS_CONNECTION_ERROR'
  | 'SHEETS_PARSE_ERROR'
  | 'QUOTA_EXCEEDED'
  | 'UNAUTHORIZED'
  | 'UNKNOWN_ERROR';

export interface APIError {
  error: {
    code: ErrorCode;
    message: string;
    details?: Record<string, unknown>;
    timestamp: string;
  };
}

export function createErrorResponse(code: ErrorCode, message: string): APIError {
  return {
    error: {
      code,
      message,
      timestamp: new Date().toISOString(),
    },
  };
}
