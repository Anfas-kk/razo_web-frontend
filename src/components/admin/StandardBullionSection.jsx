import LoadingSpinner from '../LoadingSpinner';
import React, { useState, useEffect, useCallback } from 'react';
import {
  TrendingUp,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Pencil,
  History,
  Clock,
  Info,
  X,
  RotateCcw,
} from 'lucide-react';
import { apiRequest } from '../../utils/adminApi';

const SLOT_ORDER = ['gold_24k', 'gold_22k', 'gold_18k', 'platinum'];

function formatInr(value) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) {
    return '—';
  }
  return `₹${Number(value).toLocaleString('en-IN', {
    minimumFractionDigits: Number.isInteger(Number(value)) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatTimestamp(value) {
  if (!value) return 'Pending';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return String(value);
  return parsed.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function StandardBullionSection({ onNotify }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Manual override modal state
  const [overrideModal, setOverrideModal] = useState({
    open: false,
    slot: null,
    perGram: '',
    per10Grams: '',
    note: '',
    error: '',
    saving: false,
  });

  // Action busy state for approve/revert
  const [approvingKey, setApprovingKey] = useState(null);

  // History & audit log drawer state
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [auditEntries, setAuditEntries] = useState([]);
  const [ibjaHistory, setIbjaHistory] = useState(null);
  const [ibjaHistoryError, setIbjaHistoryError] = useState(null);
  const [historyFilter, setHistoryFilter] = useState({ metal: 'gold', purity: '916', days: 30 });

  const requestVersion = React.useRef(0);
  const [pollFailed, setPollFailed] = useState(false);

  function applyResponse(response) {
    requestVersion.current++;
    setPollFailed(false);
    setData(response);
  }

  useEffect(() => {
    let pending = null;
    async function loadRates() {
      if (pending || document.hidden) return;
      const version = requestVersion.current;
      const controller = new AbortController();
      pending = controller;
      try {
        const response = await apiRequest('api/admin/standard-bullion', {
          cache: 'no-store',
          signal: controller.signal,
        });
        if (!controller.signal.aborted && version === requestVersion.current) {
          applyResponse(response);
        }
      } catch {
        if (!controller.signal.aborted && version === requestVersion.current) setPollFailed(true);
      } finally {
        pending = null;
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadRates();
    const timer = setInterval(loadRates, 60_000);
    document.addEventListener('visibilitychange', loadRates);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', loadRates);
      pending?.abort();
    };
  }, []);

  const handleManualRefresh = async () => {
    setRefreshing(true);
    try {
      const res = await apiRequest('api/admin/standard-bullion/refresh', {
        method: 'POST',
      });
      applyResponse(res);
      if (res.ok) {
        onNotify?.('Synchronized latest IBJA benchmark reference rates.');
      } else {
        onNotify?.(
          res.fetchError || 'India Bullion API unavailable; showing cached reference rates.',
          'error'
        );
      }
      if (historyOpen) {
        loadHistory(historyFilter);
      }
    } catch (err) {
      onNotify?.(err.message || 'Refresh failed.', 'error');
    } finally {
      setRefreshing(false);
    }
  };

  const loadHistory = useCallback(async (filter = historyFilter) => {
    setHistoryLoading(true);
    setIbjaHistoryError(null);
    try {
      const params = new URLSearchParams({
        metal: filter.metal,
        purity: filter.purity,
        days: String(filter.days),
      });
      const res = await apiRequest(`api/admin/standard-bullion/history?${params.toString()}`);
      setAuditEntries(Array.isArray(res?.history) ? res.history : []);
      setIbjaHistory(res?.ibjaHistory || null);
      setIbjaHistoryError(res?.ibjaHistoryError || null);
    } catch (err) {
      onNotify?.(err.message || 'Failed to load rate history.', 'error');
    } finally {
      setHistoryLoading(false);
    }
  }, [historyFilter, onNotify]);

  const toggleHistory = () => {
    const next = !historyOpen;
    setHistoryOpen(next);
    if (next) {
      loadHistory(historyFilter);
    }
  };

  const openOverrideModal = (slot) => {
    setOverrideModal({
      open: true,
      slot,
      perGram: slot.perGram ? String(slot.perGram) : '',
      per10Grams: slot.per10Grams ? String(slot.per10Grams) : '',
      note: slot.overrideNote || '',
      error: '',
      saving: false,
    });
  };

  const closeOverrideModal = () => {
    if (overrideModal.saving) return;
    setOverrideModal((prev) => ({ ...prev, open: false, slot: null, error: '' }));
  };

  const handlePerGramChange = (val) => {
    const num = Number(val);
    setOverrideModal((prev) => ({
      ...prev,
      perGram: val,
      per10Grams:
        val !== '' && Number.isFinite(num) && num > 0
          ? String(Math.round(num * 10 * 100) / 100)
          : val === ''
            ? ''
            : prev.per10Grams,
      error: '',
    }));
  };

  const handlePer10gChange = (val) => {
    const num = Number(val);
    setOverrideModal((prev) => ({
      ...prev,
      per10Grams: val,
      perGram:
        val !== '' && Number.isFinite(num) && num > 0
          ? String(Math.round((num / 10) * 100) / 100)
          : val === ''
            ? ''
            : prev.perGram,
      error: '',
    }));
  };

  const handleSaveOverride = async (e) => {
    e.preventDefault();
    const { slot, perGram, per10Grams, note } = overrideModal;
    if (!slot) return;

    const gVal = Number(perGram);
    const g10Val = Number(per10Grams);
    if ((!Number.isFinite(gVal) || gVal <= 0) && (!Number.isFinite(g10Val) || g10Val <= 0)) {
      setOverrideModal((prev) => ({
        ...prev,
        error: 'Enter a valid positive rate in ₹ per gram or ₹ per 10 grams.',
      }));
      return;
    }

    setOverrideModal((prev) => ({ ...prev, saving: true, error: '' }));
    try {
      const res = await apiRequest('api/admin/standard-bullion/override', {
        method: 'PUT',
        body: {
          slotKey: slot.key,
          perGram: Number.isFinite(gVal) && gVal > 0 ? gVal : undefined,
          per10Grams: Number.isFinite(g10Val) && g10Val > 0 ? g10Val : undefined,
          note,
        },
      });
      applyResponse(res);
      setOverrideModal({
        open: false,
        slot: null,
        perGram: '',
        per10Grams: '',
        note: '',
        error: '',
        saving: false,
      });
      onNotify?.(`Saved manual override for ${slot.label}.`);
      if (historyOpen) loadHistory(historyFilter);
    } catch (err) {
      setOverrideModal((prev) => ({
        ...prev,
        saving: false,
        error: err.message || 'Failed to save rate override.',
      }));
    }
  };

  const handleApproveOrRevert = async (slotKey, action) => {
    setApprovingKey(slotKey);
    try {
      const res = await apiRequest('api/admin/standard-bullion/approve', {
        method: 'POST',
        body: { slotKey, action },
      });
      applyResponse(res);
      onNotify?.(
        action === 'revert_reference'
          ? 'Reverted to unapproved IBJA reference rate.'
          : 'Approved IBJA benchmark rate for transaction reference.'
      );
      if (historyOpen) loadHistory(historyFilter);
    } catch (err) {
      onNotify?.(err.message || 'Rate approval action failed.', 'error');
    } finally {
      setApprovingKey(null);
    }
  };

  const ratesMap = data?.rates || {};
  const orderedSlots = SLOT_ORDER.map((key) => ratesMap[key]).filter(Boolean);
  const apiStatus = data?.apiStatus || 'uninitialized';
  const isStaleOrUnavailable = Boolean(data?.stale) || apiStatus === 'unavailable' || apiStatus === 'stale';

  return (
    <section
      aria-labelledby="standard-bullion-heading"
      className="bg-[#160822] border border-[#E5C99B]/20 rounded-2xl overflow-hidden shadow-xl"
    >
      {/* Header Bar */}
      <div className="px-5 sm:px-6 py-4 border-b border-[#E5C99B]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <TrendingUp className="w-4 h-4 text-[#E5C99B]" />
            <h2
              id="standard-bullion-heading"
              className="font-cinzel text-base sm:text-lg font-semibold text-[#F6F1E8]"
            >
              Today&apos;s Standard Gold &amp; Platinum Rates
            </h2>

            {/* Sync Status Pill */}
            {!loading && (
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${
                  apiStatus === 'unavailable'
                    ? 'bg-rose-500/15 border-rose-400/35 text-rose-200'
                    : isStaleOrUnavailable
                      ? 'bg-amber-500/15 border-amber-400/35 text-amber-200'
                      : 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300'
                }`}
              >
                {apiStatus === 'unavailable' ? (
                  <>
                    <AlertTriangle className="w-3 h-3" />
                    <span>API Unavailable · Cached</span>
                  </>
                ) : isStaleOrUnavailable ? (
                  <>
                    <AlertTriangle className="w-3 h-3" />
                    <span>Stale Rates</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-3 h-3" />
                    <span>IBJA Synced</span>
                  </>
                )}
              </span>
            )}
          </div>

          <p className="text-xs text-[#F6F1E8]/60">
            IBJA Benchmark Data · Reference rates exclude GST &amp; making charges
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleHistory}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
              historyOpen
                ? 'bg-[#E5C99B]/15 border-[#E5C99B]/50 text-[#E5C99B]'
                : 'bg-[#12061B] hover:bg-[#1E0B2D] border-[#E5C99B]/25 text-[#F6F1E8]/80 hover:text-[#E5C99B]'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>{historyOpen ? 'Hide Rate History' : 'Rate History & Audit'}</span>
          </button>

          <button
            type="button"
            onClick={handleManualRefresh}
            disabled={refreshing || loading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E5C99B] hover:bg-[#F2DFBE] disabled:opacity-55 text-[#120719] text-xs font-bold uppercase tracking-[0.12em] transition-colors cursor-pointer"
          >
            {refreshing ? <LoadingSpinner size={14} /> : <RefreshCw className="w-3.5 h-3.5 " />}
            <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
          </button>
        </div>
      </div>

      {/* Reference Disclaimer & Timestamps Bar */}
      <div className="px-5 sm:px-6 py-3 bg-[#12061B]/70 border-b border-[#E5C99B]/15 flex flex-col md:flex-row md:items-center justify-between gap-2 text-[11px] text-[#F6F1E8]/65">
        <div className="flex items-start sm:items-center gap-2">
          <Info className="w-3.5 h-3.5 text-[#E5C99B] shrink-0 mt-0.5 sm:mt-0" />
          <span>
            Reference only — requires authorised approval before transaction use. Does not alter existing invoices, old-gold purchases, inventory valuations, or production costs.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 shrink-0 font-mono text-[10px] text-[#E5C99B]/85">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3" />
            Benchmark: {data?.sourceUpdatedAt?.length === 10 ? data.sourceUpdatedAt : formatTimestamp(data?.sourceUpdatedAt)} {data?.session}
          </span>
          <span>Auto-check every {Math.round((data?.refreshIntervalMs || 300000) / 60000)} min</span>
          <span>Last Sync: {formatTimestamp(data?.lastSyncedAt)}</span>
        </div>
      </div>

      {/* Stale / Unavailable Warning Banner */}
      {!loading && (pollFailed || data?.fetchError || isStaleOrUnavailable) && (
        <div className="mx-5 sm:mx-6 mt-5 px-4 py-3 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200 flex items-center gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>
            {pollFailed ? 'Unable to check rates. Displayed prices may be outdated. Retrying automatically.' : data?.fetchError
              ? `India Bullion API unavailable (${data.fetchError}). Displaying last cached rates.`
              : 'Displayed rates may be stale. Click Refresh to synchronize latest IBJA benchmark data.'}
          </span>
        </div>
      )}

      {/* Rate Cards Grid */}
      {loading ? (
        <div className="p-10 flex flex-col items-center justify-center gap-3 text-[#E5C99B]">
          <LoadingSpinner size={24} />
          <span className="text-xs uppercase tracking-[0.2em]">Loading Standard Rates...</span>
        </div>
      ) : (
        <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {orderedSlots.map((slot) => {
            const isManual = slot.source === 'manual';
            const isApproved = Boolean(slot.approved);
            const hasApiRef = Boolean(slot.apiReference?.per10Grams);
            const isBusy = approvingKey === slot.key;

            return (
              <div
                key={slot.key}
                className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors ${
                  isManual
                    ? 'bg-[#200E30] border-[#E5C99B]/45'
                    : 'bg-[#12061B]/80 border-[#E5C99B]/18'
                }`}
              >
                {/* Card Top: Title + Source & Approval Badges */}
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-cinzel text-sm sm:text-base font-semibold text-[#F6F1E8]">
                        {slot.label}
                      </h3>
                      <div className="text-[11px] text-[#F6F1E8]/55">
                        Purity {slot.purity} · {slot.metal === 'platinum' ? 'Platinum' : 'Gold'}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => openOverrideModal(slot)}
                      title={`Override ${slot.label} rate`}
                      aria-label={`Override ${slot.label} rate`}
                      className="p-2 rounded-lg bg-[#1A0A26] hover:bg-[#E5C99B] border border-[#E5C99B]/30 text-[#E5C99B] hover:text-[#120719] transition-colors cursor-pointer shrink-0"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wider border ${
                        isManual
                          ? 'bg-[#E5C99B]/15 border-[#E5C99B]/45 text-[#E5C99B]'
                          : 'bg-sky-500/12 border-sky-400/30 text-sky-200'
                      }`}
                    >
                      {isManual ? 'Manual Override' : 'API-Sourced (IBJA)'}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wider border ${
                        isApproved
                          ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300'
                          : 'bg-[#1A0A26] border-[#E5C99B]/20 text-[#F6F1E8]/65'
                      }`}
                    >
                      {isApproved && <ShieldCheck className="w-2.5 h-2.5" />}
                      <span>{isApproved ? 'Approved' : 'Reference Only'}</span>
                    </span>
                  </div>
                </div>

                {/* Prices: ₹/g and ₹/10g */}
                <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-[#E5C99B]/12">
                  <div className="p-2.5 rounded-xl bg-[#0D0315]/80 border border-[#E5C99B]/10">
                    <div className="text-[10px] uppercase tracking-wider text-[#F6F1E8]/50">
                      Per Gram
                    </div>
                    <div className="font-cinzel text-base sm:text-lg font-semibold text-[#E5C99B] mt-0.5">
                      {formatInr(slot.perGram)}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#0D0315]/80 border border-[#E5C99B]/10">
                    <div className="text-[10px] uppercase tracking-wider text-[#F6F1E8]/50">
                      Per 10 Grams
                    </div>
                    <div className="font-cinzel text-base sm:text-lg font-semibold text-[#F6F1E8] mt-0.5">
                      {formatInr(slot.per10Grams)}
                    </div>
                  </div>
                </div>

                {/* Comparison line when manually overridden or approved + Actions */}
                <div className="space-y-2 pt-1 text-[11px]">
                  {(isManual || isApproved) && hasApiRef && (
                    <div className="text-[#F6F1E8]/55 flex items-center justify-between gap-2">
                      <span>Latest IBJA Ref:</span>
                      <span className="font-mono text-[#E5C99B]/85">
                        {formatInr(slot.apiReference.perGram)}/g · {formatInr(slot.apiReference.per10Grams)}/10g
                      </span>
                    </div>
                  )}

                  {slot.overrideNote && (
                    <div className="text-[10px] text-[#E5C99B]/80 italic truncate" title={slot.overrideNote}>
                      Note: {slot.overrideNote}
                    </div>
                  )}

                  <div className="flex items-center gap-2 pt-1">
                    {!isApproved && hasApiRef && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleApproveOrRevert(slot.key, 'approve_api')}
                        className="flex-1 py-1.5 px-2.5 rounded-lg bg-[#E5C99B]/12 hover:bg-[#E5C99B] border border-[#E5C99B]/35 text-[10px] font-bold uppercase tracking-wider text-[#E5C99B] hover:text-[#120719] transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {isBusy ? 'Saving...' : 'Approve IBJA Rate'}
                      </button>
                    )}

                    {isManual && hasApiRef && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleApproveOrRevert(slot.key, 'revert_reference')}
                        className="flex-1 py-1.5 px-2.5 rounded-lg bg-[#1A0A26] hover:bg-[#240E35] border border-[#E5C99B]/25 text-[10px] font-semibold uppercase tracking-wider text-[#F6F1E8]/75 hover:text-[#E5C99B] transition-colors inline-flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Use IBJA Ref</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Rate History & Audit Log Panel */}
      {historyOpen && (
        <div className="border-t border-[#E5C99B]/15 bg-[#12061B]/60 p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-cinzel text-sm sm:text-base font-semibold text-[#F6F1E8]">
                Rate Audit Log &amp; IBJA Historical Rates
              </h3>
              <p className="text-xs text-[#F6F1E8]/55">
                Tracks imported IBJA snapshots, manual overrides, approvals, previous/new values, and admin users.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Select metal history"
                value={`${historyFilter.metal}:${historyFilter.purity}`}
                onChange={(e) => {
                  const [metal, purity] = e.target.value.split(':');
                  const next = { ...historyFilter, metal, purity };
                  setHistoryFilter(next);
                  loadHistory(next);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#160822] border border-[#E5C99B]/25 text-xs text-[#F6F1E8] focus:outline-none focus:border-[#E5C99B]"
              >
                <option value="gold:999">Gold 24K (999)</option>
                <option value="gold:916">Gold 22K (916)</option>
                <option value="gold:750">Gold 18K (750)</option>
                <option value="platinum:999">Platinum (999)</option>
              </select>

              <select
                aria-label="Select history days"
                value={historyFilter.days}
                onChange={(e) => {
                  const next = { ...historyFilter, days: Number(e.target.value) };
                  setHistoryFilter(next);
                  loadHistory(next);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#160822] border border-[#E5C99B]/25 text-xs text-[#F6F1E8] focus:outline-none focus:border-[#E5C99B]"
              >
                <option value={7}>Last 7 Days</option>
                <option value={30}>Last 30 Days</option>
                <option value={90}>Last 90 Days</option>
              </select>
            </div>
          </div>

          {historyLoading ? (
            <div className="py-6 flex items-center justify-center gap-2 text-xs text-[#E5C99B]">
              <LoadingSpinner size={16} />
              <span>Loading history...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Audit & Imported History */}
              <div className="rounded-xl bg-[#160822] border border-[#E5C99B]/15 p-4 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#E5C99B]">
                  ERP Audit &amp; Import History
                </div>
                {auditEntries.length === 0 ? (
                  <p className="text-xs text-[#F6F1E8]/55">No rate history recorded yet.</p>
                ) : (
                  <div className="max-h-64 overflow-y-auto space-y-2.5 pr-1">
                    {auditEntries.slice(0, 20).map((entry) => (
                      <div
                        key={entry.id}
                        className="p-3 rounded-lg bg-[#0D0315]/80 border border-[#E5C99B]/10 text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#F6F1E8]">
                            {entry.eventType === 'manual_override'
                              ? `Manual Override · ${entry.label}`
                              : entry.eventType === 'rate_approved'
                                ? `Approved IBJA Rate · ${entry.label}`
                                : entry.eventType === 'reverted_to_reference'
                                  ? `Reverted to Reference · ${entry.label}`
                                  : 'IBJA Reference Import'}
                          </span>
                          <span className="text-[10px] font-mono text-[#E5C99B]/75">
                            {formatTimestamp(entry.timestamp)}
                          </span>
                        </div>

                        {entry.previousValues || entry.newValues ? (
                          <div className="text-[11px] text-[#F6F1E8]/70">
                            {entry.previousValues?.per10Grams
                              ? `${formatInr(entry.previousValues.per10Grams)}/10g → `
                              : 'Initial → '}
                            <span className="text-[#E5C99B] font-medium">
                              {formatInr(entry.newValues?.per10Grams)}/10g ({formatInr(entry.newValues?.perGram)}/g)
                            </span>
                          </div>
                        ) : (
                          <div className="text-[11px] text-[#F6F1E8]/65">
                            24K: {formatInr(entry.ratesSnapshot?.gold_24k?.per10Grams)} · 22K:{' '}
                            {formatInr(entry.ratesSnapshot?.gold_22k?.per10Grams)} · 18K:{' '}
                            {formatInr(entry.ratesSnapshot?.gold_18k?.per10Grams)}
                          </div>
                        )}

                        <div className="text-[10px] text-[#F6F1E8]/50 flex items-center justify-between gap-2">
                          <span>By: {entry.changedBy || entry.triggeredBy || 'System'}</span>
                          <span>Source: {entry.source || 'IBJA'}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Upstream IBJA Historical API Trend */}
              <div className="rounded-xl bg-[#160822] border border-[#E5C99B]/15 p-4 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#E5C99B]">
                  IBJA Historical Benchmark ({historyFilter.metal.toUpperCase()} {historyFilter.purity})
                </div>
                {ibjaHistoryError ? (
                  <p className="text-xs text-amber-200/85">{ibjaHistoryError}</p>
                ) : Array.isArray(ibjaHistory?.data?.history || ibjaHistory?.data?.rates || ibjaHistory?.data) ? (
                  <div className="max-h-64 overflow-y-auto space-y-1.5 pr-1">
                    {(ibjaHistory.data.history || ibjaHistory.data.rates || ibjaHistory.data)
                      .slice(0, 20)
                      .map((row, idx) => (
                        <div
                          key={row.date || row.timestamp || idx}
                          className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#0D0315]/80 border border-[#E5C99B]/10 text-xs"
                        >
                          <span className="font-mono text-[#F6F1E8]/75">
                            {row.date || formatTimestamp(row.timestamp)}
                          </span>
                          <span className="font-semibold text-[#E5C99B]">
                            {formatInr(row.per_10g ?? row.per10g ?? row.price ?? row.rate)} / 10g
                          </span>
                        </div>
                      ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#F6F1E8]/55">
                    Historical benchmark data will appear here when available from IBJA.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Manual Override Modal */}
      {overrideModal.open && overrideModal.slot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={closeOverrideModal}
        >
          <div
            className="w-full max-w-md bg-[#160822] border border-[#E5C99B]/25 rounded-2xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="override-rate-modal-title"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <h2
                  id="override-rate-modal-title"
                  className="font-cinzel text-lg font-semibold text-[#F6F1E8]"
                >
                  Override Rate · {overrideModal.slot.label}
                </h2>
                <p className="text-xs text-[#F6F1E8]/55 mt-0.5">
                  Manual overrides are logged in the audit trail and will not be overwritten by API refreshes.
                </p>
              </div>
              <button
                type="button"
                onClick={closeOverrideModal}
                aria-label="Close modal"
                className="p-1 text-[#F6F1E8]/50 hover:text-[#F6F1E8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {overrideModal.error && (
              <div
                role="alert"
                className="mb-4 px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-400/30 text-xs text-rose-200"
              >
                {overrideModal.error}
              </div>
            )}

            <form onSubmit={handleSaveOverride} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="override-per-gram"
                    className="block text-[11px] uppercase tracking-[0.16em] text-[#E5C99B]/90 font-semibold mb-1.5"
                  >
                    Rate (₹ / gram)
                  </label>
                  <input
                    id="override-per-gram"
                    type="number"
                    min="1"
                    step="0.01"
                    value={overrideModal.perGram}
                    onChange={(e) => handlePerGramChange(e.target.value)}
                    placeholder="e.g. 9250"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0315] border border-[#E5C99B]/25 focus:border-[#E5C99B] text-sm text-[#F6F1E8] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="override-per-10g"
                    className="block text-[11px] uppercase tracking-[0.16em] text-[#E5C99B]/90 font-semibold mb-1.5"
                  >
                    Rate (₹ / 10 grams)
                  </label>
                  <input
                    id="override-per-10g"
                    type="number"
                    min="1"
                    step="0.01"
                    value={overrideModal.per10Grams}
                    onChange={(e) => handlePer10gChange(e.target.value)}
                    placeholder="e.g. 92500"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0315] border border-[#E5C99B]/25 focus:border-[#E5C99B] text-sm text-[#F6F1E8] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="override-note"
                  className="block text-[11px] uppercase tracking-[0.16em] text-[#E5C99B]/90 font-semibold mb-1.5"
                >
                  Approval / Audit Note (Optional)
                </label>
                <input
                  id="override-note"
                  type="text"
                  maxLength={240}
                  value={overrideModal.note}
                  onChange={(e) =>
                    setOverrideModal((prev) => ({ ...prev, note: e.target.value }))
                  }
                  placeholder="Reason for manual override"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0315] border border-[#E5C99B]/25 focus:border-[#E5C99B] text-sm text-[#F6F1E8] placeholder-[#F6F1E8]/35 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeOverrideModal}
                  disabled={overrideModal.saving}
                  className="px-4 py-2.5 rounded-xl border border-[#E5C99B]/25 text-xs font-semibold text-[#F6F1E8]/80 hover:text-[#F6F1E8] hover:bg-[#1E0B2D] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={overrideModal.saving}
                  className="px-5 py-2.5 rounded-xl bg-[#E5C99B] hover:bg-[#F2DFBE] disabled:opacity-60 text-[#120719] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
                >
                  {overrideModal.saving && <LoadingSpinner size={14} />}
                  <span>Approve Override</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
