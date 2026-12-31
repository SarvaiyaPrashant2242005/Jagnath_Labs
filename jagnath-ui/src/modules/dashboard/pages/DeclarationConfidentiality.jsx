import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FaArrowLeft, FaSave, FaPrint, FaDownload, FaEye, FaEdit, FaUndo, FaPlus, FaTrash } from 'react-icons/fa';
import AutoWrapCell from '../components/AutoWrapCell';
import { getSavedRecords, saveFormRecord } from '../services/nablRegistry';

const DEFAULT_PARAGRAPHS = [
  'I, the undersigned, employee of Jagnath Lab Technologies Agree, with fullest understanding to ethical lab practice and related system laid down according to the Laboratory Standards. I also agree to follow good laboratory practices. I have been given specific training with respect to my job for enhancing and maintaining competence & judgments.',
  'I know authorities & responsibilities, which are allotted to me & have received, list indicating them. I have been properly informed regarding do’s & don’ts to avoid effect of external influence on testing to be followed during laboratory work. I have been following the Quality Test Procedure’s during laboratory working.',
  'I have been provided with adequate support of resources required to follow the above-mentioned practices & I am thoroughly satisfied about it.',
  'I will maintain confidentiality, impartiality and operational integrity regarding samples, test results, customer information and proprietary rights. “Do not disclose the secretes of a test samples that have been learnt in the exercise of your profession. Those may be disclosed only by consent of Director or customer or in court of law under orders of the presiding judge”.'
];

const DEFAULT_DECLARATIONS = [
  'I shall not accept monetary favors from the organization / or their representative or interested persons, whose samples are tested.',
  'I shall not act in any way that endangers trust and independence of judgment and integrity.',
  'I shall maintain confidentiality of samples & test results.',
  'I shall not communicate directly or indirectly any information relating to customer’s confidential information & proprietary rights if the same comes to my knowledge during my working.'
];

