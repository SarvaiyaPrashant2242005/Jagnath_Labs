import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FaChartPie, FaBuilding, FaUserFriends, FaTags, FaSlidersH,
  FaClipboardList, FaFileAlt, FaFileInvoiceDollar,
  FaTruck, FaCog, FaChevronRight, FaFolder, FaTimes, FaUserShield, FaShieldAlt,
  FaMapMarkerAlt
} from 'react-icons/fa';

/**
 * @component Sidebar
 * @description Accordion sidebar navigation with responsive mobile drawer support and full-width Jagnath Lab Logo.
 */
const Sidebar = ({ activeTab, onTabChange, onNewRequest, sidebarRef, isOpen = true, onCloseMobile }) => {
  const location = useLocation();
  const isNablMode = location.pathname.startsWith('/nabl-');
  const [openGroup, setOpenGroup] = useState(null);

  // Auto-expand group containing the active tab
  useEffect(() => {
    if (['companies', 'clients', 'departments', 'categories', 'sub-categories', 'parameters', 'price-lists', 'cautions', 'location-samples'].includes(activeTab)) {
      setOpenGroup('masters');
    } else if (['requests', 'new-request', 'test-reports', 'provisional-quotations'].includes(activeTab)) {
      setOpenGroup('workflow');
    } else if (['reports', 'invoices', 'dispatch', 'settings'].includes(activeTab)) {
      setOpenGroup('reports');
    }
  }, [activeTab]);

  const handleGroupToggle = (groupKey) => {
    setOpenGroup(prev => (prev === groupKey ? null : groupKey));
  };

  const handleItemClick = (key) => {
    onTabChange(key);
    if (onCloseMobile) {
      onCloseMobile();
    }
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => onCloseMobile && onCloseMobile()}
        />
      )}

      <aside
        ref={sidebarRef}
        className={`dashboard-sidebar ${isOpen ? 'open' : ''}`}
        style={{ padding: 0 }}
      >
        {/* Scope-encapsulated styles for mobile drawer & sidebar */}
        <style>{`
          .dashboard-sidebar {
            padding: 0 !important;
            background-color: var(--bg-dark);
            display: flex;
            flex-direction: column;
            border-right: 1px solid var(--border-glass-dark);
            width: 260px;
            flex-shrink: 0;
            z-index: 1005;
            height: 100%;
            transition: margin-left 0.3s cubic-bezier(0.16, 1, 0.3, 1), transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          }

          @media (min-width: 992px) {
            .dashboard-sidebar:not(.open) {
              margin-left: -260px !important;
            }
          }

          .sidebar-backdrop {
            display: none;
          }

          @media (max-width: 991px) {
            .sidebar-backdrop {
              display: block;
              position: fixed;
              inset: 0;
              background-color: rgba(15, 23, 42, 0.6);
              backdrop-filter: blur(4px);
              -webkit-backdrop-filter: blur(4px);
              z-index: 1004;
              animation: fadeIn 0.2s ease-out;
            }

            .dashboard-sidebar {
              position: fixed;
              top: 0;
              left: 0;
              bottom: 0;
              width: 270px;
              max-width: 85vw;
              transform: translateX(-100%);
              box-shadow: 10px 0 30px rgba(0, 0, 0, 0.3);
              margin-left: 0 !important;
            }

            .dashboard-sidebar.open {
              transform: translateX(0);
            }
          }

          .sidebar-nav-container {
            display: flex;
            flex-direction: column;
            height: 100%;
          }

          .sidebar-brand-wrapper {
            height: 64px;
            width: 100%;
            background-color: transparent;
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0 1rem;
            margin-bottom: 0.75rem;
            flex-shrink: 0;
            box-sizing: border-box;
          }

          .sidebar-logo-img {
            max-height: 48px;
            max-width: 80%;
            object-fit: contain;
          }

          .sidebar-mobile-close-btn {
            display: none;
            background: none;
            border: none;
            color: #94a3b8;
            font-size: 1.2rem;
            cursor: pointer;
            padding: 0.5rem;
            border-radius: 6px;
            align-items: center;
            justify-content: center;
            transition: all 0.2s;
          }

          .sidebar-mobile-close-btn:hover {
            color: #ffffff;
            background: rgba(255, 255, 255, 0.1);
          }

          @media (max-width: 991px) {
            .sidebar-mobile-close-btn {
              display: flex;
            }
          }

          .sidebar-menu {
            padding: 0.5rem 1.25rem 1.75rem 1.25rem !important;
            flex-grow: 1;
            overflow-y: auto;
          }

          .menu-label {
            font-size: 0.7rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: rgba(255, 255, 255, 0.25);
            padding: 0.25rem 0.75rem;
            margin-bottom: 0.25rem;
          }

          .menu-group {
            margin-bottom: 0.25rem !important;
          }

          .menu-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0.6rem 0.75rem !important;
            color: #94a3b8;
            font-size: 0.875rem;
            font-weight: 500;
            border-radius: 8px;
            margin-bottom: 0.15rem !important;
            cursor: pointer;
            transition: all 0.2s ease;
            min-height: 40px;
            text-decoration: none !important;
          }

          .menu-group-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0.6rem 0.75rem;
            color: #94a3b8;
            font-weight: 600;
            font-size: 0.875rem;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.25s ease;
            margin-bottom: 0.15rem;
            min-height: 40px;
          }

          .menu-group-header:hover {
            background-color: rgba(255, 255, 255, 0.03);
            color: #ffffff;
          }

          .menu-group-header .chevron-icon {
            transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
            color: #64748b;
          }

          .menu-group-header.expanded-header .chevron-icon {
            transform: rotate(90deg);
            color: #ffffff;
          }

          .submenu-container {
            max-height: 0;
            opacity: 0;
            overflow: hidden;
            padding-left: 1.25rem;
            transition: max-height 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.25s ease-in-out, margin 0.25s;
            margin-bottom: 0;
          }

          .submenu-container.open {
            max-height: 500px;
            opacity: 1;
            margin-bottom: 0.4rem;
            margin-top: 0.15rem;
          }

          .submenu-item {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            padding: 0.5rem 0.75rem;
            color: #64748b;
            font-size: 0.85rem;
            font-weight: 500;
            border-radius: 6px;
            cursor: pointer;
            transition: all 0.2s ease;
            margin-bottom: 0.1rem;
            min-height: 38px;
            text-decoration: none !important;
          }

          .submenu-item:hover {
            color: #ffffff;
            background-color: rgba(255, 255, 255, 0.02);
          }

          .submenu-item.active-sub {
            color: #22c55e;
            background-color: rgba(34, 197, 94, 0.08);
            font-weight: 600;
          }
        `}</style>

        <div className="sidebar-nav-container">
          {/* Brand Logo Wrapper */}
          <div className="sidebar-brand-wrapper">
            <img
              src="/Images/Navbar_Logo.png"
              alt="Jaganath Lab"
              className="sidebar-logo-img"
            />
            <button
              className="sidebar-mobile-close-btn"
              onClick={() => onCloseMobile && onCloseMobile()}
              aria-label="Close Sidebar"
            >
              <FaTimes />
            </button>
          </div>

          {/* Compact Accordion Menu */}
          <nav className="sidebar-menu">
            {isNablMode ? (
              <>
                <div className="menu-group">
                  <Link
                    to="/nabl-quality"
                    className={`menu-item ${location.pathname.startsWith('/nabl-quality') ? 'active' : ''}`}
                    onClick={() => handleItemClick('nabl-quality')}
                  >
                    <div className="menu-item-left" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <FaShieldAlt className="menu-icon" />
                      <span>NABL Quality</span>
                    </div>
                  </Link>
                </div>
                <div className="menu-group">
                  <Link
                    to="/nabl-technical"
                    className={`menu-item ${location.pathname.startsWith('/nabl-technical') ? 'active' : ''}`}
                    onClick={() => handleItemClick('nabl-technical')}
                  >
                    <div className="menu-item-left" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <FaClipboardList className="menu-icon" />
                      <span>NABL Technical</span>
                    </div>
                  </Link>
                </div>
              </>
            ) : (
              <>
            {/* 1. Dashboard */}
            <div className="menu-group">
              <Link
                to="/dashboard"
                className={`menu-item ${activeTab === 'dashboard' ? 'active' : ''}`}
                onClick={() => {
                  handleItemClick('dashboard');
                  setOpenGroup(null);
                }}
              >
                <div className="menu-item-left" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <FaChartPie className="menu-icon" />
                  <span>Dashboard</span>
                </div>
              </Link>
            </div>

            {/* 2. Master Dropdown */}
            <div className="menu-group">
              <div
                className={`menu-group-header ${openGroup === 'masters' ? 'expanded-header' : ''}`}
                onClick={() => handleGroupToggle('masters')}
              >
                <div className="menu-item-left" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <FaFolder className="menu-icon" />
                  <span>Master</span>
                </div>
                <FaChevronRight size={11} className="chevron-icon" />
              </div>

              <div className={`submenu-container ${openGroup === 'masters' ? 'open' : ''}`}>
                {[
                  { name: 'Company', key: 'companies', route: '/company', icon: <FaBuilding size={14} /> },
                  { name: 'Clients', key: 'clients', route: '/clients', icon: <FaUserFriends size={14} /> },
                  { name: 'Department', key: 'departments', route: '/departments', icon: <FaSlidersH size={14} /> },
                  { name: 'Discipline Group', key: 'categories', route: '/categories', icon: <FaTags size={14} /> },
                  { name: 'Location of Sample', key: 'location-samples', route: '/location-samples', icon: <FaMapMarkerAlt size={14} /> },
                  { name: 'Sub Category', key: 'sub-categories', route: '/sub-categories', icon: <FaSlidersH size={14} /> },
                  { name: 'Parameters', key: 'parameters', route: '/parameters', icon: <FaSlidersH size={14} /> },
                ].map(item => (
                  <Link
                    key={item.key}
                    to={item.route}
                    className={`submenu-item ${activeTab === item.key ? 'active-sub' : ''}`}
                    onClick={() => handleItemClick(item.key)}
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* 3. Workflow Dropdown */}
            <div className="menu-group">
              <div
                className={`menu-group-header ${openGroup === 'workflow' ? 'expanded-header' : ''}`}
                onClick={() => handleGroupToggle('workflow')}
              >
                <div className="menu-item-left" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <FaClipboardList className="menu-icon" />
                  <span>Forms</span>
                </div>
                <FaChevronRight size={11} className="chevron-icon" />
              </div>

              <div className={`submenu-container ${openGroup === 'workflow' ? 'open' : ''}`}>
                <Link
                  to="/test-requests"
                  className={`submenu-item ${activeTab === 'requests' ? 'active-sub' : ''}`}
                  onClick={() => handleItemClick('requests')}
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <FaClipboardList size={14} />
                    <span>Test Requests</span>
                  </div>
                </Link>
                <Link
                  to="/quotations/provisional"
                  className={`submenu-item ${activeTab === 'provisional-quotations' || activeTab === 'quotations' ? 'active-sub' : ''}`}
                  onClick={() => handleItemClick('provisional-quotations')}
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <FaFileInvoiceDollar size={14} />
                    <span>Quotations</span>
                  </div>
                </Link>
                <Link
                  to="/test-reports"
                  className={`submenu-item ${activeTab === 'test-reports' ? 'active-sub' : ''}`}
                  onClick={() => handleItemClick('test-reports')}
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <FaFileAlt size={14} />
                    <span>Test Reports</span>
                  </div>
                </Link>
                <Link
                  to="/invoices"
                  className={`submenu-item ${activeTab === 'invoices' ? 'active-sub' : ''}`}
                  onClick={() => handleItemClick('invoices')}
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <FaFileInvoiceDollar size={14} />
                    <span>Invoices</span>
                  </div>
                </Link>
              </div>
            </div>
              </>
            )}
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;