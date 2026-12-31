import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FaArrowLeft, FaSave, FaPrint, FaDownload, FaEye, FaEdit, FaUndo } from 'react-icons/fa';
import AutoWrapCell from '../components/AutoWrapCell';
import { getSavedRecords, saveFormRecord } from '../services/nablRegistry';

const STORAGE_KEY = 'jlt_housekeeping_record_6_3_f_02';

const INITIAL_ITEMS = [
  { srNo: '1.', text: 'No unwanted / unidentified material in laboratory.' },
  { srNo: '2.', text: 'Everything in its own place' },
  { srNo: '3.', text: 'All instruments shall be uniquely identified (by no. /Name)' }
];

const REMAINING_ITEMS = [
  { srNo: '1.', text: 'Work area dust free' },
  { srNo: '2.', text: 'All instruments clean, free from dust' },
  { srNo: '3.', text: 'Sufficient place for movement around the equipments' },
  { srNo: '4.', text: 'Sufficient light & air in working area' },
  { srNo: '5.', text: 'Flooring to be proper' },
  { srNo: '6.', text: 'Necessary working environment as specified for the instrument shall be followed' },
  { srNo: '7.', text: 'Proper ventilation' },
  { srNo: '8.', text: 'Dustbins to be provided' },
  { srNo: '9.', text: 'All required documents i.e. work instruction, operating instructions, standards & / or specifications as applicable / formats for maintaining records to be available near equipment' },
  { srNo: '10.', text: 'All files numbered & / or identified for contents' },
  { srNo: '11.', text: 'All papers properly filed' },
  { srNo: '12.', text: 'File storage place to be proper' },
  { srNo: '13.', text: 'Condition of workshop building' },
  { srNo: '14.', text: 'Structure properly painted and free of cobwebs' },
  { srNo: '15.', text: 'Proper floor without pot holes' },
  { srNo: '16.', text: 'No rain-water leakage / proper drainage' },
  { srNo: '17.', text: 'Drinking water viability' }
];

const createEmptyChecklist = () =>
  Array.from({ length: INITIAL_ITEMS.length + REMAINING_ITEMS.length }, () => ({
    observation: '',
    remarks: ''
  }));

const createEmptyDailyRows = () =>
  Array.from({ length: 31 }, (_, i) => ({
    day: `${i + 1}.`,
    time: '',
    cleanBy: '',
    instrumentDusting: false,
    mopping: false,
    floorDusting: false,
    signature: ''
  }));

const CommonHeader = () => (
  <>
    <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', tableLayout: 'fixed' }}>
      <tbody>
        <tr>
          <td rowSpan={5} style={{ width: '42%', border: '1px solid #555555', padding: '4px 8px', textAlign: 'center', verticalAlign: 'middle' }}>
            <img src="/Images/Navbar_Logo.png" alt="Jagnath Lab Technologies" style={{ maxHeight: '54px', maxWidth: '100%', objectFit: 'contain' }} />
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
          <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>6.3 F-02</td>
        </tr>
      </tbody>
    </table>
    <div style={{ borderTop: '1px solid #555555', marginTop: '10px', marginBottom: '8px' }} />
  </>
);

const CommonFooter = ({ pageNum }) => (
  <div style={{ marginTop: '12px' }}>
    <div style={{ borderTop: '1px solid #555555', marginBottom: '6px' }} />
    <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', fontSize: '0.68rem', tableLayout: 'fixed' }}>
      <tbody>
        <tr>
          <td colSpan={2} style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '71%' }}>Doc No: JLT/ 6.3 F-02</td>
          <td style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '29%' }}>Page {pageNum} of 2</td>
        </tr>
        <tr>
          <td style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '31%' }}>Format No. 6.3 F-02</td>
          <td colSpan={2} style={{ border: '1px solid #555555', padding: '1.5px 5px' }}>Format: Housekeeping Record</td>
        </tr>
        <tr>
          <td style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '31%' }}>Prepared By: TM</td>
          <td style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '31%' }}>Approved By: QM</td>
          <td style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '38%' }}>Issue By/Reviewed By: TM</td>
        </tr>
      </tbody>
    </table>
  </div>
);

