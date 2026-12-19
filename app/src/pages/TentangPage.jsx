import React from 'react';
import { ArrowUpRight, ArrowRight, ShieldCheck, Target, Compass } from 'lucide-react';
import { Header, Footer, WhatsAppFloat, PageHero } from '../components/SiteChrome';
import { ArchVisual } from '../components/ArchVisual';
import { BRAND, TEAM_MEMBERS, PARTNERS, waLink } from '../data/siteData';

export default function TentangPage() {
  return (
    <>
      <Header activePath="/tentang-kami/" />

      <main>
        <PageHero title="Tentang Kami" breadcrumbLabel="Tentang Kami" theme="modern-townhouse" />

        <section className="rounded-sheet">
          <div className="container">
            <div className="intro-grid">
              <div style={{ borderRadius: 30, overflow: 'hidden', aspectRatio: '4 / 3' }}>
                <ArchVisual theme="construction-site" />
              </div>
              <div className="intro-copy">
                <span className="section-badge">{BRAND.name}</span>
                <p className="intro-lead">
                  {BRAND.name} adalah perusahaan yang bergerak di bidang perencanaan arsitektur, pelaksanaan konstruksi bangunan, serta desain interior dan eksterior hunian maupun komersial.
                </p>
                <p>
                  Kami menyediakan layanan menyeluruh dalam merancang dan membangun ruang yang fungsional, estetis, dan tahan lama. Mengutamakan transparansi anggaran serta ketelitian teknis sejak perencanaan awal hingga serah terima kunci.
                </p>
                <p>
                  Hubungi layanan konsultasi kami di <strong>{BRAND.phoneDisplay}</strong> untuk mendiskusikan rencana pembangunan rumah impian atau renovasi properti Anda.
                </p>
                <a href={waLink()} target="_blank" rel="noreferrer" className="btn-gold">
                  <span>Jadwalkan Konsultasi</span>
                  <span className="btn-icon-circle">
                    <ArrowRight size={18} />
                  </span>
                </a>
              </div>
            </div>

            <div className="stats-grid" style={{ marginTop: 72 }}>
              <div className="stat-card">
                <span className="concern-icon" style={{ marginBottom: 14 }}>
                  <Target size={22} />
                </span>
                <div className="stat-label">Visi Kami</div>
                <p style={{ marginTop: 8, fontSize: 15, color: '#4b4b4b' }}>
                  Menjadi mitra kontraktor pilihan utama yang dikenal karena ketepatan mutu, kejujuran anggaran, dan kenyamanan proses.
                </p>
              </div>
              <div className="stat-card">
                <span className="concern-icon" style={{ marginBottom: 14 }}>
                  <Compass size={22} />
                </span>
                <div className="stat-label">Misi Kami</div>
                <p style={{ marginTop: 8, fontSize: 15, color: '#4b4b4b' }}>
                  Menghadirkan desain cerdas dan pelaksanaan konstruksi berstandar tinggi dengan pengawasan terintegrasi setiap pekan.
                </p>
              </div>
              <div className="stat-card">
                <span className="concern-icon" style={{ marginBottom: 14 }}>
                  <ShieldCheck size={22} />
                </span>
                <div className="stat-label">Komitmen Garansi</div>
                <p style={{ marginTop: 8, fontSize: 15, color: '#4b4b4b' }}>
                  Memberikan perlindungan SPK resmi, laporan progres transparan, serta masa garansi pemeliharaan pasca serah terima.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-cream" style={{ borderRadius: 50, marginBottom: 40 }}>
          <div className="container">
            <span className="section-badge">Tim Profesional</span>
            <h2 className="section-heading">Tim di Balik Setiap Proyek</h2>
            <div className="team-grid">
              {TEAM_MEMBERS.map((member) => (
                <article key={member.name} className="team-card">
                  <span className="team-corner-btn" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                  <div className="team-avatar">{member.initials}</div>
                  <div>
                    <div className="team-role">{member.role}</div>
                    <h3 className="team-name">{member.name}</h3>
                  </div>
                </article>
              ))}
            </div>

            <div className="partners-strip">
              {PARTNERS.map((p) => (
                <span key={p} className="partner-chip">{p}</span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
