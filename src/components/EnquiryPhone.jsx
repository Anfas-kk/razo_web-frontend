import React from 'react';

export default function EnquiryPhone({ value, onChange }) {
  return (
    <label className="block text-[11px] font-semibold text-[#E5C99B] uppercase tracking-[0.18em]">
      Phone number *
      <input type="tel" name="phone" autoComplete="tel" required maxLength={25}
        placeholder="Include your country code" value={value}
        onChange={event => onChange(event.target.value)}
        pattern={String.raw`\+?(?:[0-9][ .\-]?){6,14}[0-9]`}
        title="Enter 7 to 15 digits, optionally with spaces and a leading +"
        className="block mt-2 w-full px-4 py-3 rounded-xl bg-[#120719] border border-[#E5C99B]/25 text-sm font-normal tracking-normal text-[#F6F1E8] focus:border-[#E5C99B] focus:outline-none" />
    </label>
  );
}
