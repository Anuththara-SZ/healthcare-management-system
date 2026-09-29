export const money = (n) => `Rs. ${Number(n || 0).toFixed(2)}`;
export const dt = (s) => (s ? new Date(s).toLocaleString() : '—');
export const d = (s) => (s ? new Date(s).toLocaleDateString() : '—');