const HousekeepingRecord = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [recordId, setRecordId] = useState(() => searchParams.get('id') || null);
  const [month, setMonth] = useState('');
  const [checklist, setChecklist] = useState(createEmptyChecklist);
  const [dailyRows, setDailyRows] = useState(createEmptyDailyRows);
  const [isPreview, setIsPreview] = useState(() => searchParams.get('mode') === 'preview');
  const [blankPrintMode, setBlankPrintMode] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const found = getSavedRecords('housekeeping').find((r) => r.id === idParam);
      if (found) {
        setRecordId(found.id);
        if (found.month !== undefined) setMonth(found.month);
        if (Array.isArray(found.checklist) && found.checklist.length === 20) setChecklist(found.checklist);
        if (Array.isArray(found.dailyRows) && found.dailyRows.length === 31) setDailyRows(found.dailyRows);
      }
    }
  }, [searchParams]);

  const handleChecklistChange = (idx, field, value) => {
    setChecklist((prev) => prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item)));
  };

  const handleDailyChange = (idx, field, value) => {
    setDailyRows((prev) => prev.map((row, i) => (i === idx ? { ...row, [field]: value } : row)));
  };

  const handleSave = () => {
    const savedId = saveFormRecord('housekeeping', {
      id: recordId,
      title: month ? `House Keeping — ${month}` : `House Keeping (${new Date().toLocaleDateString()})`,
      month,
      checklist,
      dailyRows
    });
    setRecordId(savedId);
    setSavedNotice('Housekeeping Record saved successfully!');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const handleReset = () => {
    if (window.confirm('Clear all Housekeeping Record entries?')) {
      setMonth('');
      setChecklist(createEmptyChecklist());
      setDailyRows(createEmptyDailyRows());
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const handleDownloadBlankForm = () => {
    const prevTitle = document.title;
    document.title = 'Blank_Housekeeping_Record_6.3_F-02';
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
      document.title = `Housekeeping_Record_${cleanMonth}_${year}`;
    }
    window.print();
    if (isPdf) {
      setTimeout(() => {
        document.title = prevTitle;
      }, 500);
    }
  };

  const pageSheetStyle = {
    width: '210mm',
    minHeight: '288mm',
    margin: '0 auto 1.25rem auto',
    padding: '8mm 12mm',
    boxSizing: 'border-box',
    backgroundColor: '#ffffff',
    fontFamily: '"Times New Roman", Times, serif',
    color: '#000000',
    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.1)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  };

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 0; }
          body * { visibility: hidden; }
          .hk-print-wrapper, .hk-print-wrapper * { visibility: visible; }
          .hk-print-wrapper { position: absolute; left: 0; top: 0; width: 210mm; }
          .hk-page-sheet {
            width: 210mm !important;
            min-height: 288mm !important;
            margin: 0 !important;
            box-shadow: none !important;
          }
          .hk-page-break { page-break-after: always; break-after: page; }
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
          onClick={() => navigate('/nabl-technical/form/housekeeping')}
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

      <div className="hk-print-wrapper">
        {/* ==================== PAGE 1: CHECKLIST ==================== */}
        <div className="hk-page-sheet hk-page-break" style={pageSheetStyle}>
          <div>
            <CommonHeader />

            <div style={{ borderTop: '1px solid #555555', borderBottom: '1px solid #555555', textAlign: 'center', padding: '3px 0' }}>
              <div style={{ fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.92rem' }}>HOUSEKEEPING RECORD</div>
              <div style={{ fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.92rem', marginTop: '2px' }}>
                CHECKLIST FOR HOUSEKEEPING / SUITABLE WORKING ENVIRONMENT
              </div>
            </div>

            <div style={{ borderBottom: '1px solid #555555', padding: '3px 8px', textAlign: 'right', fontWeight: 'bold', fontSize: '0.8rem', marginBottom: '10px' }}>
              <span>MONTH: - </span>
              {isPreview ? (
                <span style={{ fontWeight: 'normal', minWidth: '100px', display: 'inline-block', textAlign: 'left' }}>{month}</span>
              ) : (
                <input
                  type="text"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  placeholder="Month & Year"
                  style={{ border: 'none', borderBottom: '1px dashed #94a3b8', fontFamily: 'inherit', fontSize: '0.8rem', width: '120px', outline: 'none', background: 'transparent' }}
                />
              )}
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', tableLayout: 'fixed', fontSize: '0.73rem' }}>
              <colgroup>
                <col style={{ width: '7%' }} />
                <col style={{ width: '58%' }} />
                <col style={{ width: '16%' }} />
                <col style={{ width: '19%' }} />
              </colgroup>
              <thead>
                <tr style={{ backgroundColor: '#e2e8f0', fontWeight: 'bold', textAlign: 'center' }}>
                  <th style={{ border: '1px solid #555555', padding: '4px 2px' }}>Sr. No.</th>
                  <th style={{ border: '1px solid #555555', padding: '4px' }}>Check Point</th>
                  <th style={{ border: '1px solid #555555', padding: '4px' }}>Observation</th>
                  <th style={{ border: '1px solid #555555', padding: '4px' }}>Remarks</th>
                </tr>
              </thead>
              <tbody>
                {INITIAL_ITEMS.map((item, idx) => (
                  <tr key={`init-${idx}`}>
                    <td style={{ border: '1px solid #555555', textAlign: 'center', padding: '2px' }}>{item.srNo}</td>
                    <td style={{ border: '1px solid #555555', padding: '2px 5px' }}>{item.text}</td>
                    {['observation', 'remarks'].map((field) => (
                      <td
                        key={field}
                        onClick={() => {
                          if (field === 'remarks' && !isPreview) {
                            const cur = checklist[idx]?.remarks || '';
                            if (!cur) handleChecklistChange(idx, 'remarks', 'Satisfactory');
                            else if (cur === 'Satisfactory') handleChecklistChange(idx, 'remarks', '');
                          }
                        }}
                        style={{ border: '1px solid #555555', padding: '1px 3px', cursor: field === 'remarks' && !isPreview ? 'pointer' : 'default' }}
                      >
                        <AutoWrapCell
                          value={checklist[idx]?.[field] || ''}
                          isPreview={isPreview}
                          align="left"
                          fontSize="0.72rem"
                          onChange={(val) => handleChecklistChange(idx, field, val)}
                        />
                      </td>
                    ))}
                  </tr>
                ))}

                <tr>
                  <td style={{ border: '1px solid #555555' }} />
                  <td style={{ border: '1px solid #555555', padding: '2px 5px', fontWeight: 'bold' }}>Cleanliness in working area</td>
                  <td style={{ border: '1px solid #555555' }} />
                  <td style={{ border: '1px solid #555555' }} />
                </tr>

                {REMAINING_ITEMS.map((item, rIdx) => {
                  const idx = INITIAL_ITEMS.length + rIdx;
                  return (
                    <tr key={`rem-${rIdx}`}>
                      <td style={{ border: '1px solid #555555', textAlign: 'center', padding: '2px' }}>{item.srNo}</td>
                      <td style={{ border: '1px solid #555555', padding: '2px 5px', lineHeight: 1.2 }}>{item.text}</td>
                      {['observation', 'remarks'].map((field) => (
                        <td
                          key={field}
                          onClick={() => {
                            if (field === 'remarks' && !isPreview) {
                              const cur = checklist[idx]?.remarks || '';
                              if (!cur) handleChecklistChange(idx, 'remarks', 'Satisfactory');
                              else if (cur === 'Satisfactory') handleChecklistChange(idx, 'remarks', '');
                            }
                          }}
                          style={{ border: '1px solid #555555', padding: '1px 3px', cursor: field === 'remarks' && !isPreview ? 'pointer' : 'default' }}
                        >
                          {isPreview ? (
                            <span>{checklist[idx]?.[field]}</span>
                          ) : (
                            <input
                              type="text"
                              value={checklist[idx]?.[field] || ''}
                              onChange={(e) => handleChecklistChange(idx, field, e.target.value)}
                              style={{ width: '100%', border: 'none', outline: 'none', fontFamily: 'inherit', fontSize: '0.72rem', background: 'transparent' }}
                            />
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div style={{ marginTop: '14px', fontSize: '0.76rem' }}>
              <strong>Responsibility:</strong> Technical Manager/ Sr. Analyst/ Analyst
            </div>
          </div>

          <CommonFooter pageNum={1} />
        </div>

        {/* ==================== PAGE 2: DAILY CLEANING RECORD ==================== */}
        <div className="hk-page-sheet" style={pageSheetStyle}>
          <div>
            <CommonHeader />

            <div style={{ borderTop: '1px solid #555555', borderBottom: '1px solid #555555', padding: '3px 8px', textAlign: 'right', fontWeight: 'bold', fontSize: '0.8rem', marginBottom: '10px' }}>
              <span>MONTH: - </span>
              {isPreview ? (
                <span style={{ fontWeight: 'normal', minWidth: '100px', display: 'inline-block', textAlign: 'left' }}>{month}</span>
              ) : (
                <input
                  type="text"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  placeholder="Month & Year"
                  style={{ border: 'none', borderBottom: '1px dashed #94a3b8', fontFamily: 'inherit', fontSize: '0.8rem', width: '120px', outline: 'none', background: 'transparent' }}
                />
              )}
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', tableLayout: 'fixed', fontSize: '0.72rem' }}>
              <colgroup>
                <col style={{ width: '10%' }} />
                <col style={{ width: '18%' }} />
                <col style={{ width: '14%' }} />
                <col style={{ width: '15%' }} />
                <col style={{ width: '12%' }} />
                <col style={{ width: '14%' }} />
                <col style={{ width: '17%' }} />
              </colgroup>
              <thead>
                <tr style={{ backgroundColor: '#e2e8f0', fontWeight: 'bold', textAlign: 'center' }}>
                  <th rowSpan={2} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Date</th>
                  <th rowSpan={2} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Time</th>
                  <th rowSpan={2} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Clean By</th>
                  <th colSpan={3} style={{ border: '1px solid #555555', padding: '2px' }}>*Please Tick (√) wherever required</th>
                  <th rowSpan={2} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Signature</th>
                </tr>
                <tr style={{ backgroundColor: '#e2e8f0', fontWeight: 'bold', textAlign: 'center', fontSize: '0.68rem' }}>
                  <th style={{ border: '1px solid #555555', padding: '2px' }}>Instrument dusting</th>
                  <th style={{ border: '1px solid #555555', padding: '2px' }}>Mopping</th>
                  <th style={{ border: '1px solid #555555', padding: '2px' }}>Floor dusting</th>
                </tr>
              </thead>
              <tbody>
                {dailyRows.map((row, idx) => (
                  <tr key={idx} style={{ height: '19px' }}>
                    <td style={{ border: '1px solid #555555', textAlign: 'center', padding: '1px 2px' }}>
                      {isPreview ? (
                        <span>{row.day}</span>
                      ) : (
                        <input
                          type="text"
                          value={row.day}
                          onChange={(e) => handleDailyChange(idx, 'day', e.target.value)}
                          style={{ width: '100%', border: 'none', outline: 'none', textAlign: 'center', fontFamily: 'inherit', fontSize: '0.72rem', background: 'transparent' }}
                        />
                      )}
                    </td>
                    {['time', 'cleanBy'].map((field) => (
                      <td key={field} style={{ border: '1px solid #555555', padding: '0 3px', textAlign: 'center' }}>
                        {isPreview ? (
                          <span>{row[field]}</span>
                        ) : (
                          <input
                            type="text"
                            value={row[field]}
                            onChange={(e) => handleDailyChange(idx, field, e.target.value)}
                            style={{ width: '100%', border: 'none', outline: 'none', textAlign: 'center', fontFamily: 'inherit', fontSize: '0.72rem', background: 'transparent' }}
                          />
                        )}
                      </td>
                    ))}
                    {['instrumentDusting', 'mopping', 'floorDusting'].map((tickField) => (
                      <td
                        key={tickField}
                        onClick={() => {
                          if (!isPreview) handleDailyChange(idx, tickField, !row[tickField]);
                        }}
                        style={{
                          border: '1px solid #555555',
                          textAlign: 'center',
                          cursor: isPreview ? 'default' : 'pointer',
                          fontWeight: 'bold',
                          fontSize: '0.82rem',
                          userSelect: 'none'
                        }}
                      >
                        {row[tickField] ? '√' : ''}
                      </td>
                    ))}
                    <td style={{ border: '1px solid #555555', padding: '0 3px', textAlign: 'center' }}>
                      {isPreview ? (
                        <span>{row.signature}</span>
                      ) : (
                        <input
                          type="text"
                          value={row.signature}
                          onChange={(e) => handleDailyChange(idx, 'signature', e.target.value)}
                          style={{ width: '100%', border: 'none', outline: 'none', textAlign: 'center', fontFamily: 'inherit', fontSize: '0.72rem', background: 'transparent' }}
                        />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: '14px', fontSize: '0.76rem' }}>
              <strong>Responsibility:</strong> Technical Manager/ Sr. Analyst/ Analyst
            </div>
          </div>

          <CommonFooter pageNum={2} />
        </div>
      </div>
    </div>
  );
};

export default HousekeepingRecord;

