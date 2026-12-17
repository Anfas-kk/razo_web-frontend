import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';

export default function ProductChat({ product, price }) {
  const { brandInfo } = useCatalog();
  if (!brandInfo.phone) return null;
  const details = ['Product ID: ' + product.id, product.sku && 'SKU: ' + product.sku,
    product.specs?.metal, price].filter(Boolean).join(' | ');
  const message = [
    'Hello RAZO Diamonds, I am interested in ' + product.name + '.',
    details,
    'Could you confirm availability and the latest price?',
  ].join('\n');

  return (
    <a href={'https://wa.me/' + brandInfo.phone.replace(/\D/g, '') + '?text=' + encodeURIComponent(message)}
      onClick={event => event.stopPropagation()} target="_blank" rel="noopener noreferrer"
      aria-label={'Chat on WhatsApp about ' + product.name} title="Chat on WhatsApp"
      className="ml-auto inline-flex shrink-0 items-center justify-center rounded-full border border-emerald-400/40 text-emerald-300 bg-emerald-400/10 hover:bg-emerald-400/25 w-10 h-10 focus-visible:outline-2">
      <MessageCircle size={19} aria-hidden="true" />
    </a>
  );
}
