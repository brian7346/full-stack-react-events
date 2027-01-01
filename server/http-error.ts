/** Отказ с понятным текстом: обработчик в app.ts превратит его в ответ. */
export class HttpError extends Error {
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message);
  }
}
