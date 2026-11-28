export type AnalyticsEventName =
  | 'cta_click'
  | 'whatsapp_click'
  | 'contact_submit_attempt'
  | 'contact_submit_success'
  | 'language_change';

export type AnalyticsProps = Record<string, string | number | boolean | undefined>;

/**
 * Lightweight analytics wrapper. Ready to connect to Plausible, GA4, or a custom endpoint later.
 */
export function trackEvent(event: AnalyticsEventName, props?: AnalyticsProps): void {
  if (import.meta.env.DEV) {
    // Keep development diagnostics clean and easy to inspect
    console.debug('[analytics]', event, props ?? {});
  }
}
