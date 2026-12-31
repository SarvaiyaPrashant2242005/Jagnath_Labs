import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FaArrowLeft, FaSave, FaPrint, FaDownload, FaEye, FaEdit, FaUndo } from 'react-icons/fa';
import AutoWrapCell from '../components/AutoWrapCell';
import { getSavedRecords, saveFormRecord } from '../services/nablRegistry';

const STORAGE_KEY = 'jlt_first_aid_record_6_3_f_05';

const DEFAULT_MEDICINE_DATA = [
  { boxNo: '1', medicine: 'Antiseptic', location: 'Lab' },
  { boxNo: '2', medicine: 'Wipes', location: 'Lab' },
  { boxNo: '3', medicine: 'gauze', location: 'Lab' },
  { boxNo: '4', medicine: 'Bandages', location: 'Lab' },
  { boxNo: '5', medicine: 'tapes', location: 'Lab' },
  { boxNo: '6', medicine: 'Antifungal', location: 'Lab' },
  { boxNo: '7', medicine: 'Bitadine', location: 'Lab' },
  { boxNo: '8', medicine: 'Burnol', location: 'Lab' }
];

const createEmptyRows = () =>
  Array.from({ length: 10 }, (_, i) => ({
    boxNo: DEFAULT_MEDICINE_DATA[i]?.boxNo || '',
    medicine: DEFAULT_MEDICINE_DATA[i]?.medicine || '',
    location: DEFAULT_MEDICINE_DATA[i]?.location || '',
    maintDate: '',
    nextDueDate: '',
    jan: false,
    apr: false,
    jul: false,
    oct: false
  }));

