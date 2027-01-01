/** Все запросы к нашему серверу идут отсюда. */
export async function request<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const headers: Record<string, string> = {};
  if (body) headers['Content-Type'] = 'application/json';

  const token = localStorage.getItem('token');
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`/api${path}`, {
    method,
    headers,
    body: JSON.stringify(body),
  }).catch(() => {
    throw new Error('Не получилось связаться с сервером');
  });
  // 204 — успех без тела, читать нечего.
  const data = response.status === 204 ? null : await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
}
