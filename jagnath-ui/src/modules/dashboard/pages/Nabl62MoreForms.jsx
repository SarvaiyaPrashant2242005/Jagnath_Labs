import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaTrash } from 'react-icons/fa';
import AutoWrapCell from '../components/AutoWrapCell';
import { getSavedRecords, saveFormRecord } from '../services/nablRegistry';
import { DocHeader, DocFooter, FormToolbar, DateCellInput } from './Nabl62Forms';

const useNabl62State = (formKey, defaultHeader, defaultData) => {
  const [searchParams] = useSearchParams();
  const [recordId, setRecordId] = useState(() => searchParams.get('id') || null);
  const [isPreview, setIsPreview] = useState(() => searchParams.get('mode') === 'preview');
  const [blankPrintMode, setBlankPrintMode] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');
  const [headerMeta, setHeaderMeta] = useState(defaultHeader);
  const [data, setData] = useState(defaultData);

  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const found = getSavedRecords(formKey).find((r) => r.id === idParam);
      if (found) {
        setRecordId(found.id);
        if (found.headerMeta) setHeaderMeta(found.headerMeta);
        if (found.data) setData(found.data);
      }
    }
  }, [searchParams, formKey]);

  const save = (title) => {
    const savedId = saveFormRecord(formKey, { id: recordId, title, headerMeta, data });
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

  return { isPreview, setIsPreview, blankPrintMode, savedNotice, headerMeta, setHeaderMeta, data, setData, save, triggerPrint };
};

const PrintStyles = () => (
  <style>{`
    @media print {
      @page { size: A4 portrait; margin: 0; }
      body * { visibility: hidden; }
      .f62m-print, .f62m-print * { visibility: visible; }
      .f62m-print { position: absolute; left: 0; top: 0; width: 210mm; }
      .f62m-sheet { width: 210mm !important; min-height: 292mm !important; margin: 0 !important; box-shadow: none !important; page-break-after: always; }
      .f62m-sheet:last-child { page-break-after: auto; }
      .no-print { display: none !important; }
    }
  `}</style>
);

const sheetStyle = {
  width: '210mm',
  minHeight: '292mm',
  margin: '0 auto 1.5rem auto',
  padding: '10mm 12mm',
  backgroundColor: '#fff',
  boxShadow: '0 4px 18px rgba(0,0,0,0.08)',
  fontFamily: '"Times New Roman", Times, serif',
  color: '#000',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between'
};

/* ==================== 6.2 F-06: INDUCTION TRAINING PROGRAMME ==================== */
const F06_ROWS = [
  { srNo: '1.', topic: 'Introduction to Laboratory activities, facilities.', method: 'Verbal', by: 'QM', duration: '', completed: '' },
  { srNo: '2.', topic: 'Rules & regulation as per Company Policies', method: 'Verbal', by: 'QM', duration: '', completed: '' },
  { srNo: '3.', topic: 'Housekeeping', method: 'Verbal', by: 'TM', duration: '', completed: '' },
  { srNo: '4.', topic: 'Laboratory Safety', method: 'Verbal & Through Training Modules', by: 'TM', duration: '', completed: '' },
  { srNo: '5.', topic: 'Laboratory discipline', method: 'Verbal & Through Training Modules', by: 'TM', duration: '', completed: '' },
  { srNo: '6.', topic: 'Handling of samples', method: 'Verbal & Through Training Modules', by: 'TM', duration: '', completed: '' },
  { srNo: '7.', topic: 'Fire Fighting', method: 'Verbal & Through Training Modules', by: 'QM', duration: '', completed: '' },
  { srNo: '8.', topic: 'Safety of Materials', method: 'Verbal & Through Training Modules', by: 'QM', duration: '', completed: '' },
  { srNo: '9.', topic: 'Precautions of Chemicals Use', method: 'Verbal & Through Training Modules', by: 'TM', duration: '', completed: '' },
  { srNo: '10.', topic: 'Importance of Calibration', method: 'Verbal & Through Training Modules', by: 'TM', duration: '', completed: '' },
  { srNo: '11.', topic: 'Quality System', method: 'Verbal & Through Training Modules', by: 'QM', duration: '', completed: '' },
  { srNo: '12.', topic: 'On job training', method: 'Verbal & Practically', by: 'QM', duration: '', completed: '' },
  { srNo: '13.', topic: 'Appointment Letter', method: '--', by: 'MD', duration: '', completed: '' }
];

