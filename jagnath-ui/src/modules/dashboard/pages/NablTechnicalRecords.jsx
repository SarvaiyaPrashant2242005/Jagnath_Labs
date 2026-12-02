import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaLeaf, FaBroom, FaFireExtinguisher, FaFirstAid, FaExclamationTriangle, FaClipboardCheck } from 'react-icons/fa';

const TECHNICAL_RECORDS = [
  {
    id: 'env',
    title: 'Environment Record',
    formatNo: '6.3 F - 01',
    description: 'Laboratory environmental conditions, temperature, and humidity monitoring log.',
    icon: <FaLeaf size={22} />,
    color: '#059669',
    bg: '#ecfdf5',
    border: '#a7f3d0'
  },
  {
    id: 'housekeeping',
    title: 'House Keeping',
    formatNo: '6.3 F - 02',
    description: 'Daily laboratory cleanliness, sanitization, and workspace maintenance checklist.',
    icon: <FaBroom size={22} />,
    color: '#0284c7',
    bg: '#e0f2fe',
    border: '#bae6fd'
  },
  {
    id: 'fire',
    title: 'Fire Fighting Record',
    formatNo: '6.3 F - 04',
    description: 'Fire extinguisher inspection, safety drill, and emergency equipment log.',
    icon: <FaFireExtinguisher size={22} />,
    color: '#dc2626',
    bg: '#fef2f2',
    border: '#fecaca'
  },
  {
    id: 'firstaid',
    title: 'First Aid Record',
    formatNo: '6.3 F - 05',
    description: 'First aid kit inventory, replenishment, and medical assistance register.',
    icon: <FaFirstAid size={22} />,
    color: '#d97706',
    bg: '#fffbeb',
    border: '#fde68a'
  },
  {
    id: 'accident',
    title: 'Accident History',
    formatNo: '6.3 F - 06',
    description: 'Laboratory incident, near-miss, and corrective action tracking register.',
    icon: <FaExclamationTriangle size={22} />,
    color: '#7c3aed',
    bg: '#f5f3ff',
    border: '#ddd6fe'
  }
];

const NablTechnicalRecords = () => {
  const navigate = useNavigate();
  return (
    <div style={{ padding: '1.5rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.75rem' }}>
        <div style={{
          width: '44px',
          height: '44px',
          borderRadius: '12px',
          background: '#f0fdfa',
          color: '#0d9488',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid #99f6e4'
        }}>
          <FaClipboardCheck size={22} />
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>
            NABL Technical Manager — Facility &amp; Safety Records
          </h1>
          <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.88rem', color: '#64748b' }}>
            ISO/IEC 17025:2017 Clause 6.3 Facility &amp; Environmental Conditions Forms
          </p>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.25rem'
      }}>
        {TECHNICAL_RECORDS.map((rec) => (
          <div
            key={rec.id}
            onClick={() => {
              if (rec.id === 'env') navigate('/nabl-technical/environment-record');
              if (rec.id === 'housekeeping') navigate('/nabl-technical/housekeeping');
            }}
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              border: '1px solid #e2e8f0',
              padding: '1.5rem',
              boxShadow: '0 4px 16px -2px rgba(15, 23, 42, 0.05)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
              transition: 'transform 0.18s ease, box-shadow 0.18s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 12px 24px -6px rgba(15, 23, 42, 0.12)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 16px -2px rgba(15, 23, 42, 0.05)';
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: rec.bg,
                color: rec.color,
                border: `1px solid ${rec.border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {rec.icon}
              </div>
              <span style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                padding: '0.3rem 0.75rem',
                borderRadius: '999px',
                background: rec.bg,
                color: rec.color,
                border: `1px solid ${rec.border}`
              }}>
                {rec.formatNo}
              </span>
            </div>

            <div>
              <h3 style={{ margin: '0 0 0.35rem 0', fontSize: '1.12rem', fontWeight: 700, color: '#0f172a' }}>
                {rec.title}
              </h3>
              <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b', lineHeight: 1.5 }}>
                {rec.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NablTechnicalRecords;

