import React, { useState, useMemo } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { FaClipboardCheck, FaPlus, FaSearch, FaEye, FaEdit, FaDownload, FaPrint, FaTrash, FaChevronRight, FaArrowLeft } from 'react-icons/fa';
import { NABL_CATEGORIES, NABL_QUALITY_CATEGORIES, getSavedRecords, deleteFormRecord } from '../services/nablRegistry';
import ConfirmDialog from '../../../shared/components/ConfirmDialog/ConfirmDialog';

const NablTechnicalRecords = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isQuality = location.pathname.startsWith('/nabl-quality');
  const basePath = isQuality ? '/nabl-quality' : '/nabl-technical';
  const sectionLabel = isQuality ? 'NABL / Quality' : 'NABL / Technical';
  const categories = isQuality ? NABL_QUALITY_CATEGORIES : NABL_CATEGORIES;
  const { categoryId, formKey } = useParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');
  const [refreshTick, setRefreshTick] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const selectedCategory = useMemo(
    () => categories.find((c) => c.id === categoryId) || null,
    [categories, categoryId]
  );

  const selectedForm = useMemo(() => {
    if (!formKey) return null;
    for (const cat of categories) {
      const found = cat.forms.find((f) => f.key === formKey);
      if (found) return { ...found, category: cat };
    }
    return null;
  }, [categories, formKey]);

  const savedRecords = useMemo(() => {
    if (!selectedForm) return [];
    const list = getSavedRecords(selectedForm.key);
    const filtered = list.filter((rec) => {
      if (!searchTerm.trim()) return true;
      const q = searchTerm.toLowerCase();
      return (
        String(rec.title || '').toLowerCase().includes(q) ||
        String(rec.month || '').toLowerCase().includes(q) ||
        String(rec.docNo || '').toLowerCase().includes(q)
      );
    });
    return filtered.sort((a, b) => {
      const da = new Date(a.updatedAt || a.createdAt || 0).getTime();
      const db = new Date(b.updatedAt || b.createdAt || 0).getTime();
      return sortOrder === 'oldest' ? da - db : db - da;
    });
  }, [selectedForm, searchTerm, sortOrder, refreshTick]);

  const handleDelete = (rec) => {
    setDeleteTarget(rec);
  };

  const confirmDelete = () => {
    if (deleteTarget) {
      deleteFormRecord(selectedForm.key, deleteTarget.id);
      setRefreshTick((t) => t + 1);
      setDeleteTarget(null);
    }
  };

  // ==================== LEVEL 3: FORM TYPE SAVED RECORDS ====================
  if (selectedForm) {
    return (
      <div style={{ padding: '1.5rem 2rem', width: '100%', boxSizing: 'border-box' }}>
        <ConfirmDialog
          isOpen={!!deleteTarget}
          title="Delete Record"
          message={`Are you sure you want to delete "${deleteTarget?.title || 'this record'}"? This action cannot be undone.`}
          confirmText="Delete"
          cancelText="Cancel"
          variant="danger"
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
        {/* Breadcrumb + Back */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', color: '#64748b', flexWrap: 'wrap' }}>
            <span style={{ cursor: 'pointer', color: '#0d9488', fontWeight: 600 }} onClick={() => navigate(basePath)}>{sectionLabel}</span>
            <FaChevronRight size={10} />
            <span style={{ cursor: 'pointer', color: '#0d9488', fontWeight: 600 }} onClick={() => navigate(`${basePath}/category/${selectedForm.category.id}`)}>{selectedForm.category.formatNo}</span>
            <FaChevronRight size={10} />
            <span style={{ fontWeight: 700, color: '#0f172a' }}>{selectedForm.title}</span>
          </div>
          <button
            type="button"
            onClick={() => navigate(`${basePath}/category/${selectedForm.category.id}`)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '0.4rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem', color: '#334155' }}
          >
            <FaArrowLeft size={11} /> Back
          </button>
        </div>

        {/* Header & Create New Form */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <h1 style={{ margin: 0, fontSize: '1.45rem', fontWeight: 800, color: '#0f172a' }}>{selectedForm.title}</h1>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, padding: '0.25rem 0.7rem', borderRadius: '999px', background: selectedForm.bg, color: selectedForm.color, border: `1px solid ${selectedForm.border}` }}>
                {selectedForm.formatNo}
              </span>
            </div>
            <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.86rem', color: '#64748b' }}>{selectedForm.description}</p>
          </div>

          <button
            type="button"
            onClick={() => navigate(selectedForm.route)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: '#059669', color: '#ffffff', border: 'none', borderRadius: '10px', padding: '0.6rem 1.15rem', fontSize: '0.88rem', fontWeight: 700, cursor: 'pointer' }}
          >
            <FaPlus size={12} /> Create New Form
          </button>
        </div>

        {/* Search & Sort Bar */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: '1 1 260px' }}>
            <FaSearch size={13} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search records by title, month, or document number..."
              style={{ width: '100%', padding: '0.55rem 0.75rem 0.55rem 2.2rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            style={{ padding: '0.55rem 0.85rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', background: '#ffffff', cursor: 'pointer' }}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        {/* Saved Records List */}
        {savedRecords.length === 0 ? (
          <div style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '3rem 1.5rem', textAlign: 'center' }}>
            <p style={{ margin: '0 0 1rem 0', fontSize: '0.95rem', color: '#64748b', fontWeight: 600 }}>No saved records yet.</p>
            <button
              type="button"
              onClick={() => navigate(selectedForm.route)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: '#059669', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '0.55rem 1rem', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}
            >
              <FaPlus size={12} /> Create your first record
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {savedRecords.map((rec) => (
              <div
                key={rec.id}
                style={{ background: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.98rem', color: '#0f172a' }}>{rec.title || rec.month || selectedForm.title}</div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '0.2rem' }}>
                    {selectedForm.docNo} &bull; Updated: {rec.updatedAt ? new Date(rec.updatedAt).toLocaleDateString() : '-'}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <button type="button" onClick={() => navigate(`${selectedForm.route}?id=${rec.id}&mode=preview`)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.4rem 0.7rem', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#f8fafc', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer' }}><FaEye size={11} /> View</button>
                  <button type="button" onClick={() => navigate(`${selectedForm.route}?id=${rec.id}`)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.4rem 0.7rem', borderRadius: '6px', border: '1px solid #bfdbfe', background: '#eff6ff', color: '#2563eb', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer' }}><FaEdit size={11} /> Edit</button>
                  <button type="button" onClick={() => navigate(`${selectedForm.route}?id=${rec.id}&mode=preview`)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.4rem 0.7rem', borderRadius: '6px', border: '1px solid #a7f3d0', background: '#ecfdf5', color: '#059669', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer' }}><FaDownload size={11} /> PDF</button>
                  <button type="button" onClick={() => navigate(`${selectedForm.route}?id=${rec.id}&mode=preview`)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.4rem 0.7rem', borderRadius: '6px', border: '1px solid #e2e8f0', background: '#ffffff', color: '#0f172a', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer' }}><FaPrint size={11} /> Print</button>
                  <button type="button" onClick={() => handleDelete(rec)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.4rem 0.7rem', borderRadius: '6px', border: '1px solid #fecaca', background: '#fef2f2', color: '#dc2626', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer' }}><FaTrash size={11} /> Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ==================== LEVEL 2: FORMAT CATEGORY DETAIL (e.g. 6.3) ====================
  if (selectedCategory) {
    return (
      <div style={{ padding: '1.5rem 2rem', width: '100%', boxSizing: 'border-box' }}>
        <ConfirmDialog
          isOpen={!!deleteTarget}
          title="Delete Record"
          message={`Are you sure you want to delete "${deleteTarget?.title || 'this record'}"? This action cannot be undone.`}
          confirmText="Delete"
          cancelText="Cancel"
          variant="danger"
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', color: '#64748b' }}>
            <span style={{ cursor: 'pointer', color: '#0d9488', fontWeight: 600 }} onClick={() => navigate('/nabl-technical')}>NABL / Technical</span>
            <FaChevronRight size={10} />
            <span style={{ fontWeight: 700, color: '#0f172a' }}>{selectedCategory.formatNo}</span>
          </div>
          <button
            type="button"
            onClick={() => navigate(basePath)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '0.4rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem', color: '#334155' }}
          >
            <FaArrowLeft size={11} /> Back
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.75rem' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#f0fdfa', color: '#0d9488', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #99f6e4' }}>
            <FaClipboardCheck size={22} />
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>
              Clause {selectedCategory.formatNo} — {selectedCategory.title}
            </h1>
            <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.88rem', color: '#64748b' }}>
              {selectedCategory.description}
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
          {selectedCategory.forms.map((rec) => (
            <div
              key={rec.key}
              onClick={() => navigate(`${basePath}/form/${rec.key}`)}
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
              <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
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
  }

  // ==================== LEVEL 1: FORMAT CATEGORIES ====================
  return (
    <div style={{ padding: '1.5rem 2rem', width: '100%', boxSizing: 'border-box' }}>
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
            NABL Technical Manager — Format Categories
          </h1>
          <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.88rem', color: '#64748b' }}>
            Select a format category to manage forms and saved records
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => navigate(`${basePath}/category/${cat.id}`)}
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
              <span style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a' }}>
                {cat.formatNo}
              </span>
              <span style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                padding: '0.3rem 0.75rem',
                borderRadius: '999px',
                background: cat.bg,
                color: cat.color,
                border: `1px solid ${cat.border}`
              }}>
                {cat.forms.length} Forms
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NablTechnicalRecords;
