import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaThLarge, FaChevronDown, FaFlask, FaMicroscope, FaClipboardCheck, FaAward, FaCheck } from 'react-icons/fa';

const MODULES = [
  {
    key: 'general',
    label: 'General',
    description: 'General business & laboratory management',
    route: '/dashboard',
    icon: <FaFlask size={14} />,
    color: '#047857',
    bg: '#ecfdf5'
  },
  {
    key: 'non_nabl',
    label: 'Non-NABL',
    description: 'Routine non-NABL laboratory operations',
    route: '/dashboard',
    icon: <FaMicroscope size={14} />,
    color: '#475569',
    bg: '#f1f5f9'
  },
  {
    key: 'nabl_technical',
    label: 'NABL – Technical',
    description: 'Technical documentation & Clause 6.3 records',
    route: '/nabl-technical',
    icon: <FaClipboardCheck size={14} />,
    color: '#0d9488',
    bg: '#f0fdfa'
  },
  {
    key: 'nabl_quality',
    label: 'NABL – Quality',
    description: 'NABL Quality Management & Assurance',
    route: '/nabl-quality',
    icon: <FaAward size={14} />,
    color: '#2563eb',
    bg: '#eff6ff'
  }
];

const GlobalModuleSwitcher = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [underDevOpen, setUnderDevOpen] = useState(false);
  const [activeKey, setActiveKey] = useState(() => localStorage.getItem('activeLoginType') || 'general');
  const containerRef = useRef(null);

  useEffect(() => {
    if (location.pathname.startsWith('/nabl-technical')) {
      setActiveKey('nabl_technical');
    } else {
      setActiveKey(localStorage.getItem('activeLoginType') || 'general');
    }
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const currentModule = MODULES.find((m) => m.key === activeKey) || MODULES[0];

  const handleSelect = (mod) => {
    setOpen(false);
    if (mod.key === 'non_nabl') {
      setUnderDevOpen(true);
      return;
    }
    setActiveKey(mod.key);
    localStorage.setItem('activeLoginType', mod.key);
    if (location.pathname !== mod.route) {
      navigate(mod.route);
    }
  };

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Switch Module"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.45rem',
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
          padding: '0.5rem 0.85rem',
          fontSize: '0.84rem',
          fontWeight: 600,
          color: '#0f172a',
          cursor: 'pointer'
        }}
      >
        <FaThLarge size={13} style={{ color: currentModule.color }} />
        <span className="header-btn-text">{currentModule.label}</span>
        <FaChevronDown size={11} style={{ color: '#64748b' }} />
      </button>

      {open && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            right: 0,
            width: '280px',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 16px 32px -8px rgba(15, 23, 42, 0.18)',
            padding: '0.5rem',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.25rem'
          }}
        >
          <div style={{ padding: '0.35rem 0.6rem', fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Switch Module
          </div>
          {MODULES.map((mod) => {
            const isActive = mod.key === activeKey;
            return (
              <button
                key={mod.key}
                type="button"
                onClick={() => handleSelect(mod)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.6rem 0.7rem',
                  borderRadius: '8px',
                  border: isActive ? `1px solid ${mod.color}40` : '1px solid transparent',
                  backgroundColor: isActive ? mod.bg : 'transparent',
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%'
                }}
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  backgroundColor: mod.bg,
                  color: mod.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {mod.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0f172a' }}>{mod.label}</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{mod.description}</div>
                </div>
                {isActive && <FaCheck size={12} style={{ color: mod.color, flexShrink: 0 }} />}
              </button>
            );
          })}
        </div>
      )}

      {underDevOpen && (
        <div
          onClick={() => setUnderDevOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.5)',
            backdropFilter: 'blur(3px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10000,
            padding: '1rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              padding: '1.75rem',
              maxWidth: '380px',
              width: '100%',
              textAlign: 'center',
              boxShadow: '0 20px 40px rgba(15, 23, 42, 0.25)',
              border: '1px solid #e2e8f0'
            }}
          >
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: '#f1f5f9',
              color: '#475569',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem auto'
            }}>
              <FaMicroscope size={22} />
            </div>
            <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.15rem', fontWeight: 700, color: '#0f172a' }}>
              Non-NABL Module
            </h3>
            <p style={{ margin: '0 0 1.25rem 0', fontSize: '0.88rem', color: '#64748b', lineHeight: 1.5 }}>
              This module is currently <strong>under development</strong>. Please check back soon.
            </p>
            <button
              type="button"
              onClick={() => setUnderDevOpen(false)}
              style={{
                background: '#0f172a',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                padding: '0.55rem 1.5rem',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GlobalModuleSwitcher;

