// No-op stub: Jood Al-Khair Star does not integrate with Joe Sahl ERP.
export async function notifySahlErp() { return { ok: true, skipped: true }; }
export async function sendErpWebhookDirect() { return { ok: true, skipped: true }; }
export function mapDbProductToErpSync(p) { return p; }
