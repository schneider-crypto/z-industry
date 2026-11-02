export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  locale: string;
}

/**
 * Envoie le message au service de formulaire configuré (JSON via POST).
 * Retourne true uniquement si le service répond avec un statut 2xx.
 */
export async function submitContact(
  endpoint: string,
  payload: ContactPayload,
  timeoutMs = 10_000,
): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return response.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
