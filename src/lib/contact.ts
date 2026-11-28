export interface ContactPayload {
  name: string;
  contact: string;
  service: string;
  budget: string;
  message: string;
  companyWebsite?: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  message?: string;
}

/**
 * Clean placeholder submission function.
 * Connect this to your own Node API, Formspree, or EmailJS endpoint later.
 */
export async function submitContact(payload: ContactPayload): Promise<ContactSubmissionResult> {
  // Honeypot guard: silently accept bot submissions without forwarding
  if (payload.companyWebsite && payload.companyWebsite.trim().length > 0) {
    return { ok: true };
  }

  await new Promise((resolve) => {
    window.setTimeout(resolve, 650);
  });

  return { ok: true };
}