const FirstAidRecord = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [recordId, setRecordId] = useState(() => searchParams.get('id') || null);
  const [rows, setRows] = useState(createEmptyRows);
  const [checkedBy, setCheckedBy] = useState('');
  const [verifiedBy, setVerifiedBy] = useState('');
  const [isPreview, setIsPreview] = useState(() => searchParams.get('mode') === 'preview');
  const [blankPrintMode, setBlankPrintMode] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const found = getSavedRecords('firstaid').find((r) => r.id === idParam);
      if (found) {
        setRecordId(found.id);
        if (Array.isArray(found.rows) && found.rows.length === 10) setRows(found.rows);
        if (found.checkedBy !== undefined) setCheckedBy(found.checkedBy);
        if (found.verifiedBy !== undefined) setVerifiedBy(found.verifiedBy);
      }
    }
  }, [searchParams]);

  const handleCellChange = (idx, field, value) => {
    setRows((prev) => prev.map((row, i) => (i === idx ? { ...row, [field]: value } : row)));
  };

  const handleSave = () => {
    const savedId = saveFormRecord('firstaid', {
      id: recordId,
      title: `First Aid Record (${new Date().toLocaleDateString()})`,
      rows,
      checkedBy,
      verifiedBy
    });
    setRecordId(savedId);
    setSavedNotice('First Aid Record saved successfully!');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const handleReset = () => {
    if (window.confirm('Clear all First Aid Record entries?')) {
      setRows(createEmptyRows());
      setCheckedBy('');
      setVerifiedBy('');
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const handleDownloadBlankForm = () => {
    const prevTitle = document.title;
    document.title = 'Blank_First_Aid_Record_6.3_F-05';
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
      const monthName = new Date().toLocaleString('en-US', { month: 'long' });
      const year = new Date().getFullYear();
      document.title = `First_Aid_Record_${monthName}_${year}`;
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
          .fa-record-sheet, .fa-record-sheet * { visibility: visible; }
          .fa-record-sheet {
            position: absolute;
            left: 0;
            top: 0;
            width: 210mm !important;
            min-height: 288mm !important;
            margin: 0 !important;
            box-shadow: none !important;
          }
          .no-print { display: none !important; }
        }
      `}</style>

      {/* Toolbar */}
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
          onClick={() => navigate('/nabl-technical/form/firstaid')}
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

      {/* Official A4 Document Sheet (6.3 F-05) */}
      <div
        className="fa-record-sheet"
        style={{
          width: '210mm',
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
                <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>6.3 F-05</td>
              </tr>
            </tbody>
          </table>

          <div style={{ borderTop: '1px solid #555555', marginTop: '10px', marginBottom: '8px' }} />

          {/* 2. Main Document Title */}
          <div style={{ borderTop: '1px solid #555555', borderBottom: '1px solid #555555', textAlign: 'center', padding: '3px 0', marginBottom: '10px' }}>
            <span style={{ fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.96rem' }}>
              FIRST AID RECORD
            </span>
          </div>

          {/* 3. 9-Column First Aid Record Table (10 Rows) */}
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', tableLayout: 'fixed', fontSize: '0.72rem' }}>
            <colgroup>
              <col style={{ width: '12%' }} />
              <col style={{ width: '16%' }} />
              <col style={{ width: '11%' }} />
              <col style={{ width: '13%' }} />
              <col style={{ width: '14%' }} />
              <col style={{ width: '8.5%' }} />
              <col style={{ width: '8.5%' }} />
              <col style={{ width: '8.5%' }} />
              <col style={{ width: '8.5%' }} />
            </colgroup>
            <thead>
              <tr style={{ backgroundColor: '#e2e8f0', fontWeight: 'bold', textAlign: 'center', fontSize: '0.68rem' }}>
                <th rowSpan={2} style={{ border: '1px solid #555555', padding: '3px 2px' }}>First Aid<br />Box No.</th>
                <th rowSpan={2} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Description<br />of Medicine</th>
                <th rowSpan={2} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Location</th>
                <th rowSpan={2} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Date of<br />Maintenance</th>
                <th rowSpan={2} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Next Due<br />Date of<br />Maintenance</th>
                <th colSpan={4} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Annual Check Record</th>
              </tr>
              <tr style={{ backgroundColor: '#e2e8f0', fontWeight: 'bold', textAlign: 'center', fontSize: '0.66rem' }}>
                <th style={{ border: '1px solid #555555', padding: '2px 1px' }}>January</th>
                <th style={{ border: '1px solid #555555', padding: '2px 1px' }}>April</th>
                <th style={{ border: '1px solid #555555', padding: '2px 1px' }}>July</th>
                <th style={{ border: '1px solid #555555', padding: '2px 1px' }}>October</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr key={idx} style={{ height: '24px' }}>
                  {['boxNo', 'medicine', 'location', 'maintDate', 'nextDueDate'].map((field) => (
                    <td key={field} style={{ border: '1px solid #555555', padding: '2px 3px', textAlign: 'center', verticalAlign: 'middle' }}>
                      {!isPreview && (field === 'maintDate' || field === 'nextDueDate') ? (
                        <input
                          type="date"
                          value={(() => {
                            const v = String(row[field] || '').trim();
                            if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
                            const m = v.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
                            return m ? `${m[3]}-${m[2]}-${m[1]}` : '';
                          })()}
                          onChange={(e) => {
                            const v = e.target.value;
                            if (!v) {
                              if (field === 'maintDate') {
                                setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, maintDate: '', nextDueDate: '' } : r)));
                              } else {
                                handleCellChange(idx, field, '');
                              }
                              return;
                            }
                            const [y, m, d] = v.split('-');
                            const formatted = `${d}/${m}/${y}`;
                            if (field === 'maintDate') {
                              const dt = new Date(Number(y), Number(m) - 1, Number(d));
                              dt.setMonth(dt.getMonth() + 4);
                              const ny = dt.getFullYear();
                              const nm = String(dt.getMonth() + 1).padStart(2, '0');
                              const nd = String(dt.getDate()).padStart(2, '0');
                              setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, maintDate: formatted, nextDueDate: `${nd}/${nm}/${ny}` } : r)));
                            } else {
                              handleCellChange(idx, field, formatted);
                            }
                          }}
                          style={{ width: '100%', border: 'none', outline: 'none', fontFamily: 'inherit', fontSize: '0.68rem', background: 'transparent', textAlign: 'center' }}
                        />
                      ) : (
                        <AutoWrapCell
                          value={row[field]}
                          isPreview={isPreview}
                          fontSize="0.7rem"
                          onChange={(val) => handleCellChange(idx, field, val)}
                        />
                      )}
                    </td>
                  ))}
                  {['jan', 'apr', 'jul', 'oct'].map((mField) => (
                    <td
                      key={mField}
                      onClick={() => {
                        if (!isPreview) handleCellChange(idx, mField, !row[mField]);
                      }}
                      style={{
                        border: '1px solid #555555',
                        textAlign: 'center',
                        cursor: isPreview ? 'default' : 'pointer',
                        fontWeight: 'bold',
                        fontSize: '0.8rem',
                        userSelect: 'none'
                      }}
                    >
                      {row[mField] ? '√' : ''}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          {/* 4. Checked by & Verified by */}
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 28px', marginTop: '110px' }}>
            <div style={{ width: '160px', textAlign: 'center' }}>
              {isPreview ? (
                <div style={{ minHeight: '18px', fontSize: '0.78rem' }}>{checkedBy}</div>
              ) : (
                <input
                  type="text"
                  value={checkedBy}
                  onChange={(e) => setCheckedBy(e.target.value)}
                  placeholder="Name / Sign"
                  style={{ width: '100%', border: 'none', textAlign: 'center', fontFamily: 'inherit', fontSize: '0.78rem', outline: 'none', background: 'transparent' }}
                />
              )}
              <div style={{ borderTop: '1px solid #555555', paddingTop: '4px', fontWeight: 'bold', fontSize: '0.8rem' }}>
                Checked by
              </div>
            </div>

            <div style={{ width: '160px', textAlign: 'center' }}>
              {isPreview ? (
                <div style={{ minHeight: '18px', fontSize: '0.78rem' }}>{verifiedBy}</div>
              ) : (
                <input
                  type="text"
                  value={verifiedBy}
                  onChange={(e) => setVerifiedBy(e.target.value)}
                  placeholder="Name / Sign"
                  style={{ width: '100%', border: 'none', textAlign: 'center', fontFamily: 'inherit', fontSize: '0.78rem', outline: 'none', background: 'transparent' }}
                />
              )}
              <div style={{ borderTop: '1px solid #555555', paddingTop: '4px', fontWeight: 'bold', fontSize: '0.8rem' }}>
                Verified by
              </div>
            </div>
          </div>
        </div>

        {/* 5. Footer Section */}
        <div style={{ marginTop: '14px' }}>
          <div style={{ borderTop: '1px solid #555555', marginBottom: '6px' }} />
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', fontSize: '0.68rem', tableLayout: 'fixed' }}>
            <tbody>
              <tr>
                <td colSpan={2} style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '71%' }}>Doc No: JLT/ 6.3 F-05</td>
                <td style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '29%' }}>Page 1 of 1</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '31%' }}>Format No. 6.3 F-05</td>
                <td colSpan={2} style={{ border: '1px solid #555555', padding: '1.5px 5px' }}>Format: First Aid Record</td>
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
  );
};

export default FirstAidRecord;

