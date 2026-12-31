import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FaArrowLeft, FaSave, FaPrint, FaDownload, FaEye, FaEdit, FaUndo, FaPlus, FaTrash } from 'react-icons/fa';
import AutoWrapCell from '../components/AutoWrapCell';
import { getSavedRecords, saveFormRecord } from '../services/nablRegistry';

export const DateCellInput = ({ value, onChange, isPreview, blankPrintMode, fontSize = '0.68rem', align = 'left' }) => {
  if (isPreview || blankPrintMode) {
    return <span>{blankPrintMode ? '' : value}</span>;
  }
  const toInput = (v) => {
    const s = String(v || '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    const m = s.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    return m ? `${m[3]}-${m[2]}-${m[1]}` : '';
  };
  return (
    <input
      type="date"
      value={toInput(value)}
      onChange={(e) => {
        const v = e.target.value;
        if (!v) { onChange(''); return; }
        const [y, m, d] = v.split('-');
        onChange(`${d}/${m}/${y}`);
      }}
      style={{ width: '100%', border: 'none', outline: 'none', fontFamily: 'inherit', fontSize, background: 'transparent', textAlign: align }}
    />
  );
};

export const DocHeader = ({ headerMeta, setHeaderMeta, isPreview, blankPrintMode }) => (
  <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', tableLayout: 'fixed', marginBottom: '10px' }}>
    <tbody>
      <tr>
        <td rowSpan={5} style={{ width: '42%', border: '1px solid #555555', padding: '4px 8px', textAlign: 'center', verticalAlign: 'middle' }}>
          <img src="/Images/Navbar_Logo.png" alt="Jagnath Lab Technologies" style={{ width: '92%', maxHeight: '82px', maxWidth: '100%', objectFit: 'contain' }} />
        </td>
        <td rowSpan={5} style={{ width: '22%', border: '1px solid #555555', textAlign: 'center', fontWeight: 'bold', fontSize: '1rem' }}>FORMATS</td>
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
          <DateCellInput value={headerMeta.issueDate} onChange={(v) => setHeaderMeta((p) => ({ ...p, issueDate: v }))} isPreview={isPreview} blankPrintMode={blankPrintMode} />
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
);

export const DocFooter = ({ docNo, formatNo, formatName, page, totalPages }) => (
  <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', fontSize: '0.68rem', marginTop: '10px' }}>
    <tbody>
      <tr>
        <td colSpan={2} style={{ border: '1px solid #555555', padding: '2px 5px', width: '70%' }}>Doc No: {docNo}</td>
        <td style={{ border: '1px solid #555555', padding: '2px 5px', width: '30%' }}>Page {page} of {totalPages}</td>
      </tr>
      <tr>
        <td style={{ border: '1px solid #555555', padding: '2px 5px', width: '33%' }}>Format No. {formatNo}</td>
        <td colSpan={2} style={{ border: '1px solid #555555', padding: '2px 5px' }}>Format: {formatName}</td>
      </tr>
      <tr>
        <td style={{ border: '1px solid #555555', padding: '2px 5px' }}>Prepared By: TM</td>
        <td style={{ border: '1px solid #555555', padding: '2px 5px' }}>Approved By: QM</td>
        <td style={{ border: '1px solid #555555', padding: '2px 5px' }}>Issue By/Reviewed By: TM</td>
      </tr>
    </tbody>
  </table>
);

export const FormToolbar = ({ formKey, isPreview, setIsPreview, onAddRow, onSave, onReset, onPdf, onBlank, onPrint, savedNotice, maxWidth = '210mm' }) => {
  const navigate = useNavigate();
  return (
    <div className="no-print" style={{ maxWidth, margin: '0 auto 1rem auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', background: '#fff', padding: '0.75rem 1rem', borderRadius: '10px', boxShadow: '0 2px 6px rgba(0,0,0,0.06)' }}>
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <button type="button" onClick={() => navigate(`/nabl-quality/form/${formKey}`)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#f8fafc', color: '#334155', border: '1px solid #cbd5e1', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
          <FaArrowLeft size={12} /> Back
        </button>
        <button type="button" onClick={() => setIsPreview(!isPreview)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#eff6ff', color: '#2563eb', border: '1px solid #bfdbfe', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
          {isPreview ? <FaEdit size={12} /> : <FaEye size={12} />}
          <span>{isPreview ? 'Edit Mode' : 'Preview'}</span>
        </button>
        {!isPreview && onAddRow && (
          <button type="button" onClick={onAddRow} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#f0fdf4', color: '#15803d', border: '1px solid #bbf7d0', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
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
        <button type="button" onClick={onSave} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
          <FaSave size={12} /> Save
        </button>
        <button type="button" onClick={onReset} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
          <FaUndo size={12} /> Reset
        </button>
        <button type="button" onClick={onPdf} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#059669', color: '#fff', border: 'none', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
          <FaDownload size={12} /> Download PDF
        </button>
        <button type="button" onClick={onBlank} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#f8fafc', color: '#334155', border: '1px solid #cbd5e1', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
          <FaDownload size={12} /> Blank Form
        </button>
        <button type="button" onClick={onPrint} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#0f172a', color: '#fff', border: 'none', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
          <FaPrint size={12} /> Print
        </button>
      </div>
    </div>
  );
};

/* ==================== 6.2 F-01: COMPETENCE CRITERIA FOR RECRUITMENT ==================== */
const F01_ROWS = [
  { srNo: '1.', designation: 'Quality Manager', qualification: 'M.Sc. / M. tech. / MBA', experience: '4 Years', training: 'Preferable' },
  { srNo: '2.', designation: 'Technical Manager', qualification: 'M.Sc. / B.Sc./ M. tech.', experience: '3 Years', training: 'Preferable' },
  { srNo: '3.', designation: 'Sr. Analyst', qualification: 'M.Sc. / B.Sc.', experience: '2 Years', training: 'Preferable' },
  { srNo: '4.', designation: 'Analyst/Analyst Trainee', qualification: 'M.Sc. / B.Sc.', experience: '1 Years', training: '-' },
  { srNo: '5.', designation: 'In-Charge Customer Support', qualification: 'B.Sc. / B.A./Diploma', experience: '1 Years', training: '-' },
  { srNo: '6.', designation: 'Sr. Field Analyst/ Field Analyst', qualification: 'M.Sc. / B.Sc.', experience: '1 Years', training: '-' },
  { srNo: '7.', designation: 'Lab. assistant', qualification: '12th', experience: 'Fresher', training: '-' }
];

const F01_COMPETENCE = [
  { role: 'Quality Manager:', text: 'Environmental Mgt. System, Environmental Monitoring, Analytical Chemistry, Knowledge of NABL accreditation, QMS, Leadership qualities, Farsightedness – possible advances in analytical techniques, Statutory provisions, Standards of testing.' },
  { role: 'Technical Manager:', text: 'Environmental Mgt. System, Environmental Monitoring, Analytical Chemistry, Knowledge of NABL accreditation, QMS, Interpretation of test results, Ability to identify deviations in test findings, reporting of test results, Customer-orientation, statutory provisions, Standards of testing.' },
  { role: 'Sr. Analyst:', text: 'Analytical Chemistry, Analytical instrument operation, Quality Management and NABL requirements as applicable to him/her role, Skills in preparing standard and/or stock solutions, Ability to track deviations in the analytical steps and rectify, Ability to train on-the-job new analysts/entrants, Customer orientation' },
  { role: 'Analyst/Analyst Trainee:', text: 'Chemical analysis, Quality Management and NABL requirements as applicable to him/her, Preparation of standard and/or stock solutions, labeling, to track deviations in the analytical steps and rectify' },
  { role: 'Sr. Field Analyst/Field Analyst:', text: 'Chemical Analysis, Quality Management and NABL requirements as applicable to him/her, Preparation of absorbing solutions, filter paper conditioning, Monitoring and sampling of different type of Environmental samples, Labeling , preservation and handling of Samples.' },
  { role: 'In charge Customer Support:', text: 'Quality Management and NABL requirements as applicable to him/her, Customer orientation, coding and entry details about sample in software.' }
];

export const CompetenceCriteria62F01 = () => {
  const [searchParams] = useSearchParams();
  const [recordId, setRecordId] = useState(() => searchParams.get('id') || null);
  const [isPreview, setIsPreview] = useState(() => searchParams.get('mode') === 'preview');
  const [blankPrintMode, setBlankPrintMode] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');
  const [headerMeta, setHeaderMeta] = useState({ amendmentNo: '00', amendmentDate: '--', issueNo: '01', issueDate: '', formatNo: '6.2 F-01' });
  const [docDate, setDocDate] = useState('');
  const [rows, setRows] = useState(() => F01_ROWS.map((r) => ({ ...r })));
  const [competence, setCompetence] = useState(() => F01_COMPETENCE.map((c) => ({ ...c })));

  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const found = getSavedRecords('nabl_6_2_f_01').find((r) => r.id === idParam);
      if (found) {
        setRecordId(found.id);
        if (found.headerMeta) setHeaderMeta(found.headerMeta);
        if (found.docDate !== undefined) setDocDate(found.docDate);
        if (Array.isArray(found.rows)) setRows(found.rows);
        if (Array.isArray(found.competence)) setCompetence(found.competence);
      }
    }
  }, [searchParams]);

  const handleSave = () => {
    const savedId = saveFormRecord('nabl_6_2_f_01', {
      id: recordId,
      title: `Competence Criteria for recruitment — ${docDate || new Date().toLocaleDateString()}`,
      headerMeta,
      docDate,
      rows,
      competence
    });
    setRecordId(savedId);
    setSavedNotice('Saved successfully!');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const triggerPrint = (title, blank = false) => {
    const prev = document.title;
    document.title = title;
    if (blank) setBlankPrintMode(true);
    setTimeout(() => {
      window.print();
      if (blank) setBlankPrintMode(false);
      document.title = prev;
    }, 150);
  };

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 0; }
          body * { visibility: hidden; }
          .f62-print, .f62-print * { visibility: visible; }
          .f62-print { position: absolute; left: 0; top: 0; width: 210mm; }
          .f62-sheet { width: 210mm !important; min-height: 292mm !important; margin: 0 !important; box-shadow: none !important; page-break-after: always; }
          .f62-sheet:last-child { page-break-after: auto; }
          .no-print { display: none !important; }
        }
      `}</style>
      <FormToolbar
        formKey="nabl_6_2_f_01"
        isPreview={isPreview}
        setIsPreview={setIsPreview}
        onAddRow={() => setRows((p) => [...p, { srNo: `${p.length + 1}.`, designation: '', qualification: '', experience: '', training: '' }])}
        onSave={handleSave}
        onReset={() => window.confirm('Reset to default?') && (setRows(F01_ROWS.map((r) => ({ ...r }))), setCompetence(F01_COMPETENCE.map((c) => ({ ...c }))))}
        onPdf={() => triggerPrint('Competence_Criteria_6.2_F-01')}
        onBlank={() => triggerPrint('Blank_Competence_Criteria_6.2_F-01', true)}
        onPrint={() => triggerPrint(document.title)}
        savedNotice={savedNotice}
      />
      <div className="f62-print">
        {/* Page 1 */}
        <div className="f62-sheet" style={{ width: '210mm', minHeight: '292mm', margin: '0 auto 1.5rem auto', padding: '10mm 14mm', backgroundColor: '#fff', boxShadow: '0 4px 18px rgba(0,0,0,0.08)', fontFamily: '"Times New Roman", Times, serif', color: '#000', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <DocHeader headerMeta={headerMeta} setHeaderMeta={setHeaderMeta} isPreview={isPreview} blankPrintMode={blankPrintMode} />
            <div style={{ borderTop: '1px solid #555', marginBottom: '6px' }} />
            <div style={{ textAlign: 'right', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '4px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '6px' }}>
              <span>Date:</span>
              <div style={{ width: '115px', borderBottom: '1px dashed #94a3b8' }}>
                <DateCellInput value={docDate} onChange={setDocDate} isPreview={isPreview} blankPrintMode={blankPrintMode} fontSize="0.78rem" />
              </div>
            </div>
            <div style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '1rem', marginBottom: '10px' }}>
              COMPETENCE CRITERIA FOR FUTURE RECRUITMENT
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555', tableLayout: 'fixed', fontSize: '0.78rem', marginBottom: '14px' }}>
              <colgroup>
                <col style={{ width: '7%' }} /><col style={{ width: '28%' }} /><col style={{ width: '31%' }} /><col style={{ width: '17%' }} /><col style={{ width: '17%' }} />
              </colgroup>
              <thead>
                <tr style={{ backgroundColor: '#e2e8f0', fontWeight: 'bold', textAlign: 'center' }}>
                  <th style={{ border: '1px solid #555', padding: '4px 2px' }}>Sr.<br />No.</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>DESIGNATION</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>QUALIFICATION<br />(MINIMUM)</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>EXPERIENCE</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>TRAINING</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, idx) => (
                  <tr key={idx}>
                    <td style={{ border: '1px solid #555', textAlign: 'center', padding: '3px' }}>
                      {r.srNo}
                      {!isPreview && !blankPrintMode && rows.length > 1 && (
                        <button type="button" onClick={() => setRows((p) => p.filter((_, i) => i !== idx).map((x, i) => ({ ...x, srNo: `${i + 1}.` })))} className="no-print" style={{ display: 'block', margin: '2px auto 0', border: 'none', background: 'none', color: '#dc2626', cursor: 'pointer', padding: 0 }}><FaTrash size={9} /></button>
                      )}
                    </td>
                    {['designation', 'qualification', 'experience', 'training'].map((f) => (
                      <td key={f} style={{ border: '1px solid #555', padding: '3px 5px', textAlign: 'center' }}>
                        <AutoWrapCell value={blankPrintMode ? '' : r[f]} isPreview={isPreview || blankPrintMode} fontSize="0.78rem" onChange={(v) => setRows((p) => p.map((x, i) => (i === idx ? { ...x, [f]: v } : x)))} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ fontSize: '0.84rem', lineHeight: 1.55 }}>
              <div style={{ fontWeight: 'bold', marginBottom: '6px' }}>Competence:</div>
              {competence.slice(0, 3).map((c, idx) => (
                <div key={idx} style={{ marginBottom: '8px' }}>
                  <div style={{ fontWeight: 'bold' }}>{c.role}</div>
                  <div style={{ textIndent: '28px' }}>
                    <AutoWrapCell value={c.text} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.82rem" onChange={(v) => setCompetence((p) => p.map((x, i) => (i === idx ? { ...x, text: v } : x)))} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <DocFooter docNo="JLT/ 6.2 F-01" formatNo="6.2 F-01" formatName="Competence Criteria for recruitment" page={1} totalPages={2} />
        </div>

        {/* Page 2 */}
        <div className="f62-sheet" style={{ width: '210mm', minHeight: '292mm', margin: '0 auto', padding: '10mm 14mm', backgroundColor: '#fff', boxShadow: '0 4px 18px rgba(0,0,0,0.08)', fontFamily: '"Times New Roman", Times, serif', color: '#000', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <DocHeader headerMeta={headerMeta} setHeaderMeta={setHeaderMeta} isPreview={isPreview} blankPrintMode={blankPrintMode} />
            <div style={{ borderTop: '1px solid #555', marginBottom: '18px' }} />
            <div style={{ fontSize: '0.84rem', lineHeight: 1.6 }}>
              {competence.slice(3).map((c, idx) => {
                const gIdx = idx + 3;
                return (
                  <div key={gIdx} style={{ marginBottom: '10px' }}>
                    <div style={{ fontWeight: 'bold' }}>{c.role}</div>
                    <div style={{ textIndent: '28px' }}>
                      <AutoWrapCell value={c.text} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.82rem" onChange={(v) => setCompetence((p) => p.map((x, i) => (i === gIdx ? { ...x, text: v } : x)))} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ textAlign: 'right', fontWeight: 'bold', fontSize: '0.85rem', marginTop: '70px', paddingRight: '20px' }}>
              <div>Approved By</div>
              <div>(Quality Manager)</div>
            </div>
          </div>
          <DocFooter docNo="JLT/ 6.2 F-01" formatNo="6.2 F-01" formatName="Competence Criteria for recruitment" page={2} totalPages={2} />
        </div>
      </div>
    </div>
  );
};

/* ==================== 6.2 F-02: EXISTING STAFF LIST ==================== */
const F02_ROWS = [
  { srNo: '1.', name: 'Mr. Purvinkumar M Raiyani', designation: 'Managing Director & Quality Manager', qualification: 'B.E Biotechnology', experience: '8 Years', jobNature: 'Chemical Environmental Testing & ISO 17025:2017' },
  { srNo: '2.', name: 'Mr. Ankit M Rathod', designation: 'Technical Manager', qualification: 'B.E Biotechnology', experience: '8 Years', jobNature: 'Chemical Environmental Testing & ISO 17025:2017' },
  { srNo: '3.', name: 'Mr. Vaibhav N Kogje', designation: 'Deputy Technical Manager', qualification: 'B.E Biotechnology M.S Nanotechnology', experience: '6 Years', jobNature: 'Chemical Environmental Testing Soil & Sludge Testing' },
  { srNo: '4.', name: 'Mr. Kapil Mandli', designation: 'Sr. Chemist', qualification: 'B.Sc. Chemistry M.Sc. Organic Chemistry', experience: '5 Years', jobNature: 'Chemical Environmental Testing for Water' },
  { srNo: '5.', name: 'Ms. Riddhi Ambasana', designation: 'Sr. Chemist', qualification: 'B.Sc. Biochemistry M.Sc. Biochemistry', experience: '6 Years', jobNature: 'Chemical Environmental Testing for Water & Waste Water' },
  { srNo: '6.', name: 'Ms. Krishna Raval', designation: 'Chemist', qualification: 'B.Sc. Biochemistry M.Sc. Biochemistry', experience: '4 Years', jobNature: 'Chemical Environmental Testing Water & Waste Water' },
  { srNo: '7.', name: 'Ms. Mohini Bisen', designation: 'Chemist', qualification: 'B.Sc. Chemistry M.Sc. Chemistry', experience: '6 Years', jobNature: 'Chemical Environmental Testing Soil & Sludge' },
  { srNo: '8.', name: 'Mr. Prashant Vaidya', designation: 'Senior Field Chemist', qualification: 'B.E Chemical', experience: '6 Years', jobNature: 'Chemical Environmental Testing Monitoring' },
  { srNo: '9.', name: 'Mr. Nikul Maliya', designation: 'Field Chemist', qualification: 'B.E Environment', experience: '4 Years', jobNature: 'Chemical Environmental Testing Monitoring' },
  { srNo: '10.', name: 'Mr. Kishan Rathod', designation: 'In Charge Customer Support', qualification: 'B.E. Mechanical', experience: '5 Years', jobNature: 'Customer services' },
  { srNo: '11.', name: 'Mr. Kalpesh Kotadiya', designation: 'Lab Maintenance & Peon', qualification: 'S.S.C', experience: '8 Years', jobNature: 'Maintenance & Pantry Services' },
  { srNo: '12.', name: 'Mr. Badal Khendera', designation: 'Lab Maintenance & Peon', qualification: 'H.S.C', experience: '5 Years', jobNature: 'Maintenance & Pantry Services' }
];

export const ExistingStaffList62F02 = () => {
  const [searchParams] = useSearchParams();
  const [recordId, setRecordId] = useState(() => searchParams.get('id') || null);
  const [isPreview, setIsPreview] = useState(() => searchParams.get('mode') === 'preview');
  const [blankPrintMode, setBlankPrintMode] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');
  const [headerMeta, setHeaderMeta] = useState({ amendmentNo: '00', amendmentDate: '--', issueNo: '01', issueDate: '', formatNo: '6.2 F-02' });
  const [rows, setRows] = useState(() => F02_ROWS.map((r) => ({ ...r })));

  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const found = getSavedRecords('nabl_6_2_f_02').find((r) => r.id === idParam);
      if (found) {
        setRecordId(found.id);
        if (found.headerMeta) setHeaderMeta(found.headerMeta);
        if (Array.isArray(found.rows)) setRows(found.rows);
      }
    }
  }, [searchParams]);

  const handleSave = () => {
    const savedId = saveFormRecord('nabl_6_2_f_02', { id: recordId, title: `Existing Staff List — ${new Date().toLocaleDateString()}`, headerMeta, rows });
    setRecordId(savedId);
    setSavedNotice('Saved successfully!');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const triggerPrint = (title, blank = false) => {
    const prev = document.title;
    document.title = title;
    if (blank) setBlankPrintMode(true);
    setTimeout(() => { window.print(); if (blank) setBlankPrintMode(false); document.title = prev; }, 150);
  };

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 0; }
          body * { visibility: hidden; }
          .f62-print, .f62-print * { visibility: visible; }
          .f62-print { position: absolute; left: 0; top: 0; width: 210mm; }
          .f62-sheet { width: 210mm !important; min-height: 292mm !important; margin: 0 !important; box-shadow: none !important; }
          .no-print { display: none !important; }
        }
      `}</style>
      <FormToolbar
        formKey="nabl_6_2_f_02"
        isPreview={isPreview}
        setIsPreview={setIsPreview}
        onAddRow={() => setRows((p) => [...p, { srNo: `${p.length + 1}.`, name: '', designation: '', qualification: '', experience: '', jobNature: '' }])}
        onSave={handleSave}
        onReset={() => window.confirm('Reset to default?') && setRows(F02_ROWS.map((r) => ({ ...r })))}
        onPdf={() => triggerPrint('Existing_Staff_List_6.2_F-02')}
        onBlank={() => triggerPrint('Blank_Existing_Staff_List_6.2_F-02', true)}
        onPrint={() => triggerPrint(document.title)}
        savedNotice={savedNotice}
      />
      <div className="f62-print">
        <div className="f62-sheet" style={{ width: '210mm', minHeight: '292mm', margin: '0 auto', padding: '10mm 12mm', backgroundColor: '#fff', boxShadow: '0 4px 18px rgba(0,0,0,0.08)', fontFamily: '"Times New Roman", Times, serif', color: '#000', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <DocHeader headerMeta={headerMeta} setHeaderMeta={setHeaderMeta} isPreview={isPreview} blankPrintMode={blankPrintMode} />
            <div style={{ borderTop: '1px solid #555', marginBottom: '10px' }} />
            <div style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '1rem', marginBottom: '10px' }}>EXISTING STAFF LIST</div>
            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555', tableLayout: 'fixed', fontSize: '0.72rem' }}>
              <colgroup>
                <col style={{ width: '6%' }} /><col style={{ width: '17%' }} /><col style={{ width: '16%' }} /><col style={{ width: '19%' }} /><col style={{ width: '11%' }} /><col style={{ width: '31%' }} />
              </colgroup>
              <thead>
                <tr style={{ backgroundColor: '#e2e8f0', fontWeight: 'bold', textAlign: 'center' }}>
                  <th style={{ border: '1px solid #555', padding: '4px 2px' }}>Sr.<br />No.</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>Name</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>Designation</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>Qualification</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>Experience</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>Job Nature</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, idx) => (
                  <tr key={idx}>
                    <td style={{ border: '1px solid #555', textAlign: 'center', padding: '3px 2px' }}>
                      {r.srNo}
                      {!isPreview && !blankPrintMode && rows.length > 1 && (
                        <button type="button" onClick={() => setRows((p) => p.filter((_, i) => i !== idx).map((x, i) => ({ ...x, srNo: `${i + 1}.` })))} className="no-print" style={{ display: 'block', margin: '2px auto 0', border: 'none', background: 'none', color: '#dc2626', cursor: 'pointer', padding: 0 }}><FaTrash size={9} /></button>
                      )}
                    </td>
                    {['name', 'designation', 'qualification', 'experience', 'jobNature'].map((f) => (
                      <td key={f} style={{ border: '1px solid #555', padding: '3px 4px', textAlign: 'center' }}>
                        <AutoWrapCell value={blankPrintMode ? '' : r[f]} isPreview={isPreview || blankPrintMode} fontSize="0.72rem" onChange={(v) => setRows((p) => p.map((x, i) => (i === idx ? { ...x, [f]: v } : x)))} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ textAlign: 'right', fontWeight: 'bold', fontSize: '0.82rem', marginTop: '36px', paddingRight: '16px' }}>
              <div>Approved By</div>
              <div>(Quality Manager)</div>
            </div>
          </div>
          <DocFooter docNo="JLT/ 6.2 F-02" formatNo="6.2 F-02" formatName="Existing Staff List" page={1} totalPages={1} />
        </div>
      </div>
    </div>
  );
};

