import LoadingSpinner from '../LoadingSpinner';
import React, { useState, useEffect, useCallback } from 'react';
import {
  TrendingUp,
  RefreshCw,
  Save,
  Radio,
  Sliders,
  AlertTriangle,
} from 'lucide-react';
import { apiRequest } from '../../utils/adminApi';

const BULLION_SYNC_CHANNEL = 'razo-bullion-sync';
const BULLION_SYNC_KEY = 'razo_bullion_sync_ts';

function broadcastBullionUpdate() {
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel(BULLION_SYNC_CHANNEL);
      ch.postMessage({ type: 'bullion-updated', timestamp: Date.now() });
      ch.close();
    }
    localStorage.setItem(BULLION_SYNC_KEY, String(Date.now()));
  } catch {
    // Ignore storage/channel restrictions
  }
}

export default function AdminBullionPage({ onNotify }) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [syncingMarket, setSyncingMarket] = useState(false);

  const [mode, setMode] = useState('auto');
  const [adjustmentPct, setAdjustmentPct] = useState(0);
  const [rates, setRates] = useState([]);
  const [meta, setMeta] = useState({
    source: 'baseline',
    lastFetchedAt: null,
    updatedAt: null,
    spotSnapshot: null,
    stale: false,
    fetchError: null,
  });

  const applyServerPayload = useCallback((data) => {
    if (!data) return;
    setMode(data.mode === 'manual' ? 'manual' : 'auto');
    setAdjustmentPct(Number(data.adjustmentPct ?? 0));
    setRates(Array.isArray(data.rates) ? data.rates : []);
    setMeta({
      source: data.source || 'baseline',
      lastFetchedAt: data.lastFetchedAt || null,
      updatedAt: data.updatedAt || null,
      spotSnapshot: data.spotSnapshot || null,
      stale: Boolean(data.stale),
      fetchError: data.fetchError || null,
    });
  }, []);

  const loadRates = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiRequest('api/bullion-rates');
      applyServerPayload(data);
    } catch (err) {
      onNotify?.(err.message || 'Failed to load bullion rates.', 'error');
    } finally {
      setLoading(false);
    }
  }, [applyServerPayload, onNotify]);

  useEffect(() => {
    loadRates();
  }, [loadRates]);

  const handleSyncMarketNow = async () => {
    setSyncingMarket(true);
    try {
      const data = await apiRequest('api/bullion-rates/refresh', { method: 'POST' });
      applyServerPayload(data);
      broadcastBullionUpdate();
      if (data.stale) {
        onNotify?.(data.fetchError || 'Market feed unreachable; kept cached rates.', 'error');
      } else {
        onNotify?.('Synced latest gold & platinum rates from market feed.');
      }
    } catch (err) {
      onNotify?.(err.message || 'Market sync failed.', 'error');
    } finally {
      setSyncingMarket(false);
    }
  };

  const handleRateFieldChange = (id, field, value) => {
    setRates((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        mode,
        adjustmentPct: Number(adjustmentPct) || 0,
        ...(mode === 'manual'
          ? {
              rates: rates.map((r) => ({
                id: r.id,
                price: Number(r.price),
                change: r.change,
              })),
            }
          : {}),
      };
      const data = await apiRequest('api/bullion-rates', {
        method: 'PUT',
        body: payload,
      });
      applyServerPayload(data);
      broadcastBullionUpdate();
      onNotify?.(
        mode === 'manual'
          ? 'Manual atelier bullion rates saved.'
          : 'Auto market bullion settings saved & synced.'
      );
    } catch (err) {
      onNotify?.(err.message || 'Failed to save bullion settings.', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-[#160822] border border-[#E5C99B]/20 rounded-2xl p-12 flex flex-col items-center justify-center gap-3 text-[#E5C99B]">
        <LoadingSpinner size={24} />
        <span className="text-xs uppercase tracking-[0.2em]">Loading Bullion Desk...</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Mode & Market Sync Card */}
      <section className="bg-[#160822] border border-[#E5C99B]/20 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5C99B]/15 pb-4">
          <div>
            <h2 className="font-cinzel text-base sm:text-lg font-semibold text-[#F6F1E8]">
              Rate Source Mode
            </h2>
            <p className="text-xs text-[#F6F1E8]/60 mt-0.5">
              Choose automatic live market conversion (per 1 Pavan / 8g) or manual atelier board override
            </p>
          </div>

          <button
            type="button"
            onClick={handleSyncMarketNow}
            disabled={syncingMarket}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#1A0A26] hover:bg-[#240E35] border border-[#E5C99B]/35 text-xs font-semibold text-[#E5C99B] transition-colors cursor-pointer disabled:opacity-50 shrink-0"
          >
            {syncingMarket ? <LoadingSpinner size={14} /> : <RefreshCw className="w-3.5 h-3.5 " />}
            <span>{syncingMarket ? 'Syncing...' : 'Sync Live Market Now'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setMode('auto')}
            className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
              mode === 'auto'
                ? 'bg-[#E5C99B]/10 border-[#E5C99B]/60 shadow-[0_0_24px_rgba(229,201,155,0.12)]'
                : 'bg-[#12061B]/60 border-[#E5C99B]/15 hover:border-[#E5C99B]/35'
            }`}
          >
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#F6F1E8]">
              <Radio className={`w-4 h-4 ${mode === 'auto' ? 'text-emerald-400' : 'text-[#F6F1E8]/50'}`} />
              <span>Automatic Market Sync</span>
            </div>
            <p className="text-xs text-[#F6F1E8]/60 mt-1.5 leading-relaxed">
              Fetches live XAU/XPT spot + USD/INR rates every 10 minutes and computes 24K, 22K, 18K &amp; Platinum 950 per pavan (8g).
            </p>
          </button>

          <button
            type="button"
            onClick={() => setMode('manual')}
            className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
              mode === 'manual'
                ? 'bg-[#E5C99B]/10 border-[#E5C99B]/60 shadow-[0_0_24px_rgba(229,201,155,0.12)]'
                : 'bg-[#12061B]/60 border-[#E5C99B]/15 hover:border-[#E5C99B]/35'
            }`}
          >
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#F6F1E8]">
              <Sliders className={`w-4 h-4 ${mode === 'manual' ? 'text-[#E5C99B]' : 'text-[#F6F1E8]/50'}`} />
              <span>Manual Atelier Override</span>
            </div>
            <p className="text-xs text-[#F6F1E8]/60 mt-1.5 leading-relaxed">
              Set exact local Kerala board rates per pavan manually. Automatic market overwrites are paused until you switch back.
            </p>
          </button>
        </div>

        {mode === 'auto' && (
          <div className="pt-2 flex flex-col sm:flex-row sm:items-end justify-between gap-4 bg-[#12061B]/70 border border-[#E5C99B]/15 rounded-xl p-4">
            <div className="space-y-1">
              <label
                htmlFor="bullion-adjustment-pct"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E5C99B]"
              >
                Local Duty / Market Premium Adjustment (%)
              </label>
              <p className="text-xs text-[#F6F1E8]/55">
                Optional percentage added to raw international spot conversion (e.g. +6 for local retail parity, 0 for pure spot).
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <input
                id="bullion-adjustment-pct"
                type="number"
                step="0.1"
                min="-25"
                max="50"
                value={adjustmentPct}
                onChange={(e) => setAdjustmentPct(e.target.value)}
                className="w-28 px-3 py-2 rounded-xl bg-[#1A0A26] border border-[#E5C99B]/30 text-sm text-[#F6F1E8] text-right focus:outline-none focus:border-[#E5C99B]"
              />
              <span className="text-xs text-[#F6F1E8]/60 font-semibold">%</span>
            </div>
          </div>
        )}

        {(meta.stale || meta.spotSnapshot) && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#F6F1E8]/60 pt-1">
            {meta.spotSnapshot ? (
              <span>
                Last Spot Snapshot: XAU ${meta.spotSnapshot.goldUsdPerOz}/oz · XPT ${meta.spotSnapshot.ptUsdPerOz}/oz · USD/INR ₹{meta.spotSnapshot.usdToInr}
                {meta.lastFetchedAt ? ` (${new Date(meta.lastFetchedAt).toLocaleString()})` : ''}
              </span>
            ) : (
              <span>Source: {meta.source}</span>
            )}
            {meta.stale && (
              <span className="inline-flex items-center gap-1 text-amber-300">
                <AlertTriangle className="w-3.5 h-3.5" />
                {meta.fetchError || 'Using cached rates'}
              </span>
            )}
          </div>
        )}
      </section>

      {/* Rates Table */}
      <section className="bg-[#160822] border border-[#E5C99B]/20 rounded-2xl overflow-hidden shadow-xl">
        <div className="px-5 sm:px-6 py-4 border-b border-[#E5C99B]/15 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <TrendingUp className="w-4 h-4 text-[#E5C99B]" />
            <h2 className="font-cinzel text-base sm:text-lg font-semibold text-[#F6F1E8]">
              Bullion Board Rates (Per 1 Pavan / 8g)
            </h2>
          </div>
          <span className="text-[11px] uppercase tracking-[0.15em] text-[#E5C99B]/80">
            {mode === 'manual' ? 'Editable' : 'Auto-Calculated'}
          </span>
        </div>

        <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {rates.map((item) => (
            <div
              key={item.id}
              className={`p-4 rounded-xl border ${
                item.featured
                  ? 'bg-[#E5C99B]/[0.07] border-[#E5C99B]/40'
                  : 'bg-[#12061B]/60 border-[#E5C99B]/15'
              } space-y-3`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-[#F6F1E8]">{item.karat}</div>
                  <div className="text-xs text-[#F6F1E8]/55">{item.purity} • Per 1 Pavan (8g)</div>
                </div>
                {item.featured && (
                  <span className="px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold bg-[#E5C99B]/20 text-[#E5C99B] rounded-full">
                    Ticker Featured
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor={'bullion-price-' + item.id} className="block text-[10px] uppercase tracking-[0.15em] text-[#F6F1E8]/55 mb-1">
                    Price (₹ / pavan)
                  </label>
                  <input id={'bullion-price-' + item.id}
                    type="number"
                    min="1"
                    step="1"
                    disabled={mode !== 'manual'}
                    value={item.price}
                    onChange={(e) => handleRateFieldChange(item.id, 'price', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#1A0A26] border border-[#E5C99B]/25 text-sm font-semibold text-[#E5C99B] disabled:opacity-65 focus:outline-none focus:border-[#E5C99B]"
                  />
                </div>
                <div>
                  <label htmlFor={'bullion-change-' + item.id} className="block text-[10px] uppercase tracking-[0.15em] text-[#F6F1E8]/55 mb-1">
                    Daily Change
                  </label>
                  <input id={'bullion-change-' + item.id}
                    type="text"
                    disabled={mode !== 'manual'}
                    value={item.change}
                    onChange={(e) => handleRateFieldChange(item.id, 'change', e.target.value)}
                    placeholder="+0.38%"
                    className="w-full px-3 py-2 rounded-lg bg-[#1A0A26] border border-[#E5C99B]/25 text-sm text-[#F6F1E8] disabled:opacity-65 focus:outline-none focus:border-[#E5C99B]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="px-5 sm:px-6 py-4 bg-[#12061B]/70 border-t border-[#E5C99B]/15 flex items-center justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E5C99B] hover:bg-[#F2DFBE] text-[#120719] text-xs font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer disabled:opacity-50"
          >
            {saving ? <LoadingSpinner size={16} /> : <Save className="w-4 h-4" />}
            <span>{saving ? 'Saving...' : 'Save Bullion Settings'}</span>
          </button>
        </div>
      </section>
    </form>
  );
}
