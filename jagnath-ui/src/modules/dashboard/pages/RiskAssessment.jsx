import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FaArrowLeft, FaSave, FaPrint, FaDownload, FaEye, FaEdit, FaUndo, FaPlus, FaTrash } from 'react-icons/fa';
import AutoWrapCell from '../components/AutoWrapCell';
import { getSavedRecords, saveFormRecord } from '../services/nablRegistry';

const INITIAL_ROWS = [
  {
    srNo: '1.',
    threats: 'High changes in test schedule or more number of samples received from customers',
    risk: 'Delay in reporting',
    a: '5',
    b: '3',
    magnitude: '15',
    significance: 'Medium',
    controls: 'Planning for the test is done based on first come first served basis. In case of increased work load, the planning is done by completing the time bound tests and remaining tests are carried-out later on. Also based on need test may be completed by doing overtime.',
    target: 'NA',
    actual: 'NA'
  },
  {
    srNo: '2.',
    threats: 'Use of subcontracted personnel in the testing or sample receipt activity as well as subcontracting of testing',
    risk: 'Threat to impartiality as well as confidentiality',
    a: '1',
    b: '1',
    magnitude: '1',
    significance: 'Low',
    controls: 'As policy decision, the subcontracted personnel are not used in the laboratory activities as well as subcontracting of testing activities are not done.',
    target: 'NA',
    actual: 'NA'
  },
  {
    srNo: '3.',
    threats: 'Delay in receipt of CRM and consumables and reagents',
    risk: 'Compromise with the result and delay',
    a: '3',
    b: '5',
    magnitude: '15',
    significance: 'Medium',
    controls: 'Advance purchase order is made before the stocks are exhausted for CRM. Adequate stock of reagents and chemicals and consumables are maintained. We had arrangement with other laboratories to get such items on urgent in case of emergency.',
    target: 'NA',
    actual: 'NA'
  },
  {
    srNo: '4.',
    threats: 'Disposal of chemical, Legal, regulatory and liability issues',
    risk: 'Difficult to operate the business',
    a: '3',
    b: '5',
    magnitude: '15',
    significance: 'Medium',
    controls: 'All washed chemical goes to effluent treatment plant after drum is full. Also proper care is taken for disposal of expired chemicals and follow-up of all legal laws. All requirements related to laboratory activities are complied and are complied to all.',
    target: 'NA',
    actual: 'NA'
  },
  {
    srNo: '5.',
    threats: 'Failed to provide required environment condition during testing',
    risk: 'Could not complete the test in timely manner / Non-reliable or inaccuracy in the test results',
    a: '2',
    b: '5',
    magnitude: '10',
    significance: 'Low',
    controls: 'Periodic preventive maintenance of the equipments used in controlling the environment is done to prevent its failure. Alternative test area may be used in the event of failure.',
    target: 'NA',
    actual: 'NA'
  },
  {
    srNo: '6.',
    threats: 'Failed to completed calibration in time',
    risk: 'Delay in reporting',
    a: '1',
    b: '5',
    magnitude: '5',
    significance: 'Low',
    controls: 'Contract is made with the calibration agency, and calibration of all equipments is done on the due date. Also it is planned to have substitute for the identified equipments.',
    target: 'NA',
    actual: 'NA'
  },
  {
    srNo: '7.',
    threats: 'Improper quality of reagents/consumables received from external provider',
    risk: 'Improper accuracy of the test results',
    a: '1',
    b: '5',
    magnitude: '5',
    significance: 'Low',
    controls: 'Qualities of consumables are checked upon receipt to prevent use of improper/inferior quality. Also arrangement with other laboratory to get the consumables within 2 working days in case of emergency.',
    target: 'NA',
    actual: 'NA'
  },
  {
    srNo: '8.',
    threats: 'Selection of improper method during the test/non fulfillment of requirements of standard test methods and technical old scope areas',
    risk: 'Improper accuracy of the test results',
    a: '1',
    b: '5',
    magnitude: '5',
    significance: 'Low',
    controls: 'Methods are selected based on the National/International standards. All employees are trained and advised to follow strictly methods as selected in the organization.',
    target: 'NA',
    actual: 'NA'
  },
  {
    srNo: '9.',
    threats: 'Failure in inter laboratory comparison (ILC) or proficiency testing programme',
    risk: 'Poor competence level',
    a: '1',
    b: '5',
    magnitude: '5',
    significance: 'Low',
    controls: 'In-house quality checks are performed regularly to ensure the accuracy of the test results.',
    target: 'NA',
    actual: 'NA'
  },
  {
    srNo: '10.',
    threats: 'Reporting of improper results',
    risk: 'Increase in dissatisfaction level of customer',
    a: '2',
    b: '5',
    magnitude: '10',
    significance: 'Low',
    controls: 'Test reports are verified before its issue to the customer by authorized person to avoid such things.',
    target: 'NA',
    actual: 'NA'
  },
  {
    srNo: '11.',
    threats: "Employee's competence/dissatisfaction/few test is performed by few person only",
    risk: 'Loss to maintain business integrity',
    a: '1',
    b: '5',
    magnitude: '5',
    significance: 'Low',
    controls: "Employee's competence is maintained by periodic training and motivation programmes. Proper employee wise plan is made to ensure person is available to perform the test. Also Employee development and skill up gradation practices are followed.",
    target: 'NA',
    actual: 'NA'
  },
  {
    srNo: '12.',
    threats: 'Non-involvement of customer in the selection of the test method',
    risk: 'Dis-satisfaction to customer/generation of irrelevant results',
    a: '2',
    b: '4',
    magnitude: '8',
    significance: 'Low',
    controls: 'Test methods are selected based on the customer specifications and are followed. Any change in the test method, will be approved from the customer before processing further.',
    target: 'NA',
    actual: 'NA'
  },
  {
    srNo: '13.',
    threats: 'Commission or favor given to the interested parties or the laboratory engaged in the similar activities',
    risk: 'Threat to impartiality due to commission for referral',
    a: '1',
    b: '5',
    magnitude: '5',
    significance: 'Low',
    controls: 'No commission is given. If such incidence occurred than the impact will be evaluated.',
    target: 'NA',
    actual: 'NA'
  },
  {
    srNo: '14.',
    threats: 'Receipt of gifts etc. from the customer/subcontractor etc.',
    risk: "Threats to the impartiality and confidentiality of customer's information",
    a: '1',
    b: '5',
    magnitude: '5',
    significance: 'Low',
    controls: 'As a policy decision, it is informed all for not to take any gift from the customer/subcontractor etc.',
    target: 'NA',
    actual: 'NA'
  },
  {
    srNo: '15.',
    threats: 'Use of testing personnel having relation with the decision making position',
    risk: 'Threats to the impartiality',
    a: '1',
    b: '5',
    magnitude: '5',
    significance: 'Low',
    controls: 'As a policy decision, laboratory is not going to recruit/engage any personnel having such relationship.',
    target: 'NA',
    actual: 'NA'
  },
  {
    srNo: '16.',
    threats: 'Not fulfilling the discipline by laboratory employees',
    risk: 'Threats to the impartiality and',
    a: '1',
    b: '5',
    magnitude: '5',
    significance: 'Low',
    controls: 'If such things observed than the person will be relieved from the job immediately.',
    target: 'NA',
    actual: 'NA'
  }
];

