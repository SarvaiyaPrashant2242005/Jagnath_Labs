import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FaArrowLeft, FaSave, FaPrint, FaDownload, FaEye, FaEdit, FaUndo, FaPlus, FaTrash } from 'react-icons/fa';
import AutoWrapCell from '../components/AutoWrapCell';
import { getSavedRecords, saveFormRecord } from '../services/nablRegistry';

const INITIAL_ROWS = [
  {
    refNo: '1',
    task: 'Relation of any laboratory Person with customer',
    hazard: 'Offer bribe to change the results.',
    likelihood: '1',
    impact: '70',
    rating: '70',
    controls: 'Sample identification no. is provided to the analyst. Hence analyst not aware the name of the customer.',
    actioner: 'QM'
  },
  {
    refNo: '2',
    task: 'Long relation with the customer',
    hazard: 'Threats that arise due to close relationships with clients. This could include biased results due to familiarity with client.',
    likelihood: '0.5',
    impact: '50',
    rating: '25',
    controls: 'Sample identification no. is provided to the analyst. Hence analyst not aware the name of the customer.',
    actioner: 'QM'
  },
  {
    refNo: '3',
    task: "Director's involvement",
    hazard: 'The director may develop pressure to manipulate test results to fetch more business.',
    likelihood: '0.5',
    impact: '20',
    rating: '10',
    controls: 'The director is not signatory authority.',
    actioner: 'TM'
  },
  {
    refNo: '4',
    task: 'The customer develops pressure on the analyst to carry out the test within very shorter time.',
    hazard: 'To carryout test in very shorter time may affect the result.',
    likelihood: '1',
    impact: '40',
    rating: '40',
    controls: 'The required time for test is communicated to the party while issuing quotation and also confirmed through work order.',
    actioner: 'QM'
  }
];

