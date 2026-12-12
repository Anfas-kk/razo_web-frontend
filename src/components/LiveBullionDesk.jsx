import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import {
  TrendingUp,
  TrendingDown,
  X,
  ShieldCheck,
  Clock,
  Sparkles,
  RefreshCw,
} from "lucide-react";
import { useScrollLock } from "../utils/scroll";
import { apiUrl } from "../utils/adminApi";

const FALLBACK_RATES = [
  {
    id: "24k",
    karat: "24K Pure Gold",
    purity: "999 Fineness",
    price: 101760,
    change: "+0.00%",
    isPositive: true,
    featured: false,
  },
  {
    id: "22k",
    karat: "22K Heritage Gold",
    purity: "916 BIS Hallmarked",
    price: 93280,
    change: "+0.00%",
    isPositive: true,
    featured: true,
  },
  {
    id: "18k",
    karat: "18K Diamond Setting",
    purity: "750 Hallmarked",
    price: 76320,
    change: "+0.00%",
    isPositive: true,
    featured: false,
  },
  {
    id: "pt950",
    karat: "Platinum 950",
    purity: "Pt 950 Certified",
    price: 34200,
    change: "+0.00%",
    isPositive: true,
    featured: false,
  },
];

const BULLION_SYNC_CHANNEL = "razo-bullion-sync";
const BULLION_SYNC_KEY = "razo_bullion_sync_ts";

