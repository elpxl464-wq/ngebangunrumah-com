import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Header, Footer, WhatsAppFloat, PageHero } from '../components/SiteChrome';
import { FAQ_ITEMS, BRAND, waLink } from '../data/siteData';

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <Header activePath="/faq/" />

      <main>
        <PageHero title="FAQ" breadcrumbLabel="FAQ" theme="tropical-villa" />

        <section className="rounded-sheet rounded-sheet-faq">
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 44px' }}>
              <span className="section-badge">Pusat Bantuan</span>
              <h2 className="section-heading">Pertanyaan yang Sering Diajukan</h2>
              <p style={{ marginTop: 12, color: '#8a8a8a', fontSize: 18 }}>
                Temukan informasi seputar survei gratis, desain 3D, RAB, kontrak kerja, termin pembayaran, hingga garansi di {BRAND.name}.
              </p>
            </div>

            <div className="faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.q} className="faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="faq-icon-box" aria-hidden="true">
                        <ChevronDown size={15} />
                      </span>
                    </button>
                    {isOpen && <div className="faq-body">{item.a}</div>}
                  </div>
                );
              })}
            </div>

            <div
              style={{
                maxWidth: 1140,
                margin: '48px auto 0',
                padding: '36px 32px',
                borderRadius: 30,
                background: '#f6f3ec',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 20,
              }}
            >
              <div>
                <h3 style={{ fontSize: 22, marginBottom: 6 }}>Masih punya pertanyaan lain?</h3>
                <p style={{ color: '#4b4b4b', fontSize: 15 }}>
                  Tim {BRAND.name} siap membantu langsung melalui WhatsApp di <strong>{BRAND.phoneDisplay}</strong>.
                </p>
              </div>
              <a href={waLink()} target="_blank" rel="noreferrer" className="btn-gold">
                <span>Tanya Tim Kami</span>
                <span className="btn-icon-circle">
                  <ArrowRight size={18} />
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
