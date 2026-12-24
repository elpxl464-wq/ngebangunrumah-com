import React, { useMemo, useRef, useState } from 'react';
import {
  Lock,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Star,
  Upload,
  ExternalLink,
  Download,
  RotateCcw,
  CheckCircle2,
  MapPin,
  Search,
  Image as ImageIcon,
} from 'lucide-react';
import { Header, Footer, WhatsAppFloat } from '../components/SiteChrome';
import { ArchVisual, PRESET_THEMES, ProjectMedia } from '../components/ArchVisual';
import { BRAND } from '../data/siteData';
import {
  addProject,
  compressImageFile,
  deleteProject,
  resetProjects,
  saveProjects,
  updateProject,
  useProjects,
} from '../data/projectsStore';
import {
  addTestimonial,
  deleteTestimonial,
  resetTestimonials,
  updateTestimonial,
  useTestimonials,
} from '../data/testimonialsStore';

const ADMIN_SESSION_KEY = 'mazid_admin_logged_in';
const DEFAULT_PIN = 'admin123';

const EMPTY_TESTIMONIAL_FORM = {
  name: '',
  role: '',
  quote: '',
  rating: 5,
};

const EMPTY_FORM = {
  title: '',
  location: 'Bogor',
  category: 'Bangun Rumah',
  status: 'COMPLETED',
  area: '150 m²',
  floors: '2 Lantai',
  duration: '6 Bulan',
  year: '2026',
  theme: 'modern-townhouse',
  imageUrl: '',
  description: '',
  testimonial: '',
  featured: true,
};

