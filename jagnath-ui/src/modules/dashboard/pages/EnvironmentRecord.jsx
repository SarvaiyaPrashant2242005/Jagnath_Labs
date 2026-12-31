import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FaArrowLeft, FaSave, FaPrint, FaDownload, FaEye, FaEdit, FaUndo } from 'react-icons/fa';
import AutoWrapCell from '../components/AutoWrapCell';
import { getSavedRecords, saveFormRecord } from '../services/nablRegistry';

const STORAGE_KEY = 'jlt_environment_record_6_3_f_01';

const createEmptyRows = () =>
  Array.from({ length: 31 }, (_, i) => ({
    day: i + 1,
    temp1030: '',
    temp530: '',
    hum1030: '',
    hum530: '',
    signature: ''
  }));

const EnvironmentRecord = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [recordId, setRecordId] = useState(() => searchParams.get('id') || null);
  const [recordId2, setRecordId2] = useState(null);
  const [editingLab, setEditingLab] = useState(null);
  const isEditingSingle = !!searchParams.get('id');
  const [month, setMonth] = useState('');
  const [rows, setRows] = useState(createEmptyRows);
  const [month2, setMonth2] = useState('');
  const [rows2, setRows2] = useState(createEmptyRows);
  const [isPreview, setIsPreview] = useState(() => searchParams.get('mode') === 'preview');
  const [blankPrintMode, setBlankPrintMode] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const found = getSavedRecords('env').find((r) => r.id === idParam);
      if (found) {
        setRecordId(found.id);
        setEditingLab(found.lab || 'Dry');
        if (found.month !== undefined) setMonth(found.month);
        if (Array.isArray(found.rows) && found.rows.length > 0) setRows(found.rows);
        if (found.month2 !== undefined) setMonth2(found.month2);
        if (Array.isArray(found.rows2) && found.rows2.length > 0) setRows2(found.rows2);
      }
    }
  }, [searchParams]);

  const handleCellChange = (index, field, value) => {
    setRows((prev) =>
      prev.map((row, i) => (i === index ? { ...row, [field]: value } : row))
    );
  };

  const handleCellChange2 = (index, field, value) => {
    setRows2((prev) =>
      prev.map((row, i) => (i === index ? { ...row, [field]: value } : row))
    );
  };

  const handleSave = () => {
    const now = Date.now();
    const today = new Date().toLocaleDateString();

    if (isEditingSingle) {
      const lab = editingLab || 'Dry';
      const savedId = saveFormRecord('env', {
        id: recordId,
        title: `Environment Record | Lab - ${lab}${month ? ` | ${month}` : ''} | ${today}`,
        lab,
        month,
        rows
      });
      setRecordId(savedId);
      setSavedNotice('Environment Record saved successfully!');
      setTimeout(() => setSavedNotice(''), 3000);
      return;
    }

    const savedId1 = saveFormRecord('env', {
      id: recordId || `env_dry_${now}`,
      title: `Environment Record | Lab - Dry${month ? ` | ${month}` : ''} | ${today}`,
      lab: 'Dry',
      month,
      rows
    });
    const savedId2 = saveFormRecord('env', {
      id: recordId2 || `env_wet_${now + 1}`,
      title: `Environment Record | Lab - Wet${month2 ? ` | ${month2}` : ''} | ${today}`,
      lab: 'Wet',
      month: month2,
      rows: rows2
    });
    setRecordId(savedId1);
    setRecordId2(savedId2);
    setSavedNotice('Both Environment Records saved separately!');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const handleReset = () => {
    if (window.confirm('Clear all 31 rows and Month for both forms?')) {
      setMonth('');
      setRows(createEmptyRows());
      setMonth2('');
      setRows2(createEmptyRows());
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const handleDownloadBlankForm = () => {
    const prevTitle = document.title;
    document.title = 'Blank_Environment_Record_6.3_F-01';
    setBlankPrintMode(true);
    setTimeout(() => {
      window.print();
      setBlankPrintMode(false);
      document.title = prevTitle;
    }, 150);
  };

  const handlePrintOrPdf = (isPdf = false) => {
    const prevTitle = document.title;
    if (isPdf) {
      const cleanMonth = (month || 'Month').trim().replace(/\s+/g, '_');
      const year = new Date().getFullYear();
      document.title = `Environmental_Record_${cleanMonth}_${year}`;
    }
    window.print();
    if (isPdf) {
      setTimeout(() => {
        document.title = prevTitle;
      }, 500);
    }
  };

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 0; }
          body * { visibility: hidden; }
          .env-record-sheet, .env-record-sheet * { visibility: visible; }
          .env-sheets-grid {
            position: absolute;
            left: 0;
            top: 0;
            width: 210mm !important;
            display: block !important;
          }
          .env-sheet-wrapper {
            page-break-after: always;
            break-after: page;
          }
          .env-sheet-wrapper:last-child {
            page-break-after: auto;
            break-after: auto;
          }
          .env-record-sheet {
            position: static;
            width: 210mm !important;
            max-width: none !important;
            zoom: 1 !important;
            min-height: 288mm !important;
            margin: 0 !important;
            box-shadow: none !important;
          }
          .no-print { display: none !important; }
        }
      `}</style>

      {/* Action Toolbar */}
      <div
        className="no-print"
        style={{
          maxWidth: '210mm',
          margin: '0 auto 1rem auto',
          background: '#ffffff',
          padding: '0.75rem 1rem',
          borderRadius: '10px',
          border: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.5rem'
        }}
      >
        <button
          type="button"
          onClick={() => navigate('/nabl-technical/form/env')}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem', color: '#334155' }}
        >
          <FaArrowLeft size={12} /> Back
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          {savedNotice && (
            <div style={{
              position: 'fixed',
              top: '20px',
              right: '24px',
              zIndex: 9999,
              background: '#059669',
              color: '#ffffff',
              padding: '0.75rem 1.25rem',
              borderRadius: '10px',
              boxShadow: '0 10px 25px rgba(5, 150, 105, 0.35)',
              fontWeight: 700,
              fontSize: '0.88rem'
            }}>
              ✓ {savedNotice}
            </div>
          )}
          <button
            type="button"
            onClick={() => setIsPreview(!isPreview)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#eff6ff', color: '#2563eb', border: '1px solid #bfdbfe', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}
          >
            {isPreview ? <FaEdit size={12} /> : <FaEye size={12} />}
            <span>{isPreview ? 'Edit Mode' : 'Preview'}</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#2563eb', color: '#ffffff', border: 'none', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}
          >
            <FaSave size={12} /> Save
          </button>
          <button
            type="button"
            onClick={handleReset}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}
          >
            <FaUndo size={12} /> Reset
          </button>
          <button
            type="button"
            onClick={() => handlePrintOrPdf(true)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#059669', color: '#ffffff', border: 'none', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}
          >
            <FaDownload size={12} /> Download PDF
          </button>
          <button
            type="button"
            onClick={handleDownloadBlankForm}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#f8fafc', color: '#334155', border: '1px solid #cbd5e1', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}
          >
            <FaDownload size={12} /> Blank Form
          </button>
          <button
            type="button"
            onClick={() => handlePrintOrPdf(false)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#0f172a', color: '#ffffff', border: 'none', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}
          >
            <FaPrint size={12} /> Print
          </button>
        </div>
      </div>

      {/* Side-by-Side A4 Document Sheets (Form 1 & Form 2) */}
      <div className="env-sheets-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '1.25rem', alignItems: 'start', width: '100%', paddingBottom: '1rem' }}>
        {(isEditingSingle
          ? [{ label: `Lab - ${editingLab || 'Dry'}`, labName: `Lab - ${editingLab || 'Dry'}`, sheetMonth: month, setSheetMonth: setMonth, sheetRows: rows, setSheetRows: setRows, onCellChange: handleCellChange }]
          : [
              { label: 'Form 1', labName: 'Lab - Dry', sheetMonth: month, setSheetMonth: setMonth, sheetRows: rows, setSheetRows: setRows, onCellChange: handleCellChange },
              { label: 'Form 2', labName: 'Lab - Wet', sheetMonth: month2, setSheetMonth: setMonth2, sheetRows: rows2, setSheetRows: setRows2, onCellChange: handleCellChange2 }
            ]
        ).map(({ label, labName, sheetMonth, setSheetMonth, sheetRows, setSheetRows, onCellChange }) => (
          <div key={label} className="env-sheet-wrapper" style={{ minWidth: 0 }}>
            <div className="no-print" style={{ textAlign: 'center', fontWeight: 700, fontSize: '0.9rem', color: '#334155', marginBottom: '0.5rem' }}>
              {label}
            </div>
            <div
              className="env-record-sheet"
              style={{
                width: '100%',
                maxWidth: '210mm',
                minHeight: '288mm',
                margin: '0 auto',
          padding: '8mm 12mm',
          boxSizing: 'border-box',
          backgroundColor: '#ffffff',
          fontFamily: '"Times New Roman", Times, serif',
          color: '#000000',
          boxShadow: '0 8px 24px rgba(15, 23, 42, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}
      >
        <div>
          {/* 1. Header Table */}
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', tableLayout: 'fixed' }}>
            <tbody>
              <tr>
                <td rowSpan={5} style={{ width: '42%', border: '1px solid #555555', padding: '4px 8px', textAlign: 'center', verticalAlign: 'middle' }}>
                  <img src="/Images/Navbar_Logo.png" alt="Jagnath Lab Technologies" style={{ width: '92%', maxHeight: '82px', maxWidth: '100%', objectFit: 'contain' }} />
                </td>
                <td rowSpan={5} style={{ width: '22%', border: '1px solid #555555', textAlign: 'center', fontWeight: 'bold', fontSize: '1rem' }}>
                  FORMATS
                </td>
                <td style={{ width: '18%', border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>Amendment No.</td>
                <td style={{ width: '18%', border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>00</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>Amendment Date</td>
                <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>--</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>Issue No.</td>
                <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>01</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>Issue Date</td>
                <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>01/09/2018</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>Format No.</td>
                <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>6.3 F-01</td>
              </tr>
            </tbody>
          </table>

          <div style={{ borderTop: '1px solid #555555', marginTop: '10px', marginBottom: '8px' }} />

          {/* 2. Main Document Title */}
          <div style={{ borderTop: '1px solid #555555', borderBottom: '1px solid #555555', textAlign: 'center', padding: '2px 0', marginBottom: '10px' }}>
            <span style={{ fontWeight: 'bold', textDecoration: 'underline', fontSize: '1rem', letterSpacing: '0.3px' }}>
              ENVIRONMENT RECORD
            </span>
          </div>

          {/* 3. Acceptable Condition & Month */}
          <div style={{ fontSize: '0.78rem', fontWeight: 'bold', lineHeight: 1.45, marginBottom: '6px', borderBottom: '1px solid #555555', paddingBottom: '4px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Acceptable Condition &nbsp;&nbsp;&nbsp;&nbsp;:</span>
              <span style={{ minWidth: '190px' }}>{labName}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Temperature &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: &nbsp; 25 °C ± 2° C</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', minWidth: '190px' }}>
                <span>Month &nbsp;&nbsp;&nbsp;&nbsp;:</span>
                {isPreview || blankPrintMode ? (
                  <span style={{ fontWeight: 'normal' }}>{blankPrintMode ? '' : sheetMonth}</span>
                ) : (
                  <input
                    type="date"
                    value={(() => {
                      const v = String(sheetMonth || '').trim();
                      if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
                      const m = v.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
                      return m ? `${m[3]}-${m[2]}-${m[1]}` : '';
                    })()}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (!val) {
                        setSheetMonth('');
                        setSheetRows(createEmptyRows());
                        return;
                      }
                      const [y, m, d] = val.split('-').map(Number);
                      setSheetMonth(`${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`);
                      const daysInMonth = new Date(y, m, 0).getDate();
                      setSheetRows((prev) =>
                        Array.from({ length: daysInMonth }, (_, i) => {
                          const existing = prev[i];
                          return existing
                            ? { ...existing, day: i + 1 }
                            : { day: i + 1, temp1030: '', temp530: '', hum1030: '', hum530: '', signature: '' };
                        })
                      );
                    }}
                    style={{ border: 'none', borderBottom: '1px dashed #94a3b8', fontFamily: 'inherit', fontSize: '0.78rem', width: '130px', outline: 'none', background: 'transparent' }}
                  />
                )}
              </span>
            </div>
            <div>Humidity &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: &nbsp; 45 ±25 %</div>
          </div>

          {/* 4. 31-Row Environmental Record Table */}
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', tableLayout: 'fixed', fontSize: '0.72rem' }}>
            <colgroup>
              <col style={{ width: '13%' }} />
              <col style={{ width: '16.5%' }} />
              <col style={{ width: '16.5%' }} />
              <col style={{ width: '16.5%' }} />
              <col style={{ width: '16.5%' }} />
              <col style={{ width: '21%' }} />
            </colgroup>
            <thead>
              <tr style={{ backgroundColor: '#e2e8f0', fontWeight: 'bold', textAlign: 'center' }}>
                <th rowSpan={2} style={{ border: '1px solid #555555', padding: '3px 2px', fontSize: '0.88rem' }}>Date</th>
                <th
                  colSpan={2}
                  onClick={() => {
                    if (isPreview || blankPrintMode) return;
                    const randTemp = () => (23 + Math.random() * 3.5).toFixed(2);
                    setSheetRows((prev) =>
                      prev.map((r) => ({
                        ...r,
                        temp1030: String(r.temp1030 || '').trim() ? r.temp1030 : randTemp(),
                        temp530: String(r.temp530 || '').trim() ? r.temp530 : randTemp()
                      }))
                    );
                  }}
                  title={isPreview || blankPrintMode ? '' : 'Click to auto-fill Temperature (23.00 - 26.50)'}
                  style={{ border: '1px solid #555555', padding: '2px', fontSize: '0.78rem', cursor: isPreview || blankPrintMode ? 'default' : 'pointer' }}
                >
                  Temperature (°C)
                </th>
                <th
                  colSpan={2}
                  onClick={() => {
                    if (isPreview || blankPrintMode) return;
                    const randHum = () => `${Math.floor(40 + Math.random() * 29)}%`;
                    setSheetRows((prev) =>
                      prev.map((r) => ({
                        ...r,
                        hum1030: String(r.hum1030 || '').trim() ? r.hum1030 : randHum(),
                        hum530: String(r.hum530 || '').trim() ? r.hum530 : randHum()
                      }))
                    );
                  }}
                  title={isPreview || blankPrintMode ? '' : 'Click to auto-fill Humidity (40 - 68)'}
                  style={{ border: '1px solid #555555', padding: '2px', fontSize: '0.78rem', cursor: isPreview || blankPrintMode ? 'default' : 'pointer' }}
                >
                  Humidity (%)
                </th>
                <th rowSpan={2} style={{ border: '1px solid #555555', padding: '3px 2px', fontSize: '0.88rem' }}>Signature</th>
              </tr>
              <tr style={{ backgroundColor: '#e2e8f0', fontWeight: 'bold', textAlign: 'center', fontSize: '0.78rem' }}>
                <th style={{ border: '1px solid #555555', padding: '2px' }}>10 :30</th>
                <th style={{ border: '1px solid #555555', padding: '2px' }}>5 :30</th>
                <th style={{ border: '1px solid #555555', padding: '2px' }}>10 :30</th>
                <th style={{ border: '1px solid #555555', padding: '2px' }}>5 :30</th>
              </tr>
            </thead>
            <tbody>
              {sheetRows.map((row, idx) => (
                <tr key={row.day} style={{ height: '19px' }}>
                  <td style={{ border: '1px solid #555555', textAlign: 'center', padding: '1px 2px' }}>{row.day}.</td>
                  {['temp1030', 'temp530', 'hum1030', 'hum530', 'signature'].map((field) => (
                    <td key={field} style={{ border: '1px solid #555555', padding: '0 3px', textAlign: 'center' }}>
                      {isPreview || blankPrintMode ? (
                        <span style={{ fontSize: '0.72rem' }}>{blankPrintMode ? '' : row[field]}</span>
                      ) : (
                        <input
                          type="text"
                          value={row[field] || ''}
                          onChange={(e) => onCellChange(idx, field, e.target.value)}
                          style={{
                            width: '100%',
                            border: 'none',
                            outline: 'none',
                            background: 'transparent',
                            textAlign: 'center',
                            fontFamily: 'inherit',
                            fontSize: '0.72rem',
                            padding: 0
                          }}
                        />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 5. Footer Section */}
        <div style={{ marginTop: '14px' }}>
          <div style={{ borderTop: '1px solid #555555', marginBottom: '6px' }} />
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', fontSize: '0.68rem', tableLayout: 'fixed' }}>
            <tbody>
              <tr>
                <td colSpan={2} style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '71%' }}>Doc No: JLT/ 6.3 F-01</td>
                <td style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '29%' }}>Page 1 of 1</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '31%' }}>Format No. 6.3 F-01</td>
                <td colSpan={2} style={{ border: '1px solid #555555', padding: '1.5px 5px' }}>Format: Environment Record</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '31%' }}>Prepared By: TM</td>
                <td style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '31%' }}>Approved By: QM</td>
                <td style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '38%' }}>Issue By/Reviewed By: TM</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export { EnvironmentRecord };
export default EnvironmentRecord;

