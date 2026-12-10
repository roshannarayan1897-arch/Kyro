import { Agency, Modality } from '../types/regulatory';

export type AnalyticsEventType = 'page_view' | 'classification' | 'visitor_checkin';

export interface VisitorUsagePayload {
  timestamp: string;
  eventType: 'page_view' | 'classification';
  selectedAgency: Agency;
  modality: Modality;
  detectedSubCode: string;
  referrer: string;
  browserTimezone: string;
  screenType: 'mobile' | 'desktop';
}

export interface VisitorCheckInPayload {
  timestamp: string;
  eventType: 'visitor_checkin';
  name: string;
  roleOrCompany: string;
  rating: number | null;
  feedback: string;
  selectedAgency: Agency;
  modality: Modality;
  detectedSubCode: string;
  referrer: string;
  browserTimezone: string;
  screenType: 'mobile' | 'desktop';
}

export function getEnvAnalyticsWebhook(): string {
  try {
    const val = (import.meta as unknown as { env?: Record<string, string | undefined> }).env
      ?.VITE_ANALYTICS_WEBHOOK;
    return typeof val === 'string' ? val.trim() : '';
  } catch {
    return '';
  }
}

export function resolveAnalyticsWebhookUrl(configuredUrl?: string): string {
  const candidate = (configuredUrl?.trim() || getEnvAnalyticsWebhook()).trim();
  if (!candidate) return '';
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

export function getVisitorMetadata(): {
  timestamp: string;
  referrer: string;
  browserTimezone: string;
  screenType: 'mobile' | 'desktop';
} {
  let browserTimezone = 'UTC';
  try {
    browserTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    browserTimezone = 'UTC';
  }

  const referrer = typeof document !== 'undefined' ? document.referrer || '' : '';
  const screenType: 'mobile' | 'desktop' =
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'mobile' : 'desktop';

  return {
    timestamp: new Date().toISOString(),
    referrer,
    browserTimezone,
    screenType,
  };
}

export async function postWebhookPayload(
  configuredUrl: string | undefined,
  payload: VisitorUsagePayload | VisitorCheckInPayload
): Promise<{ delivered: boolean; skipped: boolean }> {
  const url = resolveAnalyticsWebhookUrl(configuredUrl);
  if (!url) {
    return { delivered: false, skipped: true };
  }

  try {
    const isFormspree = url.toLowerCase().includes('formspree.io');
    const headers: Record<string, string> = isFormspree
      ? {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        }
      : {
          // text/plain avoids CORS preflight failures on Google Apps Script Web Apps
          'Content-Type': 'text/plain;charset=utf-8',
        };

    await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      keepalive: true,
    });
    return { delivered: true, skipped: false };
  } catch {
    return { delivered: false, skipped: false };
  }
}

export function logVisitUsageEvent(params: {
  webhookUrl?: string;
  eventType: 'page_view' | 'classification';
  selectedAgency: Agency;
  modality: Modality;
  detectedSubCode: string;
}): void {
  const meta = getVisitorMetadata();
  const payload: VisitorUsagePayload = {
    ...meta,
    eventType: params.eventType,
    selectedAgency: params.selectedAgency,
    modality: params.modality,
    detectedSubCode: params.detectedSubCode,
  };
  void postWebhookPayload(params.webhookUrl, payload);
}

export async function submitVisitorCheckIn(params: {
  webhookUrl?: string;
  name: string;
  roleOrCompany: string;
  rating: number | null;
  feedback: string;
  selectedAgency: Agency;
  modality: Modality;
  detectedSubCode: string;
}): Promise<{ delivered: boolean; skipped: boolean }> {
  const meta = getVisitorMetadata();
  const payload: VisitorCheckInPayload = {
    ...meta,
    eventType: 'visitor_checkin',
    name: params.name.trim(),
    roleOrCompany: params.roleOrCompany.trim(),
    rating: params.rating,
    feedback: params.feedback.trim(),
    selectedAgency: params.selectedAgency,
    modality: params.modality,
    detectedSubCode: params.detectedSubCode,
  };
  return postWebhookPayload(params.webhookUrl, payload);
}