export default function AdminPage() {
  const projects = useProjects();
  const testimonials = useTestimonials();
  const [authed, setAuthed] = useState(() => {
    try {
      return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [pinInput, setPinInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [testiForm, setTestiForm] = useState(EMPTY_TESTIMONIAL_FORM);
  const [editingTestiId, setEditingTestiId] = useState(null);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);
  const importInputRef = useRef(null);

  const handleTestiSubmit = (e) => {
    e.preventDefault();
    if (!testiForm.name.trim() || !testiForm.quote.trim()) {
      showToast('Nama pelanggan dan isi testimoni wajib diisi.');
      return;
    }
    try {
      if (editingTestiId) {
        updateTestimonial(editingTestiId, testiForm);
        showToast('Testimoni berhasil diperbarui di Beranda.');
      } else {
        addTestimonial(testiForm);
        showToast('Testimoni baru berhasil ditambahkan ke Beranda.');
      }
      setTestiForm(EMPTY_TESTIMONIAL_FORM);
      setEditingTestiId(null);
    } catch (err) {
      showToast(err.message || 'Gagal menyimpan testimoni.');
    }
  };

  const startEditTesti = (item) => {
    setEditingTestiId(item.id);
    setTestiForm({
      name: item.name || '',
      role: item.role || '',
      quote: item.quote || '',
      rating: item.rating || 5,
    });
  };

  const handleDeleteTesti = (item) => {
    if (!window.confirm(`Hapus testimoni dari "${item.name}"?`)) return;
    deleteTestimonial(item.id);
    if (editingTestiId === item.id) {
      setEditingTestiId(null);
      setTestiForm(EMPTY_TESTIMONIAL_FORM);
    }
    showToast('Testimoni berhasil dihapus.');
  };

  const handleResetTesti = () => {
    if (!window.confirm('Kembalikan daftar testimoni Beranda ke data awal?')) return;
    resetTestimonials();
    setEditingTestiId(null);
    setTestiForm(EMPTY_TESTIMONIAL_FORM);
    showToast('Testimoni Beranda dikembalikan ke data awal.');
  };

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 3200);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const enteredPin = pinInput.trim();
    let verified = false;
    let apiAvailable = false;

    try {
      const res = await fetch('/api/auth/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: enteredPin }),
      });
      const ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        apiAvailable = true;
        verified = res.ok;
      }
    } catch {
      apiAvailable = false;
    }

    if (!apiAvailable) {
      verified = enteredPin === DEFAULT_PIN;
    }

    if (verified) {
      setAuthed(true);
      setLoginError('');
      try {
        window.sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
        window.sessionStorage.setItem('mazid_admin_pin', enteredPin);
      } catch {
        // ignore storage errors
      }
      showToast(
        apiAvailable
          ? 'Berhasil masuk. Perubahan tersinkron otomatis ke Cloudflare.'
          : 'Berhasil masuk ke Panel Admin MAZID KONTRAKTOR.'
      );
    } else {
      setLoginError('Password salah. Gunakan password demo: admin123');
    }
  };

  const handleLogout = () => {
    setAuthed(false);
    setPinInput('');
    try {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
      window.sessionStorage.removeItem('mazid_admin_pin');
    } catch {
      // ignore
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const dataUrl = await compressImageFile(file);
      setForm((prev) => ({ ...prev, imageUrl: dataUrl }));
      showToast('Foto berhasil dimuat dan dikompres otomatis.');
    } catch (err) {
      showToast(err.message || 'Gagal memuat foto.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.location.trim()) {
      showToast('Judul proyek dan lokasi wajib diisi.');
      return;
    }
    try {
      if (editingId) {
        updateProject(editingId, { ...form });
        showToast('Perubahan proyek berhasil disimpan!');
        setEditingId(null);
      } else {
        addProject(form);
        showToast('Proyek baru berhasil ditambahkan dan tampil di Portofolio!');
      }
      setForm(EMPTY_FORM);
    } catch (err) {
      showToast(err.message || 'Gagal menyimpan proyek.');
    }
  };

  const startEdit = (project) => {
    setEditingId(project.id);
    setForm({
      title: project.title || '',
      location: project.location || '',
      category: project.category || 'Bangun Rumah',
      status: project.status || 'COMPLETED',
      area: project.area || '',
      floors: project.floors || '1 Lantai',
      duration: project.duration || '',
      year: project.year || '2026',
      theme: project.theme || 'modern-townhouse',
      imageUrl: project.imageUrl || '',
      description: project.description || '',
      testimonial: project.testimonial || '',
      featured: Boolean(project.featured),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (project) => {
    if (!window.confirm(`Hapus proyek "${project.title}"?`)) return;
    deleteProject(project.id);
    if (editingId === project.id) {
      setEditingId(null);
      setForm(EMPTY_FORM);
    }
    showToast('Proyek berhasil dihapus.');
  };

  const toggleFeatured = (project) => {
    updateProject(project.id, { featured: !project.featured });
    showToast(
      !project.featured
        ? 'Proyek ditandai Unggulan (tampil di Beranda).'
        : 'Proyek dihapus dari Unggulan Beranda.'
    );
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(projects, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mazid-kontraktor-proyek.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Cadangan data proyek (JSON) berhasil diunduh.');
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!Array.isArray(parsed)) throw new Error('Format JSON harus berupa daftar proyek.');
        saveProjects(parsed);
        showToast(`${parsed.length} proyek berhasil diimpor!`);
      } catch (err) {
        showToast(`Gagal mengimpor: ${err.message}`);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    if (!window.confirm('Kembalikan daftar proyek ke data bawaan awal?')) return;
    resetProjects();
    setEditingId(null);
    setForm(EMPTY_FORM);
    showToast('Daftar proyek dikembalikan ke data awal.');
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [projects, search]);

  const stats = useMemo(() => {
    return {
      total: projects.length,
      featured: projects.filter((p) => p.featured).length,
      completed: projects.filter((p) => p.status === 'COMPLETED').length,
      progress: projects.filter((p) => p.status === 'ON PROGRESS').length,
    };
  }, [projects]);

  return (
    <>
      <Header activePath="/admin/" />

      {toast && (
        <div className="toast" role="status">
          <CheckCircle2 size={18} color="#e4ed64" />
          <span>{toast}</span>
        </div>
      )}

      <main className="admin-shell">
        <div className="container-wide">
          {!authed ? (
            <div className="admin-login-card">
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 18,
                  background: '#1b1f12',
                  color: '#e4ed64',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 20,
                }}
              >
                <Lock size={26} />
              </div>
              <span className="section-badge" style={{ marginBottom: 12 }}>
                {BRAND.name}
              </span>
              <h1 style={{ fontSize: 28, marginBottom: 8 }}>Panel Admin Proyek</h1>
              <p style={{ fontSize: 15, color: '#4b4b4b', marginBottom: 24 }}>
                Masuk untuk menambahkan proyek baru, mengubah detail, atau mengatur proyek unggulan di halaman Beranda dan Portofolio.
              </p>

              <form onSubmit={handleLogin}>
                <div className="form-group">
                  <label className="form-label" htmlFor="admin-pin">Password Admin</label>
                  <input
                    id="admin-pin"
                    type="password"
                    className="form-control"
                    placeholder="Masukkan password admin"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    autoFocus
                  />
                </div>
                {loginError && (
                  <p style={{ color: '#dc2626', fontSize: 13, fontWeight: 600, marginBottom: 12 }}>
                    {loginError}
                  </p>
                )}
                <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'space-between' }}>
                  <span>Masuk ke Panel Admin</span>
                  <span className="btn-icon-circle">
                    <Lock size={16} />
                  </span>
                </button>
              </form>

              <div
                style={{
                  marginTop: 20,
                  padding: '12px 16px',
                  background: '#f6f3ec',
                  borderRadius: 14,
                  fontSize: 13,
                  color: '#4b4b4b',
                }}
              >
                Password demo untuk akses cepat: <strong style={{ color: '#000' }}>admin123</strong>
              </div>
            </div>
          ) : (
            <>
              <div className="admin-header-bar">
                <div>
                  <span className="section-badge section-badge-dark" style={{ marginBottom: 10 }}>
                    {BRAND.name} • {BRAND.phoneDisplay}
                  </span>
                  <h1>Panel Admin Proyek</h1>
                  <p style={{ color: 'rgba(255,255,255,0.76)', fontSize: 14, marginTop: 4 }}>
                    Setiap proyek yang Anda tambahkan tersimpan di browser ini dan langsung tampil di Beranda & Portofolio.
                  </p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <a href="/portofolio/" className="btn-lime">
                    <span>Lihat Portofolio</span>
                    <span className="btn-icon-circle">
                      <ExternalLink size={15} />
                    </span>
                  </a>
                  <button
                    type="button"
                    className="btn-outline-pill"
                    style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', borderColor: 'rgba(255,255,255,0.28)' }}
                    onClick={handleLogout}
                  >
                    <LogOut size={15} />
                    Keluar
                  </button>
                </div>
              </div>

              <div className="admin-stats-row">
                <div className="admin-stat-box">
                  <div className="num">{stats.total}</div>
                  <div className="lbl">Total Proyek</div>
                </div>
                <div className="admin-stat-box">
                  <div className="num">{stats.featured}</div>
                  <div className="lbl">Unggulan di Beranda</div>
                </div>
                <div className="admin-stat-box">
                  <div className="num">{stats.completed}</div>
                  <div className="lbl">Proyek Selesai</div>
                </div>
                <div className="admin-stat-box">
                  <div className="num">{stats.progress}</div>
                  <div className="lbl">Sedang Berjalan</div>
                </div>
              </div>

              <div className="admin-layout">
                {/* FORM TAMBAH / EDIT */}
                <section className="admin-panel-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                    <h2 style={{ fontSize: 22 }}>
                      {editingId ? 'Edit Proyek' : 'Tambah Proyek Baru'}
                    </h2>
                    {editingId && (
                      <button
                        type="button"
                        className="btn-outline-pill"
                        style={{ padding: '6px 14px', fontSize: 12 }}
                        onClick={() => {
                          setEditingId(null);
                          setForm(EMPTY_FORM);
                        }}
                      >
                        Batal Edit
                      </button>
                    )}
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label className="form-label" htmlFor="p-title">Judul Proyek *</label>
                      <input
                        id="p-title"
                        className="form-control"
                        required
                        placeholder="Contoh: Bangun Rumah Modern 2 Lantai Bapak Ahmad"
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                      />
                    </div>

                    <div className="form-grid-2">
                      <div className="form-group">
                        <label className="form-label" htmlFor="p-loc">Lokasi *</label>
                        <input
                          id="p-loc"
                          className="form-control"
                          required
                          placeholder="Contoh: Jakarta Selatan"
                          value={form.location}
                          onChange={(e) => setForm({ ...form, location: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="p-cat">Kategori</label>
                        <select
                          id="p-cat"
                          className="form-control"
                          value={form.category}
                          onChange={(e) => setForm({ ...form, category: e.target.value })}
                        >
                          <option value="Bangun Rumah">Bangun Rumah</option>
                          <option value="Renovasi Rumah">Renovasi Rumah</option>
                          <option value="Design Arsitek">Design Arsitek</option>
                          <option value="Bangun Kost">Bangun Kost</option>
                          <option value="Ruko & Komersial">Ruko & Komersial</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-grid-2">
                      <div className="form-group">
                        <label className="form-label" htmlFor="p-status">Status Proyek</label>
                        <select
                          id="p-status"
                          className="form-control"
                          value={form.status}
                          onChange={(e) => setForm({ ...form, status: e.target.value })}
                        >
                          <option value="COMPLETED">COMPLETED (Selesai)</option>
                          <option value="ON PROGRESS">ON PROGRESS (Berjalan)</option>
                          <option value="PERENCANAAN">PERENCANAAN</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="p-year">Tahun</label>
                        <input
                          id="p-year"
                          className="form-control"
                          placeholder="2026"
                          value={form.year}
                          onChange={(e) => setForm({ ...form, year: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-grid-2">
                      <div className="form-group">
                        <label className="form-label" htmlFor="p-area">Luas Bangunan</label>
                        <input
                          id="p-area"
                          className="form-control"
                          placeholder="Contoh: 180 m²"
                          value={form.area}
                          onChange={(e) => setForm({ ...form, area: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="p-floors">Jumlah Lantai</label>
                        <input
                          id="p-floors"
                          className="form-control"
                          placeholder="Contoh: 2 Lantai"
                          value={form.floors}
                          onChange={(e) => setForm({ ...form, floors: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="p-duration">Durasi Pengerjaan</label>
                      <input
                        id="p-duration"
                        className="form-control"
                        placeholder="Contoh: 6 Bulan"
                        value={form.duration}
                        onChange={(e) => setForm({ ...form, duration: e.target.value })}
                      />
                    </div>

                    {/* Foto / Visual Picker */}
                    <div className="form-group">
                      <label className="form-label">Foto / Visual Proyek</label>
                      <div className="upload-dropzone">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          style={{ display: 'none' }}
                          onChange={handleFileUpload}
                        />
                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, alignItems: 'center' }}>
                          <button
                            type="button"
                            className="btn-outline-pill"
                            onClick={() => fileInputRef.current?.click()}
                          >
                            <Upload size={15} />
                            {uploading ? 'Memproses...' : 'Unggah Foto dari Perangkat'}
                          </button>
                          {form.imageUrl && (
                            <button
                              type="button"
                              className="btn-outline-pill"
                              style={{ color: '#dc2626', borderColor: '#fecaca' }}
                              onClick={() => setForm({ ...form, imageUrl: '' })}
                            >
                              Hapus Foto
                            </button>
                          )}
                        </div>
                        <input
                          type="url"
                          className="form-control"
                          style={{ marginTop: 12 }}
                          placeholder="Atau tempel link URL gambar (opsional)"
                          value={form.imageUrl.startsWith('data:') ? '' : form.imageUrl}
                          onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                        />
                        <div style={{ fontSize: 12, color: '#8a8a8a', marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                          <ImageIcon size={13} />
                          Atau pilih ilustrasi arsitektur bawaan:
                        </div>
                        <div className="preset-grid">
                          {PRESET_THEMES.slice(0, 4).map((t) => (
                            <button
                              key={t.id}
                              type="button"
                              className={`preset-btn ${!form.imageUrl && form.theme === t.id ? 'active' : ''}`}
                              title={t.label}
                              onClick={() => setForm({ ...form, theme: t.id, imageUrl: '' })}
                            >
                              <ArchVisual theme={t.id} />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="p-desc">Deskripsi Proyek</label>
                      <textarea
                        id="p-desc"
                        rows={3}
                        className="form-control"
                        placeholder="Ringkasan ruang lingkup pekerjaan, gaya desain, dan hasil akhir..."
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="p-testi">Testimoni Klien (Opsional)</label>
                      <input
                        id="p-testi"
                        className="form-control"
                        placeholder="Kesan klien terhadap hasil kerja MAZID KONTRAKTOR"
                        value={form.testimonial}
                        onChange={(e) => setForm({ ...form, testimonial: e.target.value })}
                      />
                    </div>

                    <label
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '12px 16px',
                        borderRadius: 14,
                        background: '#f6f3ec',
                        cursor: 'pointer',
                        marginBottom: 20,
                        fontSize: 14,
                        fontWeight: 600,
                        color: '#000',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={form.featured}
                        onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                        style={{ width: 18, height: 18, accentColor: '#1b1f12' }}
                      />
                      Tampilkan di bagian Proyek Unggulan (Beranda)
                    </label>

                    <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'space-between' }}>
                      <span>{editingId ? 'Simpan Perubahan Proyek' : 'Tambahkan Proyek ke Website'}</span>
                      <span className="btn-icon-circle">
                        <Plus size={18} />
                      </span>
                    </button>
                  </form>

                  {/* LIVE PREVIEW */}
                  <div style={{ marginTop: 28, paddingTop: 22, borderTop: '1px solid #e0e0e0' }}>
                    <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8a8a8a', marginBottom: 12 }}>
                      Pratinjau Kartu Proyek
                    </div>
                    <div className="portfolio-card-tall" style={{ minHeight: 280 }}>
                      <div className="portfolio-card-bg">
                        <ProjectMedia project={form} />
                      </div>
                      <div className="portfolio-card-scrim" aria-hidden="true" />
                      <div className="portfolio-card-content">
                        <span className="portfolio-location-pill">
                          <MapPin size={14} />
                          {form.location || 'Lokasi'}
                        </span>
                        <h3>{form.title || 'Judul Proyek Baru Anda'}</h3>
                        <span className="status-badge status-completed">{form.status}</span>
                      </div>
                    </div>
                  </div>
                </section>

                {/* DAFTAR PROYEK */}
                <section className="admin-panel-card">
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 18 }}>
                    <h2 style={{ fontSize: 22 }}>Daftar Proyek ({filtered.length})</h2>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      <button type="button" className="btn-outline-pill" style={{ padding: '7px 14px', fontSize: 12 }} onClick={handleExport}>
                        <Download size={14} />
                        Ekspor JSON
                      </button>
                      <input
                        ref={importInputRef}
                        type="file"
                        accept="application/json"
                        style={{ display: 'none' }}
                        onChange={handleImport}
                      />
                      <button
                        type="button"
                        className="btn-outline-pill"
                        style={{ padding: '7px 14px', fontSize: 12 }}
                        onClick={() => importInputRef.current?.click()}
                      >
                        <Upload size={14} />
                        Impor
                      </button>
                      <button type="button" className="btn-outline-pill" style={{ padding: '7px 14px', fontSize: 12 }} onClick={handleReset}>
                        <RotateCcw size={14} />
                        Reset
                      </button>
                    </div>
                  </div>

                  <div className="search-input-wrap" style={{ marginBottom: 16 }}>
                    <Search size={16} />
                    <input
                      type="search"
                      className="search-input"
                      placeholder="Cari proyek di daftar..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>

                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Proyek</th>
                          <th>Status</th>
                          <th>Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.map((project) => (
                          <tr key={project.id}>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                <div className="admin-thumb">
                                  <ProjectMedia project={project} />
                                </div>
                                <div style={{ minWidth: 0 }}>
                                  <div style={{ fontWeight: 700, color: '#000', fontSize: 14, lineHeight: 1.3 }}>
                                    {project.title}
                                  </div>
                                  <div style={{ fontSize: 12, color: '#8a8a8a', marginTop: 2 }}>
                                    {project.location} • {project.category}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span
                                className={`status-badge ${
                                  project.status === 'COMPLETED'
                                    ? 'status-completed'
                                    : project.status === 'ON PROGRESS'
                                    ? 'status-progress'
                                    : 'status-planning'
                                }`}
                              >
                                {project.status}
                              </span>
                            </td>
                            <td>
                              <div style={{ display: 'flex', gap: 6 }}>
                                <button
                                  type="button"
                                  className={`admin-icon-btn ${project.featured ? 'starred' : ''}`}
                                  title={project.featured ? 'Hapus dari unggulan' : 'Jadikan unggulan di Beranda'}
                                  onClick={() => toggleFeatured(project)}
                                >
                                  <Star size={15} fill={project.featured ? '#000' : 'none'} />
                                </button>
                                <button
                                  type="button"
                                  className="admin-icon-btn"
                                  title="Edit proyek"
                                  onClick={() => startEdit(project)}
                                >
                                  <Pencil size={15} />
                                </button>
                                <button
                                  type="button"
                                  className="admin-icon-btn danger"
                                  title="Hapus proyek"
                                  onClick={() => handleDelete(project)}
                                >
                                  <Trash2 size={15} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>

              {/* KELOLA TESTIMONI BERANDA */}
              <div className="admin-layout" style={{ marginTop: 28 }}>
                <section className="admin-panel-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                    <div>
                      <h2 style={{ fontSize: 22 }}>
                        {editingTestiId ? 'Edit Testimoni Beranda' : 'Tambah Testimoni Beranda'}
                      </h2>
                      <p style={{ fontSize: 13, color: '#8a8a8a', marginTop: 4 }}>
                        Otomatis tampil di bagian “Cerita Mereka Tentang Kami” pada halaman utama.
                      </p>
                    </div>
                    {editingTestiId && (
                      <button
                        type="button"
                        className="btn-outline-pill"
                        style={{ padding: '6px 14px', fontSize: 13 }}
                        onClick={() => {
                          setEditingTestiId(null);
                          setTestiForm(EMPTY_TESTIMONIAL_FORM);
                        }}
                      >
                        Batal Edit
                      </button>
                    )}
                  </div>

                  <form onSubmit={handleTestiSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <div className="form-group">
                      <label className="form-label" htmlFor="testi-name">Nama Pelanggan *</label>
                      <input
                        id="testi-name"
                        type="text"
                        className="form-input"
                        placeholder="Contoh: Bapak Ahmad S."
                        value={testiForm.name}
                        onChange={(e) => setTestiForm((prev) => ({ ...prev, name: e.target.value }))}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="testi-role">Keterangan / Lokasi</label>
                      <input
                        id="testi-role"
                        type="text"
                        className="form-input"
                        placeholder="Contoh: Bangun Rumah • Bogor"
                        value={testiForm.role}
                        onChange={(e) => setTestiForm((prev) => ({ ...prev, role: e.target.value }))}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="testi-rating">Rating Bintang</label>
                      <select
                        id="testi-rating"
                        className="form-select"
                        value={testiForm.rating}
                        onChange={(e) => setTestiForm((prev) => ({ ...prev, rating: Number(e.target.value) }))}
                      >
                        <option value={5}>5 Bintang</option>
                        <option value={4}>4 Bintang</option>
                        <option value={3}>3 Bintang</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="testi-quote">Isi Testimoni *</label>
                      <textarea
                        id="testi-quote"
                        className="form-textarea"
                        rows={4}
                        placeholder="Tulis pengalaman pelanggan..."
                        value={testiForm.quote}
                        onChange={(e) => setTestiForm((prev) => ({ ...prev, quote: e.target.value }))}
                        required
                      />
                    </div>

                    <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'space-between', marginTop: 4 }}>
                      <span>{editingTestiId ? 'Simpan Perubahan Testimoni' : 'Tambahkan Testimoni'}</span>
                      <span className="btn-icon-circle">
                        <Plus size={18} />
                      </span>
                    </button>
                  </form>
                </section>

                <section className="admin-panel-card">
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 18 }}>
                    <div>
                      <h2 style={{ fontSize: 22 }}>Daftar Testimoni Beranda ({testimonials.length})</h2>
                      <p style={{ fontSize: 13, color: '#8a8a8a', marginTop: 4 }}>
                        Kelola testimoni yang ditampilkan di web utama.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn-outline-pill"
                      style={{ padding: '8px 16px', fontSize: 13 }}
                      onClick={handleResetTesti}
                    >
                      <RotateCcw size={14} />
                      Reset Testimoni
                    </button>
                  </div>

                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Pelanggan</th>
                          <th>Testimoni</th>
                          <th>Rating</th>
                          <th>Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {testimonials.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <div style={{ fontWeight: 700, color: '#000' }}>{item.name}</div>
                              <div style={{ fontSize: 12, color: '#8a8a8a', marginTop: 2 }}>{item.role}</div>
                            </td>
                            <td style={{ maxWidth: 320, fontSize: 13, color: '#4b4b4b' }}>
                              “{item.quote}”
                            </td>
                            <td>
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 700, fontSize: 13 }}>
                                <Star size={14} fill="#dfad06" color="#dfad06" />
                                {item.rating || 5}
                              </span>
                            </td>
                            <td>
                              <div style={{ display: 'flex', gap: 6 }}>
                                <button
                                  type="button"
                                  className="admin-icon-btn"
                                  title="Edit testimoni"
                                  onClick={() => startEditTesti(item)}
                                >
                                  <Pencil size={15} />
                                </button>
                                <button
                                  type="button"
                                  className="admin-icon-btn danger"
                                  title="Hapus testimoni"
                                  onClick={() => handleDeleteTesti(item)}
                                >
                                  <Trash2 size={15} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
