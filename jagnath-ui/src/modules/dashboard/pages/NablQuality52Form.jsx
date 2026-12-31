import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FaArrowLeft, FaSave, FaPrint, FaDownload, FaEye, FaEdit, FaUndo, FaPlus, FaTrash } from 'react-icons/fa';
import AutoWrapCell from '../components/AutoWrapCell';
import { getSavedRecords, saveFormRecord } from '../services/nablRegistry';

const NablQuality52Form = ({
  formKey = 'nabl_5_2_f_01',
  formatNo = '5.2 F-01',
  docNo = 'JLT/ 5.2 F-01',
  defaultTitle = 'ORGANIZATION & MANAGEMENT STRUCTURE'
}) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [recordId, setRecordId] = useState(() => searchParams.get('id') || null);
  const [isPreview, setIsPreview] = useState(() => searchParams.get('mode') === 'preview');
  const [blankPrintMode, setBlankPrintMode] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  const [headerMeta, setHeaderMeta] = useState({
    amendmentNo: '00',
    amendmentDate: '--',
    issueNo: '01',
    issueDate: '',
    formatNo
  });

  const [docTitle, setDocTitle] = useState(defaultTitle);
  const [rows, setRows] = useState(() =>
    Array.from({ length: 10 }, (_, i) => ({
      srNo: `${i + 1}.`,
      particulars: '',
      details: '',
      remarks: ''
    }))
  );

  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const found = getSavedRecords(formKey).find((r) => r.id === idParam);
      if (found) {
        setRecordId(found.id);
        if (found.headerMeta) setHeaderMeta(found.headerMeta);
        if (found.docTitle !== undefined) setDocTitle(found.docTitle);
        if (Array.isArray(found.rows) && found.rows.length > 0) setRows(found.rows);
      }
    }
  }, [searchParams, formKey]);

  const handleCellChange = (idx, field, val) => {
    setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, [field]: val } : r)));
  };

  const handleSave = () => {
    const savedId = saveFormRecord(formKey, {
      id: recordId,
      title: `${docTitle} (${formatNo}) — ${new Date().toLocaleDateString()}`,
      headerMeta,
      docTitle,
      rows
    });
    setRecordId(savedId);
    setSavedNotice(`${formatNo} saved successfully!`);
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const handleReset = () => {
    if (window.confirm('Clear all rows?')) {
      setRows(
        Array.from({ length: 10 }, (_, i) => ({
          srNo: `${i + 1}.`,
          particulars: '',
          details: '',
          remarks: ''
        }))
      );
    }
  };

  const handlePrintOrPdf = (isPdf = false) => {
    const prevTitle = document.title;
    if (isPdf) document.title = `${formatNo.replace(/\s+/g, '_')}`;
    window.print();
    if (isPdf) setTimeout(() => { document.title = prevTitle; }, 500);
  };

  const handleDownloadBlankForm = () => {
    const prevTitle = document.title;
    document.title = `Blank_${formatNo.replace(/\s+/g, '_')}`;
    setBlankPrintMode(true);
    setTimeout(() => {
      window.print();
      setBlankPrintMode(false);
      document.title = prevTitle;
    }, 150);
  };

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 0; }
          body * { visibility: hidden; }
          .nq52-print-sheet, .nq52-print-sheet * { visibility: visible; }
          .nq52-print-sheet {
            position: absolute;
            left: 0;
            top: 0;
            width: 210mm !important;
            min-height: 292mm !important;
            margin: 0 !important;
            box-shadow: none !important;
          }
          .no-print { display: none !important; }
        }
      `}</style>

      {/* Toolbar */}
      <div className="no-print" style={{ maxWidth: '210mm', margin: '0 auto 1rem auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', background: '#fff', padding: '0.75rem 1rem', borderRadius: '10px', boxShadow: '0 2px 6px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <button type="button" onClick={() => navigate(`/nabl-quality/form/${formKey}`)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#f8fafc', color: '#334155', border: '1px solid #cbd5e1', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
            <FaArrowLeft size={12} /> Back
          </button>
          <button type="button" onClick={() => setIsPreview(!isPreview)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#eff6ff', color: '#2563eb', border: '1px solid #bfdbfe', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
            {isPreview ? <FaEdit size={12} /> : <FaEye size={12} />}
            <span>{isPreview ? 'Edit Mode' : 'Preview'}</span>
          </button>
          {!isPreview && (
            <button type="button" onClick={() => setRows((p) => [...p, { srNo: `${p.length + 1}.`, particulars: '', details: '', remarks: '' }])} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#f0fdf4', color: '#15803d', border: '1px solid #bbf7d0', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
              <FaPlus size={11} /> Add Row
            </button>
          )}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {savedNotice && (
            <div style={{ position: 'fixed', top: '1.25rem', right: '1.5rem', zIndex: 9999, background: '#059669', color: '#ffffff', padding: '0.75rem 1.25rem', borderRadius: '10px', boxShadow: '0 10px 25px rgba(5, 150, 105, 0.35)', fontWeight: 700, fontSize: '0.88rem' }}>
              ✓ {savedNotice}
            </div>
          )}
          <button type="button" onClick={handleSave} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
            <FaSave size={12} /> Save
          </button>
          <button type="button" onClick={handleReset} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
            <FaUndo size={12} /> Reset
          </button>
          <button type="button" onClick={() => handlePrintOrPdf(true)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#059669', color: '#fff', border: 'none', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
            <FaDownload size={12} /> Download PDF
          </button>
          <button type="button" onClick={handleDownloadBlankForm} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#f8fafc', color: '#334155', border: '1px solid #cbd5e1', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
            <FaDownload size={12} /> Blank Form
          </button>
          <button type="button" onClick={() => handlePrintOrPdf(false)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#0f172a', color: '#fff', border: 'none', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
            <FaPrint size={12} /> Print
          </button>
        </div>
      </div>

      {/* A4 Document Sheet */}
      <div
        className="nq52-print-sheet"
        style={{
          width: '210mm',
          minHeight: '292mm',
          margin: '0 auto',
          padding: '10mm 12mm',
          backgroundColor: '#ffffff',
          boxShadow: '0 4px 18px rgba(0,0,0,0.08)',
          fontFamily: '"Times New Roman", Times, serif',
          color: '#000000',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}
      >
        <div>
          {/* Header */}
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', tableLayout: 'fixed', marginBottom: '12px' }}>
            <tbody>
              <tr>
                <td rowSpan={5} style={{ width: '42%', border: '1px solid #555555', padding: '4px 8px', textAlign: 'center', verticalAlign: 'middle' }}>
                  <img src="/Images/Navbar_Logo.png" alt="Jagnath Lab Technologies" style={{ width: '92%', maxHeight: '82px', maxWidth: '100%', objectFit: 'contain' }} />
                </td>
                <td rowSpan={5} style={{ width: '22%', border: '1px solid #555555', textAlign: 'center', fontWeight: 'bold', fontSize: '1rem' }}>Formats</td>
                <td style={{ width: '18%', border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>Amendment No.</td>
                <td style={{ width: '18%', border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>
                  <AutoWrapCell value={headerMeta.amendmentNo} isPreview={isPreview || blankPrintMode} fontSize="0.68rem" align="left" onChange={(v) => setHeaderMeta((p) => ({ ...p, amendmentNo: v }))} />
                </td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>Amendment Date</td>
                <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>
                  <AutoWrapCell value={headerMeta.amendmentDate} isPreview={isPreview || blankPrintMode} fontSize="0.68rem" align="left" onChange={(v) => setHeaderMeta((p) => ({ ...p, amendmentDate: v }))} />
                </td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>Issue No.</td>
                <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>
                  <AutoWrapCell value={headerMeta.issueNo} isPreview={isPreview || blankPrintMode} fontSize="0.68rem" align="left" onChange={(v) => setHeaderMeta((p) => ({ ...p, issueNo: v }))} />
                </td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>Issue Date</td>
                <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>
                  {isPreview || blankPrintMode ? (
                    <span>{blankPrintMode ? '' : headerMeta.issueDate}</span>
                  ) : (
                    <input
                      type="date"
                      value={(() => {
                        const v = String(headerMeta.issueDate || '').trim();
                        if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
                        const m = v.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
                        return m ? `${m[3]}-${m[2]}-${m[1]}` : '';
                      })()}
                      onChange={(e) => {
                        const v = e.target.value;
                        if (!v) { setHeaderMeta((p) => ({ ...p, issueDate: '' })); return; }
                        const [y, m, d] = v.split('-');
                        setHeaderMeta((p) => ({ ...p, issueDate: `${d}/${m}/${y}` }));
                      }}
                      style={{ width: '100%', border: 'none', outline: 'none', fontFamily: 'inherit', fontSize: '0.68rem', background: 'transparent' }}
                    />
                  )}
                </td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>Format No.</td>
                <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>
                  <AutoWrapCell value={headerMeta.formatNo} isPreview={isPreview || blankPrintMode} fontSize="0.68rem" align="left" onChange={(v) => setHeaderMeta((p) => ({ ...p, formatNo: v }))} />
                </td>
              </tr>
            </tbody>
          </table>

          {/* Title */}
          <div style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '1rem', marginBottom: '12px' }}>
            <AutoWrapCell value={docTitle} isPreview={isPreview || blankPrintMode} fontSize="1rem" onChange={setDocTitle} />
          </div>

          {/* Table */}
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', tableLayout: 'fixed', fontSize: '0.75rem' }}>
            <colgroup>
              <col style={{ width: '8%' }} />
              <col style={{ width: '32%' }} />
              <col style={{ width: '40%' }} />
              <col style={{ width: '20%' }} />
            </colgroup>
            <thead>
              <tr style={{ backgroundColor: '#cbd5e1', fontWeight: 'bold', textAlign: 'center' }}>
                <th style={{ border: '1px solid #555555', padding: '4px 2px' }}>Sr. No.</th>
                <th style={{ border: '1px solid #555555', padding: '4px' }}>Particulars</th>
                <th style={{ border: '1px solid #555555', padding: '4px' }}>Details</th>
                <th style={{ border: '1px solid #555555', padding: '4px' }}>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr key={idx} style={{ height: '26px' }}>
                  <td style={{ border: '1px solid #555555', textAlign: 'center', padding: '2px', verticalAlign: 'middle' }}>
                    {row.srNo}
                    {!isPreview && !blankPrintMode && rows.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setRows((p) => p.filter((_, i) => i !== idx).map((r, i) => ({ ...r, srNo: `${i + 1}.` })))}
                        className="no-print"
                        title="Remove row"
                        style={{ display: 'block', margin: '1px auto 0', border: 'none', background: 'none', color: '#dc2626', cursor: 'pointer', padding: 0 }}
                      >
                        <FaTrash size={9} />
                      </button>
                    )}
                  </td>
                  {['particulars', 'details', 'remarks'].map((field) => (
                    <td key={field} style={{ border: '1px solid #555555', padding: '2px 4px', verticalAlign: 'middle' }}>
                      <AutoWrapCell
                        value={blankPrintMode ? '' : row[field]}
                        isPreview={isPreview || blankPrintMode}
                        fontSize="0.74rem"
                        align="left"
                        onChange={(val) => handleCellChange(idx, field, val)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', fontSize: '0.7rem', marginTop: '12px' }}>
          <tbody>
            <tr>
              <td colSpan={2} style={{ border: '1px solid #555555', padding: '2px 5px', width: '70%' }}>Doc No: {docNo}</td>
              <td style={{ border: '1px solid #555555', padding: '2px 5px', width: '30%' }}>Page 1 of 1</td>
            </tr>
            <tr>
              <td style={{ border: '1px solid #555555', padding: '2px 5px', width: '33%' }}>Format No. {formatNo}</td>
              <td colSpan={2} style={{ border: '1px solid #555555', padding: '2px 5px' }}>Format: {docTitle}</td>
            </tr>
            <tr>
              <td style={{ border: '1px solid #555555', padding: '2px 5px' }}>Prepared By: TM</td>
              <td style={{ border: '1px solid #555555', padding: '2px 5px' }}>Approved By: QM</td>
              <td style={{ border: '1px solid #555555', padding: '2px 5px' }}>Issue By/Reviewed By: TM</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export { NablQuality52Form };
export default NablQuality52Form;

