import { buildBrowserProofHeaders } from '../../lib/botShield.js';

export type ClientIncidentKind =
  | 'react_crash'
  | 'js_error'
  | 'unhandled_rejection'
  | 'slow_page';

export interface ClientIncidentPayload {
  kind: ClientIncidentKind;
  message: string;
  path: string;
  detail?: string;
  durationMs?: number;
}

const MAX_REPORTS_PER_PAGE = 5;
const SLOW_TTFB_THRESHOLD_MS = 8_000;
const SLOW_LOAD_THRESHOLD_MS = 15_000;
const SLOW_LCP_THRESHOLD_MS = 12_000;

const sentKeys = new Set<string>();
let sentCount = 0;
let initialized = false;

function safePath(): string {
  if (typeof window === 'undefined') return '/';
  return String(window.location?.pathname || '/').slice(0, 140);
}

function shouldIgnoreRuntimeMessage(message: string, filename = ''): boolean {
  const msg = String(message || '').trim();
  if (!msg) return true;
  if (/^Script error\.?$/i.test(msg) && !filename) return true;
  if (/ResizeObserver loop (limit exceeded|completed with undelivered notifications)/i.test(msg)) return true;
  if (/Failed to fetch dynamically imported module|ChunkLoadError/i.test(msg)) {
    // Allow main.tsx / App.tsx auto-reload to recover from deploy chunk rotation silently once
    try {
      const lastReload = Number(window.sessionStorage?.getItem('jood_chunk_reload_at') || 0);
      if (!lastReload || Date.now() - lastReload > 20_000) return true;
    } catch {}
    return false;
  }
  return false;
}

export function resetClientWatchdogState(): void {
  sentKeys.clear();
  sentCount = 0;
  initialized = false;
}

export function reportClientIncident(payload: ClientIncidentPayload): void {
  if (typeof window === 'undefined' || typeof fetch !== 'function') return;
  if (sentCount >= MAX_REPORTS_PER_PAGE) return;

  const cleanMessage = String(payload.message || '').trim().slice(0, 320);
  if (!cleanMessage) return;
  const cleanPath = String(payload.path || safePath()).slice(0, 140);
  const key = `${payload.kind}:${cleanPath}:${cleanMessage.slice(0, 80)}`;
  if (sentKeys.has(key)) return;
  sentKeys.add(key);
  sentCount += 1;

  const body = JSON.stringify({
    method: 'reportClientIncident',
    args: [
      {
        kind: payload.kind,
        message: cleanMessage,
        path: cleanPath,
        detail: payload.detail ? String(payload.detail).slice(0, 600) : undefined,
        durationMs: Number.isFinite(payload.durationMs) ? Math.round(Number(payload.durationMs)) : undefined
      }
    ]
  });

  try {
    void fetch('/api/store', {
      method: 'POST',
      credentials: 'same-origin',
      keepalive: true,
      headers: {
        'Content-Type': 'application/json',
        ...buildBrowserProofHeaders()
      },
      body
    }).catch(() => {});
  } catch {}
}

export function reportBoundaryCrash(error: Error, componentStack?: string | null): void {
  reportClientIncident({
    kind: 'react_crash',
    message: error?.message || 'React ErrorBoundary caught crash',
    path: safePath(),
    detail: [error?.stack?.slice(0, 300), componentStack?.slice(0, 260)].filter(Boolean).join('\n')
  });
}

function inspectNavigationTiming(): void {
  if (typeof performance === 'undefined' || typeof performance.getEntriesByType !== 'function') return;
  try {
    const nav = performance.getEntriesByType('navigation')?.[0] as PerformanceNavigationTiming | undefined;
    if (!nav) return;
    const ttfbMs = nav.responseStart > nav.requestStart ? Math.round(nav.responseStart - nav.requestStart) : 0;
    const totalLoadMs = nav.loadEventEnd > nav.startTime ? Math.round(nav.loadEventEnd - nav.startTime) : 0;
    if (totalLoadMs >= SLOW_LOAD_THRESHOLD_MS) {
      reportClientIncident({
        kind: 'slow_page',
        message: `الصفحة استغرقت ${(totalLoadMs / 1000).toFixed(1)} ثانية للتحميل الكامل`,
        path: safePath(),
        durationMs: totalLoadMs,
        detail: `ttfbMs=${ttfbMs}, domInteractiveMs=${Math.round(nav.domInteractive || 0)}, totalLoadMs=${totalLoadMs}`
      });
    } else if (ttfbMs >= SLOW_TTFB_THRESHOLD_MS) {
      reportClientIncident({
        kind: 'slow_page',
        message: `استجابة الخادم (TTFB) استغرقت ${(ttfbMs / 1000).toFixed(1)} ثانية`,
        path: safePath(),
        durationMs: ttfbMs,
        detail: `ttfbMs=${ttfbMs}, totalLoadMs=${totalLoadMs}`
      });
    }
  } catch {}
}