export const InductionTraining62F06 = () => {
  const s = useNabl62State('nabl_6_2_f_06', { amendmentNo: '00', amendmentDate: '--', issueNo: '01', issueDate: '', formatNo: '6.2 F-06' }, () => ({
    name: '', designation: '', joiningDate: '', remarks: '', signTrainee: '', grade: '', rows: F06_ROWS.map((r) => ({ ...r }))
  }));
  const { isPreview, setIsPreview, blankPrintMode, savedNotice, headerMeta, setHeaderMeta, data, setData, save, triggerPrint } = s;

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <PrintStyles />
      <FormToolbar
        formKey="nabl_6_2_f_06" isPreview={isPreview} setIsPreview={setIsPreview}
        onAddRow={() => setData((p) => ({ ...p, rows: [...p.rows, { srNo: `${p.rows.length + 1}.`, topic: '', method: '', by: '', duration: '', completed: '' }] }))}
        onSave={() => save(`Induction Training — ${data.name || new Date().toLocaleDateString()}`)}
        onReset={() => window.confirm('Reset?') && setData({ name: '', designation: '', joiningDate: '', remarks: '', signTrainee: '', grade: '', rows: F06_ROWS.map((r) => ({ ...r })) })}
        onPdf={() => triggerPrint('Induction_Training_6.2_F-06')}
        onBlank={() => triggerPrint('Blank_Induction_Training_6.2_F-06', true)}
        onPrint={() => triggerPrint(document.title)}
        savedNotice={savedNotice}
      />
      <div className="f62m-print">
        <div className="f62m-sheet" style={sheetStyle}>
          <div>
            <DocHeader headerMeta={headerMeta} setHeaderMeta={setHeaderMeta} isPreview={isPreview} blankPrintMode={blankPrintMode} />
            <div style={{ borderTop: '1px solid #555', marginBottom: '8px' }} />
            <div style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.98rem', marginBottom: '10px' }}>INDUCTION TRAINING PROGRAMME</div>
            <div style={{ fontSize: '0.8rem', lineHeight: 1.7, marginBottom: '10px' }}>
              <div style={{ display: 'flex', gap: '8px' }}><strong style={{ width: '165px' }}>Name</strong><span>:</span><div style={{ flex: 1 }}><AutoWrapCell value={blankPrintMode ? '' : data.name} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.8rem" onChange={(v) => setData((p) => ({ ...p, name: v }))} /></div></div>
              <div style={{ display: 'flex', gap: '8px' }}><strong style={{ width: '165px' }}>Appointed for Designation</strong><span>:</span><div style={{ flex: 1 }}><AutoWrapCell value={blankPrintMode ? '' : data.designation} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.8rem" onChange={(v) => setData((p) => ({ ...p, designation: v }))} /></div></div>
              <div style={{ display: 'flex', gap: '8px' }}><strong style={{ width: '165px' }}>Date of Joining</strong><span>:</span><div style={{ width: '140px' }}><DateCellInput value={data.joiningDate} onChange={(v) => setData((p) => ({ ...p, joiningDate: v }))} isPreview={isPreview} blankPrintMode={blankPrintMode} fontSize="0.78rem" /></div></div>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555', tableLayout: 'fixed', fontSize: '0.7rem' }}>
              <colgroup><col style={{ width: '6%' }} /><col style={{ width: '32%' }} /><col style={{ width: '24%' }} /><col style={{ width: '12%' }} /><col style={{ width: '12%' }} /><col style={{ width: '14%' }} /></colgroup>
              <thead>
                <tr style={{ backgroundColor: '#e2e8f0', fontWeight: 'bold', textAlign: 'center' }}>
                  <th style={{ border: '1px solid #555', padding: '3px 2px' }}>Sr.<br />No.</th>
                  <th style={{ border: '1px solid #555', padding: '3px' }}>Topics/Subject</th>
                  <th style={{ border: '1px solid #555', padding: '3px' }}>Method of Training</th>
                  <th style={{ border: '1px solid #555', padding: '3px' }}>Training<br />Provided by</th>
                  <th style={{ border: '1px solid #555', padding: '3px' }}>Duration of<br />Training</th>
                  <th style={{ border: '1px solid #555', padding: '3px' }}>Officer (Tick √ if<br />completed)</th>
                </tr>
              </thead>
              <tbody>
                {data.rows.map((r, idx) => (
                  <tr key={idx}>
                    <td style={{ border: '1px solid #555', textAlign: 'center', padding: '2px' }}>
                      {r.srNo}
                      {!isPreview && !blankPrintMode && data.rows.length > 1 && (
                        <button type="button" onClick={() => setData((p) => ({ ...p, rows: p.rows.filter((_, i) => i !== idx).map((x, i) => ({ ...x, srNo: `${i + 1}.` })) }))} className="no-print" style={{ display: 'block', margin: '1px auto 0', border: 'none', background: 'none', color: '#dc2626', cursor: 'pointer', padding: 0 }}><FaTrash size={8} /></button>
                      )}
                    </td>
                    {['topic', 'method', 'by', 'duration', 'completed'].map((f) => (
                      <td key={f} style={{ border: '1px solid #555', padding: '2px 3px', textAlign: 'center' }}>
                        <AutoWrapCell value={blankPrintMode ? '' : r[f]} isPreview={isPreview || blankPrintMode} fontSize="0.69rem" onChange={(v) => setData((p) => ({ ...p, rows: p.rows.map((x, i) => (i === idx ? { ...x, [f]: v } : x)) }))} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ fontSize: '0.76rem', marginTop: '8px', lineHeight: 1.45 }}>
              <div><strong>Note:</strong> Other training can be identified and added when required.</div>
              <div style={{ display: 'flex', gap: '6px' }}><strong>Remarks:</strong><div style={{ flex: 1 }}><AutoWrapCell value={blankPrintMode ? '' : data.remarks} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.76rem" onChange={(v) => setData((p) => ({ ...p, remarks: v }))} /></div></div>
              <div style={{ marginTop: '8px', display: 'flex', gap: '6px' }}><strong>Sign of Trainee :</strong><div style={{ width: '160px' }}><AutoWrapCell value={blankPrintMode ? '' : data.signTrainee} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.76rem" onChange={(v) => setData((p) => ({ ...p, signTrainee: v }))} /></div></div>
              <div style={{ marginTop: '6px' }}><strong>Training Evaluation :</strong></div>
              <div>A+ = above 90% | A = above 80% to 90% | B = 70% to 80% | C = 60% to 70% | D = below 60% is disqualified not to be confirmed.</div>
              <div style={{ display: 'flex', gap: '6px' }}><span>Grade obtained:</span><div style={{ width: '100px' }}><AutoWrapCell value={blankPrintMode ? '' : data.grade} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.76rem" onChange={(v) => setData((p) => ({ ...p, grade: v }))} /></div></div>
              <div style={{ textAlign: 'right', fontWeight: 'bold', marginTop: '14px' }}>Approved By<br />(Quality Manager)</div>
            </div>
          </div>
          <DocFooter docNo="JLT/ 6.2 F-06" formatNo="6.2 F-06" formatName="Induction Training Programme" page={1} totalPages={1} />
        </div>
      </div>
    </div>
  );
};

/* ==================== 6.2 F-07: JOB DESCRIPTION (ALL PAGES) ==================== */
const F07_DEFAULT_PAGES = [
  {
    name: 'Mr. Purvinkumar M Raiyani', designation: 'Managing Director', delegation: 'Managing Director', authorities: '', responsibilities: '', jobIssueDate: '',
    duties: [
      'Managing Director is the Top Management of the Laboratory and provides financial resources to the Laboratory and is responsible for ensuring the availability of adequate resources to enable effective implementation of the management system in the laboratory.',
      'Issue of Quality Policy',
      'Issue of overall Quality objectives',
      'Approves Quality Manual and other Management system documents according to his/her competence',
      'Providing resource for performing laboratory activities',
      'Approval of solution to complaints',
      'Chairing of Management review meeting',
      'Monitoring of risk identification and action for minimizing the same',
      'Reviews and approves purchase requisitions of capital equipment'
    ]
  },
  {
    name: 'Mr. Purvinkumar M Raiyani', designation: 'Quality Manager', delegation: 'Quality Manager', authorities: 'Mr. Ankit M Rathod', responsibilities: 'Technical Manager', jobIssueDate: '',
    duties: [
      'Control all documents & records through an appropriate master List.',
      'Design, develop and implement management system.',
      'In association with the Technical Manager and the laboratory Managing Director, be responsible for the management of complaint handling.',
      'Plan and organize periodic internal Audits and management review meetings.',
      'Report on laboratory’s performance to laboratory management including needed improvement.',
      'Ensuring effectiveness of laboratory activities.',
      'In association with the Technical Manager, manage and monitor risk-based thinking and action in identified laboratory functions.',
      'In association with the Technical Manager, facilitating the root cause analysis and suggesting the required corrective actions.',
      'Preparation of quality management systems documents',
      'Issuance of quality management systems documents as per distribution list',
      'Reviewing & approving the Standard Operating Procedures, Work Instruction & Formats as per the requirements.',
      'Initiating the required corrective and preventive actions.',
      'Authorizing the personnel for specific job and responsibilities under the quality system in absence of Technical Manager.',
      'Approving the test results in the absence of Technical Manager.',
      'Reviewing the requests, tenders & contracts.',
      'Any other responsibilities as decided by the laboratory.'
    ]
  },
  {
    name: 'Mr. Ankit M Rathod', designation: 'Technical Manager', delegation: 'Technical Manager', authorities: 'Mr. Purvinkumar M Raiyani', responsibilities: 'Quality Manager', jobIssueDate: '',
    duties: [
      'Responsible to provide all technical supervisions.',
      'Ensuring the metrological traceability of all measurements to SI units through competent calibrations.',
      'Ensuring the validity of all test results.',
      'Reviewing and releasing the test reports, based on decision rule, where applicable.',
      'In association with the Quality Manager, manage and monitor risk-based thinking and action in the identified laboratory functions.',
      'In association with the Quality Manager, facilitating the root cause analysis and suggesting the required corrective actions.',
      'Ensuring the calibration of laboratory equipments.',
      'Ensuring the maintenance of laboratory equipments & intermediate checks.',
      'Maintaining the accuracy & quality in testing procedure by applying different measures as per international standards.',
      'Approving the test results and test reports.',
      'Managing and maintaining the required consumable items.',
      'Allocating the test sample to the analyst for testing.',
      'Periodic in-house calibration & performance checking of instruments.',
      'In-House calibration of glassware.',
      'Proper disposal of tested Samples.',
      'Any other responsibilities as decided by the laboratory.'
    ]
  },
  {
    name: 'Mr. Vaibhav N Kogje', designation: 'Deputy Technical Manager', delegation: 'Technical Manager', authorities: 'Mr. Ankit M Rathod', responsibilities: 'Technical Manager', jobIssueDate: '',
    duties: [
      'Verification of the standard test methods (such as Indian Standards/APHA etc.)',
      'To ensure that the documented test methods / reference standards are followed during the testing.',
      'To identify the training needs of the employees and provide the same in consultation with the Quality Manager.',
      'To ensure that proper accommodation and environment is maintained in the testing area as per the requirements of the relevant test standards.',
      'To ensure that periodic monitoring of the environment to maintain records as per the documented procedure.',
      'To ensure that calibration of all the equipments are traceable to the national / international standards and having valid relationship.',
      'To re-calibrate the equipments used in the testing before the validity expires.',
      'To ensure optimum use of available resources.',
      'To ensure that the proper records are maintained at all stages of testing and quality control.',
      'To ensure safe and proper handling of the samples / materials throughout the laboratory.',
      'To review the Work sheet of each testing after completion of necessary testing work.',
      'To identify or receive the requirements for consumable purchase from the concern employees and to procure the same after approval of the Top Management.',
      'To prepare to the top management on day to day functioning.'
    ]
  },
  {
    name: 'Mr. Prashant Vaidya', designation: 'Sr. Field Chemist', delegation: 'Sr. Field Chemist', authorities: 'Mr. Ankit M Rathod', responsibilities: 'Technical Manager', jobIssueDate: '',
    duties: [
      'Check field sampling kit as per checklist',
      'Monitor/ collect and label samples from site as per standard methods',
      'Collect field data from authorized person and record them in field data sheet',
      'Deliver samples to the In-charge Customer Support',
      'Record status of sampling instruments in prescribed format'
    ]
  },
  {
    name: 'Mr. Kapil Mandli', designation: 'Sr. Chemist', delegation: 'Sr. Chemist', authorities: 'Mr. Ankit M Rathod', responsibilities: 'Technical Manager', jobIssueDate: '',
    duties: [
      'Reporting to Technical Manager',
      'Testing as per standard & established procedures',
      'Preparation of standard solutions & working Solutions',
      'Updating the calibration record',
      'Checking quality of distilled water',
      'Maintain the record of chemical & glassware',
      'Training of Personnel'
    ]
  },
  {
    name: 'Ms. Riddhi Ambasana', designation: 'Sr. Chemist', delegation: 'Sr. Chemist', authorities: 'Mr. Ankit M Rathod', responsibilities: 'Technical Manager', jobIssueDate: '',
    duties: [
      'Reporting to Technical Manager',
      'Testing as per standard & established procedures',
      'Preparation of standard solutions & working Solutions',
      'Updating the calibration record',
      'Checking quality of distilled water',
      'Maintain the record of chemical & glassware',
      'Training of Personnel'
    ]
  },
  {
    name: 'Ms. Krishna Raval', designation: 'Chemist', delegation: 'Chemist', authorities: 'Mr. Ankit M Rathod', responsibilities: 'Technical Manager', jobIssueDate: '',
    duties: [
      'Report to Sr. Analyst',
      'Updating the calibration record',
      'Checking quality of distilled water',
      'Testing as per standard & established procedures',
      'Record Environment conditions in the laboratory',
      'Checking quality of distilled water'
    ]
  },
  {
    name: 'Mr. Nikul Maliya', designation: 'Field Chemist', delegation: 'Field Chemist', authorities: 'Mr. Ankit M Rathod', responsibilities: 'Technical Manager', jobIssueDate: '',
    duties: [
      'Report to Sr. Field Analyst',
      'Prepare field sampling kit as per checklist',
      'Monitor/ collect and label samples from site as per standard methods',
      'Collect field data from authorized person and record them in field data sheet',
      'Deliver samples to In-charge Customer Support',
      'Record status of sampling instruments in prescribed format'
    ]
  },
  {
    name: 'Ms. Mohini Bisen', designation: 'Chemist', delegation: 'Chemist', authorities: 'Mr. Ankit M Rathod', responsibilities: 'Technical Manager', jobIssueDate: '',
    duties: [
      'Report to Sr. Analyst',
      'Updating the calibration record',
      'Checking quality of distilled water',
      'Testing as per standard & established procedures',
      'Record Environment conditions in the laboratory',
      'Checking quality of distilled water'
    ]
  },
  {
    name: 'Mr. Kishan Rathod', designation: 'In Charge Customer Support', delegation: 'In-charge Customer Support', authorities: 'Mr. Purvinkumar M Raiyani', responsibilities: 'Quality Manager', jobIssueDate: '',
    duties: [
      'Interact with customers',
      'Receiving enquiries from customers',
      'Interaction with customers regarding testing charges & duties In-charge customer support shall report to the Quality Manager & Technical Manager',
      'He/she shall be responsible for the satisfaction of the customers in terms of the services provided by the marketing department',
      'He/she shall be responsible to get the feedback from the customers',
      'He/she shall be responsible for giving feedback from the customers to the management for resolving the problems or improving the system',
      'Receive samples from customers and make an entry in sample receipt register'
    ]
  }
];

export const JobDescription62F07 = () => {
  const s = useNabl62State('nabl_6_2_f_07', { amendmentNo: '00', amendmentDate: '--', issueNo: '01', issueDate: '', formatNo: '6.2 F-07' }, () => ({
    pages: F07_DEFAULT_PAGES.map((p) => ({ ...p, duties: [...p.duties] }))
  }));
  const { isPreview, setIsPreview, blankPrintMode, savedNotice, headerMeta, setHeaderMeta, data, setData, save, triggerPrint } = s;

  const updatePage = (pIdx, patch) => {
    setData((prev) => ({
      ...prev,
      pages: prev.pages.map((pg, i) => (i === pIdx ? { ...pg, ...patch } : pg))
    }));
  };

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <PrintStyles />
      <FormToolbar
        formKey="nabl_6_2_f_07" isPreview={isPreview} setIsPreview={setIsPreview}
        onAddRow={() => setData((p) => ({ ...p, pages: [...p.pages, { name: '', designation: '', delegation: '', authorities: '', responsibilities: '', jobIssueDate: '', duties: [''] }] }))}
        onSave={() => save(`Job Description (${data.pages.length} Pages) — ${new Date().toLocaleDateString()}`)}
        onReset={() => window.confirm('Reset all pages to default?') && setData({ pages: F07_DEFAULT_PAGES.map((p) => ({ ...p, duties: [...p.duties] })) })}
        onPdf={() => triggerPrint('Job_Description_6.2_F-07')}
        onBlank={() => triggerPrint('Blank_Job_Description_6.2_F-07', true)}
        onPrint={() => triggerPrint(document.title)}
        savedNotice={savedNotice}
      />
      <div className="f62m-print">
        {(data.pages || []).map((pg, pIdx) => (
          <div key={pIdx} className="f62m-sheet" style={sheetStyle}>
            <div>
              <DocHeader headerMeta={headerMeta} setHeaderMeta={setHeaderMeta} isPreview={isPreview} blankPrintMode={blankPrintMode} />
              <div style={{ borderTop: '1px solid #555', marginBottom: '8px' }} />
              <div style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '1rem', marginBottom: '10px' }}>JOB RESPONSIBILITY</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555', fontSize: '0.78rem', marginBottom: '12px' }}>
                <tbody>
                  <tr><td style={{ border: '1px solid #555', padding: '2px 6px', fontWeight: 'bold', width: '32%' }}>Name</td><td style={{ border: '1px solid #555', padding: '2px 6px' }}><AutoWrapCell value={blankPrintMode ? '' : pg.name} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.78rem" onChange={(v) => updatePage(pIdx, { name: v })} /></td></tr>
                  <tr><td style={{ border: '1px solid #555', padding: '2px 6px', fontWeight: 'bold' }}>Designation</td><td style={{ border: '1px solid #555', padding: '2px 6px' }}><AutoWrapCell value={blankPrintMode ? '' : pg.designation} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.78rem" onChange={(v) => updatePage(pIdx, { designation: v })} /></td></tr>
                  <tr><td style={{ border: '1px solid #555', padding: '2px 6px', fontWeight: 'bold' }}>Delegation of duties during absence</td><td style={{ border: '1px solid #555', padding: '2px 6px' }}><AutoWrapCell value={blankPrintMode ? '' : pg.delegation} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.78rem" onChange={(v) => updatePage(pIdx, { delegation: v })} /></td></tr>
                  <tr><td style={{ border: '1px solid #555', padding: '2px 6px', fontWeight: 'bold' }}>Authorities</td><td style={{ border: '1px solid #555', padding: '2px 6px' }}><AutoWrapCell value={blankPrintMode ? '' : pg.authorities} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.78rem" onChange={(v) => updatePage(pIdx, { authorities: v })} /></td></tr>
                  <tr><td style={{ border: '1px solid #555', padding: '2px 6px', fontWeight: 'bold' }}>Responsibilities</td><td style={{ border: '1px solid #555', padding: '2px 6px' }}><AutoWrapCell value={blankPrintMode ? '' : pg.responsibilities} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.78rem" onChange={(v) => updatePage(pIdx, { responsibilities: v })} /></td></tr>
                  <tr><td style={{ border: '1px solid #555', padding: '2px 6px', fontWeight: 'bold' }}>Issue Date</td><td style={{ border: '1px solid #555', padding: '2px 6px' }}><DateCellInput value={pg.jobIssueDate} onChange={(v) => updatePage(pIdx, { jobIssueDate: v })} isPreview={isPreview} blankPrintMode={blankPrintMode} fontSize="0.76rem" /></td></tr>
                </tbody>
              </table>
              <div style={{ fontSize: '0.8rem', lineHeight: 1.5 }}>
                <div style={{ marginBottom: '6px' }}>The {pg.designation || 'employee'} has the following functions and responsibilities under the quality system:</div>
                {(pg.duties || []).map((d, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '8px', marginBottom: '4px', alignItems: 'flex-start' }}>
                    <span>•</span>
                    <div style={{ flex: 1 }}><AutoWrapCell value={blankPrintMode ? '' : d} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.8rem" onChange={(v) => updatePage(pIdx, { duties: pg.duties.map((x, i) => (i === idx ? v : x)) })} /></div>
                    {!isPreview && !blankPrintMode && pg.duties.length > 1 && (
                      <button type="button" onClick={() => updatePage(pIdx, { duties: pg.duties.filter((_, i) => i !== idx) })} className="no-print" style={{ border: 'none', background: 'none', color: '#dc2626', cursor: 'pointer' }}><FaTrash size={9} /></button>
                    )}
                  </div>
                ))}
                {!isPreview && !blankPrintMode && (
                  <button type="button" onClick={() => updatePage(pIdx, { duties: [...pg.duties, ''] })} className="no-print" style={{ marginTop: '6px', fontSize: '0.72rem', padding: '2px 8px', borderRadius: '4px', border: '1px solid #bbf7d0', background: '#f0fdf4', color: '#15803d', cursor: 'pointer' }}>+ Add Duty</button>
                )}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '0.8rem', marginTop: '36px' }}>
                <div><div>{blankPrintMode ? '' : pg.name}</div><div>({blankPrintMode ? '' : pg.designation})</div></div>
                <div style={{ textAlign: 'right' }}><div>Mr. Purvinkumar M Raiyani</div><div>(Managing Director)</div></div>
              </div>
            </div>
            <DocFooter docNo="JLT/ 6.2 F-07" formatNo="6.2 F-07" formatName="Job Description" page={pIdx + 1} totalPages={data.pages.length} />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ==================== 6.2 F-09: TRAINING CALENDAR (4 PAGES) ==================== */
const F09_DEFAULT_ROWS = [
  { srNo: '1.', subject: 'Management system & Technical System as per ISO/IEC 17025:2017', month: 'January\nSeptember', d1: '', d2: '', d3: '', d4: '', d5: '', d6: '', d7: '' },
  { srNo: '2.', subject: 'Calibration and Intermediate Checks of Instruments\n1) pH Meter\n2) Conductivity/TDS Meter\n3) Flame Photometer\n4) Spectrophotometer\n5) Analytical Balance\n6) Hot Air Oven\n7) COD Digester\n8) BOD Incubator\n9) Gaseous Sampling Attachment (Rotameter)\n10) Fine Dust Sampler\n11) PM2.5 (Rotameter)\n12) Stack Sampler\n13) Water Bath\n14) Respirable Dust Sampler\n15) Top Loading Balance\n16) Thermometer with Sensor\n17) Barometer', month: 'November\nAugust', d1: '', d2: '', d3: '', d4: '', d5: '', d6: '', d7: '' },
  { srNo: '3.', subject: 'Laboratory safety and fire safety and First Aid', month: 'September\nApril', d1: '', d2: '', d3: '', d4: '', d5: '', d6: '', d7: '' },
  { srNo: '4.', subject: 'Verification of Chemicals and Glassware', month: 'October', d1: '', d2: '', d3: '', d4: '', d5: '', d6: '', d7: '' },
  { srNo: '5.', subject: 'Preparation of Stock/Standard solutions\n1) pH\n2) Chloride as Cl\n3) Sulphate as SO4\n4) Fluoride as F-\n5) Electrical Conductivity @ °C\n6) Sodium as Na\n7) Potassium as K\n8) Phosphate\n9) Dissolved Oxygen\n10) Hexa valent Chromium as Cr+6\n11) Nitrite\n12) Chemical Oxygen Demand\n13) Bio Chemical Oxygen Demand @ 27 0C for 3 Days\n14) Oil & Grease\n15) Ammonical Nitrogen as NH3-N\n16) Sulphur Dioxide as SO2\n17) Nitrogen Dioxide as NO2\n18) Particulate Matter as PM\n19) Sulphur Dioxide as SO2\n20) Oxides of Nitrogen as NOx', month: 'November\nJuly', d1: '', d2: '', d3: '', d4: '', d5: '', d6: '', d7: '' },
  { srNo: '6.', subject: 'Analysis of Water & Wastewater\n1) pH\n2) Chloride as Cl\n3) Sulphate as SO4\n4) Fluoride as F-\n5) Electrical Conductivity\n6) Sodium as Na\n7) Potassium as K\n8) Phosphate\n9) Dissolved Oxygen\n10) Hexa valent Chromium as Cr+6\n11) Nitrite\n12) COD\n13) BOD\n14) Oil & Grease\n15) Ammonical Nitrogen', month: 'November\nJune', d1: '', d2: '', d3: '', d4: '', d5: '', d6: '', d7: '' },
  { srNo: '7.', subject: 'Technical/General awareness on Water, Wastewater and Air Pollution Sampling', month: 'December\nAugust', d1: '', d2: '', d3: '', d4: '', d5: '', d6: '', d7: '' },
  { srNo: '8.', subject: 'Analysis of Air Pollution\n1) Particulate Matter (size less than 10 µm) as PM 10\n2) Particulate Matter (size less than 2.5 µm) as PM2.5\n3) Sulphur Dioxide as SO2\n4) Nitrogen Dioxide as NO2\n5) Particulate Matter as PM\n6) Sulphur Dioxide as SO2\n7) Oxides of Nitrogen as NOx', month: 'December\nJuly', d1: '', d2: '', d3: '', d4: '', d5: '', d6: '', d7: '' },
  { srNo: '9.', subject: 'Evaluation of measurement uncertainty', month: 'April\nJuly', d1: '', d2: '', d3: '', d4: '', d5: '', d6: '', d7: '' },
  { srNo: '10.', subject: 'Disposal of Tested Items', month: 'November', d1: '', d2: '', d3: '', d4: '', d5: '', d6: '', d7: '' },
  { srNo: '11.', subject: 'Analysis of Waste & Soil\n1) pH\n2) Organic matter\n3) Organic Carbon\n4) Bulk Density\n5) Available Potassium as K\n6) Available Phosphorus as P\n7) Available Sodium as Na\n8) Available Chloride as Cl-\n9) Available Calcium as Ca\n10) Available Magnesium as Mg\n11) Electrical Conductivity\n12) Available Nitrogen as N\n13) Moisture', month: 'January\nSeptember', d1: '', d2: '', d3: '', d4: '', d5: '', d6: '', d7: '' }
];

export const TrainingCalendar62F09 = () => {
  const s = useNabl62State('nabl_6_2_f_09', { amendmentNo: '00', amendmentDate: '--', issueNo: '01', issueDate: '', formatNo: '6.2 F-09' }, () => ({
    yearTitle: 'TRAINING CALENDAR YEAR – 2018 & 2019',
    rows: F09_DEFAULT_ROWS.map((r) => ({ ...r }))
  }));
  const { isPreview, setIsPreview, blankPrintMode, savedNotice, headerMeta, setHeaderMeta, data, setData, save, triggerPrint } = s;

  const pageSlices = [
    data.rows.slice(0, 4),
    data.rows.slice(4, 6),
    data.rows.slice(6)
  ];
  const totalPages = 4;

  const renderCalTable = (sliceRows, startIdx) => (
    <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555', tableLayout: 'fixed', fontSize: '0.6rem' }}>
      <thead>
        <tr style={{ backgroundColor: '#e2e8f0', fontWeight: 'bold', textAlign: 'center' }}>
          <th style={{ border: '1px solid #555', padding: '3px 2px', width: '4.5%' }}>Sr.<br />No.</th>
          <th style={{ border: '1px solid #555', padding: '3px', width: '25.5%' }}>Subject of Training</th>
          <th style={{ border: '1px solid #555', padding: '3px', width: '10%' }}>Month</th>
          {['Mr. Vaibhav N Kogje', 'Mr. Kapil Mandli', 'Ms. Riddhi Ambasana', 'Ms. Krishna Raval', 'Ms. Mohini Bisen', 'Mr. Prashant Vaidya', 'Mr. Nikul Maliya'].map((n) => (
            <th key={n} style={{ border: '1px solid #555', padding: '2px' }}>{n}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sliceRows.map((r, rIdx) => {
          const gIdx = startIdx + rIdx;
          return (
            <tr key={gIdx}>
              <td style={{ border: '1px solid #555', textAlign: 'center', padding: '2px', verticalAlign: 'top' }}>
                {r.srNo}
                {!isPreview && !blankPrintMode && data.rows.length > 1 && (
                  <button type="button" onClick={() => setData((p) => ({ ...p, rows: p.rows.filter((_, i) => i !== gIdx).map((x, i) => ({ ...x, srNo: `${i + 1}.` })) }))} className="no-print" style={{ display: 'block', margin: '1px auto 0', border: 'none', background: 'none', color: '#dc2626', cursor: 'pointer', padding: 0 }}><FaTrash size={8} /></button>
                )}
              </td>
              <td style={{ border: '1px solid #555', padding: '2px 4px', verticalAlign: 'top' }}>
                <AutoWrapCell value={blankPrintMode ? '' : r.subject} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.6rem" onChange={(v) => setData((p) => ({ ...p, rows: p.rows.map((x, i) => (i === gIdx ? { ...x, subject: v } : x)) }))} />
              </td>
              <td style={{ border: '1px solid #555', padding: '2px 3px', textAlign: 'center', verticalAlign: 'middle' }}>
                <AutoWrapCell value={blankPrintMode ? '' : r.month} isPreview={isPreview || blankPrintMode} fontSize="0.6rem" onChange={(v) => setData((p) => ({ ...p, rows: p.rows.map((x, i) => (i === gIdx ? { ...x, month: v } : x)) }))} />
              </td>
              {['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7'].map((f) => (
                <td key={f} style={{ border: '1px solid #555', padding: 0, textAlign: 'center', verticalAlign: 'stretch' }}>
                  {[0, 1, 2, 3].map((slotIdx) => {
                    const slotKey = `${f}_${slotIdx}`;
                    return (
                      <div
                        key={slotIdx}
                        style={{
                          borderBottom: slotIdx < 3 ? '1px solid #555' : 'none',
                          minHeight: '16px',
                          padding: '1px 2px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <DateCellInput
                          value={r[slotKey] || ''}
                          onChange={(v) => setData((p) => ({ ...p, rows: p.rows.map((x, i) => (i === gIdx ? { ...x, [slotKey]: v } : x)) }))}
                          isPreview={isPreview}
                          blankPrintMode={blankPrintMode}
                          fontSize="0.54rem"
                          align="center"
                        />
                      </div>
                    );
                  })}
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <PrintStyles />
      <FormToolbar
        formKey="nabl_6_2_f_09" isPreview={isPreview} setIsPreview={setIsPreview}
        onAddRow={() => setData((p) => ({ ...p, rows: [...p.rows, { srNo: `${p.rows.length + 1}.`, subject: '', month: '', d1: '', d2: '', d3: '', d4: '', d5: '', d6: '', d7: '' }] }))}
        onSave={() => save(`Training Calendar — ${new Date().toLocaleDateString()}`)}
        onReset={() => window.confirm('Reset?') && setData({ yearTitle: 'TRAINING CALENDAR YEAR – 2018 & 2019', rows: F09_DEFAULT_ROWS.map((r) => ({ ...r })) })}
        onPdf={() => triggerPrint('Training_Calendar_6.2_F-09')}
        onBlank={() => triggerPrint('Blank_Training_Calendar_6.2_F-09', true)}
        onPrint={() => triggerPrint(document.title)}
        savedNotice={savedNotice}
      />
      <div className="f62m-print">
        {pageSlices.map((slice, pIdx) => {
          const startIdx = pIdx === 0 ? 0 : pIdx === 1 ? 4 : 6;
          return (
            <div key={pIdx} className="f62m-sheet" style={sheetStyle}>
              <div>
                <DocHeader headerMeta={headerMeta} setHeaderMeta={setHeaderMeta} isPreview={isPreview} blankPrintMode={blankPrintMode} />
                {pIdx === 0 && (
                  <div style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.96rem', marginBottom: '8px' }}>
                    <AutoWrapCell value={data.yearTitle} isPreview={isPreview || blankPrintMode} fontSize="0.96rem" onChange={(v) => setData((p) => ({ ...p, yearTitle: v }))} />
                  </div>
                )}
                {renderCalTable(slice, startIdx)}
              </div>
              <DocFooter docNo="JLT/ 6.2 F-09" formatNo="6.2 F-09" formatName="Training Calendar" page={pIdx + 1} totalPages={totalPages} />
            </div>
          );
        })}

        {/* Page 4: Notes & Approval */}
        <div className="f62m-sheet" style={sheetStyle}>
          <div>
            <DocHeader headerMeta={headerMeta} setHeaderMeta={setHeaderMeta} isPreview={isPreview} blankPrintMode={blankPrintMode} />
            <div style={{ borderTop: '1px solid #555', marginBottom: '20px' }} />
            <div style={{ fontSize: '0.84rem', lineHeight: 1.65 }}>
              <div style={{ fontWeight: 'bold', marginBottom: '10px' }}>Note: -Another Topic can be identified and discuss when required.</div>
              <div style={{ marginBottom: '12px' }}>
                <strong style={{ textDecoration: 'underline' }}>Note:</strong> Indicate Planned Date of Training Calendar &amp; the Actual Date of Training Calendar as carried out in the above boxes as follows as against the various training as they are planned on a monthly / quarterly / yearly basis.
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginLeft: '14px', marginTop: '12px' }}>
                <div style={{ width: '58px', height: '38px', border: '1px solid #000' }} />
                <div>
                  <div>← - - - - - Planned Date of Training Calendar</div>
                  <div>← - - - - - Actual Date of Training Calendar</div>
                </div>
              </div>
              <div style={{ textAlign: 'right', fontWeight: 'bold', marginTop: '70px', paddingRight: '20px' }}>
                <div>Approved by</div>
                <div>Technical Manager</div>
              </div>
            </div>
          </div>
          <DocFooter docNo="JLT/ 6.2 F-09" formatNo="6.2 F-09" formatName="Training Calendar" page={4} totalPages={totalPages} />
        </div>
      </div>
    </div>
  );
};

/* ==================== 6.2 F-10: OFFICE CIRCULAR (15 PAGES) ==================== */
const F10_DEFAULT_ROWS = () => [
  { srNo: '1.', participant: 'Mr. Vaibhav N Kogje', signature: '' },
  { srNo: '2.', participant: 'Mr. Kapil Mandli', signature: '' },
  { srNo: '3.', participant: 'Ms. Riddhi Ambasana', signature: '' },
  { srNo: '4.', participant: 'Ms. Krishna Raval', signature: '' },
  { srNo: '5.', participant: 'Ms. Mohini Bisen', signature: '' },
  { srNo: '6.', participant: 'Mr. Prashant Vaidya', signature: '' },
  { srNo: '7.', participant: 'Mr. Nikul Maliya', signature: '' }
];

const F10_DEFAULT_PAGES = [
  { circularNo: 'JLT/CIRCULAR/2018/01', date: '', body1: 'This is to inform all staff members of Jagnath Lab Technologies that Training Programme on Laboratory safety and fire safety and First Aid will be held at Gondal, Rajkot Office on 17th September 2018.', body2: 'Kindly Note down that the Programme will start sharp at 11:30 pm.', trainer: 'Mr. Ankit Rathod', rows: F10_DEFAULT_ROWS() },
  { circularNo: 'JLT/CIRCULAR/2018/02', date: '', body1: 'This is to inform all staff members of Jagnath Lab Technologies that Training Programme on Verification of Chemicals and Glassware will be held at Gondal Office on 26th October 2018.', body2: 'Kindly Note down that the Programme will start sharp at 12:30 pm.', trainer: 'Mr. Ankit Rathod', rows: F10_DEFAULT_ROWS() },
  { circularNo: 'JLT/CIRCULAR/2018/03', date: '', body1: 'This is to inform all staff members of Jagnath Lab Technologies that Training Programme on Calibration and Intermediate Checks of Instruments will be held at Gondal Office on 12th November 2018.', body2: 'Kindly Note down that the Programme will start sharp at 11:30 pm.', trainer: 'Mr. Ankit Rathod', rows: F10_DEFAULT_ROWS() },
  { circularNo: 'JLT/CIRCULAR/2018/04', date: '', body1: 'This is to inform all staff members of Jagnath Lab Technologies that Training Programme on Preparation of Stock/Standard solutions will be held at Gondal Office on 26th November 2018.', body2: 'Kindly Note down that the Programme will start sharp at 11:30 pm.', trainer: 'Mr. Ankit Rathod', rows: F10_DEFAULT_ROWS() },
  { circularNo: 'JLT/CIRCULAR/2018/01', date: '', body1: 'This is to inform all staff members of Jagnath Lab Technologies that Training Programme on Laboratory safety and fire safety and First Aid will be held at Gondal Office on 28th November 2018.', body2: 'Kindly Note down that the Programme will start sharp at 11:30 pm.', trainer: 'Mr. Ankit Rathod', rows: F10_DEFAULT_ROWS() },
  ...Array.from({ length: 10 }, () => ({
    circularNo: 'JLT/CIRCULAR/2018/01',
    date: '',
    body1: 'This is to inform all staff members of Jagnath Lab Technologies that Training Programme on Laboratory safety and fire safety and First Aid will be held at Gondal, Rajkot Office on 17th September 2018.',
    body2: 'Kindly Note down that the Programme will start sharp at 11:30 pm.',
    trainer: 'Mr. Ankit Rathod',
    rows: F10_DEFAULT_ROWS()
  }))
];

export const OfficeCircular62F10 = () => {
  const s = useNabl62State('nabl_6_2_f_10', { amendmentNo: '00', amendmentDate: '--', issueNo: '01', issueDate: '', formatNo: '6.2 F-10' }, () => ({
    pages: F10_DEFAULT_PAGES.map((p) => ({ ...p, rows: p.rows.map((r) => ({ ...r })) }))
  }));
  const { isPreview, setIsPreview, blankPrintMode, savedNotice, headerMeta, setHeaderMeta, data, setData, save, triggerPrint } = s;

  const updatePage = (pIdx, patch) => {
    setData((prev) => ({
      ...prev,
      pages: prev.pages.map((pg, i) => (i === pIdx ? { ...pg, ...patch } : pg))
    }));
  };

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <PrintStyles />
      <FormToolbar
        formKey="nabl_6_2_f_10" isPreview={isPreview} setIsPreview={setIsPreview}
        onAddRow={() => setData((p) => ({ ...p, pages: [...p.pages, { circularNo: 'JLT/CIRCULAR/', date: '', body1: '', body2: '', trainer: '', rows: F10_DEFAULT_ROWS() }] }))}
        onSave={() => save(`Office Circular (${data.pages.length} Pages) — ${new Date().toLocaleDateString()}`)}
        onReset={() => window.confirm('Reset all 15 pages to default?') && setData({ pages: F10_DEFAULT_PAGES.map((p) => ({ ...p, rows: p.rows.map((r) => ({ ...r })) })) })}
        onPdf={() => triggerPrint('Office_Circular_6.2_F-10')}
        onBlank={() => triggerPrint('Blank_Office_Circular_6.2_F-10', true)}
        onPrint={() => triggerPrint(document.title)}
        savedNotice={savedNotice}
      />
      <div className="f62m-print">
        {(data.pages || []).map((pg, pIdx) => (
          <div key={pIdx} className="f62m-sheet" style={sheetStyle}>
            <div>
              <DocHeader headerMeta={headerMeta} setHeaderMeta={setHeaderMeta} isPreview={isPreview} blankPrintMode={blankPrintMode} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 'bold', marginBottom: '10px' }}>
                <div style={{ display: 'flex', gap: '6px' }}><span>No:</span><div style={{ width: '160px' }}><AutoWrapCell value={blankPrintMode ? '' : pg.circularNo} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.82rem" onChange={(v) => updatePage(pIdx, { circularNo: v })} /></div></div>
                <div style={{ display: 'flex', gap: '6px' }}><span>Date:</span><div style={{ width: '120px' }}><DateCellInput value={pg.date} onChange={(v) => updatePage(pIdx, { date: v })} isPreview={isPreview} blankPrintMode={blankPrintMode} fontSize="0.8rem" /></div></div>
              </div>
              <div style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.98rem', marginBottom: '12px' }}>OFFICE CIRCULAR</div>
              <div style={{ fontSize: '0.84rem', lineHeight: 1.6, marginBottom: '12px' }}>
                <AutoWrapCell value={blankPrintMode ? '' : pg.body1} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.84rem" onChange={(v) => updatePage(pIdx, { body1: v })} />
                <div style={{ marginTop: '8px' }}><AutoWrapCell value={blankPrintMode ? '' : pg.body2} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.84rem" onChange={(v) => updatePage(pIdx, { body2: v })} /></div>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555', tableLayout: 'fixed', fontSize: '0.76rem' }}>
                <colgroup><col style={{ width: '8%' }} /><col style={{ width: '40%' }} /><col style={{ width: '26%' }} /><col style={{ width: '26%' }} /></colgroup>
                <thead>
                  <tr style={{ backgroundColor: '#e2e8f0', fontWeight: 'bold', textAlign: 'center' }}>
                    <th style={{ border: '1px solid #555', padding: '4px 2px' }}>Sr. No.</th>
                    <th style={{ border: '1px solid #555', padding: '4px' }}>List of Participants/ Trainees</th>
                    <th style={{ border: '1px solid #555', padding: '4px' }}>Name of Trainer</th>
                    <th style={{ border: '1px solid #555', padding: '4px' }}>Signature</th>
                  </tr>
                </thead>
                <tbody>
                  {pg.rows.map((r, idx) => (
                    <tr key={idx} style={{ height: '24px' }}>
                      <td style={{ border: '1px solid #555', textAlign: 'center', padding: '2px' }}>{r.srNo}</td>
                      <td style={{ border: '1px solid #555', padding: '2px 4px', textAlign: 'center' }}><AutoWrapCell value={blankPrintMode ? '' : r.participant} isPreview={isPreview || blankPrintMode} fontSize="0.76rem" onChange={(v) => updatePage(pIdx, { rows: pg.rows.map((x, i) => (i === idx ? { ...x, participant: v } : x)) })} /></td>
                      {idx === 0 && (
                        <td rowSpan={pg.rows.length} style={{ border: '1px solid #555', padding: '4px', textAlign: 'center', verticalAlign: 'middle' }}>
                          <AutoWrapCell value={blankPrintMode ? '' : pg.trainer} isPreview={isPreview || blankPrintMode} fontSize="0.76rem" onChange={(v) => updatePage(pIdx, { trainer: v })} />
                        </td>
                      )}
                      <td style={{ border: '1px solid #555', padding: '2px 4px', textAlign: 'center' }}><AutoWrapCell value={blankPrintMode ? '' : r.signature} isPreview={isPreview || blankPrintMode} fontSize="0.76rem" onChange={(v) => updatePage(pIdx, { rows: pg.rows.map((x, i) => (i === idx ? { ...x, signature: v } : x)) })} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ textAlign: 'right', fontWeight: 'bold', fontSize: '0.84rem', marginTop: '48px' }}>Approved By<br />Quality Manager</div>
            </div>
            <DocFooter docNo="JLT/ 6.2 F-10" formatNo="6.2 F-10" formatName="Office Circular" page={pIdx + 1} totalPages={data.pages.length} />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ==================== 6.2 F-11: TRAINING RECORD ==================== */
export const TrainingRecord62F11 = () => {
  const s = useNabl62State('nabl_6_2_f_11', { amendmentNo: '00', amendmentDate: '--', issueNo: '01', issueDate: '', formatNo: '6.2 F-11' }, () => ({
    trainingDate: '', subject: '', purpose: '', identifiedBy: '', impartedBy: '', mode: '',
    rows: Array.from({ length: 10 }, (_, i) => ({ srNo: `${i + 1}.`, name: '', designation: '', signature: '' })),
    trainerSign: '', evalDoneBy: '', evalDate: ''
  }));
  const { isPreview, setIsPreview, blankPrintMode, savedNotice, headerMeta, setHeaderMeta, data, setData, save, triggerPrint } = s;

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <PrintStyles />
      <FormToolbar
        formKey="nabl_6_2_f_11" isPreview={isPreview} setIsPreview={setIsPreview}
        onAddRow={() => setData((p) => ({ ...p, rows: [...p.rows, { srNo: `${p.rows.length + 1}.`, name: '', designation: '', signature: '' }] }))}
        onSave={() => save(`Training Record — ${data.subject || new Date().toLocaleDateString()}`)}
        onReset={() => window.confirm('Reset?') && setData((p) => ({ ...p, rows: Array.from({ length: 10 }, (_, i) => ({ srNo: `${i + 1}.`, name: '', designation: '', signature: '' })) }))}
        onPdf={() => triggerPrint('Training_Record_6.2_F-11')}
        onBlank={() => triggerPrint('Blank_Training_Record_6.2_F-11', true)}
        onPrint={() => triggerPrint(document.title)}
        savedNotice={savedNotice}
      />
      <div className="f62m-print">
        <div className="f62m-sheet" style={sheetStyle}>
          <div>
            <DocHeader headerMeta={headerMeta} setHeaderMeta={setHeaderMeta} isPreview={isPreview} blankPrintMode={blankPrintMode} />
            <div style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.98rem', marginBottom: '6px' }}>TRAINING RECORD</div>
            <div style={{ textAlign: 'right', fontSize: '0.76rem', fontWeight: 'bold', marginBottom: '8px', display: 'flex', justifyContent: 'flex-end', gap: '6px' }}>
              <span>DATE OF TRAINING:</span>
              <div style={{ width: '115px' }}><DateCellInput value={data.trainingDate} onChange={(v) => setData((p) => ({ ...p, trainingDate: v }))} isPreview={isPreview} blankPrintMode={blankPrintMode} fontSize="0.74rem" /></div>
            </div>
            <div style={{ fontSize: '0.8rem', lineHeight: 1.7, marginBottom: '12px' }}>
              {[
                ['Subject of training', 'subject'],
                ['Purpose of training', 'purpose'],
                ['Training Need Identified By', 'identifiedBy'],
                ['Training Imparted by', 'impartedBy'],
                ['Mode of Training', 'mode']
              ].map(([lbl, key]) => (
                <div key={key} style={{ display: 'flex', gap: '8px' }}><strong style={{ width: '210px' }}>{lbl}</strong><span>:</span><div style={{ flex: 1 }}><AutoWrapCell value={blankPrintMode ? '' : data[key]} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.8rem" onChange={(v) => setData((p) => ({ ...p, [key]: v }))} /></div></div>
              ))}
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555', tableLayout: 'fixed', fontSize: '0.75rem' }}>
              <colgroup><col style={{ width: '9%' }} /><col style={{ width: '37%' }} /><col style={{ width: '28%' }} /><col style={{ width: '26%' }} /></colgroup>
              <thead>
                <tr style={{ backgroundColor: '#e2e8f0', fontWeight: 'bold', textAlign: 'center' }}>
                  <th style={{ border: '1px solid #555', padding: '4px 2px' }}>Sr. No.</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>NAME</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>DESIGNATION</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>SIGNATURE</th>
                </tr>
              </thead>
              <tbody>
                {data.rows.map((r, idx) => (
                  <tr key={idx} style={{ height: '24px' }}>
                    <td style={{ border: '1px solid #555', textAlign: 'center', padding: '2px' }}>{r.srNo}</td>
                    {['name', 'designation', 'signature'].map((f) => (
                      <td key={f} style={{ border: '1px solid #555', padding: '2px 4px', textAlign: 'center' }}>
                        <AutoWrapCell value={blankPrintMode ? '' : r[f]} isPreview={isPreview || blankPrintMode} fontSize="0.75rem" onChange={(v) => setData((p) => ({ ...p, rows: p.rows.map((x, i) => (i === idx ? { ...x, [f]: v } : x)) }))} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ fontSize: '0.8rem', marginTop: '24px', lineHeight: 1.8 }}>
              <div><strong>Signature of Trainer</strong></div>
              <div style={{ width: '220px', borderBottom: '1px dashed #555', marginBottom: '10px' }}><AutoWrapCell value={blankPrintMode ? '' : data.trainerSign} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.8rem" onChange={(v) => setData((p) => ({ ...p, trainerSign: v }))} /></div>
              <div style={{ display: 'flex', gap: '8px' }}><strong style={{ width: '130px' }}>Evaluation Done By</strong><span>:</span><div style={{ width: '200px' }}><AutoWrapCell value={blankPrintMode ? '' : data.evalDoneBy} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.8rem" onChange={(v) => setData((p) => ({ ...p, evalDoneBy: v }))} /></div></div>
              <div style={{ display: 'flex', gap: '8px' }}><strong style={{ width: '130px' }}>Date</strong><span>:</span><div style={{ width: '130px' }}><DateCellInput value={data.evalDate} onChange={(v) => setData((p) => ({ ...p, evalDate: v }))} isPreview={isPreview} blankPrintMode={blankPrintMode} fontSize="0.78rem" /></div></div>
              <div style={{ textAlign: 'right', fontWeight: 'bold', marginTop: '14px' }}>Quality Manager<br />(Signature)</div>
            </div>
          </div>
          <DocFooter docNo="JLT/ 6.2 F-11" formatNo="6.2 F-11" formatName="Training Record" page={1} totalPages={1} />
        </div>
      </div>
    </div>
  );
};

/* ==================== 6.2 F-13: TRAINING EFFECTIVENESS EVALUATION FORM ==================== */
export const TrainingEffectiveness62F13 = () => {
  const s = useNabl62State('nabl_6_2_f_13', { amendmentNo: '00', amendmentDate: '--', issueNo: '01', issueDate: '', formatNo: '6.2 F-13' }, () => ({
    empName: '', program: '', trainer: '', trainingDate: '',
    ratings: [
      { srNo: '1.', param: 'Improvement in knowledge', score: '' },
      { srNo: '2.', param: 'Improvement in skills', score: '' },
      { srNo: '3.', param: 'Timely delivery and speed', score: '' },
      { srNo: '4.', param: 'Initiative', score: '' },
      { srNo: '5.', param: 'Error and Rework', score: '' },
      { srNo: '6.', param: 'Quality output', score: '' }
    ],
    effectiveness: '', comments: '', furtherTraining: '', furtherSpecify: '',
    evalRows: [
      { srNo: '1.', particulars: 'Results\n(Post-Examination)', excellent: '', good: '', needsImp: '', unacceptable: '' },
      { srNo: '2.', particulars: 'Verbal Interaction\n(Reaction, Behaviour, etc.)', excellent: '', good: '', needsImp: '', unacceptable: '' },
      { srNo: '3.', particulars: 'Feedback & Questions', excellent: '', good: '', needsImp: '', unacceptable: '' }
    ]
  }));
  const { isPreview, setIsPreview, blankPrintMode, savedNotice, headerMeta, setHeaderMeta, data, setData, save, triggerPrint } = s;
  const totalRating = data.ratings.reduce((acc, r) => acc + (parseFloat(r.score) || 0), 0);

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <PrintStyles />
      <FormToolbar
        formKey="nabl_6_2_f_13" isPreview={isPreview} setIsPreview={setIsPreview}
        onSave={() => save(`Training Effectiveness — ${data.empName || new Date().toLocaleDateString()}`)}
        onReset={() => window.confirm('Reset?') && setData((p) => ({ ...p, ratings: p.ratings.map((r) => ({ ...r, score: '' })), comments: '' }))}
        onPdf={() => triggerPrint('Training_Effectiveness_6.2_F-13')}
        onBlank={() => triggerPrint('Blank_Training_Effectiveness_6.2_F-13', true)}
        onPrint={() => triggerPrint(document.title)}
        savedNotice={savedNotice}
      />
      <div className="f62m-print">
        <div className="f62m-sheet" style={sheetStyle}>
          <div>
            <DocHeader headerMeta={headerMeta} setHeaderMeta={setHeaderMeta} isPreview={isPreview} blankPrintMode={blankPrintMode} />
            <div style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.96rem', marginBottom: '10px' }}>TRAINING EFFECTIVENESS EVALUATION FORM</div>
            <div style={{ fontSize: '0.78rem', lineHeight: 1.65, marginBottom: '10px' }}>
              <div style={{ display: 'flex', gap: '8px' }}><strong style={{ width: '175px' }}>Employee Name</strong><span>:</span><div style={{ flex: 1 }}><AutoWrapCell value={blankPrintMode ? '' : data.empName} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.78rem" onChange={(v) => setData((p) => ({ ...p, empName: v }))} /></div></div>
              <div style={{ display: 'flex', gap: '8px' }}><strong style={{ width: '175px' }}>Name of the Training Programme</strong><span>:</span><div style={{ flex: 1 }}><AutoWrapCell value={blankPrintMode ? '' : data.program} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.78rem" onChange={(v) => setData((p) => ({ ...p, program: v }))} /></div></div>
              <div style={{ display: 'flex', gap: '8px' }}><strong style={{ width: '175px' }}>Trainer</strong><span>:</span><div style={{ flex: 1 }}><AutoWrapCell value={blankPrintMode ? '' : data.trainer} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.78rem" onChange={(v) => setData((p) => ({ ...p, trainer: v }))} /></div></div>
              <div style={{ display: 'flex', gap: '8px' }}><strong style={{ width: '175px' }}>Training Date</strong><span>:</span><div style={{ width: '130px' }}><DateCellInput value={data.trainingDate} onChange={(v) => setData((p) => ({ ...p, trainingDate: v }))} isPreview={isPreview} blankPrintMode={blankPrintMode} fontSize="0.76rem" /></div></div>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555', fontSize: '0.75rem', marginBottom: '12px' }}>
              <thead>
                <tr style={{ backgroundColor: '#cbd5e1', fontWeight: 'bold', textAlign: 'center' }}>
                  <th style={{ border: '1px solid #555', padding: '3px', width: '10%' }}>Sr. No.</th>
                  <th style={{ border: '1px solid #555', padding: '3px', width: '45%' }}>Parameters</th>
                  <th style={{ border: '1px solid #555', padding: '3px', width: '45%' }}>Effectiveness Rating on 1 – 10 Scale</th>
                </tr>
              </thead>
              <tbody>
                {data.ratings.map((r, idx) => (
                  <tr key={idx}>
                    <td style={{ border: '1px solid #555', textAlign: 'center', padding: '3px' }}>{r.srNo}</td>
                    <td style={{ border: '1px solid #555', padding: '3px 6px' }}>{r.param}</td>
                    <td style={{ border: '1px solid #555', padding: '3px', textAlign: 'center' }}>
                      <AutoWrapCell value={blankPrintMode ? '' : r.score} isPreview={isPreview || blankPrintMode} fontSize="0.75rem" onChange={(v) => setData((p) => ({ ...p, ratings: p.ratings.map((x, i) => (i === idx ? { ...x, score: v } : x)) }))} />
                    </td>
                  </tr>
                ))}
                <tr><td colSpan={2} style={{ border: '1px solid #555', textAlign: 'center', fontWeight: 'bold', padding: '3px' }}>Total Rating</td><td style={{ border: '1px solid #555', textAlign: 'center', fontWeight: 'bold' }}>{blankPrintMode ? '' : totalRating}</td></tr>
                <tr><td colSpan={2} style={{ border: '1px solid #555', textAlign: 'center', fontWeight: 'bold', padding: '3px' }}>Training Effectiveness Index Rate</td><td style={{ border: '1px solid #555', textAlign: 'center', fontWeight: 'bold' }}>{blankPrintMode ? '' : (totalRating / 6).toFixed(2)}</td></tr>
              </tbody>
            </table>

            {/* Second Table: Particulars / Excellent / Good / Needs Improvement / Unacceptable */}
            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555', tableLayout: 'fixed', fontSize: '0.72rem', marginBottom: '10px' }}>
              <colgroup><col style={{ width: '7%' }} /><col style={{ width: '27%' }} /><col style={{ width: '13%' }} /><col style={{ width: '11%' }} /><col style={{ width: '25%' }} /><col style={{ width: '17%' }} /></colgroup>
              <thead>
                <tr style={{ backgroundColor: '#cbd5e1', fontWeight: 'bold', textAlign: 'center' }}>
                  <th style={{ border: '1px solid #555', padding: '3px 2px' }}>Sr. No.</th>
                  <th style={{ border: '1px solid #555', padding: '3px' }}>Particulars</th>
                  <th style={{ border: '1px solid #555', padding: '3px' }}>Excellent</th>
                  <th style={{ border: '1px solid #555', padding: '3px' }}>Good</th>
                  <th style={{ border: '1px solid #555', padding: '3px' }}>Needs Improvement/<br />Re-training required</th>
                  <th style={{ border: '1px solid #555', padding: '3px' }}>Unacceptable</th>
                </tr>
              </thead>
              <tbody>
                {(data.evalRows || []).map((r, idx) => (
                  <tr key={idx}>
                    <td style={{ border: '1px solid #555', textAlign: 'center', padding: '3px' }}>{r.srNo}</td>
                    <td style={{ border: '1px solid #555', textAlign: 'center', padding: '3px 4px', whiteSpace: 'pre-line' }}>{r.particulars}</td>
                    {['excellent', 'good', 'needsImp', 'unacceptable'].map((f) => (
                      <td key={f} style={{ border: '1px solid #555', textAlign: 'center', padding: '2px' }}>
                        <AutoWrapCell value={blankPrintMode ? '' : r[f]} isPreview={isPreview || blankPrintMode} fontSize="0.72rem" onChange={(v) => setData((p) => ({ ...p, evalRows: (p.evalRows || []).map((x, i) => (i === idx ? { ...x, [f]: v } : x)) }))} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ fontSize: '0.76rem', lineHeight: 1.5 }}>
              <div style={{ display: 'flex', gap: '24px', marginBottom: '8px' }}>
                <span style={{ minWidth: '155px' }}>Training Effectiveness</span>
                <span>:</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  {['Not Effective', 'Effective', 'Highly Effective', 'Excellent'].map((opt) => {
                    const active = !blankPrintMode && data.effectiveness === opt;
                    return (
                      <div key={opt} onClick={() => !isPreview && setData((p) => ({ ...p, effectiveness: active ? '' : opt }))} style={{ cursor: isPreview ? 'default' : 'pointer', fontWeight: active ? 'bold' : 'normal', textDecoration: active ? 'underline' : 'none', color: active ? '#15803d' : '#000' }}>
                        {active ? `✓ ${opt}` : opt}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div>General Comments if any:</div>
              <div style={{ borderBottom: '1px dashed #555', minHeight: '22px', marginBottom: '8px' }}><AutoWrapCell value={blankPrintMode ? '' : data.comments} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.76rem" onChange={(v) => setData((p) => ({ ...p, comments: v }))} /></div>
              <div>Is Further Training required on the Subject?</div>
              <div style={{ display: 'flex', gap: '40px', marginBottom: '4px' }}>
                {['Yes', 'No'].map((opt) => {
                  const active = !blankPrintMode && data.furtherTraining === opt;
                  return (
                    <span key={opt} onClick={() => !isPreview && setData((p) => ({ ...p, furtherTraining: active ? '' : opt }))} style={{ cursor: isPreview ? 'default' : 'pointer', fontWeight: active ? 'bold' : 'normal', textDecoration: active ? 'underline' : 'none', color: active ? '#15803d' : '#000' }}>
                      {active ? `✓ ${opt}` : opt}
                    </span>
                  );
                })}
              </div>
              <div>If yes specify the area or competencies need to be addressed:</div>
              <div style={{ borderBottom: '1px dashed #555', minHeight: '22px' }}><AutoWrapCell value={blankPrintMode ? '' : data.furtherSpecify} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.76rem" onChange={(v) => setData((p) => ({ ...p, furtherSpecify: v }))} /></div>
              <div style={{ textAlign: 'right', fontWeight: 'bold', marginTop: '24px' }}>Approved By</div>
            </div>
          </div>
          <DocFooter docNo="JLT/ 6.2 F-13" formatNo="6.2 F-13" formatName="Training Effectiveness Evaluation Form" page={1} totalPages={1} />
        </div>
      </div>
    </div>
  );
};

/* ==================== 6.2 F-14: TRAINING FEEDBACK FORM ==================== */
export const TrainingFeedback62F14 = () => {
  const s = useNabl62State('nabl_6_2_f_14', { amendmentNo: '00', amendmentDate: '--', issueNo: '01', issueDate: '', formatNo: '6.2 F-14' }, () => ({
    empName: '', designation: '', program: '', trainer: '', trainingDate: '',
    scores: [null, null, null, null], suggestions: ''
  }));
  const { isPreview, setIsPreview, blankPrintMode, savedNotice, headerMeta, setHeaderMeta, data, setData, save, triggerPrint } = s;

  const questions = [
    '1. Were you able to understand the training objective effectively?',
    '2. Are you satisfied with training material?',
    '3. Were the contents useful?',
    '4. How did you find the presentation / demonstration skill of the trainer?'
  ];

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <PrintStyles />
      <FormToolbar
        formKey="nabl_6_2_f_14" isPreview={isPreview} setIsPreview={setIsPreview}
        onSave={() => save(`Training Feedback — ${data.empName || new Date().toLocaleDateString()}`)}
        onReset={() => window.confirm('Reset?') && setData((p) => ({ ...p, scores: [null, null, null, null], suggestions: '' }))}
        onPdf={() => triggerPrint('Training_Feedback_6.2_F-14')}
        onBlank={() => triggerPrint('Blank_Training_Feedback_6.2_F-14', true)}
        onPrint={() => triggerPrint(document.title)}
        savedNotice={savedNotice}
      />
      <div className="f62m-print">
        <div className="f62m-sheet" style={sheetStyle}>
          <div>
            <DocHeader headerMeta={headerMeta} setHeaderMeta={setHeaderMeta} isPreview={isPreview} blankPrintMode={blankPrintMode} />
            <div style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.98rem', marginBottom: '10px' }}>TRAINING FEEDBACK FORM</div>
            <div style={{ fontSize: '0.8rem', lineHeight: 1.7, marginBottom: '14px' }}>
              <div style={{ display: 'flex', gap: '8px' }}><strong style={{ width: '190px' }}>Employee Name:</strong><div style={{ flex: 1 }}><AutoWrapCell value={blankPrintMode ? '' : data.empName} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.8rem" onChange={(v) => setData((p) => ({ ...p, empName: v }))} /></div></div>
              <div style={{ display: 'flex', gap: '8px' }}><strong style={{ width: '190px' }}>Designation:</strong><div style={{ flex: 1 }}><AutoWrapCell value={blankPrintMode ? '' : data.designation} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.8rem" onChange={(v) => setData((p) => ({ ...p, designation: v }))} /></div></div>
              <div style={{ display: 'flex', gap: '8px' }}><strong style={{ width: '190px' }}>Name of the Training Program:</strong><div style={{ flex: 1 }}><AutoWrapCell value={blankPrintMode ? '' : data.program} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.8rem" onChange={(v) => setData((p) => ({ ...p, program: v }))} /></div></div>
              <div style={{ display: 'flex', gap: '8px' }}><strong style={{ width: '190px' }}>Trainer:</strong><div style={{ flex: 1 }}><AutoWrapCell value={blankPrintMode ? '' : data.trainer} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.8rem" onChange={(v) => setData((p) => ({ ...p, trainer: v }))} /></div></div>
              <div style={{ display: 'flex', gap: '8px' }}><strong style={{ width: '190px' }}>Training Date:</strong><div style={{ width: '130px' }}><DateCellInput value={data.trainingDate} onChange={(v) => setData((p) => ({ ...p, trainingDate: v }))} isPreview={isPreview} blankPrintMode={blankPrintMode} fontSize="0.78rem" /></div></div>
            </div>
            <div style={{ fontSize: '0.82rem', marginBottom: '12px' }}>
              <div style={{ fontWeight: 'bold', textDecoration: 'underline' }}>Please Tick Any One Box in each section</div>
              <div>(Higher Number indicate the higher Grade and lower number indicate lower grade)</div>
            </div>
            {questions.map((q, qIdx) => (
              <div key={qIdx} style={{ marginBottom: '14px', fontSize: '0.82rem' }}>
                <div style={{ marginBottom: '6px' }}>{q}</div>
                <div style={{ display: 'inline-flex', border: '1px solid #000', marginLeft: '14px' }}>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => {
                    const active = !blankPrintMode && data.scores[qIdx] === n;
                    return (
                      <div
                        key={n}
                        onClick={() => !isPreview && setData((p) => ({ ...p, scores: p.scores.map((sVal, i) => (i === qIdx ? (sVal === n ? null : n) : sVal)) }))}
                        style={{
                          width: '26px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          borderRight: n < 10 ? '1px solid #000' : 'none', cursor: isPreview ? 'default' : 'pointer',
                          backgroundColor: active ? '#16a34a' : 'transparent', color: active ? '#fff' : '#000', fontWeight: active ? 'bold' : 'normal'
                        }}
                      >
                        {n}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
            <div style={{ fontSize: '0.82rem', marginTop: '18px' }}>
              <div>Any suggestions / remarks:</div>
              <div style={{ borderBottom: '1px dashed #555', minHeight: '28px', marginTop: '6px' }}><AutoWrapCell value={blankPrintMode ? '' : data.suggestions} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.82rem" onChange={(v) => setData((p) => ({ ...p, suggestions: v }))} /></div>
              <div style={{ textAlign: 'right', fontWeight: 'bold', marginTop: '56px' }}>Authorized Signature</div>
            </div>
          </div>
          <DocFooter docNo="JLT/ 6.2 F-14" formatNo="6.2 F-14" formatName="Training Feedback Form" page={1} totalPages={1} />
        </div>
      </div>
    </div>
  );
};

/* ==================== 6.2 F-16: AUTHORIZATION RECORD (3 PAGES) ==================== */
const F16_LAB_AUTH = 'Mr. Ankit M Rathod, Mr. Vaibhav N Kogje\nMr. Kapil Mandli, Ms. Riddhi Ambasana\nMs. Krishna Raval, Ms. Mohini Bisen';
const F16_FIELD_AUTH = 'Mr. Prashant Vaidya, Mr. Nikul Maliya';

const F16_STAFF_ROWS = [
  { srNo: '1.', name: 'Mr. Purvinkumar M Raiyani', designation: 'Managing Director & Quality Manager', qualification: 'B.E Biotechnology', jobNature: 'Over all Supervision of all Management activities' },
  { srNo: '2.', name: 'Mr. Ankit M Rathod', designation: 'Technical Manager', qualification: 'B.E Biotechnology', jobNature: 'Over all Supervision of all Technical activities' },
  { srNo: '3.', name: 'Mr. Vaibhav N Kogje', designation: 'Deputy Technical Manager', qualification: 'B.E Biotechnology\nM.S Nanotechnology', jobNature: 'Analysis of Soil' },
  { srNo: '4.', name: 'Mr. Kapil Mandli', designation: 'Sr. Chemist', qualification: 'B.Sc. Chemistry\nM.Sc. Organic Chemistry', jobNature: 'Analysis of Ambient Air' },
  { srNo: '5.', name: 'Ms. Riddhi Ambasana', designation: 'Sr. Chemist', qualification: 'B.Sc. Biochemistry\nM.Sc. Biochemistry', jobNature: 'Analysis of Water & Waste water & Soil' },
  { srNo: '6.', name: 'Ms. Krishna Raval', designation: 'Chemist', qualification: 'B.Sc. Biochemistry\nM.Sc. Biochemistry', jobNature: 'Analysis of Water & Waste water & Soil' },
  { srNo: '7.', name: 'Ms. Mohini Bisen', designation: 'Chemist', qualification: 'B.Sc. Chemistry\nM.Sc. Chemistry', jobNature: 'Analysis of Water & Waste water & Soil' },
  { srNo: '8.', name: 'Mr. Prashant Vaidya', designation: 'Senior Field Chemist', qualification: 'B.E Chemical', jobNature: 'Sampling of Ambient air, Water & Waste water,\nStack Emission Air' },
  { srNo: '9.', name: 'Mr. Nikul Maliya', designation: 'Field Chemist', qualification: 'B.E Environment', jobNature: 'Sampling of Ambient air, Water & Waste water,\nStack Emission Air' },
  { srNo: '10.', name: 'Mr. Kishan Rathod', designation: 'In Charge Customer Support', qualification: 'B.E. Mechanical', jobNature: 'Customer Interaction' },
  { srNo: '11.', name: 'Mr. Kalpesh Kotadiya', designation: 'Lab Maintenance & Peon', qualification: 'S.S.C', jobNature: 'Helping hand in laboratory & Sampling' },
  { srNo: '12.', name: 'Mr. Badal Khendera', designation: 'Lab Maintenance & Peon', qualification: 'H.S.C', jobNature: 'Helping hand in laboratory & Sampling' }
];

const F16_INST_ROWS = [
  { srNo: '1.', instrument: 'pH Meter', code: 'JLT/06/17/13', auth: F16_LAB_AUTH },
  { srNo: '2.', instrument: 'Conductivity Meter', code: 'JLT/06/17/12', auth: F16_LAB_AUTH },
  { srNo: '3.', instrument: 'Turbidity Meter', code: 'JLT/06/17/10', auth: F16_LAB_AUTH },
  { srNo: '4.', instrument: 'Flame Photometer', code: 'JLT/08/16/05', auth: F16_LAB_AUTH },
  { srNo: '5.', instrument: 'Spectrophotometer', code: 'JLT/05/17/08', auth: F16_LAB_AUTH },
  { srNo: '6.', instrument: 'Water Bath', code: 'JLT/06/17/09', auth: F16_LAB_AUTH },
  { srNo: '7.', instrument: 'Digital Weighing Balance (0-200g)', code: 'JLT/04/17/06', auth: F16_LAB_AUTH },
  { srNo: '8.', instrument: 'Digital Weighing Balance (0-220g)', code: 'JLT/06/17/21', auth: F16_LAB_AUTH },
  { srNo: '9.', instrument: 'Digital Weighing Balance (0-30000 g)', code: 'JLT/01/19/45', auth: F16_LAB_AUTH },
  { srNo: '10.', instrument: 'Hot Air Oven', code: 'JLT/06/17/15', auth: F16_LAB_AUTH },
  { srNo: '11.', instrument: 'COD Digester', code: 'JLT/06/17/19', auth: F16_LAB_AUTH },
  { srNo: '12.', instrument: 'BOD Incubator', code: 'JLT/06/17/20', auth: F16_LAB_AUTH },
  { srNo: '13.', instrument: 'Muffle Furnace', code: 'JLT/06/17/14', auth: F16_LAB_AUTH },
  { srNo: '14.', instrument: 'Heating Mantle 1000 mL', code: '', auth: F16_LAB_AUTH },
  { srNo: '15.', instrument: 'Hot Plate', code: '', auth: F16_LAB_AUTH },
  { srNo: '16.', instrument: 'Magnetic Stirrer with Hot Plate', code: '', auth: F16_LAB_AUTH },
  { srNo: '17.', instrument: 'Thermo Hygrometer', code: 'JLT/12/18/44-1', auth: F16_LAB_AUTH },
  { srNo: '18.', instrument: 'Thermo Hygrometer', code: 'JLT/12/18/44-2', auth: F16_LAB_AUTH },
  { srNo: '19.', instrument: 'Thermocouple with Indicator', code: '', auth: F16_LAB_AUTH },
  { srNo: '20.', instrument: 'Thermocouple with Indicator', code: 'JLT/06/17/23-1', auth: F16_LAB_AUTH },
  { srNo: '21.', instrument: 'Liquid in Glass Thermometer', code: 'JLT/06/17/34-1', auth: F16_LAB_AUTH },
  { srNo: '22.', instrument: 'Liquid in Glass Thermometer', code: 'JLT/06/17/34-2', auth: F16_LAB_AUTH },
  { srNo: '23.', instrument: 'Weight Box', code: '', auth: F16_LAB_AUTH },
  { srNo: '24.', instrument: 'Sound Level Meter', code: 'JLT/06/17/11', auth: F16_FIELD_AUTH },
  { srNo: '25.', instrument: 'Combo Sampler Gaseous Assembly', code: 'JLT/06/17/24', auth: F16_FIELD_AUTH },
  { srNo: '26.', instrument: 'Combo Sampler Time Totalizer', code: 'JLT/06/17/24', auth: F16_FIELD_AUTH },
  { srNo: '27.', instrument: 'Combo Sampler Dry Gas Meter PM2.5 Sampler', code: 'JLT/06/17/24', auth: F16_FIELD_AUTH },
  { srNo: '28.', instrument: 'Stack Sampler Digital Manometer', code: 'JLT/06/17/23-1', auth: F16_FIELD_AUTH },
  { srNo: '29.', instrument: 'Respirable Dust Sampler', code: 'JLT/04/19/01', auth: F16_FIELD_AUTH },
  { srNo: '30.', instrument: 'Digital Stopwatch', code: 'JLT/02/19/46', auth: F16_FIELD_AUTH },
  { srNo: '31.', instrument: 'Digital Altimeter', code: 'JLT/12/18/41', auth: F16_FIELD_AUTH },
  { srNo: '32.', instrument: 'Sieve 0.5', code: 'TS-01', auth: F16_LAB_AUTH },
  { srNo: '33.', instrument: 'Sieve 1 mm', code: 'TS-03', auth: F16_LAB_AUTH },
  { srNo: '34.', instrument: 'Sieve 2 mm', code: 'TS-02', auth: F16_LAB_AUTH }
];

export const AuthorizationRecord62F16 = () => {
  const s = useNabl62State('nabl_6_2_f_16', { amendmentNo: '00', amendmentDate: '--', issueNo: '01', issueDate: '', formatNo: '6.2 F-16' }, () => ({
    date: '',
    staffRows: F16_STAFF_ROWS.map((r) => ({ ...r })),
    instRows: F16_INST_ROWS.map((r) => ({ ...r }))
  }));
  const { isPreview, setIsPreview, blankPrintMode, savedNotice, headerMeta, setHeaderMeta, data, setData, save, triggerPrint } = s;

  const instPage1 = (data.instRows || []).slice(0, 15);
  const instPage2 = (data.instRows || []).slice(15);

  const renderInstTable = (rowsSlice, startIdx) => (
    <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555', tableLayout: 'fixed', fontSize: '0.68rem' }}>
      <colgroup><col style={{ width: '6%' }} /><col style={{ width: '25%' }} /><col style={{ width: '18%' }} /><col style={{ width: '51%' }} /></colgroup>
      <thead>
        <tr style={{ backgroundColor: '#e2e8f0', fontWeight: 'bold', textAlign: 'center' }}>
          <th style={{ border: '1px solid #555', padding: '3px 2px' }}>Sr. No.</th>
          <th style={{ border: '1px solid #555', padding: '3px' }}>Name of Instrument</th>
          <th style={{ border: '1px solid #555', padding: '3px' }}>Instruments code</th>
          <th style={{ border: '1px solid #555', padding: '3px' }}>Authorization</th>
        </tr>
      </thead>
      <tbody>
        {rowsSlice.map((r, rIdx) => {
          const gIdx = startIdx + rIdx;
          return (
            <tr key={gIdx}>
              <td style={{ border: '1px solid #555', textAlign: 'center', padding: '2px' }}>{r.srNo}</td>
              {['instrument', 'code', 'auth'].map((f) => (
                <td key={f} style={{ border: '1px solid #555', padding: '2px 3px', textAlign: 'center' }}>
                  <AutoWrapCell value={blankPrintMode ? '' : r[f]} isPreview={isPreview || blankPrintMode} fontSize="0.66rem" onChange={(v) => setData((p) => ({ ...p, instRows: p.instRows.map((x, i) => (i === gIdx ? { ...x, [f]: v } : x)) }))} />
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <PrintStyles />
      <FormToolbar
        formKey="nabl_6_2_f_16" isPreview={isPreview} setIsPreview={setIsPreview}
        onAddRow={() => setData((p) => ({ ...p, instRows: [...p.instRows, { srNo: `${p.instRows.length + 1}.`, instrument: '', code: '', auth: '' }] }))}
        onSave={() => save(`Authorization Record — ${data.date || new Date().toLocaleDateString()}`)}
        onReset={() => window.confirm('Reset?') && setData({ date: '', staffRows: F16_STAFF_ROWS.map((r) => ({ ...r })), instRows: F16_INST_ROWS.map((r) => ({ ...r })) })}
        onPdf={() => triggerPrint('Authorization_Record_6.2_F-16')}
        onBlank={() => triggerPrint('Blank_Authorization_Record_6.2_F-16', true)}
        onPrint={() => triggerPrint(document.title)}
        savedNotice={savedNotice}
      />
      <div className="f62m-print">
        {/* Page 1: Staff Authorization */}
        <div className="f62m-sheet" style={sheetStyle}>
          <div>
            <DocHeader headerMeta={headerMeta} setHeaderMeta={setHeaderMeta} isPreview={isPreview} blankPrintMode={blankPrintMode} />
            <div style={{ borderTop: '1px solid #555', marginBottom: '8px' }} />
            <div style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.96rem', marginBottom: '10px' }}>AUTHORIZATION OF ALL STAFF CARING OUT THE FIELD</div>
            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555', tableLayout: 'fixed', fontSize: '0.7rem' }}>
              <colgroup><col style={{ width: '6%' }} /><col style={{ width: '21%' }} /><col style={{ width: '19%' }} /><col style={{ width: '20%' }} /><col style={{ width: '34%' }} /></colgroup>
              <thead>
                <tr style={{ backgroundColor: '#e2e8f0', fontWeight: 'bold', textAlign: 'center' }}>
                  <th style={{ border: '1px solid #555', padding: '4px 2px' }}>Sr. No.</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>Name</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>Designation</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>Qualification</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>Job Nature</th>
                </tr>
              </thead>
              <tbody>
                {(data.staffRows || []).map((r, idx) => (
                  <tr key={idx}>
                    <td style={{ border: '1px solid #555', textAlign: 'center', padding: '2px' }}>{r.srNo}</td>
                    {['name', 'designation', 'qualification', 'jobNature'].map((f) => (
                      <td key={f} style={{ border: '1px solid #555', padding: '2px 3px', textAlign: 'center' }}>
                        <AutoWrapCell value={blankPrintMode ? '' : r[f]} isPreview={isPreview || blankPrintMode} fontSize="0.69rem" onChange={(v) => setData((p) => ({ ...p, staffRows: p.staffRows.map((x, i) => (i === idx ? { ...x, [f]: v } : x)) }))} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ textAlign: 'right', fontWeight: 'bold', fontSize: '0.82rem', marginTop: '36px' }}>Approved By<br />(Quality Manager)</div>
          </div>
          <DocFooter docNo="JLT/6.2 F-16" formatNo="6.2 F-16" formatName="Authorization Record" page={1} totalPages={3} />
        </div>

        {/* Page 2: Instruments 1-15 */}
        <div className="f62m-sheet" style={sheetStyle}>
          <div>
            <DocHeader headerMeta={headerMeta} setHeaderMeta={setHeaderMeta} isPreview={isPreview} blankPrintMode={blankPrintMode} />
            <div style={{ borderTop: '1px solid #555', marginBottom: '6px' }} />
            <div style={{ textAlign: 'right', fontSize: '0.78rem', fontWeight: 'bold', marginBottom: '4px', display: 'flex', justifyContent: 'flex-end', gap: '6px' }}>
              <span>Date:</span><div style={{ width: '115px' }}><DateCellInput value={data.date} onChange={(v) => setData((p) => ({ ...p, date: v }))} isPreview={isPreview} blankPrintMode={blankPrintMode} fontSize="0.76rem" /></div>
            </div>
            <div style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.96rem', marginBottom: '8px' }}>AUTHORIZATION FOR INSTRUMENT</div>
            {renderInstTable(instPage1, 0)}
          </div>
          <DocFooter docNo="JLT/6.2 F-16" formatNo="6.2 F-16" formatName="Authorization Record" page={2} totalPages={3} />
        </div>

        {/* Page 3: Instruments 16-34 */}
        <div className="f62m-sheet" style={sheetStyle}>
          <div>
            <DocHeader headerMeta={headerMeta} setHeaderMeta={setHeaderMeta} isPreview={isPreview} blankPrintMode={blankPrintMode} />
            <div style={{ borderTop: '1px solid #555', marginBottom: '10px' }} />
            {renderInstTable(instPage2, 15)}
            <div style={{ textAlign: 'right', fontWeight: 'bold', fontSize: '0.82rem', marginTop: '24px' }}>Approved By<br />Quality Manager</div>
          </div>
          <DocFooter docNo="JLT/6.2 F-16" formatNo="6.2 F-16" formatName="Authorization Record" page={3} totalPages={3} />
        </div>
      </div>
    </div>
  );
};

/* ==================== 6.2 F-17: INDIVIDUAL TRAINING RECORD ==================== */
export const IndividualTraining62F17 = () => {
  const s = useNabl62State('nabl_6_2_f_17', { amendmentNo: '00', amendmentDate: '--', issueNo: '01', issueDate: '', formatNo: '6.2 F-17' }, () => ({
    name: '', designation: '', joiningDate: '',
    rows: Array.from({ length: 12 }, (_, i) => ({ srNo: `${i + 1}.`, date: '', subject: '', trainer: '' }))
  }));
  const { isPreview, setIsPreview, blankPrintMode, savedNotice, headerMeta, setHeaderMeta, data, setData, save, triggerPrint } = s;

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <PrintStyles />
      <FormToolbar
        formKey="nabl_6_2_f_17" isPreview={isPreview} setIsPreview={setIsPreview}
        onAddRow={() => setData((p) => ({ ...p, rows: [...p.rows, { srNo: `${p.rows.length + 1}.`, date: '', subject: '', trainer: '' }] }))}
        onSave={() => save(`Individual Training — ${data.name || new Date().toLocaleDateString()}`)}
        onReset={() => window.confirm('Reset?') && setData((p) => ({ ...p, rows: Array.from({ length: 12 }, (_, i) => ({ srNo: `${i + 1}.`, date: '', subject: '', trainer: '' })) }))}
        onPdf={() => triggerPrint('Individual_Training_6.2_F-17')}
        onBlank={() => triggerPrint('Blank_Individual_Training_6.2_F-17', true)}
        onPrint={() => triggerPrint(document.title)}
        savedNotice={savedNotice}
      />
      <div className="f62m-print">
        <div className="f62m-sheet" style={sheetStyle}>
          <div>
            <DocHeader headerMeta={headerMeta} setHeaderMeta={setHeaderMeta} isPreview={isPreview} blankPrintMode={blankPrintMode} />
            <div style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.98rem', marginBottom: '12px' }}>INDIVIDUAL TRAINING RECORD</div>
            <div style={{ fontSize: '0.82rem', lineHeight: 1.8, marginBottom: '14px' }}>
              <div style={{ display: 'flex', gap: '8px' }}><strong style={{ width: '130px' }}>Name</strong><span>:</span><div style={{ flex: 1, borderBottom: '1px solid #000' }}><AutoWrapCell value={blankPrintMode ? '' : data.name} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.82rem" onChange={(v) => setData((p) => ({ ...p, name: v }))} /></div></div>
              <div style={{ display: 'flex', gap: '8px' }}><strong style={{ width: '130px' }}>Designation</strong><span>:</span><div style={{ flex: 1, borderBottom: '1px solid #000' }}><AutoWrapCell value={blankPrintMode ? '' : data.designation} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.82rem" onChange={(v) => setData((p) => ({ ...p, designation: v }))} /></div></div>
              <div style={{ display: 'flex', gap: '8px' }}><strong style={{ width: '130px' }}>Date Of Joining</strong><span>:</span><div style={{ width: '140px', borderBottom: '1px solid #000' }}><DateCellInput value={data.joiningDate} onChange={(v) => setData((p) => ({ ...p, joiningDate: v }))} isPreview={isPreview} blankPrintMode={blankPrintMode} fontSize="0.8rem" /></div></div>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555', tableLayout: 'fixed', fontSize: '0.75rem' }}>
              <colgroup><col style={{ width: '7%' }} /><col style={{ width: '18%' }} /><col style={{ width: '53%' }} /><col style={{ width: '22%' }} /></colgroup>
              <thead>
                <tr style={{ backgroundColor: '#e2e8f0', fontWeight: 'bold', textAlign: 'center' }}>
                  <th style={{ border: '1px solid #555', padding: '4px 2px' }}>Sr.<br />No.</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>DATE OF<br />TRAINING</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>SUBJECT OF TRAINING</th>
                  <th style={{ border: '1px solid #555', padding: '4px' }}>TRAINER</th>
                </tr>
              </thead>
              <tbody>
                {data.rows.map((r, idx) => (
                  <tr key={idx} style={{ height: '24px' }}>
                    <td style={{ border: '1px solid #555', textAlign: 'center', padding: '2px' }}>{r.srNo}</td>
                    <td style={{ border: '1px solid #555', padding: '2px', textAlign: 'center' }}><DateCellInput value={r.date} onChange={(v) => setData((p) => ({ ...p, rows: p.rows.map((x, i) => (i === idx ? { ...x, date: v } : x)) }))} isPreview={isPreview} blankPrintMode={blankPrintMode} fontSize="0.72rem" align="center" /></td>
                    <td style={{ border: '1px solid #555', padding: '2px 4px' }}><AutoWrapCell value={blankPrintMode ? '' : r.subject} isPreview={isPreview || blankPrintMode} align="left" fontSize="0.75rem" onChange={(v) => setData((p) => ({ ...p, rows: p.rows.map((x, i) => (i === idx ? { ...x, subject: v } : x)) }))} /></td>
                    <td style={{ border: '1px solid #555', padding: '2px 4px', textAlign: 'center' }}><AutoWrapCell value={blankPrintMode ? '' : r.trainer} isPreview={isPreview || blankPrintMode} fontSize="0.75rem" onChange={(v) => setData((p) => ({ ...p, rows: p.rows.map((x, i) => (i === idx ? { ...x, trainer: v } : x)) }))} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '48px', padding: '0 40px', fontWeight: 'bold', fontSize: '0.82rem' }}>
              <div style={{ borderTop: '1px solid #000', paddingTop: '4px', width: '130px', textAlign: 'center' }}>Prepared by</div>
              <div style={{ borderTop: '1px solid #000', paddingTop: '4px', width: '130px', textAlign: 'center' }}>Approved by</div>
            </div>
          </div>
          <DocFooter docNo="JLT/ 6.2 F-17" formatNo="6.2 F-17" formatName="Individual Training Record" page={1} totalPages={1} />
        </div>
      </div>
    </div>
  );
};

