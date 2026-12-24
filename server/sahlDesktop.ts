// No-op stub: Jood Al-Khair Star does not use Joe Sahl Desktop RPA sync.
export const DEFAULT_SAHL_WORKFLOWS = {};
export const SAHL_TOOL_CATALOG = [];
export async function ensureSahlDesktopTables() {}
export function normalizeReverseSyncTiming(v) { return v; }
export function resolveSahlSyncSettings() { return { enabled: false, agent_token: '', unpaid_policy: 'default', reverse_sync: {} }; }
export function resolveBranches() { return []; }
export function resolveBranchForAgent() { return null; }
export async function enqueueOrderToSahlDesktop() { return { skipped: true }; }
export async function enqueueNewProductsToSahlDesktop() { return { skipped: true }; }
export async function enqueueProductUpdatesToSahlDesktop() { return { skipped: true }; }
export async function enqueueProductDeleteToSahlDesktop() { return { skipped: true }; }
export async function enqueueSplitOrderToSahlDesktop() { return { skipped: true }; }
export async function enqueueCancelToSahlDesktop() { return { skipped: true }; }
export async function reconcileSahlDesktopHour() { return { skipped: true }; }
export async function ingestSahlDesktopEvents() { return { skipped: true, events: [] }; }
export async function applySingleReverseEventToStore() { return { skipped: true }; }
export async function recomputeProductStockFromBranches() { return { skipped: true }; }
export async function syncOrderActionToBranchStockAndReplay() { return { skipped: true }; }
export async function saveSahlItemAlias() { return { skipped: true }; }
export async function resolveSahlCustomerAlias() { return { skipped: true }; }
export async function createSahlBranchTransfer() { return { skipped: true }; }
export async function confirmSahlBranchTransfer() { return { skipped: true }; }
export async function getSahlSyncDashboardData() { return { enabled: false, orders: [], events: [], audits: [], branches: [] }; }
