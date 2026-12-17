import React from "react";
import { useCatalog } from "../context/CatalogContext";

export default function EmailDraft({ fields, subject, onEdit }) {
  const { brandInfo } = useCatalog();
  const body = Object.entries(fields)
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()) +
        ": " +
        v,
    )
    .join("\r\n");
  const href =
    "mailto:" +
    brandInfo.email +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);
  return (
    <div className="text-left space-y-4 py-4">
      <h3 className="font-editorial text-3xl">Review your request</h3>
      <p className="text-sm">
        Open your email app and press Send to reach {brandInfo.email}. Nothing
        has been sent yet. Appointments require confirmation from the atelier.
      </p>
      <textarea
        aria-label="Copy your request"
        readOnly
        className="w-full p-3 text-sm rounded-lg bg-black/30"
        rows={5}
        value={body}
      />
      <div className="flex items-center gap-6">
        <a
          className="px-5 py-3 rounded-full bg-[#E5C99B] text-[#120719]"
          href={href}
        >
          Open email app
        </a>
        <button type="button" onClick={onEdit}>
          Edit details
        </button>
      </div>
    </div>
  );
}
