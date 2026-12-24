import type { AvailabilityStatus, OrderStatus } from '../types';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCurrencyExact(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('en-GB', {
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
      return stock !== undefined && stock > 0 ? `Only ${stock} Remaining` : 'Limited Stock';
    case 'made_to_order':
      return 'Made to Order';
    case 'out_of_stock':
      return 'Waitlist';
  }
}

export function getAvailabilityDotColor(status: AvailabilityStatus): string {
  switch (status) {
    case 'in_stock':
      return 'bg-[#263C32]';
    case 'low_stock':
      return 'bg-[#B49A68]';
    case 'made_to_order':
      return 'bg-[#656058]';
    case 'out_of_stock':
      return 'bg-[#7A342E]';
  }
}

export function getOrderStatusBadgeClasses(status: OrderStatus): string {
  switch (status) {
    case 'Delivered':
      return 'bg-[#263C32]/10 text-[#263C32] border-[#263C32]/25';
    case 'Shipped':
      return 'bg-[#263C32]/6 text-[#1D2E26] border-[#263C32]/20';
    case 'Packed':
      return 'bg-[#B49A68]/15 text-[#6D5B37] border-[#B49A68]/35';
    case 'Confirmed':
      return 'bg-[#B49A68]/10 text-[#6D5B37] border-[#B49A68]/25';
    case 'Pending':
      return 'bg-[#F1EBDD] text-[#656058] border-[#C9BFAA]';
    case 'Cancelled':
      return 'bg-[#7A342E]/10 text-[#7A342E] border-[#7A342E]/25';
  }
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export function computeAverageRating(reviews: { rating: number }[]): number {
  if (!reviews.length) return 0;
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}

export function generateOrderNumber(): string {
  const num = Math.floor(1040 + Math.random() * 8900);
  return `HV-2026-${num}`;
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
