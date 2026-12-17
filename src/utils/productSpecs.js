const labels = {
  metal: 'Metal', cut: 'Diamond cut', diamondWeight: 'Diamond weight',
  gemstone: 'Gemstone', gemstoneWeight: 'Gemstone weight', clarity: 'Clarity',
  color: 'Color', grossWeight: 'Gross weight', netWeight: 'Net weight',
  chain: 'Chain', closure: 'Closure', fastening: 'Fastening', size: 'Size',
  certification: 'Certification',
};

// Both the summary and the expanded details come from the same catalog values.
export function productSpecs(specs) {
  return Object.entries(labels).flatMap(([key, label]) => {
    const value = specs?.[key];
    if (Number.isFinite(value)) return [[label, value]];
    if (typeof value === 'string' && value.trim()) return [[label, value.trim()]];
    return [];
  });
}
