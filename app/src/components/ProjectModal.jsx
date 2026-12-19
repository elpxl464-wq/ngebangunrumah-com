import React, { useEffect } from 'react';
import { X, MapPin, Ruler, Layers, Clock, Calendar, MessageCircle } from 'lucide-react';
import { ProjectMedia } from './ArchVisual';
import { waLink } from '../data/siteData';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const statusClass =
    project.status === 'COMPLETED'
      ? 'status-completed'
      : project.status === 'ON PROGRESS'
      ? 'status-progress'
      : 'status-planning';

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" aria-label="Tutup detail proyek" onClick={onClose}>
          <X size={20} />
        </button>

        <div style={{ aspectRatio: '16 / 9', overflow: 'hidden', background: '#1b1f12' }}>
          <ProjectMedia project={project} />
        </div>

        <div style={{ padding: '28px 30px 32px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            <span className={`status-badge ${statusClass}`}>{project.status}</span>
            <span className="status-badge" style={{ background: '#f6f3ec', color: '#000' }}>
              {project.category}
            </span>
          </div>

          <h2 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.95rem)', marginBottom: 8 }}>
            {project.title}
          </h2>
          <p style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#4b4b4b', fontSize: 14, fontWeight: 600 }}>
            <MapPin size={15} />
            {project.location}
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
              gap: 12,
              margin: '22px 0',
              padding: 18,
              background: '#f6f3ec',
              borderRadius: 20,
            }}
          >
            <div>
              <div style={{ fontSize: 11, color: '#8a8a8a', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                <Ruler size={12} /> LUAS
              </div>
              <div style={{ fontWeight: 700, color: '#000', marginTop: 2 }}>{project.area || '-'}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: '#8a8a8a', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                <Layers size={12} /> LANTAI
              </div>
              <div style={{ fontWeight: 700, color: '#000', marginTop: 2 }}>{project.floors || '-'}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: '#8a8a8a', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                <Clock size={12} /> DURASI
              </div>
              <div style={{ fontWeight: 700, color: '#000', marginTop: 2 }}>{project.duration || '-'}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: '#8a8a8a', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                <Calendar size={12} /> TAHUN
              </div>
              <div style={{ fontWeight: 700, color: '#000', marginTop: 2 }}>{project.year || '-'}</div>
            </div>
          </div>

          {project.description && (
            <p style={{ fontSize: 15, lineHeight: 1.7, color: '#4b4b4b', marginBottom: 20 }}>
              {project.description}
            </p>
          )}

          {project.testimonial && (
            <blockquote
              style={{
                margin: '0 0 24px',
                padding: '16px 20px',
                background: '#fbfbfa',
                borderLeft: '4px solid #dfad06',
                borderRadius: '0 14px 14px 0',
                fontStyle: 'italic',
                color: '#1b1f12',
                fontSize: 14,
              }}
            >
              “{project.testimonial}”
            </blockquote>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a
              href={waLink(`Halo MAZID KONTRAKTOR, saya tertarik dengan proyek "${project.title}" di ${project.location} dan ingin berkonsultasi.`)}
              target="_blank"
              rel="noreferrer"
              className="btn-gold"
            >
              <span>Konsultasikan Proyek Serupa</span>
              <span className="btn-icon-circle">
                <MessageCircle size={17} />
              </span>
            </a>
            <button type="button" className="btn-outline-pill" onClick={onClose}>
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