export function initClientWatchdog(): () => void {
  if (typeof window === 'undefined' || initialized) return () => {};
  initialized = true;

  const onError = (event: ErrorEvent) => {
    const msg = String(event?.message || event?.error?.message || '');
    const file = String(event?.filename || '');
    if (shouldIgnoreRuntimeMessage(msg, file)) return;
    reportClientIncident({
      kind: 'js_error',
      message: msg || 'Uncaught JavaScript error',
      path: safePath(),
      detail: [
        file ? `${file}:${event?.lineno || 0}:${event?.colno || 0}` : '',
        event?.error?.stack ? String(event.error.stack).slice(0, 350) : ''
      ].filter(Boolean).join('\n')
    });
  };

  const onRejection = (event: PromiseRejectionEvent) => {
    const reason = event?.reason;
    const msg = reason instanceof Error
      ? reason.message
      : typeof reason === 'string'
        ? reason
        : 'Unhandled promise rejection';
    if (shouldIgnoreRuntimeMessage(msg)) return;
    reportClientIncident({
      kind: 'unhandled_rejection',
      message: msg,
      path: safePath(),
      detail: reason instanceof Error && reason.stack ? String(reason.stack).slice(0, 350) : undefined
    });
  };

  window.addEventListener('error', onError);
  window.addEventListener('unhandledrejection', onRejection);

  const onLoad = () => {
    window.setTimeout(inspectNavigationTiming, 1500);
  };
  if (document.readyState === 'complete') {
    window.setTimeout(inspectNavigationTiming, 1500);
  } else {
    window.addEventListener('load', onLoad, { once: true });
  }

  let lcpObserver: PerformanceObserver | null = null;
  let lcpFinalized = false;
  const stopLcp = () => {
    if (lcpFinalized) return;
    lcpFinalized = true;
    try { lcpObserver?.disconnect(); } catch {}
    window.removeEventListener('pointerdown', stopLcp);
    window.removeEventListener('keydown', stopLcp);
    window.removeEventListener('scroll', stopLcp);
    document.removeEventListener('visibilitychange', onVisChange);
  };
  const onVisChange = () => {
    if (document.visibilityState === 'hidden') stopLcp();
  };
  const lcpCutoffTimer = window.setTimeout(stopLcp, 25_000);
  if (typeof PerformanceObserver !== 'undefined') {
    try {
      window.addEventListener('pointerdown', stopLcp, { once: true, passive: true });
      window.addEventListener('keydown', stopLcp, { once: true, passive: true });
      window.addEventListener('scroll', stopLcp, { once: true, passive: true });
      document.addEventListener('visibilitychange', onVisChange);
      lcpObserver = new PerformanceObserver((list) => {
        if (lcpFinalized || document.visibilityState !== 'visible') return;
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last && last.startTime >= SLOW_LCP_THRESHOLD_MS && last.startTime < 60_000) {
          stopLcp();
          reportClientIncident({
            kind: 'slow_page',
            message: `LCP بطيء جداً: ${(last.startTime / 1000).toFixed(1)} ثانية`,
            path: safePath(),
            durationMs: Math.round(last.startTime),
            detail: `lcpMs=${Math.round(last.startTime)}`
          });
        }
      });
      lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
    } catch {}
  }

  return () => {
    window.removeEventListener('error', onError);
    window.removeEventListener('unhandledrejection', onRejection);
    window.removeEventListener('load', onLoad);
    window.clearTimeout(lcpCutoffTimer);
    stopLcp();
    initialized = false;
  };
}
