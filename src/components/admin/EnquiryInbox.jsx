import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Archive,
  ArchiveRestore,
  ArrowRight,
  Calendar,
  CalendarCheck,
  Check,
  ChevronRight,
  Copy,
  RefreshCw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import LoadingSpinner from '../LoadingSpinner';
import { apiRequest } from '../../utils/adminApi';

const endpoint = 'api/admin/enquiries';

const TYPE_OPTIONS = [
  { id: 'all', label: 'All Enquiries' },
  { id: 'enquiry', label: 'Private Viewings' },
  { id: 'bespoke', label: 'Custom Design' },
  { id: 'archived', label: 'Archived' },
];

const kind = (row) => (row.type === 'bespoke' ? 'Custom Design' : 'Private Viewing');

const timestamp = (row) =>
  new Date(row.createdAt).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

const formatDateChip = (dateStr) => {
  if (!dateStr) return 'All Dates';
  const parsed = new Date(`${dateStr}T00:00:00+05:30`);
  if (Number.isNaN(parsed.valueOf())) return dateStr;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const mailLabel = {
  sent: 'Email sent',
  queued: 'Email queued',
  retrying: 'Email retry pending',
};

const mailBadgeClass = {
  sent: 'bg-emerald-500/10 border-emerald-400/30 text-emerald-300',
  queued: 'bg-amber-400/10 border-amber-400/30 text-amber-200',
  retrying: 'bg-rose-500/10 border-rose-400/30 text-rose-300',
};

export default function EnquiryInbox({ onUnreadChange, onViewAll }) {
  const preview = Boolean(onViewAll);
  const [page, setPage] = useState(0);
  const [revision, setRevision] = useState(0);
  const [typeFilter, setTypeFilter] = useState('all');
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [inbox, setInbox] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [opening, setOpening] = useState(null);
  const [actionBusy, setActionBusy] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);
  const dialog = useRef(null);
  const dateInputRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(0);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setIsRefreshing(true);
      try {
        let query = preview ? '?view=new&include=summary' : `?page=${page}&include=summary`;
        if (!preview) {
          if (typeFilter !== 'all') query += `&type=${encodeURIComponent(typeFilter)}`;
          if (debouncedSearch) query += `&search=${encodeURIComponent(debouncedSearch)}`;
          if (dateFilter) query += `&date=${encodeURIComponent(dateFilter)}`;
        }
        const data = await apiRequest(endpoint + query, { signal: controller.signal });
        if (!controller.signal.aborted) {
          setInbox(data);
          onUnreadChange?.(data.unread);
          setError('');
        }
      } catch {
        if (!controller.signal.aborted) setError('Could not refresh enquiries.');
      } finally {
        if (!controller.signal.aborted) setIsRefreshing(false);
      }
    }
    load();
    const timer = setInterval(() => {
      if (!document.hidden) load();
    }, 30000);
    return () => {
      clearInterval(timer);
      controller.abort();
    };
  }, [page, revision, preview, typeFilter, debouncedSearch, dateFilter, onUnreadChange]);

  async function open(row) {
    setOpening(row._id);
    try {
      const item = await apiRequest(`${endpoint}/${row._id}/read`, { method: 'POST' });
      setSelected(item);
      setCopiedKey(null);
      setRevision((n) => n + 1);
    } catch {
      setError('Unable to open this enquiry. Please try again.');
    } finally {
      setOpening(null);
    }
  }

  async function handleModalAction(action) {
    if (!selected || actionBusy) return;
    setActionBusy(true);
    try {
      const updated = await apiRequest(`${endpoint}/${selected._id}/${action}`, { method: 'POST' });
      setSelected(updated);
      setRevision((n) => n + 1);
      dialog.current?.close();
    } catch {
      setError('Unable to update enquiry status. Please try again.');
    } finally {
      setActionBusy(false);
    }
  }

  async function copyField(label, value) {
    if (!value || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(String(value));
      setCopiedKey(label);
      setTimeout(() => setCopiedKey((curr) => (curr === label ? null : curr)), 1600);
    } catch {
      // Ignore clipboard permission errors
    }
  }

  useEffect(() => {
    if (selected && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
    }
  }, [selected]);

  const stats = inbox?.stats || {
    total: inbox?.total ?? 0,
    today: 0,
    unread: inbox?.unread ?? 0,
    privateViewings: 0,
    customBespoke: 0,
    archived: 0,
  };

  const detailDialog = (
    <dialog
      ref={dialog}
      aria-labelledby="enquiry-title"
      onClose={() => {
        setSelected(null);
        setCopiedKey(null);
      }}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
      className="m-auto w-[92vw] max-w-lg rounded-2xl bg-[#160822] text-[#F6F1E8] border border-[#E5C99B]/25 shadow-2xl p-0 overflow-hidden backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      {selected && (
        <div className="flex flex-col max-h-[85vh]">
          {/* Modal Header */}
          <div className="px-6 pt-5 pb-4 border-b border-[#E5C99B]/15 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3
                id="enquiry-title"
                className="font-cinzel text-lg sm:text-xl font-semibold uppercase tracking-[0.04em] text-[#E5C99B]"
              >
                {kind(selected)}
              </h3>
              <p className="text-xs text-[#F6F1E8]/60 mt-1">
                {timestamp(selected)} &middot; {mailLabel[selected.mailStatus] || 'Email queued'}
              </p>
            </div>
            <button
              type="button"
              aria-label="Close enquiry"
              onClick={() => dialog.current?.close()}
              className="p-1.5 rounded-lg text-[#F6F1E8]/60 hover:text-[#E5C99B] hover:bg-[#1E0B2D] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 space-y-3 overflow-y-auto">
            {Object.entries(selected.details || {}).map(([label, value]) => {
              const isCopyable = label === 'Email' || label === 'Phone';
              const isLongText = label === 'Message' || label === 'Notes';
              const isCopied = copiedKey === label;

              if (isLongText) {
                return (
                  <div
                    key={label}
                    className="rounded-xl bg-[#12061B] border border-[#E5C99B]/15 px-4 py-3 space-y-2"
                  >
                    <div className="text-[11px] font-medium text-[#F6F1E8]/55">{label}</div>
                    <div className="rounded-lg bg-[#0D0315] border border-[#E5C99B]/10 p-3 text-sm text-[#F6F1E8]/90 whitespace-pre-wrap break-words min-h-[72px]">
                      {value}
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={label}
                  className="rounded-xl bg-[#12061B] border border-[#E5C99B]/15 px-4 py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-medium text-[#F6F1E8]/55">{label}</div>
                    <div className="text-sm font-semibold text-[#F6F1E8] mt-0.5 break-words">
                      {value}
                    </div>
                  </div>
                  {isCopyable && (
                    <button
                      type="button"
                      onClick={() => copyField(label, value)}
                      title={`Copy ${label}`}
                      aria-label={`Copy ${label}`}
                      className="p-2 rounded-lg bg-[#160822] border border-[#E5C99B]/20 hover:border-[#E5C99B]/60 text-[#F6F1E8]/70 hover:text-[#E5C99B] transition-colors cursor-pointer shrink-0"
                    >
                      {isCopied ? (
                        <Check className="w-4 h-4 text-emerald-300" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Modal Footer */}
          <div className="px-6 py-4 border-t border-[#E5C99B]/15 bg-[#12061B]/70 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              disabled={actionBusy}
              onClick={() => handleModalAction(selected.archivedAt ? 'unarchive' : 'archive')}
              className="px-3.5 py-2 rounded-xl border border-[#E5C99B]/20 hover:border-[#E5C99B]/50 text-xs font-medium text-[#F6F1E8]/75 hover:text-[#E5C99B] inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
            >
              {selected.archivedAt ? (
                <>
                  <ArchiveRestore className="w-3.5 h-3.5" />
                  <span>Unarchive</span>
                </>
              ) : (
                <>
                  <Archive className="w-3.5 h-3.5" />
                  <span>Archive</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2.5 ml-auto">
              <button
                type="button"
                disabled={actionBusy}
                onClick={() => handleModalAction('unread')}
                className="px-4 py-2 rounded-xl border border-[#E5C99B]/35 hover:bg-[#E5C99B]/10 text-xs font-semibold text-[#E5C99B] transition-colors cursor-pointer disabled:opacity-50"
              >
                Mark as Unread
              </button>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="px-5 py-2 rounded-xl bg-[#E5C99B] hover:bg-[#F2DFBE] text-[#120719] text-xs font-bold transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );

  const renderEnquiriesTable = (rows) => (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-y border-[#E5C99B]/15 text-[11px] uppercase tracking-[0.15em] text-[#F6F1E8]/55 bg-[#12061B]/75">
            <th className="py-3.5 px-5 font-semibold">Type</th>
            <th className="py-3.5 px-4 font-semibold">Requester</th>
            <th className="py-3.5 px-4 font-semibold">Date &amp; Time</th>
            <th className="py-3.5 px-4 font-semibold">Status</th>
            <th className="py-3.5 px-4 font-semibold hidden md:table-cell">Message</th>
            <th className="py-3.5 px-5 font-semibold text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E5C99B]/10 text-sm">
          {rows.map((row) => {
            const messagePreview = row.details?.Message || row.details?.Notes || '—';
            const isBespoke = row.type === 'bespoke';
            return (
              <tr
                key={row._id}
                onClick={() => !opening && open(row)}
                className="hover:bg-[#1C0A2B]/60 transition-colors cursor-pointer"
              >
                <td className="py-4 px-5 whitespace-nowrap">
                  <div className="inline-flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#0D0315] border border-[#E5C99B]/25 flex items-center justify-center text-[#E5C99B] shrink-0">
                      {isBespoke ? (
                        <Sparkles className="w-3.5 h-3.5" />
                      ) : (
                        <CalendarCheck className="w-3.5 h-3.5" />
                      )}
                    </span>
                    <span className="font-medium text-[#F6F1E8]">{kind(row)}</span>
                    {!row.readAt && (
                      <span
                        title="Unread"
                        className="w-2 h-2 rounded-full bg-[#E5C99B] shrink-0"
                      />
                    )}
                  </div>
                </td>

                <td className="py-4 px-4">
                  <div className="font-semibold text-[#F6F1E8] leading-snug">
                    {row.details?.Name || '—'}
                  </div>
                  {row.details?.Email && (
                    <div className="text-xs text-[#F6F1E8]/60 mt-0.5 truncate max-w-[220px]">
                      {row.details.Email}
                    </div>
                  )}
                  {row.details?.Phone && (
                    <div className="text-xs text-[#F6F1E8]/50 mt-0.5">
                      {row.details.Phone}
                    </div>
                  )}
                </td>

                <td className="py-4 px-4 text-xs sm:text-sm text-[#F6F1E8]/85 whitespace-nowrap">
                  {timestamp(row)}
                </td>

                <td className="py-4 px-4 whitespace-nowrap">
                  <div className="inline-flex items-center gap-1.5 flex-wrap">
                    <span
                      className={`px-2.5 py-1 rounded-full border text-[11px] font-medium ${
                        mailBadgeClass[row.mailStatus] ||
                        'bg-[#0D0315] border-[#E5C99B]/20 text-[#F6F1E8]/75'
                      }`}
                    >
                      {mailLabel[row.mailStatus] || 'Email queued'}
                    </span>
                    {!row.readAt && (
                      <span className="px-2 py-0.5 rounded-full bg-[#E5C99B] text-[#120719] text-[10px] font-bold uppercase tracking-wider">
                        New
                      </span>
                    )}
                  </div>
                </td>

                <td className="py-4 px-4 hidden md:table-cell">
                  <div className="text-xs sm:text-sm text-[#F6F1E8]/75 truncate max-w-[220px]">
                    {messagePreview}
                  </div>
                </td>

                <td className="py-4 px-5 text-right whitespace-nowrap">
                  <button
                    type="button"
                    disabled={!!opening}
                    onClick={(e) => {
                      e.stopPropagation();
                      open(row);
                    }}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#0D0315] border border-[#E5C99B]/25 hover:border-[#E5C99B] text-xs font-semibold text-[#E5C99B] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {opening === row._id ? (
                      <LoadingSpinner size={14} />
                    ) : (
                      <>
                        <span>Read</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  // Dashboard Preview Card ("New Enquiries")
  if (preview) {
    return (
      <section className="rounded-2xl border border-[#E5C99B]/20 bg-[#160822] text-[#F6F1E8] overflow-hidden shadow-xl">
        <div className="px-5 sm:px-6 py-4 border-b border-[#E5C99B]/15 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-cinzel text-base sm:text-lg font-semibold text-[#F6F1E8]">
              New Enquiries{' '}
              {inbox && (
                <span className="text-xs font-sans font-semibold text-[#E5C99B] ml-1">
                  ({inbox.unread ?? 0} NEW)
                </span>
              )}
            </h2>
            <p className="text-xs text-[#F6F1E8]/55">Five latest unread requests</p>
          </div>
          {!error && (
            <button
              type="button"
              className="text-xs font-semibold text-[#E5C99B] hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0"
              onClick={onViewAll}
            >
              <span>View All Enquiries</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {error && (
          <p role="alert" className="px-5 sm:px-6 pt-4 text-rose-300 text-sm">
            {error}
          </p>
        )}

        {!inbox && !error ? (
          <div className="p-8 flex justify-center">
            <LoadingSpinner />
          </div>
        ) : inbox?.rows.length === 0 ? (
          <div className="px-6 py-10 text-center text-sm text-[#F6F1E8]/60">
            No new enquiries.
          </div>
        ) : (
          renderEnquiriesTable(inbox?.rows || [])
        )}

        {detailDialog}
      </section>
    );
  }

  // Full Enquiries Management View
  const totalPages = Math.max(1, Math.ceil((inbox?.total || 0) / 10));
  const hasFilters = typeFilter !== 'all' || Boolean(debouncedSearch) || Boolean(dateFilter);

  return (
    <div className="space-y-6">
      {/* Top 4 KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <div className="bg-[#160822] border border-[#E5C99B]/20 rounded-2xl p-5 flex flex-col justify-between gap-2 shadow-lg">
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#F6F1E8]/55 font-semibold">
            Total Enquiries
          </span>
          <div className="font-cinzel text-3xl font-semibold text-[#F6F1E8]">
            {inbox ? stats.total : '—'}
          </div>
          <span className="text-xs text-[#F6F1E8]/55">+{stats.today} today</span>
        </div>

        <div className="bg-[#160822] border border-[#E5C99B]/20 rounded-2xl p-5 flex flex-col justify-between gap-2 shadow-lg">
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#F6F1E8]/55 font-semibold">
            New Enquiries
          </span>
          <div className="font-cinzel text-3xl font-semibold text-[#F6F1E8]">
            {inbox ? stats.unread : '—'}
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#F6F1E8]/60">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                stats.unread > 0 ? 'bg-[#E5C99B]' : 'bg-[#F6F1E8]/40'
              }`}
            />
            {stats.unread} unread
          </span>
        </div>

        <div className="bg-[#160822] border border-[#E5C99B]/20 rounded-2xl p-5 flex flex-col justify-between gap-2 shadow-lg">
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#F6F1E8]/55 font-semibold">
            Private Viewings
          </span>
          <div className="font-cinzel text-3xl font-semibold text-[#F6F1E8]">
            {inbox ? stats.privateViewings : '—'}
          </div>
          <span className="text-xs text-[#F6F1E8]/55">{stats.privateViewings} total</span>
        </div>

        <div className="bg-[#160822] border border-[#E5C99B]/20 rounded-2xl p-5 flex flex-col justify-between gap-2 shadow-lg">
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#F6F1E8]/55 font-semibold">
            Custom Bespoke
          </span>
          <div className="font-cinzel text-3xl font-semibold text-[#F6F1E8]">
            {inbox ? stats.customBespoke : '—'}
          </div>
          <span className="text-xs text-[#F6F1E8]/55">{stats.customBespoke} total</span>
        </div>
      </div>

      {/* SMTP Status Notice */}
      {inbox && !inbox.mailConfigured && (
        <div className="rounded-2xl border border-amber-400/25 bg-amber-400/10 px-4 py-3.5 flex items-center gap-3 text-xs text-amber-200 shadow-sm">
          <AlertCircle className="w-4 h-4 shrink-0 text-amber-300" />
          <span>
            Email notifications are queued until SMTP is configured on the server. You can read enquiries here.
          </span>
        </div>
      )}

      {/* Main Enquiries List Card */}
      <section className="rounded-2xl border border-[#E5C99B]/20 bg-[#160822] text-[#F6F1E8] overflow-hidden shadow-xl">
        {/* Card Header & Filters */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-cinzel text-base sm:text-lg font-semibold uppercase tracking-[0.04em] text-[#F6F1E8]">
              Enquiries{' '}
              {inbox && (
                <span className="text-xs font-sans font-semibold text-[#E5C99B] ml-1">
                  ({stats.unread} NEW)
                </span>
              )}
            </h2>

            <button
              type="button"
              onClick={() => setRevision((n) => n + 1)}
              className="px-4 py-2 rounded-xl bg-[#E5C99B] hover:bg-[#F2DFBE] text-[#120719] text-xs font-bold inline-flex items-center gap-2 shadow-[0_6px_20px_rgba(229,201,155,0.2)] transition-all cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>

          {/* Search, Type Tabs & Date Filter */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative w-full xl:max-w-xs">
              <Search className="w-4 h-4 text-[#E5C99B]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search enquiries..."
                aria-label="Search enquiries"
                className="w-full pl-10 pr-8 py-2 rounded-xl bg-[#0D0315] border border-[#E5C99B]/20 focus:border-[#E5C99B] text-xs sm:text-sm text-[#F6F1E8] placeholder-[#F6F1E8]/35 focus:outline-none"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => setSearchInput('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#F6F1E8]/50 hover:text-[#F6F1E8] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Type Tabs */}
              <div
                role="tablist"
                aria-label="Filter enquiries by type"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0D0315] border border-[#E5C99B]/20"
              >
                {TYPE_OPTIONS.map((tab) => {
                  const active = typeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setTypeFilter(tab.id);
                        setPage(0);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#E5C99B] text-[#120719] font-semibold'
                          : 'text-[#F6F1E8]/70 hover:text-[#E5C99B]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Date Filter */}
              <div className="relative inline-flex items-center rounded-xl bg-[#0D0315] border border-[#E5C99B]/20 hover:border-[#E5C99B]/45 transition-colors">
                <button
                  type="button"
                  onClick={() => {
                    if (dateInputRef.current?.showPicker) {
                      dateInputRef.current.showPicker();
                    } else {
                      dateInputRef.current?.focus();
                      dateInputRef.current?.click();
                    }
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#F6F1E8]/85 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#E5C99B]" />
                  <span>{formatDateChip(dateFilter)}</span>
                </button>
                <input
                  ref={dateInputRef}
                  type="date"
                  value={dateFilter}
                  onChange={(e) => {
                    setDateFilter(e.target.value);
                    setPage(0);
                  }}
                  aria-label="Filter enquiries by date"
                  className="sr-only"
                />
                {dateFilter && (
                  <button
                    type="button"
                    onClick={() => {
                      setDateFilter('');
                      setPage(0);
                    }}
                    aria-label="Clear date filter"
                    className="pr-2.5 text-[#F6F1E8]/50 hover:text-[#E5C99B] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {error && (
            <p role="alert" className="text-rose-300 text-sm">
              {error}
            </p>
          )}
        </div>

        {/* Enquiries Table */}
        {!inbox && !error ? (
          <div className="p-10 flex justify-center">
            <LoadingSpinner />
          </div>
        ) : inbox?.rows.length === 0 ? (
          <div className="px-6 py-12 text-center border-t border-[#E5C99B]/15 space-y-3">
            <p className="text-sm text-[#F6F1E8]/60">
              {hasFilters ? 'No enquiries match your current filters.' : 'No enquiries yet.'}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setTypeFilter('all');
                  setSearchInput('');
                  setDebouncedSearch('');
                  setDateFilter('');
                  setPage(0);
                }}
                className="px-4 py-2 rounded-xl border border-[#E5C99B]/30 text-xs font-semibold text-[#E5C99B] hover:bg-[#1E0B2D] cursor-pointer"
              >
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          renderEnquiriesTable(inbox?.rows || [])
        )}

        {/* Pagination */}
        {inbox?.total > 10 && (
          <div className="px-5 sm:px-6 py-3.5 border-t border-[#E5C99B]/15 bg-[#12061B]/60 flex items-center justify-between text-xs text-[#E5C99B]">
            <button
              type="button"
              disabled={!page}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="px-3 py-1.5 rounded-lg border border-[#E5C99B]/25 hover:border-[#E5C99B] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="text-[#F6F1E8]/70">
              Page {page + 1} of {totalPages}
            </span>
            <button
              type="button"
              disabled={(page + 1) * 10 >= inbox.total}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1.5 rounded-lg border border-[#E5C99B]/25 hover:border-[#E5C99B] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </section>

      {detailDialog}
    </div>
  );
}
