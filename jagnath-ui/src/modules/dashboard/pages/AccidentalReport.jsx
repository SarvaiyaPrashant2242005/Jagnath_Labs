import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FaArrowLeft, FaSave, FaPrint, FaDownload, FaEye, FaEdit, FaUndo } from 'react-icons/fa';
import { getSavedRecords, saveFormRecord } from '../services/nablRegistry';

const STORAGE_KEY = 'jlt_accidental_report_6_3_f_06';

const createInitialState = () => ({
  employeeName: '',
  contactNo: '',
  address: '',
  employeeNo: '',
  designation: '',
  dateOfAccident: '',
  dateReported: '',
  timeReported: '',
  dateCeasedWork: '',
  timeCeasedWork: '',
  supervisorName: '',
  supervisorDesignation: '',
  checks: {},
  medicalTreatment: '',
  accidentDescription: '',
  govAdvised: '',
  workRelated: '',
  checkedBy: '',
  verifiedBy: ''
});

const BODY_ROWS = [
  [{ key: 'body_head', label: 'Head' }, { key: 'body_trunk', label: 'Trunk' }, { key: 'body_multiple', label: 'Multiple' }],
  [{ key: 'body_eyes', label: 'Eyes' }, { key: 'body_arm', label: 'Arm' }, { key: 'body_general', label: 'General' }],
  [{ key: 'body_neck', label: 'Neck' }, { key: 'body_leg', label: 'Leg' }, { key: 'body_unspecified', label: 'Unspecified' }]
];

const NATURE_ROWS = [
  [{ key: 'nat_sprain', label: 'Sprain' }, { key: 'nat_laceration', label: 'Laceration' }, { key: 'nat_burn', label: 'Burn' }],
  [{ key: 'nat_fracture', label: 'Fracture' }, { key: 'nat_concussion', label: 'Concussion' }, { key: 'nat_superficial', label: 'Superficial' }],
  [{ key: 'nat_multiple', label: 'Multiple' }, { key: 'nat_dislocation', label: 'Dislocation' }, { key: 'nat_amputation', label: 'Amputation' }],
  [{ key: 'nat_contusion', label: 'Contusion' }, { key: 'nat_other', label: 'Other' }, null]
];

const INCIDENT_ROWS = [
  [{ key: 'inc_chemical', label: 'Chemical' }, { key: 'inc_manual', label: 'Manual handling' }, { key: 'inc_electricity', label: 'Electricity' }],
  [{ key: 'inc_obstacle', label: 'Obstacle' }, { key: 'inc_gas', label: 'Gas/Poisons' }, { key: 'inc_fall', label: 'Fall' }],
  [{ key: 'inc_caught', label: 'Caught in' }, { key: 'inc_temp', label: 'Temperature' }, { key: 'inc_other', label: 'Other' }]
];

const CAUSE_ROWS = [
  [{ key: 'cause_guarding', label: 'Ineffective guarding' }, { key: 'cause_inexp', label: 'inexperience' }, { key: 'cause_training', label: 'Lack of training' }],
  [{ key: 'cause_design', label: 'Workplace design (equipment, layout)' }, { key: 'cause_rules', label: 'Safety rules not followed' }, { key: 'cause_ppe', label: 'Lack of protective equipment' }],
  [{ key: 'cause_methods', label: 'Unsafe work methods' }, { key: 'cause_misconduct', label: 'Misconduct' }, { key: 'cause_maint', label: 'Lack of maintenance' }],
  [{ key: 'cause_weather', label: 'Weather' }, { key: 'cause_housekeeping', label: 'Poor housekeeping' }, { key: 'cause_language', label: 'Language difficulties' }]
];