const paginateRiskRows = (rows) => {
  if (rows.length <= 5) return [rows];
  if (rows.length <= 12) return [rows.slice(0, 5), rows.slice(5)];
  const pages = [rows.slice(0, 5), rows.slice(5, 12)];
  for (let i = 12; i < rows.length; i += 7) {
    pages.push(rows.slice(i, i + 7));
  }
  return pages;
};

const RiskAssessment = () => {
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
    issueDate: '01/09/2018',
    formatNo: '4.1 F-02'
  });

  const [footerMeta, setFooterMeta] = useState({
    docNo: 'JLT/ 4.1 F-02',
    formatNo: '4.1 F-02',
    formatName: 'Risk Assessment',
    preparedBy: 'TM',
    approvedBy: 'QM',
    issuedBy: 'TM'
  });

  const [rows, setRows] = useState(() => INITIAL_ROWS.map((r) => ({ ...r })));

  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const found = getSavedRecords('risk_assessment').find((r) => r.id === idParam);
      if (found) {
        setRecordId(found.id);
        if (found.headerMeta) setHeaderMeta(found.headerMeta);
        if (found.footerMeta) setFooterMeta(found.footerMeta);
        if (Array.isArray(found.rows) && found.rows.length > 0) setRows(found.rows);
      }
    }
  }, [searchParams]);

  const handleCellChange = (idx, field, val) => {
    setRows((prev) =>
      prev.map((row, i) => {
        if (i !== idx) return row;
        const updated = { ...row, [field]: val };
        if (field === 'a' || field === 'b') {
          const aNum = parseFloat(field === 'a' ? val : updated.a);
          const bNum = parseFloat(field === 'b' ? val : updated.b);
          if (!isNaN(aNum) && !isNaN(bNum)) {
            const mag = aNum * bNum;
            updated.magnitude = String(mag);
            updated.significance = mag >= 15 ? 'Medium' : 'Low';
          }
        }
        return updated;
      })
    );
  };

  const handleAddRow = () => {
    setRows((prev) => [
      ...prev,
      {
        srNo: `${prev.length + 1}.`,
        threats: '',
        risk: '',
        a: '',
        b: '',
        magnitude: '',
        significance: '',
        controls: '',
        target: '',
        actual: ''
      }
    ]);
  };

  const handleDeleteRow = (idx) => {
    if (rows.length <= 1) return;
    if (!window.confirm('Remove this row?')) return;
    setRows((prev) =>
      prev.filter((_, i) => i !== idx).map((r, i) => ({ ...r, srNo: `${i + 1}.` }))
    );
  };

  const handleSave = () => {
    const savedId = saveFormRecord('risk_assessment', {
      id: recordId,
      title: `Risk Assessment (${headerMeta.formatNo}) — ${new Date().toLocaleDateString()}`,
      headerMeta,
      footerMeta,
      rows
    });
    setRecordId(savedId);
    setSavedNotice('Risk Assessment saved successfully!');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const handleReset = () => {
    if (window.confirm('Reset to default 16 entries?')) {
      setRows(INITIAL_ROWS.map((r) => ({ ...r })));
    }
  };

  const handlePrintOrPdf = (isPdf = false) => {
    const prevTitle = document.title;
    if (isPdf) document.title = 'Risk_Assessment_4.1_F-02';
    window.print();
    if (isPdf) setTimeout(() => { document.title = prevTitle; }, 500);
  };

  const handleDownloadBlankForm = () => {
    const prevTitle = document.title;
    document.title = 'Blank_Risk_Assessment_4.1_F-02';
    setBlankPrintMode(true);
    setTimeout(() => {
      window.print();
      setBlankPrintMode(false);
      document.title = prevTitle;
    }, 150);
  };

  const pages = paginateRiskRows(rows);
  const totalPages = pages.length;

  return (
    <div style={{ padding: '1rem', backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 0; }
          body * { visibility: hidden; }
          .ra2-print-wrapper, .ra2-print-wrapper * { visibility: visible; }
          .ra2-print-wrapper { position: absolute; left: 0; top: 0; width: 210mm; }
          .ra2-page-sheet {
            width: 210mm !important;
            min-height: 292mm !important;
            margin: 0 !important;
            box-shadow: none !important;
            page-break-after: always;
          }
          .ra2-page-sheet:last-child { page-break-after: auto; }
          .no-print { display: none !important; }
        }
      `}</style>

      {/* Toolbar */}
      <div className="no-print" style={{ maxWidth: '210mm', margin: '0 auto 1rem auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', background: '#fff', padding: '0.75rem 1rem', borderRadius: '10px', boxShadow: '0 2px 6px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <button type="button" onClick={() => navigate('/nabl-quality/form/risk_assessment')} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#f8fafc', color: '#334155', border: '1px solid #cbd5e1', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
            <FaArrowLeft size={12} /> Back
          </button>
          <button type="button" onClick={() => setIsPreview(!isPreview)} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#eff6ff', color: '#2563eb', border: '1px solid #bfdbfe', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
            {isPreview ? <FaEdit size={12} /> : <FaEye size={12} />}
            <span>{isPreview ? 'Edit Mode' : 'Preview'}</span>
          </button>
          {!isPreview && (
            <button type="button" onClick={handleAddRow} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#f0fdf4', color: '#15803d', border: '1px solid #bbf7d0', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}>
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

      {/* Pages */}
      <div className="ra2-print-wrapper">
        {pages.map((pageRows, pageIdx) => {
          const startIdx = pages.slice(0, pageIdx).reduce((acc, p) => acc + p.length, 0);
          return (
            <div
              key={pageIdx}
              className="ra2-page-sheet"
              style={{
                width: '210mm',
                minHeight: '292mm',
                margin: '0 auto 1.5rem auto',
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
                        <AutoWrapCell value={headerMeta.issueDate} isPreview={isPreview || blankPrintMode} fontSize="0.68rem" align="left" onChange={(v) => setHeaderMeta((p) => ({ ...p, issueDate: v }))} />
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

                {/* Risk Assessment Table */}
                <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', tableLayout: 'fixed', fontSize: '0.66rem' }}>
                  <colgroup>
                    <col style={{ width: '4.5%' }} />
                    <col style={{ width: '16%' }} />
                    <col style={{ width: '12%' }} />
                    <col style={{ width: '4%' }} />
                    <col style={{ width: '4%' }} />
                    <col style={{ width: '7.5%' }} />
                    <col style={{ width: '8%' }} />
                    <col style={{ width: '28%' }} />
                    <col style={{ width: '8%' }} />
                    <col style={{ width: '8%' }} />
                  </colgroup>
                  <thead>
                    <tr style={{ backgroundColor: '#cbd5e1', fontWeight: 'bold', textAlign: 'center' }}>
                      <th rowSpan={3} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Sr.<br />No.</th>
                      <th rowSpan={3} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Threats/Area of risk</th>
                      <th rowSpan={3} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Risk</th>
                      <th colSpan={4} style={{ border: '1px solid #555555', padding: '2px' }}>Risk level</th>
                      <th rowSpan={3} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Present controls/Mitigation plan<br />(Opportunity Action plan)</th>
                      <th rowSpan={3} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Target<br />completion</th>
                      <th rowSpan={3} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Actual<br />completion</th>
                    </tr>
                    <tr style={{ backgroundColor: '#cbd5e1', fontWeight: 'bold', textAlign: 'center' }}>
                      <th colSpan={2} style={{ border: '1px solid #555555', padding: '2px' }}>Attributes</th>
                      <th rowSpan={2} style={{ border: '1px solid #555555', padding: '2px' }}>Magnitude<br />of Risks</th>
                      <th rowSpan={2} style={{ border: '1px solid #555555', padding: '2px' }}>Significance<br />level</th>
                    </tr>
                    <tr style={{ backgroundColor: '#cbd5e1', fontWeight: 'bold', textAlign: 'center' }}>
                      <th style={{ border: '1px solid #555555', padding: '2px' }}>A</th>
                      <th style={{ border: '1px solid #555555', padding: '2px' }}>B</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pageRows.map((row, rIdx) => {
                      const globalIdx = startIdx + rIdx;
                      return (
                        <tr key={globalIdx}>
                          <td style={{ border: '1px solid #555555', textAlign: 'center', padding: '3px 2px', verticalAlign: 'middle' }}>
                            {row.srNo}
                            {!isPreview && !blankPrintMode && (
                              <button type="button" onClick={() => handleDeleteRow(globalIdx)} className="no-print" title="Delete row" style={{ display: 'block', margin: '2px auto 0', border: 'none', background: 'none', color: '#dc2626', cursor: 'pointer', padding: 0 }}>
                                <FaTrash size={9} />
                              </button>
                            )}
                          </td>
                          {['threats', 'risk', 'a', 'b', 'magnitude', 'significance', 'controls', 'target', 'actual'].map((field) => (
                            <td key={field} style={{ border: '1px solid #555555', padding: '2px 3px', textAlign: 'center', verticalAlign: 'middle' }}>
                              <AutoWrapCell
                                value={blankPrintMode ? '' : row[field]}
                                isPreview={isPreview || blankPrintMode}
                                fontSize="0.65rem"
                                onChange={(val) => handleCellChange(globalIdx, field, val)}
                              />
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {/* Legend on Final Page */}
                {pageIdx === totalPages - 1 && (
                  <div style={{ marginTop: '14px', fontSize: '0.68rem' }}>
                    <table style={{ borderCollapse: 'collapse', border: '1px solid #555555', width: '210px' }}>
                      <tbody>
                        <tr>
                          <td style={{ border: '1px solid #555555', padding: '2px 6px', fontWeight: 'bold', width: '30px', textAlign: 'center' }}>A</td>
                          <td style={{ border: '1px solid #555555', padding: '2px 6px' }}>Occurrence (1-5)</td>
                        </tr>
                        <tr>
                          <td style={{ border: '1px solid #555555', padding: '2px 6px', fontWeight: 'bold', textAlign: 'center' }}>B</td>
                          <td style={{ border: '1px solid #555555', padding: '2px 6px' }}>Severity (1-5)</td>
                        </tr>
                        <tr>
                          <td colSpan={2} style={{ border: '1px solid #555555', padding: '2px 6px', fontWeight: 'bold' }}>Magnitude of Risk : A* B</td>
                        </tr>
                      </tbody>
                    </table>
                    <div style={{ marginTop: '4px', fontStyle: 'italic' }}>(*) Changes/ addition made w.r.t earlier issue</div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', fontSize: '0.68rem', marginTop: '10px' }}>
                <tbody>
                  <tr>
                    <td colSpan={2} style={{ border: '1px solid #555555', padding: '2px 5px', width: '70%' }}>Doc No: {footerMeta.docNo}</td>
                    <td style={{ border: '1px solid #555555', padding: '2px 5px', width: '30%' }}>Page {pageIdx + 1} of {totalPages}</td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #555555', padding: '2px 5px', width: '33%' }}>Format No. {footerMeta.formatNo}</td>
                    <td colSpan={2} style={{ border: '1px solid #555555', padding: '2px 5px' }}>Format: {footerMeta.formatName}</td>
                  </tr>
                  <tr>
                    <td style={{ border: '1px solid #555555', padding: '2px 5px' }}>Prepared By: {footerMeta.preparedBy}</td>
                    <td style={{ border: '1px solid #555555', padding: '2px 5px' }}>Approved By: {footerMeta.approvedBy}</td>
                    <td style={{ border: '1px solid #555555', padding: '2px 5px' }}>Issue By/Reviewed By: {footerMeta.issuedBy}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export { RiskAssessment };
export default RiskAssessment;

