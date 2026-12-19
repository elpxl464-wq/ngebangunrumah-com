import React, { useState } from 'react';
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  LayoutDashboard,
  ChevronRight,
  MapPin,
  Clock,
  Mail,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { ArchVisual } from './ArchVisual';
import { BRAND, NAV_ITEMS, waLink } from '../data/siteData';

export function Header({ activePath = '/' }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <div className="header-pill">
          <div className="header-left">
            <a href="/" className="brand-link" aria-label={BRAND.name}>
              <BrandLogo variant="dark" />
            </a>
            <span className="header-divider" aria-hidden="true" />
            <nav className="header-nav" aria-label="Menu Utama">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === '/'
                    ? activePath === '/' || activePath === '/jasa-kontraktor-rumah/'
                    : activePath === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="/admin/"
                className={`nav-link nav-link-admin ${activePath === '/admin/' ? 'active' : ''}`}
              >
                <LayoutDashboard size={14} />
                Admin
              </a>
            </nav>
          </div>

          <div className="header-right">
            <span className="consult-label">Layanan Konsultasi:</span>
            <a
              href={waLink('Halo MAZID KONTRAKTOR, saya ingin berkonsultasi.')}
              target="_blank"
              rel="noreferrer"
              className="phone-pill"
            >
              <Phone size={14} />
              {BRAND.phoneDisplay}
            </a>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Buka menu navigasi"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          className="mobile-drawer-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Menu Navigasi Mobile"
          onClick={() => setMenuOpen(false)}
        >
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-drawer-header">
              <BrandLogo variant="dark" size="sm" />
              <button
                type="button"
                className="mobile-drawer-close"
                aria-label="Tutup menu"
                onClick={() => setMenuOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="mobile-drawer-links">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === '/'
                    ? activePath === '/' || activePath === '/jasa-kontraktor-rumah/'
                    : activePath === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`mobile-drawer-link ${isActive ? 'active' : ''}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{item.label}</span>
                    <ChevronRight size={18} />
                  </a>
                );
              })}
              <a
                href="/admin/"
                className={`mobile-drawer-link ${activePath === '/admin/' ? 'active' : ''}`}
                style={{ background: '#e4ed64', marginTop: 8 }}
                onClick={() => setMenuOpen(false)}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <LayoutDashboard size={18} />
                  Panel Admin Proyek
                </span>
                <ChevronRight size={18} />
              </a>
            </div>

            <div style={{ marginTop: 'auto', paddingTop: 20, borderTop: '1px solid #e0e0e0' }}>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#8a8a8a', marginBottom: 8 }}>
                LAYANAN KONSULTASI
              </p>
              <a
                href={waLink()}
                target="_blank"
                rel="noreferrer"
                className="btn-gold"
                style={{ width: '100%', justifyContent: 'space-between' }}
              >
                <span>{BRAND.phoneDisplay}</span>
                <span className="btn-icon-circle">
                  <MessageCircle size={17} />
                </span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top-curve" aria-hidden="true" />
      <div className="footer-bg">
        <ArchVisual theme="footer-skyline" />
      </div>
      <div className="footer-overlay" aria-hidden="true" />

      <div className="footer-inner">
        <div className="footer-cta-center">
            <a
              href={waLink('Halo MAZID KONTRAKTOR, saya ingin mendapatkan konsultasi gratis.')}
              target="_blank"
              rel="noreferrer"
              className="footer-circle-cta"
            >
              Dapatkan Konsultasi Gratis
            </a>
            <h2
              style={{
                color: '#fff',
                fontSize: 'clamp(1.7rem, 3.2vw, 2.6rem)',
                marginTop: 28,
                maxWidth: 680,
              }}
            >
              Tanpa drama, hasil sesuai ekspektasi
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.78)', marginTop: 10, maxWidth: 520 }}>
              Kami menawarkan transparansi penuh agar rumah impian Anda selesai tepat waktu bersama {BRAND.name}.
            </p>
          </div>

          <div className="footer-grid">
            <div>
              <a href="/" style={{ display: 'inline-block', marginBottom: 16 }}>
                <BrandLogo variant="light" size="lg" />
              </a>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 15, lineHeight: 1.7, maxWidth: 340 }}>
                Mitra konstruksi tepercaya yang berdedikasi mewujudkan hunian, renovasi, dan bangunan komersial berkualitas tinggi bagi keluarga Indonesia.
              </p>
            </div>

            <nav aria-label="Footer Menu">
              <h3 className="footer-heading">Main Menu</h3>
              <ul className="footer-links">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
                <li>
                  <a href="/admin/">Panel Admin</a>
                </li>
              </ul>
            </nav>

            <div>
              <h3 className="footer-heading">Layanan</h3>
              <ul className="footer-links">
                <li><a href="/layanan-kami/">Bangun Rumah</a></li>
                <li><a href="/layanan-kami/">Design Arsitek</a></li>
                <li><a href="/layanan-kami/">Renovasi Rumah</a></li>
                <li><a href="/portofolio/">Portofolio Proyek</a></li>
                <li><a href="/#kalkulator">Kalkulator Harga</a></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Hubungi Kami</h3>
              <ul className="footer-links">
                <li>
                  <a
                    href={waLink()}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 700, color: '#e4ed64' }}
                  >
                    <Phone size={15} />
                    {BRAND.phoneDisplay}
                  </a>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.75)', fontSize: 14 }}>
                  <Mail size={15} />
                  {BRAND.email}
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.75)', fontSize: 14 }}>
                  <MapPin size={15} />
                  {BRAND.address}
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.75)', fontSize: 14 }}>
                  <Clock size={15} />
                  {BRAND.hours}
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>{BRAND.copyright}</p>
            <div style={{ display: 'flex', gap: 18 }}>
              <a href="/faq/">Kebijakan & Ketentuan</a>
              <a href="/admin/">Kelola Proyek (Admin)</a>
            </div>
          </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-float"
      aria-label="Konsultasi Via WhatsApp"
    >
      <MessageCircle size={19} />
      <span>Konsultasi Via WhatsApp</span>
    </a>
  );
}

export function PageHero({ title, breadcrumbLabel, theme = 'tropical-villa' }) {
  return (
    <section className="page-hero">
      <div className="hero-bg-layer">
        <ArchVisual theme={theme} />
      </div>
      <div className="page-hero-overlay" aria-hidden="true" />
      <div className="page-hero-content">
        <div className="container">
          <h1 className="page-hero-title">{title}</h1>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">•</span>
            <span>{breadcrumbLabel || title}</span>
          </nav>
        </div>
      </div>
    </section>
  );
}