/* ==================== 6.2 F-03: COMPETENCE LEVEL MATRIX OF PERSONNEL ==================== */
const F03_ROWS = [
  { srNo: '1.', name: 'Mr. Purvinkumar M Raiyani', designation: 'Quality Manager', eduReq: 'B.Sc./M.Sc. / M. tech. /B. E', eduAvail: 'B.E Biotechnology', expReq: '3 Year', expAvail: '3 Year', skillReq: 'NABL accreditation, QMS, Leadership qualities, Farsightedness – possible advances in analytical techniques, Statutory provisions, Standards of testing', skillAvail: 'NABL accreditation, QMS, Leadership qualities', trainReq: 'ISO 17025:2017 & Chemical testing', trainAvail: 'ISO 17025:2017 & Chemical testing' },
  { srNo: '2.', name: 'Mr. Ankit M Rathod', designation: 'Technical Manager', eduReq: 'B.Sc./M.Sc. / M. tech. /B. E', eduAvail: 'B.E Biotechnology', expReq: '3 Year', expAvail: '3 Year', skillReq: 'Knowledge of NABL accreditation, QMS, Interpretation of test results, Ability to identify deviations in test findings, Reporting of test results, Customer-orientation, Statutory provisions, Standards of testing.', skillAvail: 'Interpretation of test results, Ability to identify deviations in test findings, Reporting of test results, Customer-orientation', trainReq: 'ISO 17025:2017 & Chemical testing', trainAvail: 'ISO 17025:2017 & Chemical testing' },
  { srNo: '3.', name: 'Mr. Vaibhav N Kogje', designation: 'Deputy Technical Manager', eduReq: 'B.Sc./M.Sc. / M. tech. /B. E', eduAvail: 'B.E Biotechnology M.S Nanotechnology', expReq: '2 Year', expAvail: '1.5 Year', skillReq: 'Knowledge of NABL accreditation, QMS, Interpretation of test results, Ability to identify deviations in test findings, Reporting of test results, Customer-orientation, Statutory provisions, Standards of testing.', skillAvail: 'Interpretation of test results, Ability to identify deviations in test findings, Reporting of test results, Customer-orientation', trainReq: 'ISO 17025:2017 & Chemical testing', trainAvail: 'ISO 17025:2017 & Chemical testing' },
  { srNo: '4.', name: 'Mr. Kapil Mandli', designation: 'Senior Chemist', eduReq: 'M.Sc. / B.Sc.', eduAvail: 'M.Sc. Organic Chemistry', expReq: '2 Year', expAvail: '3 Year', skillReq: 'Quality Management and NABL requirements as applicable to him/her role, Skills in preparing standard and/or stock solutions, Ability to track deviations in the analytical steps and rectify, Ability to train on-the-job new analysts/entrants, Customer orientation', skillAvail: 'standard and/or stock solutions, Ability to track deviations in the analytical steps and rectify, Ability to train on-the-job new analysts', trainReq: 'ISO 17025:2017 & Chemical testing', trainAvail: 'In House ISO 17025:2017 & Chemical testing' },
  { srNo: '5.', name: 'Ms. Riddhi Ambasana', designation: 'Sr. Chemist', eduReq: 'M.Sc. / B.Sc.', eduAvail: 'M.Sc. Biochemistry', expReq: '1 Year', expAvail: '1 Year', skillReq: 'Chemical analysis, Quality Management and NABL requirements as applicable to him/her, Preparation of standard and/or stock solutions, labeling, to track deviations in the analytical steps and rectify', skillAvail: 'Skills in preparing standard and/or stock solution', trainReq: 'ISO 17025:2017 & Chemical testing', trainAvail: 'In House ISO 17025:2017 & Chemical testing' },
  { srNo: '6.', name: 'Mr. Prashant Vaidya', designation: 'Senior Field Chemist', eduReq: 'M.Sc. / B.Sc.', eduAvail: 'B.E Chemical', expReq: '1 Year', expAvail: '3 Years', skillReq: 'Chemical Analysis, Quality Management and NABL requirements as applicable to him/her, Preparation of absorbing solutions, filter paper conditioning, Monitoring and sampling of different type of Environmental samples, Labeling, preservation and handling of Samples', skillAvail: 'Preparation of absorbing solutions, filter paper conditioning, Monitoring and sampling of different type of Environmental samples, Labeling, preservation and handling of Samples', trainReq: 'ISO 17025:2017 & Chemical testing', trainAvail: 'In House ISO 17025:2017 & Chemical testing' },
  { srNo: '7.', name: 'Mr. Nikul Maliya', designation: 'Field Chemist', eduReq: 'M.Sc. / B.Sc.', eduAvail: 'B.E Environment', expReq: '1 Year', expAvail: '1 Year', skillReq: 'Chemical Analysis, Quality Management and NABL requirements as applicable to him/her, Preparation of absorbing solutions, filter paper conditioning, Monitoring and sampling of different type of Environmental samples, Labeling, preservation and handling of Samples', skillAvail: 'Monitoring and sampling of different type of Environmental samples, Labeling, preservation and handling of Samples', trainReq: 'ISO 17025:2017 & Chemical testing', trainAvail: 'In House ISO 17025:2017 & Chemical testing' },
  { srNo: '8.', name: 'Mr. Jayraj Parmar', designation: 'Field Chemist', eduReq: 'M.Sc. / B.Sc.', eduAvail: 'B.Sc Chemistry', expReq: '1 Year', expAvail: '1 year', skillReq: 'Chemical Analysis, Quality Management and NABL requirements as applicable to him/her, Preparation of absorbing solutions, filter paper conditioning, Monitoring and sampling of different type of Environmental samples, Labeling, preservation and handling of Samples', skillAvail: 'Monitoring and sampling of different type of Environmental samples, Labeling, preservation and handling of Samples', trainReq: 'ISO 17025:2017 & Chemical testing', trainAvail: 'In House ISO 17025:2017 & Chemical testing' },
  { srNo: '9.', name: 'Ms. Krishna Raval', designation: 'Chemist', eduReq: 'M.Sc. / B.Sc.', eduAvail: 'M.Sc. Biochemistry', expReq: '1 Year', expAvail: '1 year', skillReq: 'Chemical Analysis, Quality Management and NABL requirements as applicable to him/her, Preparation of absorbing solutions, filter paper conditioning, Monitoring and sampling of different type of Environmental samples, Labeling, preservation and handling of Samples', skillAvail: 'Monitoring and sampling of different type of Environmental samples, Labeling, preservation and handling of Samples', trainReq: 'ISO 17025:2017 & Chemical testing', trainAvail: 'In House ISO 17025:2017 & Chemical testing' },
  { srNo: '10.', name: 'Ms. Mohini Bisen', designation: 'Chemist', eduReq: 'M.Sc. / B.Sc.', eduAvail: 'M.Sc. Chemistry', expReq: '1 Year', expAvail: '1 year', skillReq: 'Chemical Analysis, Quality Management and NABL requirements as applicable to him/her, Preparation of absorbing solutions, filter paper conditioning, Monitoring and sampling of different type of Environmental samples, Labeling, preservation and handling of Samples', skillAvail: 'Monitoring and sampling of different type of Environmental samples, Labeling, preservation and handling of Samples', trainReq: 'ISO 17025:2017 & Chemical testing', trainAvail: 'In House ISO 17025:2017 & Chemical testing' },
  { srNo: '11.', name: 'Mr. Kishan Rathod', designation: 'In charge Customer', eduReq: 'B.Sc. /B. Com B.A./Diploma/MBA', eduAvail: 'B.E. Mechanical', expReq: '1 Year', expAvail: '1 Year', skillReq: 'Quality Management and NABL requirements as applicable to him/her, Customer orientation, coding and entry details about sample in software.', skillAvail: 'Customer orientation, coding and entry details about sample in software', trainReq: 'ISO 17025:2017 & Chemical testing', trainAvail: 'In House ISO 17025:2017 & Chemical testing' }
];