const AccidentalReport = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [recordId, setRecordId] = useState(() => searchParams.get('id') || null);
  const [form, setForm] = useState(createInitialState);
  const [isPreview, setIsPreview] = useState(() => searchParams.get('mode') === 'preview');
  const [blankPrintMode, setBlankPrintMode] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const found = getSavedRecords('accident').find((r) => r.id === idParam);
      if (found && found.form) {
        setRecordId(found.id);
        setForm((prev) => ({ ...prev, ...found.form }));
      }
    }
  }, [searchParams]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleCheck = (key) => {
    if (isPreview) return;
    setForm((prev) => ({
      ...prev,
      checks: { ...prev.checks, [key]: !prev.checks?.[key] }
    }));
  };

  const handleSave = () => {
    const savedId = saveFormRecord('accident', {
      id: recordId,
      title: form.employeeName ? `Accidental Report — ${form.employeeName}` : `Accidental Report (${new Date().toLocaleDateString()})`,
      form
    });
    setRecordId(savedId);
    setSavedNotice('Accidental Report saved successfully!');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const handleReset = () => {
    if (window.confirm('Clear all Accidental Report entries?')) {
      setForm(createInitialState());
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const handleDownloadBlankForm = () => {
    const prevTitle = document.title;
    document.title = 'Blank_Accidental_Report_6.3_F-06';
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
      const emp = (form.employeeName || 'Employee').trim().replace(/\s+/g, '_');
      const dt = (form.dateOfAccident || new Date().toISOString().slice(0, 10)).replace(/[/\s]+/g, '-');
      document.title = `Accidental_Report_${emp}_${dt}`;
    }
    window.print();
    if (isPdf) {
      setTimeout(() => {
        document.title = prevTitle;
      }, 500);
    }
  };

  const renderCheckboxGroup = (categoryLabel, rows) => (
    <>
      {rows.map((rowCols, rIdx) => (
        <tr key={`${categoryLabel}-${rIdx}`}>
          {rIdx === 0 && (
            <td
              rowSpan={rows.length}
              style={{ border: '1px solid #555555', padding: '3px 5px', fontWeight: 'bold', verticalAlign: 'middle', width: '24%' }}
            >
              {categoryLabel}
            </td>
          )}
          {rowCols.map((opt, cIdx) => {
            if (!opt) {
              return (
                <React.Fragment key={`empty-${cIdx}`}>
                  <td style={{ border: '1px solid #555555', width: '3.5%' }} />
                  <td style={{ border: '1px solid #555555', width: '21.8%' }} />
                </React.Fragment>
              );
            }
            const checked = Boolean(form.checks?.[opt.key]);
            return (
              <React.Fragment key={opt.key}>
                <td
                  onClick={() => toggleCheck(opt.key)}
                  style={{
                    border: '1px solid #555555',
                    width: '3.5%',
                    textAlign: 'center',
                    verticalAlign: 'middle',
                    cursor: isPreview ? 'default' : 'pointer',
                    fontWeight: 'bold',
                    fontSize: '0.78rem',
                    userSelect: 'none'
                  }}
                >
                  {checked ? '√' : ''}
                </td>
                <td
                  onClick={() => toggleCheck(opt.key)}
                  style={{
                    border: '1px solid #555555',
                    padding: '1.5px 4px',
                    fontWeight: 'bold',
                    fontSize: '0.67rem',
                    cursor: isPreview ? 'default' : 'pointer',
                    lineHeight: 1.15
                  }}
                >
                  {opt.label}
                </td>
              </React.Fragment>
            );
          })}
        </tr>
      ))}
    </>
  );

  const inputStyle = {
    width: '100%',
    border: 'none',
    outline: 'none',
    fontFamily: 'inherit',
    fontSize: '0.7rem',
    background: 'transparent'
  };

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 0; }
          body * { visibility: hidden; }
          .acc-record-sheet, .acc-record-sheet * { visibility: visible; }
          .acc-record-sheet {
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
          onClick={() => navigate('/nabl-technical/form/accident')}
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

      {/* Official A4 Document Sheet (6.3 F-06) */}
      <div
        className="acc-record-sheet"
        style={{
          width: '210mm',
          minHeight: '288mm',
          margin: '0 auto',
          padding: '6mm 11mm',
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
                <td rowSpan={5} style={{ width: '42%', border: '1px solid #555555', padding: '3px 8px', textAlign: 'center', verticalAlign: 'middle' }}>
                  <img src="/Images/Navbar_Logo.png" alt="Jagnath Lab Technologies" style={{ maxHeight: '50px', maxWidth: '100%', objectFit: 'contain' }} />
                </td>
                <td rowSpan={5} style={{ width: '22%', border: '1px solid #555555', textAlign: 'center', fontWeight: 'bold', fontSize: '1rem' }}>
                  FORMATS
                </td>
                <td style={{ width: '18%', border: '1px solid #555555', padding: '1px 4px', fontSize: '0.66rem' }}>Amendment No.</td>
                <td style={{ width: '18%', border: '1px solid #555555', padding: '1px 4px', fontSize: '0.66rem' }}>00</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '1px 4px', fontSize: '0.66rem' }}>Amendment Date</td>
                <td style={{ border: '1px solid #555555', padding: '1px 4px', fontSize: '0.66rem' }}>--</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '1px 4px', fontSize: '0.66rem' }}>Issue No.</td>
                <td style={{ border: '1px solid #555555', padding: '1px 4px', fontSize: '0.66rem' }}>01</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '1px 4px', fontSize: '0.66rem' }}>Issue Date</td>
                <td style={{ border: '1px solid #555555', padding: '1px 4px', fontSize: '0.66rem' }}>01/09/2018</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '1px 4px', fontSize: '0.66rem' }}>Format No.</td>
                <td style={{ border: '1px solid #555555', padding: '1px 4px', fontSize: '0.66rem' }}>6.3 F-06</td>
              </tr>
            </tbody>
          </table>

          <div style={{ borderTop: '1px solid #555555', marginTop: '6px', marginBottom: '6px' }} />

          {/* 2. Main Title */}
          <div style={{ borderTop: '1px solid #555555', borderBottom: '1px solid #555555', textAlign: 'center', padding: '2px 0', marginBottom: '6px' }}>
            <span style={{ fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.94rem' }}>ACCIDENTAL REPORT</span>
          </div>

          {/* 3. Employee & Injury Details Table */}
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', tableLayout: 'fixed', fontSize: '0.7rem' }}>
            <tbody>
              <tr>
                <td style={{ width: '24%', border: '1px solid #555555', padding: '2px 5px', fontWeight: 'bold' }}>Name of the Employee</td>
                <td colSpan={3} style={{ border: '1px solid #555555', padding: '1px 5px' }}>
                  {isPreview ? form.employeeName : <input type="text" value={form.employeeName} onChange={(e) => handleChange('employeeName', e.target.value)} style={inputStyle} />}
                </td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '2px 5px', fontWeight: 'bold' }}>Contact No.</td>
                <td colSpan={3} style={{ border: '1px solid #555555', padding: '1px 5px' }}>
                  {isPreview ? form.contactNo : <input type="text" value={form.contactNo} onChange={(e) => handleChange('contactNo', e.target.value)} style={inputStyle} />}
                </td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '2px 5px', fontWeight: 'bold' }}>Address</td>
                <td colSpan={3} style={{ border: '1px solid #555555', padding: '1px 5px' }}>
                  {isPreview ? form.address : <input type="text" value={form.address} onChange={(e) => handleChange('address', e.target.value)} style={inputStyle} />}
                </td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '2px 5px', fontWeight: 'bold' }}>Employee No.</td>
                <td style={{ width: '25%', border: '1px solid #555555', padding: '1px 5px' }}>
                  {isPreview ? form.employeeNo : <input type="text" value={form.employeeNo} onChange={(e) => handleChange('employeeNo', e.target.value)} style={inputStyle} />}
                </td>
                <td style={{ width: '22%', border: '1px solid #555555', padding: '2px 5px', fontWeight: 'bold' }}>Designation</td>
                <td style={{ width: '29%', border: '1px solid #555555', padding: '1px 5px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>:</span>
                    {isPreview ? <span>{form.designation}</span> : <input type="text" value={form.designation} onChange={(e) => handleChange('designation', e.target.value)} style={inputStyle} />}
                  </div>
                </td>
              </tr>

              {/* Injury Details Heading */}
              <tr style={{ backgroundColor: '#f1f5f9' }}>
                <td colSpan={4} style={{ border: '1px solid #555555', textAlign: 'center', fontWeight: 'bold', padding: '2px 0' }}>
                  Injury Details
                </td>
              </tr>

              <tr>
                <td style={{ border: '1px solid #555555', padding: '2px 5px', fontWeight: 'bold' }}>Date of accident</td>
                <td style={{ border: '1px solid #555555', padding: '1px 5px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>:</span>
                    {isPreview ? <span>{form.dateOfAccident}</span> : <input type="text" value={form.dateOfAccident} onChange={(e) => handleChange('dateOfAccident', e.target.value)} placeholder="DD/MM/YYYY" style={inputStyle} />}
                  </div>
                </td>
                <td style={{ border: '1px solid #555555', padding: '2px 5px' }} />
                <td style={{ border: '1px solid #555555', padding: '2px 5px' }}>:</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '2px 5px', fontWeight: 'bold' }}>Date Reported:</td>
                <td style={{ border: '1px solid #555555', padding: '1px 5px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>:</span>
                    {isPreview ? <span>{form.dateReported}</span> : <input type="text" value={form.dateReported} onChange={(e) => handleChange('dateReported', e.target.value)} placeholder="DD/MM/YYYY" style={inputStyle} />}
                  </div>
                </td>
                <td style={{ border: '1px solid #555555', padding: '2px 5px', fontWeight: 'bold' }}>Time</td>
                <td style={{ border: '1px solid #555555', padding: '1px 5px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>:</span>
                    {isPreview ? <span>{form.timeReported}</span> : <input type="text" value={form.timeReported} onChange={(e) => handleChange('timeReported', e.target.value)} placeholder="HH:MM" style={inputStyle} />}
                  </div>
                </td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '2px 5px', fontWeight: 'bold' }}>Date ceased work</td>
                <td style={{ border: '1px solid #555555', padding: '1px 5px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>:</span>
                    {isPreview ? <span>{form.dateCeasedWork}</span> : <input type="text" value={form.dateCeasedWork} onChange={(e) => handleChange('dateCeasedWork', e.target.value)} placeholder="DD/MM/YYYY" style={inputStyle} />}
                  </div>
                </td>
                <td style={{ border: '1px solid #555555', padding: '2px 5px', fontWeight: 'bold' }}>Time</td>
                <td style={{ border: '1px solid #555555', padding: '1px 5px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>:</span>
                    {isPreview ? <span>{form.timeCeasedWork}</span> : <input type="text" value={form.timeCeasedWork} onChange={(e) => handleChange('timeCeasedWork', e.target.value)} placeholder="HH:MM" style={inputStyle} />}
                  </div>
                </td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '2px 5px', fontWeight: 'bold' }}>Name of Supervisor</td>
                <td style={{ border: '1px solid #555555', padding: '1px 5px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>:</span>
                    {isPreview ? <span>{form.supervisorName}</span> : <input type="text" value={form.supervisorName} onChange={(e) => handleChange('supervisorName', e.target.value)} style={inputStyle} />}
                  </div>
                </td>
                <td style={{ border: '1px solid #555555', padding: '2px 5px', fontWeight: 'bold' }}>Designation</td>
                <td style={{ border: '1px solid #555555', padding: '1px 5px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>:</span>
                    {isPreview ? <span>{form.supervisorDesignation}</span> : <input type="text" value={form.supervisorDesignation} onChange={(e) => handleChange('supervisorDesignation', e.target.value)} style={inputStyle} />}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>

          {/* 4. Nature and extent of injury – Checkbox Section */}
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', borderTop: 'none', tableLayout: 'fixed', fontSize: '0.68rem' }}>
            <tbody>
              <tr style={{ backgroundColor: '#f1f5f9' }}>
                <td colSpan={7} style={{ border: '1px solid #555555', borderTop: 'none', padding: '2px 5px', fontWeight: 'bold' }}>
                  Nature and extent of injury Please tick right √
                </td>
              </tr>
              {renderCheckboxGroup('Part of body injured', BODY_ROWS)}
              {renderCheckboxGroup('Nature of injury', NATURE_ROWS)}
              {renderCheckboxGroup('Type of incident', INCIDENT_ROWS)}
              {renderCheckboxGroup('What caused the accidents', CAUSE_ROWS)}
            </tbody>
          </table>

          {/* 5. Medical Treatment, Description & Yes/No Questions */}
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', borderTop: 'none', tableLayout: 'fixed', fontSize: '0.69rem' }}>
            <tbody>
              <tr>
                <td style={{ width: '49%', border: '1px solid #555555', borderTop: 'none', padding: '3px 5px', fontWeight: 'bold', verticalAlign: 'top', height: '40px' }}>
                  Medical Treatment required:
                </td>
                <td style={{ width: '51%', border: '1px solid #555555', borderTop: 'none', padding: '2px 5px', verticalAlign: 'top' }}>
                  {isPreview ? (
                    <div style={{ whiteSpace: 'pre-wrap' }}>{form.medicalTreatment}</div>
                  ) : (
                    <textarea
                      rows={2}
                      value={form.medicalTreatment}
                      onChange={(e) => handleChange('medicalTreatment', e.target.value)}
                      style={{ ...inputStyle, resize: 'none' }}
                    />
                  )}
                </td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '3px 5px', fontWeight: 'bold', verticalAlign: 'top' }}>
                  Describe the events leading up to the injury and how the injury occurred (witness or injured person&apos;s statement).
                </td>
                <td style={{ border: '1px solid #555555', padding: '2px 5px', verticalAlign: 'top' }}>
                  {isPreview ? (
                    <div style={{ whiteSpace: 'pre-wrap' }}>{form.accidentDescription}</div>
                  ) : (
                    <textarea
                      rows={3}
                      value={form.accidentDescription}
                      onChange={(e) => handleChange('accidentDescription', e.target.value)}
                      style={{ ...inputStyle, resize: 'none' }}
                    />
                  )}
                </td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '2px 5px', fontWeight: 'bold' }}>
                  Appropriate Government/insurance bodies Advised? (If applicable)
                </td>
                <td style={{ border: '1px solid #555555', padding: '2px 5px', fontWeight: 'bold' }}>
                  <span
                    onClick={() => !isPreview && handleChange('govAdvised', 'Yes')}
                    style={{ cursor: isPreview ? 'default' : 'pointer', marginRight: '14px' }}
                  >
                    [{form.govAdvised === 'Yes' ? '√' : ' '}] Yes
                  </span>
                  <span
                    onClick={() => !isPreview && handleChange('govAdvised', 'No')}
                    style={{ cursor: isPreview ? 'default' : 'pointer' }}
                  >
                    [{form.govAdvised === 'No' ? '√' : ' '}] No
                  </span>
                </td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '2px 5px', fontWeight: 'bold' }}>
                  Is this a Work-related injury?
                </td>
                <td style={{ border: '1px solid #555555', padding: '2px 5px', fontWeight: 'bold' }}>
                  <span
                    onClick={() => !isPreview && handleChange('workRelated', 'Yes')}
                    style={{ cursor: isPreview ? 'default' : 'pointer', marginRight: '14px' }}
                  >
                    [{form.workRelated === 'Yes' ? '√' : ' '}] Yes
                  </span>
                  <span
                    onClick={() => !isPreview && handleChange('workRelated', 'No')}
                    style={{ cursor: isPreview ? 'default' : 'pointer' }}
                  >
                    [{form.workRelated === 'No' ? '√' : ' '}] No
                  </span>
                </td>
              </tr>
            </tbody>
          </table>

          {/* 6. Checked by & Verified by */}
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 36px', marginTop: '30px' }}>
            <div style={{ width: '150px', textAlign: 'center' }}>
              {isPreview ? (
                <div style={{ minHeight: '16px', fontSize: '0.75rem' }}>{form.checkedBy}</div>
              ) : (
                <input
                  type="text"
                  value={form.checkedBy}
                  onChange={(e) => handleChange('checkedBy', e.target.value)}
                  placeholder="Name / Sign"
                  style={{ ...inputStyle, textAlign: 'center', fontSize: '0.75rem' }}
                />
              )}
              <div style={{ fontWeight: 'bold', fontSize: '0.78rem', marginTop: '2px' }}>Checked by</div>
            </div>

            <div style={{ width: '150px', textAlign: 'center' }}>
              {isPreview ? (
                <div style={{ minHeight: '16px', fontSize: '0.75rem' }}>{form.verifiedBy}</div>
              ) : (
                <input
                  type="text"
                  value={form.verifiedBy}
                  onChange={(e) => handleChange('verifiedBy', e.target.value)}
                  placeholder="Name / Sign"
                  style={{ ...inputStyle, textAlign: 'center', fontSize: '0.75rem' }}
                />
              )}
              <div style={{ fontWeight: 'bold', fontSize: '0.78rem', marginTop: '2px' }}>Verified by</div>
            </div>
          </div>
        </div>

        {/* 7. Footer Section */}
        <div style={{ marginTop: '8px' }}>
          <div style={{ borderTop: '1px solid #555555', marginBottom: '5px' }} />
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', fontSize: '0.66rem', tableLayout: 'fixed' }}>
            <tbody>
              <tr>
                <td colSpan={2} style={{ border: '1px solid #555555', padding: '1px 5px', width: '71%' }}>Doc No: JLT/ 6.3 F-06</td>
                <td style={{ border: '1px solid #555555', padding: '1px 5px', width: '29%' }}>Page 1 of 1</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '1px 5px', width: '31%' }}>Format No. 6.3 F-06</td>
                <td colSpan={2} style={{ border: '1px solid #555555', padding: '1px 5px' }}>Format: Accident History</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '1px 5px', width: '31%' }}>Prepared By: TM</td>
                <td style={{ border: '1px solid #555555', padding: '1px 5px', width: '31%' }}>Approved By: QM</td>
                <td style={{ border: '1px solid #555555', padding: '1px 5px', width: '38%' }}>Issue By/Reviewed By: TM</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AccidentalReport;

