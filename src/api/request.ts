/** Все запросы к нашему серверу идут отсюда. */
export async function request<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const response = await fetch(`/api${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: JSON.stringify(body),
  }).catch(() => {
    throw new Error('Не получилось связаться с сервером');
  });
  // 204 — успех без тела, читать нечего.
  const data = response.status === 204 ? null : await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
}
