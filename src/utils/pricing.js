export function priceAmount(value, currency = 'INR') {
  const prefix = currency === 'USD' ? /^(?:USD|\$)\s*/i : /^(?:INR|\u20b9|Rs\.?)\s*/i;
  const number = String(value ?? '').trim().replace(prefix, '');
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})+,\d{3})(?:\.\d{1,2})?$/.test(number)) return null;
  const amount = Number(number.replaceAll(',', ''));
  return Number.isSafeInteger(Math.round(amount * 100)) ? amount : null;
}

export function displayPrice(value, currency) {
  const amount = priceAmount(value, currency);
  if (amount === null) return '';
  const usd = currency === 'USD';
  return (usd ? '$ ' : '\u20b9 ') + amount.toLocaleString(usd ? 'en-US' : 'en-IN', {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2, maximumFractionDigits: 2,
  });
}

export function sortedProducts(items, order) {
  if (order !== 'price-low' && order !== 'price-high') return items;
  const direction = order === 'price-low' ? 1 : -1;
  return [...items].sort((a, b) => {
    const left = priceAmount(a.price);
    const right = priceAmount(b.price);
    if (left === null || right === null) return Number(left === null) - Number(right === null);
    return direction * (left - right);
  });
}
