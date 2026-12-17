import React, { useEffect, useState } from 'react';
import { useCatalog } from '../../context/CatalogContext';
import { apiRequest } from '../../utils/adminApi';
import LoadingSpinner from '../LoadingSpinner';

const addressFields = {
  line1: 'Address line 1', line2: 'Address line 2', city: 'City',
  state: 'State', pincode: 'Postal code', country: 'Country',
};
const input = 'mt-2 block w-full rounded-lg border border-[#E5C99B]/25 bg-[#0D0417] px-3 py-2.5 text-sm text-[#F6F1E8] focus:outline-none focus:border-[#E5C99B]';
const endpoint = 'api/admin/website-contact';

export default function WebsiteContactSettings({ onNotify }) {
  const { applyCatalogUpdate } = useCatalog();
  const [contact, setContact] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setError('');
    apiRequest(endpoint, { signal: controller.signal, cache: 'no-store' })
      .then(setContact)
      .catch(err => { if (!controller.signal.aborted) setError(err.message); });
    return () => controller.abort();
  }, [retry]);

  async function save(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      const result = await apiRequest(endpoint, { method: 'PUT', body: contact });
      setContact(result.contact);
      applyCatalogUpdate(result.catalog);
      onNotify?.('Website contact details updated.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="bg-[#160822] border border-[#E5C99B]/20 rounded-2xl p-5 sm:p-6 space-y-4 text-[#E5C99B]">
      <h3 className="font-cinzel text-base font-semibold text-[#F6F1E8]">Website contact details</h3>
      <p className="text-xs text-[#F6F1E8]/70">Enquiries go to this email. Your admin sign-in stays the same.</p>
      {!contact && (error ? <button type="button" onClick={() => setRetry(n => n + 1)}>Retry</button> : <LoadingSpinner />)}
      {contact && (
        <form onSubmit={save}>
          <fieldset disabled={saving} className="grid sm:grid-cols-2 gap-4 text-xs">
            <label>Website email
              <input className={input} type="email" required maxLength={254} value={contact.email || ''}
                onChange={e => setContact({ ...contact, email: e.target.value })} />
            </label>
            <label>Phone and WhatsApp number
              <input className={input} type="tel" placeholder="+91 followed by 10 digits" maxLength={25}
                required={contact.phoneVisible} value={contact.phone || ''}
                onChange={e => setContact({ ...contact, phone: e.target.value })} />
            </label>
            <label className="sm:col-span-2 flex items-center gap-2 py-1">
              <input type="checkbox" className="accent-[#E5C99B]" checked={contact.phoneVisible}
                onChange={e => setContact({ ...contact, phoneVisible: e.target.checked })} />
              Show phone number and WhatsApp chat on the website
            </label>
            {Object.entries(addressFields).map(([key, title]) => (
              <label key={key}>{title}
                <input className={input} required maxLength={160} value={contact.address?.[key] || ''}
                  onChange={e => setContact({ ...contact, address: { ...contact.address, [key]: e.target.value } })} />
              </label>
            ))}
            <button className="sm:col-span-2 justify-self-start flex items-center gap-2 rounded-lg border border-[#E5C99B]/40 bg-[#E5C99B]/10 px-5 py-3 font-semibold hover:bg-[#E5C99B]/20" type="submit">
              {saving && <LoadingSpinner size={16} />} Save website details
            </button>
          </fieldset>
        </form>
      )}
      {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
    </section>
  );
}
