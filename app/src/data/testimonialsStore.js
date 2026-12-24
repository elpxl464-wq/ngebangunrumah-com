import { useEffect, useState } from 'react';
import { TESTIMONIALS as DEFAULT_SITE_TESTIMONIALS } from './siteData';

const STORAGE_KEY = 'mazid_kontraktor_testimonials_v1';
const EVENT_NAME = 'mazid_testimonials_updated';

export const DEFAULT_TESTIMONIALS = DEFAULT_SITE_TESTIMONIALS.map((item, idx) => ({
  id: `testi-${String(idx + 1).padStart(2, '0')}`,
  name: item.name,
  role: item.role,
  quote: item.quote,
  rating: 5,
}));

export function loadTestimonials() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_TESTIMONIALS));
      return DEFAULT_TESTIMONIALS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return DEFAULT_TESTIMONIALS;
  } catch {
    return DEFAULT_TESTIMONIALS;
  }
}

export function saveTestimonials(list) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (err) {
    console.error('Gagal menyimpan testimoni ke localStorage:', err);
    throw new Error('Kapasitas penyimpanan browser penuh.');
  }
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: list }));
  syncTestimonialsToCloud(list);
}

function getStoredAdminPin() {
  try {
    return window.sessionStorage.getItem('mazid_admin_pin') || '';
  } catch {
    return '';
  }
}

export async function syncTestimonialsToCloud(list) {
  const pin = getStoredAdminPin();
  if (!pin) return false;
  try {
    const res = await fetch('/api/testimonials', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'X-Admin-Pin': pin,
      },
      body: JSON.stringify({ items: list }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchTestimonialsFromCloud() {
  try {
    const res = await fetch('/api/testimonials', { cache: 'no-store' });
    if (!res.ok) return null;
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('application/json')) return null;
    const data = await res.json();
    if (data && Array.isArray(data.items)) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data.items));
      } catch {
        // ignore storage quota errors
      }
      window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: data.items }));
      return data.items;
    }
    return null;
  } catch {
    return null;
  }
}

export function addTestimonial(data) {
  const current = loadTestimonials();
  const newItem = {
    id: `testi-${Date.now()}`,
    name: data.name.trim(),
    role: data.role?.trim() || 'Pelanggan MAZID KONTRAKTOR',
    quote: data.quote.trim(),
    rating: Math.min(5, Math.max(1, Number(data.rating) || 5)),
  };
  const next = [newItem, ...current];
  saveTestimonials(next);
  return newItem;
}

export function updateTestimonial(id, data) {
  const current = loadTestimonials();
  const next = current.map((item) =>
    item.id === id
      ? {
          ...item,
          name: data.name.trim(),
          role: data.role?.trim() || 'Pelanggan MAZID KONTRAKTOR',
          quote: data.quote.trim(),
          rating: Math.min(5, Math.max(1, Number(data.rating) || 5)),
        }
      : item
  );
  saveTestimonials(next);
  return next;
}

export function deleteTestimonial(id) {
  const current = loadTestimonials();
  const next = current.filter((item) => item.id !== id);
  saveTestimonials(next);
  return next;
}

export function resetTestimonials() {
  saveTestimonials(DEFAULT_TESTIMONIALS);
  return DEFAULT_TESTIMONIALS;
}

export function useTestimonials() {
  const [testimonials, setTestimonials] = useState(() => loadTestimonials());

  useEffect(() => {
    const handleCustom = (e) => {
      if (Array.isArray(e.detail)) {
        setTestimonials(e.detail);
      } else {
        setTestimonials(loadTestimonials());
      }
    };
    const handleStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        setTestimonials(loadTestimonials());
      }
    };

    window.addEventListener(EVENT_NAME, handleCustom);
    window.addEventListener('storage', handleStorage);
    fetchTestimonialsFromCloud();
    return () => {
      window.removeEventListener(EVENT_NAME, handleCustom);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  return testimonials;
}
