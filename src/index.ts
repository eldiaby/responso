import type { Response } from "express";

/**
 * Response status types
 */
export enum ResponseStatus {
  /** Successful response (2xx) */
  SUCCESS = "success",
  /** Client error response (4xx) */
  FAIL = "fail",
  /** Server error response (5xx) */
  ERROR = "error",
}

/**
 * Optional metadata to include in the response.
 */
export interface MetaData {
  /** Number of items in `data` if it's an array */
  length?: number;
  /** Timestamp of the response */
  timestamp?: string;
  /** Additional custom fields */
  [key: string]: any;
}

/**
 * Options to customize the response.
 *
 * @template T
 */
export interface SendResponseOptions<T = unknown> {
  /** HTTP status code (default: 200) */
  statusCode?: number;
  /** Message to include in the response */
  message?: string;
  /** Data payload */
  data?: T | T[] | null;
  /** Extra metadata */
  meta?: MetaData;
  /** Overrides the status string */
  status?: ResponseStatus;
}

/**
 * Sends a standardized HTTP response using Express.
 *
 * @template T
 * @param res - Express response object
 * @param options - Options to customize the response
 * @returns Express Response object with JSON
 *
 * @example
 * sendResponse(res, {
 *   statusCode: 201,
 *   message: "Created successfully",
 *   data: newUser
 * });
 */
export const sendResponse = <T = unknown>(
  res: Response,
  options: SendResponseOptions<T> = {},
) => {
  let {
    statusCode = 200,
    message = "",
    data = null,
    meta = {},
    status,
  } = options;

  if (!status) {
    if (statusCode >= 200 && statusCode < 300) status = ResponseStatus.SUCCESS;
    else if (statusCode >= 400 && statusCode < 500) status = ResponseStatus.FAIL;
    else status = ResponseStatus.ERROR;
  }

  if (Array.isArray(data)) {
    meta.length = data.length;
  }

  meta.timestamp = new Date().toISOString();

  const responseBody = {
    statusCode,
    status,
    message,
    meta,
    data,
  };

  return res.status(statusCode).json(responseBody);
};

export default sendResponse;
