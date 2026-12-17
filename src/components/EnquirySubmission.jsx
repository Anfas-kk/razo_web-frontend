import React, { useRef, useState } from 'react';
import { apiRequest } from '../utils/adminApi';

export function useEnquiry(type, formData, clearForm) {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const pending = useRef(false);

  function reset() {
    setSubmitted(false);
    setError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending.current) return;
    pending.current = true;
    setSending(true);
    setError('');
    try {
      const result = await apiRequest('api/enquiries', {
        method: 'POST', body: { ...formData, type },
      });
      if (!result?.ok) throw new Error();
      clearForm();
      setSubmitted(true);
    } catch (err) {
      setError([400, 429].includes(err.status) ? err.message :
        'We could not confirm your request. Please try again or contact the atelier directly.');
    } finally {
      pending.current = false;
      setSending(false);
    }
  }
  return { submitted, sending, error, reset, handleSubmit };
}

export function EnquiryReceipt({ onDone, bespoke }) {
  return (
    <div className="py-8 text-center space-y-4 text-[#F6F1E8]" role="status">
      <h3 className="font-editorial text-3xl text-[#E5C99B]">Thank you for your enquiry</h3>
      <p className="text-sm">We received your details. Our atelier will contact you to confirm your request.</p>
      <button type="button" className="rounded-full border border-[#E5C99B]/50 px-5 py-2 text-sm" onClick={onDone}>
        {bespoke ? 'Close' : 'Send another enquiry'}
      </button>
    </div>
  );
}
