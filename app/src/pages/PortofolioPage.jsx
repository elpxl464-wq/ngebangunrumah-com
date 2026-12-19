import React, { useMemo, useState } from 'react';
import { MapPin, ArrowUpRight, Search, Plus } from 'lucide-react';
import { Header, Footer, WhatsAppFloat, PageHero } from '../components/SiteChrome';
import { ProjectMedia } from '../components/ArchVisual';
import ProjectModal from '../components/ProjectModal';
import { useProjects } from '../data/projectsStore';

const CATEGORIES = [
  'Semua',
  'Bangun Rumah',
  'Renovasi Rumah',
  'Design Arsitek',
  'Bangun Kost',
  'Ruko & Komersial',
];

export default function PortofolioPage() {
  const projects = useProjects();
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [query, setQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchCat = activeCategory === 'Semua' || p.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [projects, activeCategory, query]);

  return (
    <>
      <Header activePath="/portofolio/" />

      <main>
        <PageHero title="Portofolio" breadcrumbLabel="Portofolio" theme="kost-modern" />

        <section className="rounded-sheet">
          <div className="container">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <div>
                <h2 style={{ fontSize: 'clamp(1.6rem, 2.6vw, 2.2rem)' }}>
                  Hasil Karya Kami ({filtered.length} Proyek)
                </h2>
                <p style={{ color: '#8a8a8a', fontSize: 15, marginTop: 4 }}>
                  Data proyek tersinkron otomatis dengan Panel Admin MAZID KONTRAKTOR.
                </p>
              </div>
              <a href="/admin/" className="btn-gold">
                <span>Tambah Proyek Baru</span>
                <span className="btn-icon-circle">
                  <Plus size={18} />
                </span>
              </a>
            </div>

            <div className="filter-bar">
              <div className="filter-pills">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="search-input-wrap">
                <Search size={16} />
                <input
                  type="search"
                  className="search-input"
                  placeholder="Cari judul atau lokasi..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </div>

            {filtered.length === 0 ? (
              <div
                style={{
                  textAlign: 'center',
                  padding: '64px 24px',
                  background: '#f6f3ec',
                  borderRadius: 30,
                }}
              >
                <h3 style={{ fontSize: 22, marginBottom: 8 }}>Belum ada proyek yang cocok</h3>
                <p style={{ color: '#4b4b4b', marginBottom: 20 }}>
                  Coba ubah filter pencarian atau tambahkan proyek baru lewat Panel Admin.
                </p>
                <a href="/admin/" className="btn-dark">
                  <span>Buka Panel Admin</span>
                  <span className="btn-icon-circle">
                    <Plus size={16} />
                  </span>
                </a>
              </div>
            ) : (
              <div className="portfolio-list">
                {filtered.map((project) => {
                  const statusClass =
                    project.status === 'COMPLETED'
                      ? 'status-completed'
                      : project.status === 'ON PROGRESS'
                      ? 'status-progress'
                      : 'status-planning';

                  return (
                    <article key={project.id} className="portfolio-card-row">
                      <div className="portfolio-row-media">
                        <ProjectMedia project={project} />
                      </div>
                      <div className="portfolio-row-panel">
                        <div>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
                            <span className={`status-badge ${statusClass}`}>{project.status}</span>
                            <span className="status-badge" style={{ background: '#f6f3ec', color: '#000' }}>
                              {project.category}
                            </span>
                            {project.featured && (
                              <span className="status-badge" style={{ background: '#1b1f12', color: '#e4ed64' }}>
                                UNGGULAN
                              </span>
                            )}
                          </div>

                          <h3 style={{ fontSize: 'clamp(1.3rem, 2.1vw, 1.75rem)', marginBottom: 10 }}>
                            {project.title}
                          </h3>

                          {project.testimonial ? (
                            <p style={{ fontSize: 14, color: '#4b4b4b', fontStyle: 'italic', lineHeight: 1.6 }}>
                              “{project.testimonial}”
                            </p>
                          ) : (
                            <p style={{ fontSize: 14, color: '#4b4b4b', lineHeight: 1.6 }}>
                              {project.description}
                            </p>
                          )}
                        </div>

                        <div className="portfolio-row-footer">
                          <div>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 700, color: '#000' }}>
                              <MapPin size={15} color="#d4a506" />
                              {project.location}
                            </div>
                            <div style={{ fontSize: 12, color: '#8a8a8a', marginTop: 2 }}>
                              {project.area} • {project.floors} • {project.year}
                            </div>
                          </div>
                          <button
                            type="button"
                            className="portfolio-row-arrow"
                            aria-label={`Lihat detail ${project.title}`}
                            onClick={() => setSelectedProject(project)}
                          >
                            <ArrowUpRight size={20} />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