export const CompetenceMatrix62F03 = () => {
  const [searchParams] = useSearchParams();
  const [recordId, setRecordId] = useState(() => searchParams.get('id') || null);
  const [isPreview, setIsPreview] = useState(() => searchParams.get('mode') === 'preview');
  const [blankPrintMode, setBlankPrintMode] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');
  const [headerMeta, setHeaderMeta] = useState({ amendmentNo: '00', amendmentDate: '--', issueNo: '01', issueDate: '', formatNo: '6.2 F-03' });
  const [rows, setRows] = useState(() => F03_ROWS.map((r) => ({ ...r })));

  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const found = getSavedRecords('nabl_6_2_f_03').find((r) => r.id === idParam);
      if (found) {
        setRecordId(found.id);
        if (found.headerMeta) setHeaderMeta(found.headerMeta);
        if (Array.isArray(found.rows)) setRows(found.rows);
      }
    }
  }, [searchParams]);

  const handleSave = () => {
    const savedId = saveFormRecord('nabl_6_2_f_03', { id: recordId, title: `Competence Level Matrix — ${new Date().toLocaleDateString()}`, headerMeta, rows });
    setRecordId(savedId);
    setSavedNotice('Saved successfully!');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const triggerPrint = (title, blank = false) => {
    const prev = document.title;
    document.title = title;
    if (blank) setBlankPrintMode(true);
    setTimeout(() => { window.print(); if (blank) setBlankPrintMode(false); document.title = prev; }, 150);
  };

  const pages = [];
  if (rows.length <= 4) pages.push(rows);
  else if (rows.length <= 7) { pages.push(rows.slice(0, 4)); pages.push(rows.slice(4)); }
  else {
    pages.push(rows.slice(0, 4));
    pages.push(rows.slice(4, 7));
    for (let i = 7; i < rows.length; i += 4) pages.push(rows.slice(i, i + 4));
  }

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <style>{`
        @media print {
          @page { size: A4 landscape; margin: 0; }
          body * { visibility: hidden; }
          .f62l-print, .f62l-print * { visibility: visible; }
          .f62l-print { position: absolute; left: 0; top: 0; width: 297mm; }
          .f62l-sheet { width: 297mm !important; min-height: 205mm !important; margin: 0 !important; box-shadow: none !important; page-break-after: always; }
          .f62l-sheet:last-child { page-break-after: auto; }
          .no-print { display: none !important; }
        }
      `}</style>
      <FormToolbar
        formKey="nabl_6_2_f_03"
        maxWidth="297mm"
        isPreview={isPreview}
        setIsPreview={setIsPreview}
        onAddRow={() => setRows((p) => [...p, { srNo: `${p.length + 1}.`, name: '', designation: '', eduReq: '', eduAvail: '', expReq: '', expAvail: '', skillReq: '', skillAvail: '', trainReq: '', trainAvail: '' }])}
        onSave={handleSave}
        onReset={() => window.confirm('Reset to default?') && setRows(F03_ROWS.map((r) => ({ ...r })))}
        onPdf={() => triggerPrint('Competence_Level_Matrix_6.2_F-03')}
        onBlank={() => triggerPrint('Blank_Competence_Level_Matrix_6.2_F-03', true)}
        onPrint={() => triggerPrint(document.title)}
        savedNotice={savedNotice}
      />
      <div className="f62l-print">
        {pages.map((pageRows, pIdx) => {
          const startIdx = pages.slice(0, pIdx).reduce((a, b) => a + b.length, 0);
          return (
            <div key={pIdx} className="f62l-sheet" style={{ width: '297mm', minHeight: '205mm', margin: '0 auto 1.5rem auto', padding: '8mm 10mm', backgroundColor: '#fff', boxShadow: '0 4px 18px rgba(0,0,0,0.08)', fontFamily: '"Times New Roman", Times, serif', color: '#000', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <DocHeader headerMeta={headerMeta} setHeaderMeta={setHeaderMeta} isPreview={isPreview} blankPrintMode={blankPrintMode} />
                {pIdx === 0 && (
                  <div style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.96rem', marginBottom: '8px' }}>
                    COMPETENCE LEVEL MATRIX OF PERSONNEL
                  </div>
                )}
                <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555', tableLayout: 'fixed', fontSize: '0.62rem' }}>
                  <colgroup>
                    <col style={{ width: '3.5%' }} /><col style={{ width: '9%' }} /><col style={{ width: '8%' }} />
                    <col style={{ width: '8.5%' }} /><col style={{ width: '8.5%' }} />
                    <col style={{ width: '5%' }} /><col style={{ width: '5%' }} />
                    <col style={{ width: '21%' }} /><col style={{ width: '16.5%' }} />
                    <col style={{ width: '7.5%' }} /><col style={{ width: '7.5%' }} />
                  </colgroup>
                  <thead>
                    <tr style={{ backgroundColor: '#cbd5e1', fontWeight: 'bold', textAlign: 'center' }}>
                      <th rowSpan={2} style={{ border: '1px solid #555', padding: '3px 2px' }}>Sr.<br />No.</th>
                      <th rowSpan={2} style={{ border: '1px solid #555', padding: '3px' }}>Name</th>
                      <th rowSpan={2} style={{ border: '1px solid #555', padding: '3px' }}>Designation</th>
                      <th colSpan={2} style={{ border: '1px solid #555', padding: '2px' }}>Min. Education</th>
                      <th colSpan={2} style={{ border: '1px solid #555', padding: '2px' }}>Min. Experience</th>
                      <th colSpan={2} style={{ border: '1px solid #555', padding: '2px' }}>Min. Skills</th>
                      <th colSpan={2} style={{ border: '1px solid #555', padding: '2px' }}>Min. Trainings</th>
                    </tr>
                    <tr style={{ backgroundColor: '#cbd5e1', fontWeight: 'bold', textAlign: 'center' }}>
                      <th style={{ border: '1px solid #555', padding: '2px' }}>Required</th>
                      <th style={{ border: '1px solid #555', padding: '2px' }}>Available</th>
                      <th style={{ border: '1px solid #555', padding: '2px' }}>Required</th>
                      <th style={{ border: '1px solid #555', padding: '2px' }}>Available</th>
                      <th style={{ border: '1px solid #555', padding: '2px' }}>Req.</th>
                      <th style={{ border: '1px solid #555', padding: '2px' }}>Avail.</th>
                      <th style={{ border: '1px solid #555', padding: '2px' }}>Required</th>
                      <th style={{ border: '1px solid #555', padding: '2px' }}>Available</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pageRows.map((r, rIdx) => {
                      const gIdx = startIdx + rIdx;
                      return (
                        <tr key={gIdx}>
                          <td style={{ border: '1px solid #555', textAlign: 'center', padding: '2px' }}>
                            {r.srNo}
                            {!isPreview && !blankPrintMode && rows.length > 1 && (
                              <button type="button" onClick={() => setRows((p) => p.filter((_, i) => i !== gIdx).map((x, i) => ({ ...x, srNo: `${i + 1}.` })))} className="no-print" style={{ display: 'block', margin: '2px auto 0', border: 'none', background: 'none', color: '#dc2626', cursor: 'pointer', padding: 0 }}><FaTrash size={8} /></button>
                            )}
                          </td>
                          {['name', 'designation', 'eduReq', 'eduAvail', 'expReq', 'expAvail', 'skillReq', 'skillAvail', 'trainReq', 'trainAvail'].map((f) => (
                            <td key={f} style={{ border: '1px solid #555', padding: '2px 3px', textAlign: 'center', verticalAlign: 'middle' }}>
                              <AutoWrapCell value={blankPrintMode ? '' : r[f]} isPreview={isPreview || blankPrintMode} fontSize="0.61rem" onChange={(v) => setRows((p) => p.map((x, i) => (i === gIdx ? { ...x, [f]: v } : x)))} />
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <DocFooter docNo="JLT/ 6.2 F-03" formatNo="6.2 F-03" formatName="Competence Level Matrix of Personnel" page={pIdx + 1} totalPages={pages.length} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ==================== 6.2 F-04: SKILL LEVEL MATRIX OF PERSONNEL ==================== */
const F04_ROWS = [
  { srNo: '1.', name: 'Mr. Purvinkumar M Raiyani', designation: 'Managing Director & Quality Manager', techReq: '10', techAvail: '8', commReq: '10', commAvail: '7', mgmtReq: '10', mgmtAvail: '8', knowReq: '10', knowAvail: '8', totReq: '40', totAvail: '31' },
  { srNo: '2.', name: 'Mr. Ankit M Rathod', designation: 'Technical Manager', techReq: '10', techAvail: '7', commReq: '10', commAvail: '8', mgmtReq: '10', mgmtAvail: '9', knowReq: '10', knowAvail: '8', totReq: '40', totAvail: '32' },
  { srNo: '3.', name: 'Mr. Vaibhav N Kogje', designation: 'Deputy Technical Manager', techReq: '10', techAvail: '6', commReq: '10', commAvail: '7', mgmtReq: '10', mgmtAvail: '7', knowReq: '10', knowAvail: '7', totReq: '40', totAvail: '27' },
  { srNo: '4.', name: 'Mr. Kapil Mandli', designation: 'Sr. Chemist', techReq: '10', techAvail: '5', commReq: '10', commAvail: '6', mgmtReq: '10', mgmtAvail: '8', knowReq: '4', knowAvail: '5', totReq: '34', totAvail: '24' },
  { srNo: '5.', name: 'Ms. Riddhi Ambasana', designation: 'Sr. Chemist', techReq: '10', techAvail: '7', commReq: '10', commAvail: '6', mgmtReq: '10', mgmtAvail: '5', knowReq: '10', knowAvail: '8', totReq: '40', totAvail: '26' },
  { srNo: '6.', name: 'Ms. Krishna Raval', designation: 'Chemist', techReq: '10', techAvail: '6', commReq: '10', commAvail: '6', mgmtReq: '10', mgmtAvail: '7', knowReq: '10', knowAvail: '6', totReq: '40', totAvail: '25' },
  { srNo: '7.', name: 'Ms. Mohini Bisen', designation: 'Chemist', techReq: '10', techAvail: '5', commReq: '10', commAvail: '4', mgmtReq: '10', mgmtAvail: '5', knowReq: '10', knowAvail: '5', totReq: '40', totAvail: '19' },
  { srNo: '8.', name: 'Mr. Prashant Vaidya', designation: 'Senior Field Chemist', techReq: '10', techAvail: '7', commReq: '10', commAvail: '6', mgmtReq: '10', mgmtAvail: '6', knowReq: '10', knowAvail: '5', totReq: '40', totAvail: '24' },
  { srNo: '9.', name: 'Mr. Nikul Maliya', designation: 'Field Chemist', techReq: '10', techAvail: '5', commReq: '10', commAvail: '4', mgmtReq: '10', mgmtAvail: '5', knowReq: '10', knowAvail: '5', totReq: '40', totAvail: '19' },
  { srNo: '10.', name: 'Mr. Kishan Rathod', designation: 'In Charge Customer Support', techReq: '10', techAvail: '6', commReq: '10', commAvail: '4', mgmtReq: '10', mgmtAvail: '4', knowReq: '10', knowAvail: '5', totReq: '40', totAvail: '19' }
];

export const SkillMatrix62F04 = () => {
  const [searchParams] = useSearchParams();
  const [recordId, setRecordId] = useState(() => searchParams.get('id') || null);
  const [isPreview, setIsPreview] = useState(() => searchParams.get('mode') === 'preview');
  const [blankPrintMode, setBlankPrintMode] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');
  const [headerMeta, setHeaderMeta] = useState({ amendmentNo: '00', amendmentDate: '--', issueNo: '01', issueDate: '', formatNo: '6.2 F-04' });
  const [rows, setRows] = useState(() => F04_ROWS.map((r) => ({ ...r })));

  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const found = getSavedRecords('nabl_6_2_f_04').find((r) => r.id === idParam);
      if (found) {
        setRecordId(found.id);
        if (found.headerMeta) setHeaderMeta(found.headerMeta);
        if (Array.isArray(found.rows)) setRows(found.rows);
      }
    }
  }, [searchParams]);

  const handleCellChange = (idx, f, v) => {
    setRows((p) =>
      p.map((x, i) => {
        if (i !== idx) return x;
        const u = { ...x, [f]: v };
        const sum = (keys) => keys.reduce((acc, k) => acc + (parseFloat(u[k]) || 0), 0);
        if (['techReq', 'commReq', 'mgmtReq', 'knowReq'].includes(f)) {
          u.totReq = String(sum(['techReq', 'commReq', 'mgmtReq', 'knowReq']));
        }
        if (['techAvail', 'commAvail', 'mgmtAvail', 'knowAvail'].includes(f)) {
          u.totAvail = String(sum(['techAvail', 'commAvail', 'mgmtAvail', 'knowAvail']));
        }
        return u;
      })
    );
  };

  const handleSave = () => {
    const savedId = saveFormRecord('nabl_6_2_f_04', { id: recordId, title: `Skill Level Matrix — ${new Date().toLocaleDateString()}`, headerMeta, rows });
    setRecordId(savedId);
    setSavedNotice('Saved successfully!');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const triggerPrint = (title, blank = false) => {
    const prev = document.title;
    document.title = title;
    if (blank) setBlankPrintMode(true);
    setTimeout(() => { window.print(); if (blank) setBlankPrintMode(false); document.title = prev; }, 150);
  };

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <style>{`
        @media print {
          @page { size: A4 landscape; margin: 0; }
          body * { visibility: hidden; }
          .f62l-print, .f62l-print * { visibility: visible; }
          .f62l-print { position: absolute; left: 0; top: 0; width: 297mm; }
          .f62l-sheet { width: 297mm !important; min-height: 205mm !important; margin: 0 !important; box-shadow: none !important; }
          .no-print { display: none !important; }
        }
      `}</style>
      <FormToolbar
        formKey="nabl_6_2_f_04"
        maxWidth="297mm"
        isPreview={isPreview}
        setIsPreview={setIsPreview}
        onAddRow={() => setRows((p) => [...p, { srNo: `${p.length + 1}.`, name: '', designation: '', techReq: '10', techAvail: '', commReq: '10', commAvail: '', mgmtReq: '10', mgmtAvail: '', knowReq: '10', knowAvail: '', totReq: '40', totAvail: '0' }])}
        onSave={handleSave}
        onReset={() => window.confirm('Reset to default?') && setRows(F04_ROWS.map((r) => ({ ...r })))}
        onPdf={() => triggerPrint('Skill_Level_Matrix_6.2_F-04')}
        onBlank={() => triggerPrint('Blank_Skill_Level_Matrix_6.2_F-04', true)}
        onPrint={() => triggerPrint(document.title)}
        savedNotice={savedNotice}
      />
      <div className="f62l-print">
        <div className="f62l-sheet" style={{ width: '297mm', minHeight: '205mm', margin: '0 auto', padding: '10mm 12mm', backgroundColor: '#fff', boxShadow: '0 4px 18px rgba(0,0,0,0.08)', fontFamily: '"Times New Roman", Times, serif', color: '#000', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <DocHeader headerMeta={headerMeta} setHeaderMeta={setHeaderMeta} isPreview={isPreview} blankPrintMode={blankPrintMode} />
            <div style={{ borderTop: '1px solid #555', marginBottom: '10px' }} />
            <div style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.98rem', marginBottom: '10px' }}>SKILL LEVEL MATRIX OF PERSONNEL</div>
            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555', tableLayout: 'fixed', fontSize: '0.68rem' }}>
              <thead>
                <tr style={{ backgroundColor: '#cbd5e1', fontWeight: 'bold', textAlign: 'center' }}>
                  <th colSpan={13} style={{ border: '1px solid #555', padding: '3px' }}>List of Skills (Please rate each on a 10-pt. scale and specify the cut off desired)</th>
                </tr>
                <tr style={{ backgroundColor: '#cbd5e1', fontWeight: 'bold', textAlign: 'center' }}>
                  <th rowSpan={2} style={{ border: '1px solid #555', padding: '3px 2px', width: '4%' }}>Sr.<br />No.</th>
                  <th rowSpan={2} style={{ border: '1px solid #555', padding: '3px', width: '16%' }}>Name</th>
                  <th rowSpan={2} style={{ border: '1px solid #555', padding: '3px', width: '15%' }}>Designation</th>
                  <th colSpan={2} style={{ border: '1px solid #555', padding: '2px' }}>Technical Knowledge</th>
                  <th colSpan={2} style={{ border: '1px solid #555', padding: '2px' }}>Communication</th>
                  <th colSpan={2} style={{ border: '1px solid #555', padding: '2px' }}>Managerial / Supervision</th>
                  <th colSpan={2} style={{ border: '1px solid #555', padding: '2px' }}>Knowledge Sharing / Querying</th>
                  <th colSpan={2} style={{ border: '1px solid #555', padding: '2px' }}>Total (This goes above)</th>
                </tr>
                <tr style={{ backgroundColor: '#cbd5e1', fontWeight: 'bold', textAlign: 'center' }}>
                  <th style={{ border: '1px solid #555', padding: '2px' }}>Required</th><th style={{ border: '1px solid #555', padding: '2px' }}>Available</th>
                  <th style={{ border: '1px solid #555', padding: '2px' }}>Req.</th><th style={{ border: '1px solid #555', padding: '2px' }}>Avail.</th>
                  <th style={{ border: '1px solid #555', padding: '2px' }}>Required</th><th style={{ border: '1px solid #555', padding: '2px' }}>Available</th>
                  <th style={{ border: '1px solid #555', padding: '2px' }}>Required</th><th style={{ border: '1px solid #555', padding: '2px' }}>Available</th>
                  <th style={{ border: '1px solid #555', padding: '2px' }}>Required</th><th style={{ border: '1px solid #555', padding: '2px' }}>Available</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, idx) => (
                  <tr key={idx}>
                    <td style={{ border: '1px solid #555', textAlign: 'center', padding: '3px 2px' }}>
                      {r.srNo}
                      {!isPreview && !blankPrintMode && rows.length > 1 && (
                        <button type="button" onClick={() => setRows((p) => p.filter((_, i) => i !== idx).map((x, i) => ({ ...x, srNo: `${i + 1}.` })))} className="no-print" style={{ display: 'block', margin: '2px auto 0', border: 'none', background: 'none', color: '#dc2626', cursor: 'pointer', padding: 0 }}><FaTrash size={8} /></button>
                      )}
                    </td>
                    {['name', 'designation', 'techReq', 'techAvail', 'commReq', 'commAvail', 'mgmtReq', 'mgmtAvail', 'knowReq', 'knowAvail', 'totReq', 'totAvail'].map((f) => (
                      <td key={f} style={{ border: '1px solid #555', padding: '2px 3px', textAlign: 'center', verticalAlign: 'middle' }}>
                        <AutoWrapCell value={blankPrintMode ? '' : r[f]} isPreview={isPreview || blankPrintMode} fontSize="0.68rem" onChange={(v) => handleCellChange(idx, f, v)} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <DocFooter docNo="JLT/ 6.2 F-04" formatNo="6.2 F-04" formatName="Skill Level Matrix of Personnel" page={1} totalPages={1} />
        </div>
      </div>
    </div>
  );
};

