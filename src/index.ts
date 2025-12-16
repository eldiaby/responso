export enum ResponseStatus {
  SUCCESS = "success",
  FAIL = "fail",
  ERROR = "error",
}

export interface MetaData {
  length?: number;
  timestamp?: string;
  [key: string]: any;
}

export interface SendResponseOptions<T = unknown> {
  statusCode?: number;
  message?: string;
  data?: T | T[] | null;
  meta?: MetaData;
  status?: ResponseStatus;
}

export interface JsonResponder {
  status(code: number): this;
  json(body: any): this;
}

const sendResponse = <T = unknown>(
  res: JsonResponder,
  options: SendResponseOptions<T> = {}
) => {
  const {
    statusCode = 200,
    message = "",
    data = null,
    meta = {},
    status,
  } = options;

  const finalStatus =
    status ??
    (statusCode >= 200 && statusCode < 300
      ? ResponseStatus.SUCCESS
      : statusCode >= 400 && statusCode < 500
      ? ResponseStatus.FAIL
      : ResponseStatus.ERROR);

  const finalMeta: MetaData = {
    ...meta,
    timestamp: new Date().toISOString(),
    ...(Array.isArray(data) && { length: data.length }),
  };

  return res.status(statusCode).json({
    statusCode,
    status: finalStatus,
    message,
    meta: finalMeta,
    data,
  });
};

export default sendResponse;