const DeclarationConfidentiality = () => {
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
    formatNo: '4.2 F-01'
  });

  const [paragraphs, setParagraphs] = useState(() => [...DEFAULT_PARAGRAPHS]);
  const [declarations, setDeclarations] = useState(() => [...DEFAULT_DECLARATIONS]);
  const [name, setName] = useState('');
  const [designation, setDesignation] = useState('');
  const [date, setDate] = useState('');
  const [signature, setSignature] = useState('');

  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const found = getSavedRecords('declaration_confidentiality').find((r) => r.id === idParam);
      if (found) {
        setRecordId(found.id);
        if (found.headerMeta) setHeaderMeta(found.headerMeta);
        if (Array.isArray(found.paragraphs)) setParagraphs(found.paragraphs);
        if (Array.isArray(found.declarations)) setDeclarations(found.declarations);
        if (found.name !== undefined) setName(found.name);
        if (found.designation !== undefined) setDesignation(found.designation);
        if (found.date !== undefined) setDate(found.date);
        if (found.signature !== undefined) setSignature(found.signature);
      }
    }
  }, [searchParams]);

  const handleSave = () => {
    const savedId = saveFormRecord('declaration_confidentiality', {
      id: recordId,
      title: name ? `Declaration — ${name}` : `Declaration Statement (${new Date().toLocaleDateString()})`,
      headerMeta,
      paragraphs,
      declarations,
      name,
      designation,
      date,
      signature
    });
    setRecordId(savedId);
    setSavedNotice('Declaration Statement saved successfully!');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const handleReset = () => {
    if (window.confirm('Reset form to default text and clear inputs?')) {
      setParagraphs([...DEFAULT_PARAGRAPHS]);
      setDeclarations([...DEFAULT_DECLARATIONS]);
      setName('');
      setDesignation('');
      setDate('');
      setSignature('');
    }
  };

  const handlePrintOrPdf = (isPdf = false) => {
    const prevTitle = document.title;
    if (isPdf) document.title = 'Declaration_Statement_4.2_F-01';
    window.print();
    if (isPdf) setTimeout(() => { document.title = prevTitle; }, 500);
  };

  const handleDownloadBlankForm = () => {
    const prevTitle = document.title;
    document.title = 'Blank_Declaration_Statement_4.2_F-01';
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
          .dc-print-sheet, .dc-print-sheet * { visibility: visible; }
          .dc-print-sheet {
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
          <button type="button" onClick={() => navigate('/nabl-quality/form/declaration_confidentiality')} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#f8fafc', color: '#334155', border: '1px solid #cbd5e1', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
            <FaArrowLeft size={12} /> Back
          </button>
          <button type="button" onClick={() => setIsPreview(!isPreview)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#eff6ff', color: '#2563eb', border: '1px solid #bfdbfe', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
            {isPreview ? <FaEdit size={12} /> : <FaEye size={12} />}
            <span>{isPreview ? 'Edit Mode' : 'Preview'}</span>
          </button>
          {!isPreview && (
            <button type="button" onClick={() => setDeclarations((p) => [...p, ''])} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#f0fdf4', color: '#15803d', border: '1px solid #bbf7d0', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
              <FaPlus size={11} /> Add Line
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
        className="dc-print-sheet"
        style={{
          width: '210mm',
          minHeight: '292mm',
          margin: '0 auto',
          padding: '12mm 16mm',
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

          <div style={{ borderTop: '1px solid #555555', marginBottom: '10px' }} />

          {/* Title */}
          <div style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.95rem', lineHeight: 1.45, marginBottom: '14px' }}>
            <div>DECLARATION STATEMENT &amp; OATH OF CONFIDENTIALITY,</div>
            <div>IMPARTIALITY, OPERATIONAL INTEGRITY AND ETHICAL PRACTICES</div>
          </div>

          {/* Paragraphs */}
          <div style={{ fontSize: '0.86rem', lineHeight: 1.65, textAlign: 'justify' }}>
            {paragraphs.map((p, idx) => (
              <div key={idx} style={{ marginBottom: '8px', textIndent: '28px' }}>
                <AutoWrapCell
                  value={p}
                  isPreview={isPreview || blankPrintMode}
                  align="left"
                  fontSize="0.86rem"
                  onChange={(val) => setParagraphs((prev) => prev.map((item, i) => (i === idx ? val : item)))}
                />
              </div>
            ))}
          </div>

          {/* Name & Designation */}
          <div style={{ marginTop: '12px', marginBottom: '14px', fontSize: '0.88rem', lineHeight: 1.8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <strong style={{ width: '95px' }}>Name</strong>
              <span>:</span>
              <div style={{ width: '260px', borderBottom: '1px solid #000000' }}>
                {isPreview || blankPrintMode ? (
                  <span>{blankPrintMode ? '' : name}</span>
                ) : (
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', border: 'none', outline: 'none', fontFamily: 'inherit', fontSize: '0.88rem', background: 'transparent' }} />
                )}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <strong style={{ width: '95px' }}>Designation</strong>
              <span>:</span>
              <div style={{ width: '260px', borderBottom: '1px solid #000000' }}>
                {isPreview || blankPrintMode ? (
                  <span>{blankPrintMode ? '' : designation}</span>
                ) : (
                  <input type="text" value={designation} onChange={(e) => setDesignation(e.target.value)} style={{ width: '100%', border: 'none', outline: 'none', fontFamily: 'inherit', fontSize: '0.88rem', background: 'transparent' }} />
                )}
              </div>
            </div>
          </div>

          {/* I Declare that: */}
          <div style={{ fontSize: '0.86rem', lineHeight: 1.65 }}>
            <div style={{ marginBottom: '6px' }}>I Declare that:</div>
            {declarations.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginLeft: '16px', marginBottom: '4px' }}>
                <span style={{ minWidth: '18px' }}>{idx + 1}.</span>
                <div style={{ flex: 1 }}>
                  <AutoWrapCell
                    value={item}
                    isPreview={isPreview || blankPrintMode}
                    align="left"
                    fontSize="0.86rem"
                    onChange={(val) => setDeclarations((prev) => prev.map((d, i) => (i === idx ? val : d)))}
                  />
                </div>
                {!isPreview && !blankPrintMode && declarations.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setDeclarations((prev) => prev.filter((_, i) => i !== idx))}
                    className="no-print"
                    title="Remove line"
                    style={{ border: 'none', background: 'none', color: '#dc2626', cursor: 'pointer', padding: '2px' }}
                  >
                    <FaTrash size={10} />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Date & Signature */}
          <div style={{ marginTop: '28px', fontSize: '0.88rem', lineHeight: 1.9 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <strong style={{ width: '95px' }}>Date</strong>
              <span>:</span>
              <div style={{ width: '150px', borderBottom: '1px solid #000000' }}>
                {isPreview || blankPrintMode ? (
                  <span>{blankPrintMode ? '' : date}</span>
                ) : (
                  <input
                    type="date"
                    value={(() => {
                      const v = String(date || '').trim();
                      if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
                      const m = v.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
                      return m ? `${m[3]}-${m[2]}-${m[1]}` : '';
                    })()}
                    onChange={(e) => {
                      const v = e.target.value;
                      if (!v) { setDate(''); return; }
                      const [y, m, d] = v.split('-');
                      setDate(`${d}/${m}/${y}`);
                    }}
                    style={{ width: '100%', border: 'none', outline: 'none', fontFamily: 'inherit', fontSize: '0.84rem', background: 'transparent' }}
                  />
                )}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <strong style={{ width: '95px' }}>Signature</strong>
              <span>:</span>
              <div style={{ width: '150px', borderBottom: '1px solid #000000' }}>
                {isPreview || blankPrintMode ? (
                  <span>{blankPrintMode ? '' : signature}</span>
                ) : (
                  <input type="text" value={signature} onChange={(e) => setSignature(e.target.value)} style={{ width: '100%', border: 'none', outline: 'none', fontFamily: 'inherit', fontSize: '0.88rem', background: 'transparent' }} />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div>
          <div style={{ borderTop: '1px solid #555555', marginBottom: '10px' }} />
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', fontSize: '0.72rem' }}>
            <tbody>
              <tr>
                <td colSpan={2} style={{ border: '1px solid #555555', padding: '2px 5px', width: '70%' }}>Doc No: JLT/ 4.2 F-01</td>
                <td style={{ border: '1px solid #555555', padding: '2px 5px', width: '30%' }}>Page 1 of 1</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '2px 5px', width: '30%' }}>Format No. 4.2 F-01</td>
                <td colSpan={2} style={{ border: '1px solid #555555', padding: '2px 5px' }}>
                  Format: Declaration Statement &amp; Oath of Confidentiality, Impartiality, Operational Integrity and Ethical Practices
                </td>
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
    </div>
  );
};

export { DeclarationConfidentiality };
export default DeclarationConfidentiality;