const RiskAssessmentImpartiality = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [recordId, setRecordId] = useState(() => searchParams.get('id') || null);
  const [rows, setRows] = useState(INITIAL_ROWS);
  const [isPreview, setIsPreview] = useState(() => searchParams.get('mode') === 'preview');
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const found = getSavedRecords('risk_impartiality').find((r) => r.id === idParam);
      if (found && Array.isArray(found.rows) && found.rows.length > 0) {
        setRecordId(found.id);
        setRows(found.rows);
      }
    }
  }, [searchParams]);

  const handleCellChange = (idx, field, value) => {
    setRows((prev) =>
      prev.map((row, i) => {
        if (i !== idx) return row;
        const updated = { ...row, [field]: value };
        if (field === 'likelihood' || field === 'impact') {
          const l = parseFloat(updated.likelihood);
          const imp = parseFloat(updated.impact);
          if (!isNaN(l) && !isNaN(imp)) {
            updated.rating = String(Math.round(l * imp * 100) / 100);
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
        refNo: String(prev.length + 1),
        task: '',
        hazard: '',
        likelihood: '',
        impact: '',
        rating: '',
        controls: '',
        actioner: ''
      }
    ]);
  };

  const handleDeleteRow = (idx) => {
    if (window.confirm(`Delete row ${idx + 1}?`)) {
      setRows((prev) =>
        prev
          .filter((_, i) => i !== idx)
          .map((r, i) => ({ ...r, refNo: String(i + 1) }))
      );
    }
  };

  const handleSave = () => {
    const savedId = saveFormRecord('risk_impartiality', {
      id: recordId,
      title: `Risk Assessment for Impartiality (${new Date().toLocaleDateString()})`,
      rows
    });
    setRecordId(savedId);
    setSavedNotice('Risk Assessment for Impartiality saved successfully!');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const handleReset = () => {
    if (window.confirm('Reset to initial 4 records?')) {
      setRows(INITIAL_ROWS);
    }
  };

  const handlePrintOrPdf = (isPdf = false) => {
    const prevTitle = document.title;
    if (isPdf) {
      document.title = 'Risk_Assessment_for_Impartiality_4.1_F-01';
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
          .rai-sheet, .rai-sheet * { visibility: visible; }
          .rai-sheet {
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
          onClick={() => navigate('/nabl-quality/form/risk_impartiality')}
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
          {!isPreview && (
            <button
              type="button"
              onClick={handleAddRow}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: '#f0fdfa', color: '#0d9488', border: '1px solid #99f6e4', borderRadius: '7px', padding: '0.45rem 0.85rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem' }}
            >
              <FaPlus size={11} /> Add Row
            </button>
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
            onClick={() => {
              const prevTitle = document.title;
              document.title = 'Blank_Risk_Assessment_4.1_F-01';
              setTimeout(() => { window.print(); document.title = prevTitle; }, 100);
            }}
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

      {/* Official A4 Document Sheet (4.1 F-01) */}
      <div
        className="rai-sheet"
        style={{
          width: '210mm',
          minHeight: '288mm',
          margin: '0 auto',
          padding: '8mm 10mm',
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
                  <img src="/Images/Navbar_Logo.png" alt="Jagnath Lab Technologies" style={{ maxHeight: '52px', maxWidth: '100%', objectFit: 'contain' }} />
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
                <td style={{ border: '1px solid #555555', padding: '1.5px 4px', fontSize: '0.68rem' }}>4.1 F-01</td>
              </tr>
            </tbody>
          </table>

          <div style={{ borderTop: '1px solid #555555', marginTop: '10px', marginBottom: '8px' }} />

          {/* 2. Title */}
          <div style={{ borderTop: '1px solid #555555', borderBottom: '1px solid #555555', textAlign: 'center', padding: '3px 0', marginBottom: '10px' }}>
            <span style={{ fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.94rem' }}>
              RISK ASSESSMENT FOR IMPARTIALITY
            </span>
          </div>

          {/* 3. 8-Column Risk Assessment Table */}
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', tableLayout: 'fixed', fontSize: '0.72rem' }}>
            <colgroup>
              <col style={{ width: '5%' }} />
              <col style={{ width: '15%' }} />
              <col style={{ width: '15%' }} />
              <col style={{ width: '11%' }} />
              <col style={{ width: '11%' }} />
              <col style={{ width: '11%' }} />
              <col style={{ width: '23%' }} />
              <col style={{ width: '9%' }} />
            </colgroup>
            <thead>
              <tr style={{ backgroundColor: '#cbd5e1', fontWeight: 'bold', textAlign: 'center', fontSize: '0.68rem' }}>
                <th rowSpan={2} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Ref<br />No.</th>
                <th rowSpan={2} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Specific Task /<br />Activity Steps</th>
                <th rowSpan={2} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Identify Potential<br />Hazards</th>
                <th colSpan={3} style={{ border: '1px solid #555555', padding: '2px' }}>Risk Ranking</th>
                <th rowSpan={2} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Risk Control Measures</th>
                <th rowSpan={2} style={{ border: '1px solid #555555', padding: '3px 2px' }}>Actioner/<br />Initials</th>
              </tr>
              <tr style={{ backgroundColor: '#cbd5e1', fontWeight: 'bold', textAlign: 'center', fontSize: '0.62rem' }}>
                <th style={{ border: '1px solid #555555', padding: '2px' }}>
                  Likelihood<br />Low : 0.1<br />Medium: 0.5<br />High : 1.0
                </th>
                <th style={{ border: '1px solid #555555', padding: '2px' }}>
                  Impact<br />Low : 10 - 40<br />Medium: 50 - 90<br />High : 100
                </th>
                <th style={{ border: '1px solid #555555', padding: '2px' }}>
                  Risk Rating<br />Low : 1 – 9<br />Medium: 10 - 50<br />High : 50 - 100
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr key={idx}>
                  <td style={{ border: '1px solid #555555', textAlign: 'center', padding: '3px 2px', verticalAlign: 'middle' }}>
                    <div>{row.refNo}</div>
                    {!isPreview && (
                      <button
                        type="button"
                        className="no-print"
                        onClick={() => handleDeleteRow(idx)}
                        title="Delete row"
                        style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', padding: '1px', marginTop: '2px' }}
                      >
                        <FaTrash size={9} />
                      </button>
                    )}
                  </td>
                  {['task', 'hazard', 'likelihood', 'impact', 'rating', 'controls', 'actioner'].map((field) => (
                    <td key={field} style={{ border: '1px solid #555555', padding: '3px 4px', verticalAlign: 'middle' }}>
                      <AutoWrapCell
                        value={row[field]}
                        isPreview={isPreview}
                        fontSize="0.7rem"
                        onChange={(val) => handleCellChange(idx, field, val)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 4. Footer */}
        <div style={{ marginTop: '14px' }}>
          <div style={{ borderTop: '1px solid #555555', marginBottom: '6px' }} />
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', fontSize: '0.68rem', tableLayout: 'fixed' }}>
            <tbody>
              <tr>
                <td colSpan={2} style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '71%' }}>Doc No: JLT/ 4.1 F-01</td>
                <td style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '29%' }}>Page 1 of 1</td>
              </tr>
              <tr>
                <td style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '31%' }}>Format No. 4.1 F-01</td>
                <td colSpan={2} style={{ border: '1px solid #555555', padding: '1.5px 5px' }}>Format: Risk Assessment for Impartiality</td>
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

export default RiskAssessmentImpartiality;