export default function LiveBullionDesk() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rates, setRates] = useState(FALLBACK_RATES);
  const [meta, setMeta] = useState({
    mode: "auto",
    source: "baseline",
    lastFetchedAt: null,
    updatedAt: null,
  });
  const [isRefreshing, setIsRefreshing] = useState(false);

  useScrollLock(isModalOpen);

  const fetchRates = useCallback(async (forceRefresh = false) => {
    setIsRefreshing(true);
    try {
      const endpoint = forceRefresh
        ? "api/bullion-rates?refresh=1"
        : "api/bullion-rates";
      const res = await fetch(apiUrl(endpoint), {
        cache: "no-store",
        credentials: "include",
      });
      if (!res.ok) return;
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) return;
      const data = await res.json();
      if (data && Array.isArray(data.rates) && data.rates.length > 0) {
        setRates(data.rates);
        setMeta({
          mode: data.mode || "auto",
          source: data.source || "baseline",
          lastFetchedAt: data.lastFetchedAt || null,
          updatedAt: data.updatedAt || null,
        });
      }
    } catch {
      // Static build / offline fallback keeps last known rates
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchRates(false);

    const intervalId = setInterval(() => {
      fetchRates(false);
    }, 5 * 60 * 1000);

    let channel = null;
    if (typeof BroadcastChannel !== "undefined") {
      channel = new BroadcastChannel(BULLION_SYNC_CHANNEL);
      channel.onmessage = (event) => {
        if (event.data?.type === "bullion-updated") {
          fetchRates(false);
        }
      };
    }

    const handleStorage = (e) => {
      if (e.key === BULLION_SYNC_KEY) {
        fetchRates(false);
      }
    };

    const handleFocus = () => {
      fetchRates(false);
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener("focus", handleFocus);

    return () => {
      clearInterval(intervalId);
      if (channel) channel.close();
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("focus", handleFocus);
    };
  }, [fetchRates]);

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  const featuredRate =
    rates.find((r) => r.id === "22k") ||
    rates.find((r) => r.featured) ||
    rates[0];

  const timestampStr = meta.lastFetchedAt || meta.updatedAt;
  const formattedUpdated = timestampStr
    ? new Date(timestampStr).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  const modalContent =
    isModalOpen && typeof document !== "undefined"
      ? createPortal(
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
            onClick={() => setIsModalOpen(false)}
          >
            <div
              className="relative w-full max-w-lg bg-[#111318] border border-amber-500/20 rounded-2xl shadow-2xl overflow-hidden text-neutral-100"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Subtle Top Gold Accent Line */}
              <div className="h-1 w-full bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

              {/* Modal Header */}
              <div className="px-6 pt-6 pb-4 border-b border-white/10 flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] uppercase tracking-[0.22em] text-amber-400 font-semibold">
                      Razo Diamonds Bullion Desk
                    </span>
                  </div>
                  <h3 className="text-xl font-serif tracking-wide text-white">
                    Today&apos;s Standard Gold &amp; Platinum Rates
                  </h3>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {meta.mode === "auto" && (
                    <button
                      type="button"
                      onClick={() => fetchRates(true)}
                      disabled={isRefreshing}
                      className="p-2 rounded-full text-neutral-400 hover:text-amber-300 hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-50"
                      title="Refresh Live Market Rates"
                      aria-label="Refresh live market rates"
                    >
                      <RefreshCw
                        className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`}
                      />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Rates Grid */}
              <div className="p-6 space-y-3">
                {rates.map((item) => (
                  <div
                    key={item.karat}
                    className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                      item.featured
                        ? "bg-amber-500/[0.07] border-amber-400/40"
                        : "bg-white/[0.02] border-white/10 hover:border-white/20"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-white text-sm">
                          {item.karat}
                        </span>
                        {item.featured && (
                          <span className="px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold bg-amber-400/20 text-amber-300 rounded-full">
                            Most Traded
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-neutral-400 mt-0.5">
                        {item.purity} • Per 1 Pavan (8g)
                      </p>
                    </div>

                    <div className="text-right">
                      <div className="text-lg font-semibold text-amber-200 tracking-tight">
                        ₹{Number(item.price).toLocaleString("en-IN")}
                        <span className="text-xs font-normal text-neutral-400">
                          /pavan
                        </span>
                      </div>
                      <div
                        className={`inline-flex items-center gap-1 text-xs font-medium mt-0.5 ${
                          item.isPositive ? "text-emerald-400" : "text-rose-400"
                        }`}
                      >
                        {item.isPositive ? (
                          <TrendingUp className="w-3.5 h-3.5" />
                        ) : (
                          <TrendingDown className="w-3.5 h-3.5" />
                        )}
                        {item.change}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer Note */}
              <div className="px-6 py-4 bg-black/40 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-neutral-400">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400/80 shrink-0" />
                  <span>
                    {meta.mode === "manual"
                      ? "Atelier board rate"
                      : "Live market spot"}
                    {formattedUpdated ? ` · Updated ${formattedUpdated}` : ""} •
                    Excludes GST &amp; making charges
                  </span>
                </div>
                <div className="flex items-center gap-1 text-amber-300/90 shrink-0">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Zero-Deduction Gold Exchange</span>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      {/* TOP LIVE BULLION TICKER BAR */}
      <div className="hidden bg-[#0B0D10] border-b border-white/10 text-neutral-300 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          {/* Left: Live Bullion Desk Pill Button */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 hover:text-amber-300 transition-colors cursor-pointer group"
            aria-label="Open Live Bullion Desk Rates"
          >
            {/* Pulsing Live Dot */}
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>

            <span className="uppercase tracking-[0.18em] text-[10px] font-medium text-neutral-400 group-hover:text-neutral-200">
              Live Bullion Desk
            </span>

            <span className="text-white/20">|</span>

            <span className="font-medium text-amber-200 tracking-wide">
              22K: ₹{Number(featuredRate.price).toLocaleString("en-IN")}/pavan{" "}
              <span
                className={`${
                  featuredRate.isPositive ? "text-emerald-400" : "text-rose-400"
                } font-normal`}
              >
                ({featuredRate.change})
              </span>
            </span>

            <span className="hidden sm:inline-block text-[10px] text-neutral-500 underline underline-offset-4 group-hover:text-amber-300 ml-1">
              View All
            </span>
          </button>

          {/* Right: Certification & Service Badges */}
          <div className="hidden md:flex items-center gap-6 text-[10px] uppercase tracking-[0.16em] text-neutral-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400/80" />
              GIA &amp; IGI Certified Solitaires
            </span>
            <span className="text-white/15">•</span>
            <span>BIS 916 Hallmarked</span>
            <span className="text-white/15">•</span>
            <span>Insured Vault Delivery</span>
          </div>
        </div>
      </div>

      {modalContent}
    </>
  );
}
