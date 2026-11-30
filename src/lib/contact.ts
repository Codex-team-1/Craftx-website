export interface ContactPayload {
  name: string;
  contact: string;
  service: string;
  message: string;
  companyWebsite?: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  message?: string;
}

/**
 * Submits the project brief to `VITE_CONTACT_ENDPOINT` when configured for production.
 * Falls back cleanly in local static previews without a configured backend endpoint.
 */
export async function submitContact(payload: ContactPayload): Promise<ContactSubmissionResult> {
  // Honeypot guard: silently accept bot submissions without forwarding
  if (payload.companyWebsite && payload.companyWebsite.trim().length > 0) {
    return { ok: true };
  }

  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        contact: payload.contact,
        service: payload.service,
        message: payload.message,
      }),
    });

    if (!response.ok) {
      return { ok: false, message: `HTTP ${String(response.status)}` };
    }

    return { ok: true };
  }

  await new Promise((resolve) => {
    window.setTimeout(resolve, 450);
  });

  return { ok: true };
}
