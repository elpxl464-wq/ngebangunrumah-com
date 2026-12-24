import { useEffect, useState } from 'react';

const STORAGE_KEY = 'mazid_kontraktor_projects_v1';
const EVENT_NAME = 'mazid_projects_updated';

export const DEFAULT_PROJECTS = [
  {
    id: 'prj-01',
    title: 'Bangun Rumah Minimalis 2 Lantai Ibu Rania',
    location: 'Bogor',
    category: 'Bangun Rumah',
    status: 'COMPLETED',
    area: '185 m²',
    floors: '2 Lantai',
    duration: '7 Bulan',
    year: '2026',
    theme: 'modern-townhouse',
    imageUrl: '',
    testimonial: 'Respon tim MAZID KONTRAKTOR sangat cepat, rapi, dan laporan progres rutin dikirim setiap minggu.',
    description: 'Pembangunan hunian modern tropis 2 lantai dari lahan kosong dengan konsep open-plan, pencahayaan alami maksimal, dan carport untuk dua mobil.',
    featured: true,
    createdAt: '2026-10-12T08:00:00.000Z',
  },
  {
    id: 'prj-02',
    title: 'Renovasi Rumah Tropis Bapak Darmawan',
    location: 'Jakarta Selatan',
    category: 'Renovasi Rumah',
    status: 'COMPLETED',
    area: '140 m²',
    floors: '2 Lantai',
    duration: '4,5 Bulan',
    year: '2026',
    theme: 'tropical-villa',
    imageUrl: '',
    testimonial: 'Pengerjaan rapi, presisi, dan sesuai desain serta anggaran RAB awal. Hasilnya sangat memuaskan.',
    description: 'Transformasi total fasad lama menjadi gaya tropis kontemporer dengan aksen batu alam, kisi-kisi kayu, dan perombakan area dapur.',
    featured: true,
    createdAt: '2026-09-20T08:00:00.000Z',
  },
  {
    id: 'prj-03',
    title: 'Bangun Kost Eksklusif 12 Pintu Bapak Ade',
    location: 'Bogor',
    category: 'Bangun Kost',
    status: 'COMPLETED',
    area: '320 m²',
    floors: '2 Lantai',
    duration: '8 Bulan',
    year: '2026',
    theme: 'kost-modern',
    imageUrl: '',
    testimonial: 'Spesifikasi material selalu dicek bersama tim sehingga kualitas dan kuantitasnya sesuai kontrak.',
    description: 'Proyek bangunan kost modern 2 lantai dengan 12 kamar mandi dalam, area parkir tertata, dan fasad simetris bernilai investasi tinggi.',
    featured: true,
    createdAt: '2026-08-14T08:00:00.000Z',
  },
  {
    id: 'prj-04',
    title: 'Desain & Interior Rumah Bapak Dede',
    location: 'Depok',
    category: 'Design Arsitek',
    status: 'COMPLETED',
    area: '160 m²',
    floors: '2 Lantai',
    duration: '5 Bulan',
    year: '2026',
    theme: 'interior-luxury',
    imageUrl: '',
    testimonial: 'Hasil desain 3D sampai realisasi interiornya selaras, komunikasi hangat dan sangat responsif.',
    description: 'Perencanaan arsitektur lengkap sekaligus eksekusi interior ruang tamu double-height, tangga melayang, dan panel kayu oak.',
    featured: true,
    createdAt: '2026-07-02T08:00:00.000Z',
  },
  {
    id: 'prj-05',
    title: 'Pembangunan Ruko Komersial 3 Lantai',
    location: 'Tangerang',
    category: 'Ruko & Komersial',
    status: 'COMPLETED',
    area: '270 m²',
    floors: '3 Lantai',
    duration: '9 Bulan',
    year: '2025',
    theme: 'commercial-ruko',
    imageUrl: '',
    testimonial: 'Selesai tepat waktu dengan struktur kuat dan tampilan fasad modern yang menarik pelanggan.',
    description: 'Konstruksi unit ruko 3 lantai untuk usaha ritel dan kantor dengan bukaan kaca lebar serta instalasi listrik dan sanitari standar SNI.',
    featured: false,
    createdAt: '2025-11-18T08:00:00.000Z',
  },
  {
    id: 'prj-06',
    title: 'Renovasi & Peninggian Lantai Bapak Hendra',
    location: 'Bekasi',
    category: 'Renovasi Rumah',
    status: 'ON PROGRESS',
    area: '115 m²',
    floors: '2 Lantai',
    duration: '4 Bulan',
    year: '2026',
    theme: 'construction-site',
    imageUrl: '',
    testimonial: 'Progres lapangan selalu terdokumentasi rapi, jadi tenang memantau pembangunan meski sedang sibuk bekerja.',
    description: 'Penguatan struktur eksisting, pengecoran dak lantai 2, dan penambahan dua kamar tidur serta area balkon santai.',
    featured: false,
    createdAt: '2026-11-05T08:00:00.000Z',
  },
];

export function loadProjects() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROJECTS));
      return DEFAULT_PROJECTS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return [];
  } catch {
    return DEFAULT_PROJECTS;
  }
}

export function saveProjects(list) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (err) {
    console.error('Gagal menyimpan ke localStorage:', err);
    throw new Error('Kapasitas penyimpanan browser penuh. Gunakan gambar beresolusi lebih kecil atau tautan URL.');
  }
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: list }));
  syncProjectsToCloud(list);
}

function getStoredAdminPin() {
  try {
    return window.sessionStorage.getItem('mazid_admin_pin') || '';
  } catch {
    return '';
  }
}

export async function syncProjectsToCloud(list) {
  const pin = getStoredAdminPin();
  if (!pin) return false;
  try {
    const res = await fetch('/api/projects', {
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

export async function fetchProjectsFromCloud() {
  try {
    const res = await fetch('/api/projects', { cache: 'no-store' });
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

export function addProject(data) {
  const current = loadProjects();
  const newItem = {
    id: `prj-${Date.now()}`,
    title: data.title.trim(),
    location: data.location.trim(),
    category: data.category,
    status: data.status || 'COMPLETED',
    area: data.area?.trim() || '-',
    floors: data.floors?.trim() || '1 Lantai',
    duration: data.duration?.trim() || '-',
    year: data.year?.trim() || String(new Date().getFullYear()),
    theme: data.theme || 'modern-townhouse',
    imageUrl: data.imageUrl?.trim() || '',
    testimonial: data.testimonial?.trim() || '',
    description: data.description?.trim() || '',
    featured: Boolean(data.featured),
    createdAt: new Date().toISOString(),
  };
  const next = [newItem, ...current];
  saveProjects(next);
  return newItem;
}

export function updateProject(id, patch) {
  const current = loadProjects();
  const next = current.map((p) => (p.id === id ? { ...p, ...patch } : p));
  saveProjects(next);
  return next;
}

export function deleteProject(id) {
  const current = loadProjects();
  const next = current.filter((p) => p.id !== id);
  saveProjects(next);
  return next;
}

export function resetProjects() {
  saveProjects(DEFAULT_PROJECTS);
  return DEFAULT_PROJECTS;
}

export function useProjects() {
  const [projects, setProjects] = useState(() => loadProjects());

  useEffect(() => {
    const sync = () => setProjects(loadProjects());
    window.addEventListener(EVENT_NAME, sync);
    window.addEventListener('storage', sync);
    fetchProjectsFromCloud();
    return () => {
      window.removeEventListener(EVENT_NAME, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return projects;
}

export function compressImageFile(file, maxWidth = 1000, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => reject(new Error('File gambar tidak valid.'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.readAsDataURL(file);
  });
}
