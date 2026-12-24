import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  AlertTriangle,
  Wallet,
  Boxes,
  HardHat,
  Star,
  Check,
} from 'lucide-react';
import { Header, Footer, WhatsAppFloat } from '../components/SiteChrome';
import { ArchVisual, ProjectMedia } from '../components/ArchVisual';
import CalculatorSection from '../components/CalculatorSection';
import ProjectModal from '../components/ProjectModal';
import {
  BRAND,
  SERVICES,
  CONCERNS,
  ADVANTAGES,
  PROCESS_STEPS,
  PARTNERS,
  waLink,
} from '../data/siteData';
import { useProjects } from '../data/projectsStore';
import { useTestimonials } from '../data/testimonialsStore';

const CONCERN_ICONS = [AlertTriangle, Wallet, Boxes, HardHat];

export default function HomePage() {
  const projects = useProjects();
  const testimonials = useTestimonials();
  const [selectedProject, setSelectedProject] = useState(null);

  const featured = projects.filter((p) => p.featured);
  const displayedProjects = (featured.length >= 4 ? featured : projects).slice(0, 4);

  return (
    <>
      <Header activePath="/" />

      <main>
        {/* HERO SECTION */}
        <section className="hero-home">
          <div className="hero-bg-layer">
            <ArchVisual theme="hero-dusk" />
          </div>
          <div className="hero-overlay" aria-hidden="true" />
          <div className="hero-content">
            <div className="container">
              <div className="hero-grid">
                <div>
                  <span className="section-badge section-badge-dark">
                    {BRAND.name} • {BRAND.phoneDisplay}
                  </span>
                  <h1 className="hero-title">Jasa Kontraktor Rumah</h1>
                  <p className="hero-subtitle">
                    Solusi profesional untuk pembangunan, desain arsitek, dan renovasi rumah Anda dengan hasil rapi, biaya transparan, dan selesai tepat waktu bersama {BRAND.name}.
                  </p>
                  <div className="hero-actions">
                    <a
                      href={waLink('Halo MAZID KONTRAKTOR, saya ingin mendapatkan konsultasi gratis seputar pembangunan / renovasi rumah.')}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-gold"
                    >
                      <span>Dapatkan Konsultasi Gratis</span>
                      <span className="btn-icon-circle">
                        <ArrowRight size={18} />
                      </span>
                    </a>
                    <a href="/portofolio/" className="btn-outline-pill" style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}>
                      Lihat Portofolio
                    </a>
                  </div>
                </div>

                <div className="hero-highlight-card">
                  <div className="hero-highlight-label">Layanan Terpadu</div>
                  <div className="hero-highlight-number">4.9 / 5.0</div>
                  <p className="hero-highlight-desc">
                    Dipercaya 300+ pelanggan untuk proyek bangun rumah, renovasi, kost, dan bangunan komersial dengan sistem pelaporan rutin.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO & STATS */}
        <section className="section-white">
          <div className="container">
            <div className="intro-grid">
              <div>
                <span className="section-badge">{BRAND.name}</span>
                <h2 className="section-heading">
                  Jasa Kontraktor Rumah Modern & Profesional
                </h2>
                <div style={{ marginTop: 28, borderRadius: 30, overflow: 'hidden', aspectRatio: '4 / 3' }}>
                  <ArchVisual theme="construction-site" />
                </div>
              </div>
              <div className="intro-copy">
                <p className="intro-lead">
                  {BRAND.name} hadir sebagai mitra bangun dan renovasi rumah yang tepercaya, terstruktur, dan berpengalaman.
                </p>
                <p>
                  Dengan layanan kami, Anda memperoleh pendampingan menyeluruh mulai dari desain arsitektur, perencanaan struktur, pengadaan material, hingga serah terima kunci. Semua dikerjakan dalam satu sistem terkoordinasi demi menjaga kualitas bangunan dan efisiensi anggaran.
                </p>
                <p>
                  Kami berkomitmen menghadirkan hunian yang kokoh, nyaman, dan sesuai karakter keluarga Anda tanpa drama biaya tersembunyi maupun keterlambatan jadwal.
                </p>
                <a href="/tentang-kami/" className="btn-dark" style={{ marginTop: 8 }}>
                  <span>Tentang Kami</span>
                  <span className="btn-icon-circle">
                    <ArrowRight size={17} />
                  </span>
                </a>
              </div>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">10+ Th</div>
                <div className="stat-label">Pengalaman</div>
                <div className="stat-sub">Perencanaan & pelaksanaan konstruksi hunian</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{projects.length > 6 ? `${150 + projects.length}+` : '150+'}</div>
                <div className="stat-label">Proyek Selesai</div>
                <div className="stat-sub">Rumah tinggal, renovasi, kost & ruko komersial</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">300+</div>
                <div className="stat-label">Pelanggan Puas</div>
                <div className="stat-sub">Komunikasi responsif & garansi pemeliharaan</div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section-olive">
          <div className="container">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20 }}>
              <div>
                <span className="section-badge section-badge-dark">Layanan Perusahaan</span>
                <h2 className="section-heading section-heading-white">
                  Kontraktor Dengan Layanan Profesional
                </h2>
              </div>
              <a href="/layanan-kami/" className="btn-lime">
                <span>Semua Layanan</span>
                <span className="btn-icon-circle">
                  <ArrowRight size={16} />
                </span>
              </a>
            </div>

            <div className="services-grid">
              {SERVICES.map((service) => (
                <article key={service.id} className="service-card">
                  <div className="service-card-media">
                    <ArchVisual theme={service.theme} />
                    <span className="service-card-notch">{service.badge}</span>
                  </div>
                  <div className="service-card-body">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <ul className="service-card-features">
                      {service.features.slice(0, 3).map((feat) => (
                        <li key={feat}>
                          <Check size={15} color="#e4ed64" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONCERNS */}
        <section className="section-white">
          <div className="container">
            <span className="section-badge">{BRAND.name}</span>
            <h2 className="section-heading">Apakah Anda Memiliki Kekhawatiran Ini?</h2>
            <div className="concerns-grid">
              {CONCERNS.map((item, idx) => {
                const Icon = CONCERN_ICONS[idx % CONCERN_ICONS.length];
                return (
                  <div key={item.title} className="concern-card">
                    <span className="concern-icon">
                      <Icon size={22} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ADVANTAGES */}
        <section className="section-black">
          <div className="container">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20 }}>
              <div>
                <span className="section-badge section-badge-dark">Keunggulan Kami</span>
                <h2 className="section-heading section-heading-white" style={{ maxWidth: 640 }}>
                  Bersama kami, proses jadi lebih tenang.
                </h2>
              </div>
              <a href={waLink()} target="_blank" rel="noreferrer" className="btn-gold">
                <span>Dapatkan Konsultasi Gratis</span>
                <span className="btn-icon-circle">
                  <ArrowRight size={18} />
                </span>
              </a>
            </div>

            <div className="advantages-grid">
              {ADVANTAGES.map((adv) => (
                <div key={adv.num} className="advantage-card">
                  <span className="advantage-num">{adv.num}</span>
                  <h3>{adv.title}</h3>
                  <p>{adv.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED PORTFOLIO */}
        <section className="section-cream" style={{ marginTop: 28 }}>
          <div className="container">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20 }}>
              <div>
                <span className="section-badge">Portofolio Proyek</span>
                <h2 className="section-heading">Jelajahi Bukti Kerja Tanpa Drama</h2>
              </div>
              <a href="/admin/" className="btn-outline-pill">
                <Plus size={16} />
                Tambah Proyek via Admin
              </a>
            </div>

            <div className="portfolio-grid-home">
              {displayedProjects.map((project) => (
                <article key={project.id} className="portfolio-card-tall">
                  <div className="portfolio-card-bg">
                    <ProjectMedia project={project} />
                  </div>
                  <div className="portfolio-card-scrim" aria-hidden="true" />
                  <div className="portfolio-card-content">
                    <span className="portfolio-location-pill">
                      <MapPin size={14} />
                      {project.location}
                    </span>
                    <h3>{project.title}</h3>
                    <button
                      type="button"
                      className="portfolio-explore-btn"
                      onClick={() => setSelectedProject(project)}
                    >
                      <span>Explore Project</span>
                      <span className="circle-arrow">
                        <ArrowUpRight size={15} />
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 42 }}>
              <a href="/portofolio/" className="btn-lime">
                <span>Jelajahi PORTOFOLIO Lainnya ({projects.length} Proyek)</span>
                <span className="btn-icon-circle">
                  <ArrowRight size={16} />
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* CALCULATOR */}
        <CalculatorSection />

        {/* TESTIMONIALS */}
        <section className="section-cream">
          <div className="container">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20 }}>
              <div>
                <span className="section-badge">Testimoni Pelanggan</span>
                <h2 className="section-heading">Cerita Mereka Tentang Kami</h2>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: '#fff', padding: '12px 22px', borderRadius: 80 }}>
                <Star size={24} fill="#dfad06" color="#dfad06" />
                <div>
                  <div style={{ fontWeight: 800, fontSize: 20, color: '#000', lineHeight: 1 }}>4.9</div>
                  <div style={{ fontSize: 12, color: '#8a8a8a' }}>300+ Pelanggan</div>
                </div>
              </div>
            </div>

            <div className="testimonials-grid">
              {testimonials.map((item) => (
                <article key={item.id || item.name} className="testimonial-card">
                  <div>
                    <div className="testimonial-stars" style={{ marginBottom: 14 }}>
                      {Array.from({ length: item.rating || 5 }).map((_, i) => (
                        <Star key={i} size={15} fill="#dfad06" color="#dfad06" />
                      ))}
                    </div>
                    <p className="testimonial-quote">“{item.quote}”</p>
                  </div>
                  <div>
                    <div className="testimonial-author">{item.name}</div>
                    <div className="testimonial-role">{item.role}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS STEPS */}
        <section className="section-white">
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto' }}>
              <span className="section-badge">Tahapan Kerja</span>
              <h2 className="section-heading">Alur Tahapan Kerja Kami</h2>
              <p style={{ marginTop: 12, color: '#4b4b4b' }}>
                Setiap proyek dijalankan secara terstruktur, transparan, dan tepat waktu melalui lima tahapan terukur.
              </p>
            </div>

            <div className="process-grid">
              {PROCESS_STEPS.map((step) => (
                <div key={step.num} className="process-card">
                  <span className="process-step-num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>

            <div className="partners-strip">
              {PARTNERS.map((partner) => (
                <span key={partner} className="partner-chip">
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
