export type AnalyticsEventName =
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "quote_form_start"
  | "quote_form_submit"
  | "project_upload"
  | "portfolio_view"
  | "service_view"
  | "partner_registration"
  | "contact_form_submit"
  | "generate_lead";

export interface AnalyticsConfig {
  gaMeasurementId: string | null;
  gtmId: string | null;
  metaPixelId: string | null;
  googleAdsId: string | null;
}

/**
 * Identificadores são lidos exclusivamente de variáveis de ambiente públicas.
 * Nunca utilize IDs fictícios ou de teste em produção.
 */
export const analyticsConfig: AnalyticsConfig = {
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || null,
  gtmId: process.env.NEXT_PUBLIC_GTM_ID?.trim() || null,
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || null,
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() || null,
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Dispara eventos de conversão sem enviar dados pessoais (PII) como nome, telefone, e-mail ou arquivos.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;

  const safeParams = params ?? {};

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...safeParams });
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, safeParams);
  }

  if (typeof window.fbq === "function") {
    if (eventName === "generate_lead" || eventName === "quote_form_submit" || eventName === "contact_form_submit") {
      window.fbq("track", "Lead", safeParams);
    } else if (eventName === "whatsapp_click" || eventName === "phone_click") {
      window.fbq("track", "Contact", safeParams);
    }
  }
}
