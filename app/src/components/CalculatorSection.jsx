import React, { useMemo, useState } from 'react';
import { ArrowRight, Calculator, CheckCircle2 } from 'lucide-react';
import { LOCATIONS, waLink } from '../data/siteData';

const AREA_OPTIONS = [
  { label: '10–30 m²', mid: 25 },
  { label: '30–50 m²', mid: 40 },
  { label: '50–75 m²', mid: 65 },
  { label: '75–100 m²', mid: 90 },
  { label: '100–150 m²', mid: 125 },
  { label: '150–200 m²', mid: 175 },
  { label: '250–300 m²', mid: 275 },
  { label: '300–500 m²', mid: 400 },
  { label: '500–1000 m²', mid: 700 },
];

const RATE_PER_M2 = {
  'Jasa Bangun': { low: 4500000, high: 6500000 },
  'Jasa Renovasi': { low: 3000000, high: 5000000 },
  'Jasa Design Arsitek': { low: 120000, high: 250000 },
};

function formatRupiah(num) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(num);
}

export default function CalculatorSection() {
  const [form, setForm] = useState({
    name: '',
    whatsapp: '',
    location: 'Jakarta',
    service: 'Jasa Bangun',
    buildingType: 'Rumah',
    hasDesign: 'Belum Ada',
    area: '75–100 m²',
    floors: '2 Lantai',
    surveyPromo: 'Bersedia',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const estimate = useMemo(() => {
    const areaObj = AREA_OPTIONS.find((a) => a.label === form.area) || AREA_OPTIONS[3];
    const rate = RATE_PER_M2[form.service] || RATE_PER_M2['Jasa Bangun'];
    const floorCount = parseInt(form.floors, 10) || 1;
    const multiplier = form.service === 'Jasa Design Arsitek' ? 1 : 1 + (floorCount - 1) * 0.08;
    const low = Math.round(areaObj.mid * rate.low * multiplier);
    const high = Math.round(areaObj.mid * rate.high * multiplier);
    return { low, high };
  }, [form.area, form.floors, form.service]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const msg = [
      'Halo MAZID KONTRAKTOR, saya ingin konsultasi estimasi proyek:',
      `Nama: ${form.name || '-'}`,
      `No WA: ${form.whatsapp || '-'}`,
      `Lokasi: ${form.location}`,
      `Layanan: ${form.service}`,
      `Jenis Bangunan: ${form.buildingType}`,
      `Status Desain: ${form.hasDesign}`,
      `Luas Total: ${form.area}`,
      `Jumlah Lantai: ${form.floors}`,
      `Promo Survei Gratis: ${form.surveyPromo}`,
      `Catatan: ${form.notes || '-'}`,
    ].join('\n');
    window.open(waLink(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="kalkulator" className="section-white">
      <div className="container">
        <div className="calc-layout">
          <div>
            <span className="section-badge">
              <Calculator size={13} />
              Kalkulator Harga
            </span>
            <h2 className="section-heading">Kalkulator Konstruksi</h2>
            <p style={{ marginTop: 14, color: '#4b4b4b', fontSize: 16, lineHeight: 1.7 }}>
              Hitung gambaran awal kebutuhan biaya bangun, renovasi, atau desain arsitek Anda secara cepat, lalu diskusikan rincian RAB bersama tim ahli MAZID KONTRAKTOR.
            </p>

            <div className="calc-estimate-box">
              <div className="calc-estimate-label">Estimasi Indikatif ({form.service})</div>
              <div className="calc-estimate-value">
                {formatRupiah(estimate.low)} – {formatRupiah(estimate.high)}
              </div>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.72)', lineHeight: 1.55 }}>
                *Perhitungan ini adalah simulasi awal untuk {form.buildingType} luas {form.area} ({form.floors}). Nilai akhir ditentukan setelah survei lokasi dan penyusunan RAB resmi.
              </p>
            </div>

            <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                'Gratis konsultasi awal via WhatsApp 085888888',
                'Tanpa biaya survei untuk wilayah cakupan layanan',
                'Rincian RAB transparan per item pekerjaan',
              ].map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: '#1b1f12', fontWeight: 600 }}>
                  <CheckCircle2 size={18} color="#22c15e" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <form className="calc-form-card" onSubmit={handleSubmit}>
            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="calc-name">Nama Anda *</label>
                <input
                  id="calc-name"
                  className="form-control"
                  type="text"
                  required
                  placeholder="Contoh: Budi Santoso"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="calc-wa">No WhatsApp *</label>
                <input
                  id="calc-wa"
                  className="form-control"
                  type="tel"
                  required
                  placeholder="Contoh: 0812xxxxxxxx"
                  value={form.whatsapp}
                  onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="calc-loc">Lokasi Proyek *</label>
                <select
                  id="calc-loc"
                  className="form-control"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                >
                  {LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="calc-svc">Layanan Dibutuhkan *</label>
                <select
                  id="calc-svc"
                  className="form-control"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  <option value="Jasa Bangun">Jasa Bangun</option>
                  <option value="Jasa Renovasi">Jasa Renovasi</option>
                  <option value="Jasa Design Arsitek">Jasa Design Arsitek</option>
                </select>
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="calc-type">Jenis Bangunan *</label>
                <select
                  id="calc-type"
                  className="form-control"
                  value={form.buildingType}
                  onChange={(e) => setForm({ ...form, buildingType: e.target.value })}
                >
                  <option value="Rumah">Rumah</option>
                  <option value="Kantor">Kantor</option>
                  <option value="Kontrakan">Kontrakan</option>
                  <option value="Kost">Kost</option>
                  <option value="Ruko">Ruko</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="calc-design">Sudah Memiliki Desain?</label>
                <select
                  id="calc-design"
                  className="form-control"
                  value={form.hasDesign}
                  onChange={(e) => setForm({ ...form, hasDesign: e.target.value })}
                >
                  <option value="Belum Ada">Belum Ada</option>
                  <option value="Sudah Ada">Sudah Ada</option>
                </select>
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="calc-area">Luas Total (P × L)</label>
                <select
                  id="calc-area"
                  className="form-control"
                  value={form.area}
                  onChange={(e) => setForm({ ...form, area: e.target.value })}
                >
                  {AREA_OPTIONS.map((a) => (
                    <option key={a.label} value={a.label}>{a.label}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="calc-floors">Jumlah Lantai</label>
                <select
                  id="calc-floors"
                  className="form-control"
                  value={form.floors}
                  onChange={(e) => setForm({ ...form, floors: e.target.value })}
                >
                  <option value="1 Lantai">1 Lantai</option>
                  <option value="2 Lantai">2 Lantai</option>
                  <option value="3 Lantai">3 Lantai</option>
                  <option value="4 Lantai">4 Lantai</option>
                  <option value="5 Lantai">5 Lantai</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="calc-notes">Tuliskan Keinginan Anda</label>
              <textarea
                id="calc-notes"
                rows={3}
                className="form-control"
                placeholder="Ceritakan konsep rumah, jumlah kamar, atau target waktu pengerjaan..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>

            <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'space-between' }}>
              <span>Hitung & Kirim via WhatsApp</span>
              <span className="btn-icon-circle">
                <ArrowRight size={18} />
              </span>
            </button>

            {submitted && (
              <p style={{ marginTop: 12, fontSize: 13, color: '#15803d', fontWeight: 600 }}>
                Ringkasan estimasi siap dikirim ke WhatsApp MAZID KONTRAKTOR (085888888).
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
