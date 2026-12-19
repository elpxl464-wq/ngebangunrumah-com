import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { Header, Footer, WhatsAppFloat, PageHero } from '../components/SiteChrome';
import { ArchVisual } from '../components/ArchVisual';
import CalculatorSection from '../components/CalculatorSection';
import { SERVICES, PROCESS_STEPS, BRAND, waLink } from '../data/siteData';

export default function LayananPage() {
  return (
    <>
      <Header activePath="/layanan-kami/" />

      <main>
        <PageHero title="Layanan Kami" breadcrumbLabel="Layanan Kami" theme="commercial-ruko" />

        <section className="rounded-sheet">
          <div className="container">
            <div style={{ maxWidth: 720, marginBottom: 42 }}>
              <span className="section-badge">{BRAND.name}</span>
              <h2 className="section-heading">
                Solusi Konstruksi Lengkap dari Konsep hingga Serah Terima
              </h2>
              <p className="text-display-lead" style={{ marginTop: 14, color: '#1b1f12' }}>
                Bangun, desain, dan renovasi dengan sistem kerja terukur.
              </p>
              <p style={{ marginTop: 12, color: '#8a8a8a', fontSize: 18, lineHeight: 1.7 }}>
                Kami melayani pembangunan rumah tinggal baru, desain arsitektur menyeluruh, serta renovasi sebagian maupun total dengan standar kerja profesional dan biaya transparan.
              </p>
            </div>

            <div className="services-grid">
              {SERVICES.map((service) => (
                <article key={service.id} className="service-card service-card-light">
                  <div className="service-card-media">
                    <ArchVisual theme={service.theme} />
                    <span className="service-card-notch">{service.badge}</span>
                  </div>
                  <div className="service-card-body">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <ul className="service-card-features">
                      {service.features.map((feat) => (
                        <li key={feat}>
                          <Check size={16} color="#15803d" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={waLink(`Halo MAZID KONTRAKTOR, saya tertarik dengan layanan ${service.title}.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-gold"
                      style={{ marginTop: 16, width: 'fit-content' }}
                    >
                      <span>Konsultasi {service.title}</span>
                      <span className="btn-icon-circle">
                        <ArrowRight size={16} />
                      </span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-cream" style={{ borderRadius: 50 }}>
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto' }}>
              <span className="section-badge">Tahapan Kerja</span>
              <h2 className="section-heading">Alur Pengerjaan Terstruktur</h2>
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
          </div>
        </section>

        <CalculatorSection />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
