import type { AvailabilityStatus, OrderStatus } from '../types';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCurrencyExact(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function getDiscountPercent(price: number, compareAtPrice?: number): number {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(d);
}

export function deriveAvailability(stock: number, current?: AvailabilityStatus): AvailabilityStatus {
  if (current === 'made_to_order' && stock === 0) return 'made_to_order';
  if (stock <= 0) return 'out_of_stock';
  if (stock <= 5) return 'low_stock';
  return 'in_stock';
}

export function getAvailabilityLabel(status: AvailabilityStatus, stock?: number): string {
  switch (status) {
    case 'in_stock':
      return 'In Stock';
    case 'low_stock':
      return stock !== undefined && stock > 0 ? `Only ${stock} Left` : 'Low Stock';
    case 'made_to_order':
      return 'Pre-Order';
    case 'out_of_stock':
      return 'Out of Stock';
  }
}

export function getAvailabilityDotColor(status: AvailabilityStatus): string {
  switch (status) {
    case 'in_stock':
      return 'bg-[#16A34A]';
    case 'low_stock':
      return 'bg-[#FF4FA3]';
    case 'made_to_order':
      return 'bg-[#4263FF]';
    case 'out_of_stock':
      return 'bg-[#DC2626]';
  }
}

export function getOrderStatusBadgeClasses(status: OrderStatus): string {
  switch (status) {
    case 'Delivered':
      return 'bg-[#C5F85C]/30 text-[#171629] border-[#86B825]/40';
    case 'Shipped':
      return 'bg-[#4263FF]/10 text-[#4263FF] border-[#4263FF]/30';
    case 'Packed':
      return 'bg-[#8B5CF6]/12 text-[#6D28D9] border-[#8B5CF6]/30';
    case 'Confirmed':
      return 'bg-[#FF4FA3]/12 text-[#BE185D] border-[#FF4FA3]/30';
    case 'Pending':
      return 'bg-[#F5F2FF] text-[#5C5975] border-[#E4E0F0]';
    case 'Cancelled':
      return 'bg-[#FEE2E2] text-[#B91C1C] border-[#FCA5A5]';
  }
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export function computeAverageRating(
  reviews: { rating: number }[],
  fallbackRating = 0,
): number {
  if (!reviews.length) return fallbackRating;
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}

export function generateOrderNumber(): string {
  const num = Math.floor(1040 + Math.random() * 8900);
  return `VC-2026-${num}`;
}

export function exportToCsv(filename: string, rows: Record<string, string | number>[]) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csvLines = [
    headers.join(','),
    ...rows.map((row) =>
      headers
        .map((key) => {
          const val = String(row[key] ?? '');
          return `"${val.replace(/"/g, '""')}"`;
        })
        .join(','),
    ),
  ];
  const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
