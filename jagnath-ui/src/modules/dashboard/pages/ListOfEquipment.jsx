import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FaArrowLeft, FaSave, FaPrint, FaDownload, FaEye, FaEdit, FaUndo, FaPlus, FaTrash } from 'react-icons/fa';
import AutoWrapCell from '../components/AutoWrapCell';
import { getSavedRecords, saveFormRecord } from '../services/nablRegistry';

const INITIAL_EQUIPMENT = [
  'pH Meter', 'Conductivity Meter', 'Turbidity Meter', 'Flame Photometer', 'Spectrophotometer',
  'Water Bath', 'Digital Weighing Balance (0-200g)', 'Digital Weighing Balance (0-220g)', 'Digital Weighing Balance (0-30000 g)', 'Hot Air Oven',
  'COD Digester', 'BOD Incubator', 'Muffle Furnace', 'Heating Mantle 1000 mL',
  'Hot Plate', 'Magnetic Stirrer with Hot Plate', 'Thermo Hygrometer', 'Thermo Hygrometer', 'Thermocouple with Indicator',
  'Thermocouple with Indicator', 'Liquid in Glass Thermometer', 'Liquid in Glass Thermometer', 'Weight Box', 'Sound Level Meter',
  'Combo Sampler Gaseous Assembly', 'Combo Sampler Time Totalizer', 'Combo Sampler Dry Gas Meter', 'Stack Sampler Digital Manometer',
  'Stack Sampler Vacuum Gauge Gas/SPM', 'Stack Sampler Rotameter (0.5-3 lpm)', 'Stack Sampler Rotameter (0-30 lpm)', 'Stack Sampler Stop watch',
  'Stack Sampler S-Type Pitot Tube', 'Respirable Dust Sampler', 'Digital Stopwatch', 'Digital Altimeter',
  'Sieve 0.5', 'Sieve 1 mm', 'Sieve 2 mm'
].map((name, idx) => ({
  srNo: String(idx + 1),
  name,
  code: '',
  makeModel: '',
  rangeSize: '',
  accuracy: '',
  calibratedBy: '',
  certNo: '',
  calDate: '',
  validUpto: '',
  frequency: ''
}));

const ROWS_PER_PAGE = 14;

const ListOfEquipment = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [recordId, setRecordId] = useState(() => searchParams.get('id') || null);
  const [docDate, setDocDate] = useState('');
  const [rows, setRows] = useState(INITIAL_EQUIPMENT);
  const [approvedBy, setApprovedBy] = useState('');
  const [isPreview, setIsPreview] = useState(() => searchParams.get('mode') === 'preview');
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const found = getSavedRecords('equip_list').find((r) => r.id === idParam);
      if (found) {
        setRecordId(found.id);
        if (found.docDate !== undefined) setDocDate(found.docDate);
        if (Array.isArray(found.rows) && found.rows.length > 0) setRows(found.rows);
        if (found.approvedBy !== undefined) setApprovedBy(found.approvedBy);
      }
    }
  }, [searchParams]);

  const pages = useMemo(() => {
    const chunks = [];
    for (let i = 0; i < rows.length; i += ROWS_PER_PAGE) {
      chunks.push(rows.slice(i, i + ROWS_PER_PAGE));
    }
    return chunks.length > 0 ? chunks : [[]];
  }, [rows]);

  const handleCellChange = (globalIdx, field, value) => {
    setRows((prev) => prev.map((r, i) => (i === globalIdx ? { ...r, [field]: value } : r)));
  };

  const handleAddRow = () => {
    setRows((prev) => [
      ...prev,
      {
        srNo: String(prev.length + 1),
        name: '',
        code: '',
        makeModel: '',
        rangeSize: '',
        accuracy: '',
        calibratedBy: '',
        certNo: '',
        calDate: '',
        validUpto: '',
        frequency: ''
      }
    ]);
  };

  const handleDeleteRow = (globalIdx) => {
    if (window.confirm(`Delete equipment row ${globalIdx + 1}?`)) {
      setRows((prev) =>
        prev
          .filter((_, i) => i !== globalIdx)
          .map((r, i) => ({ ...r, srNo: String(i + 1) }))
      );
    }
  };

  const handleSave = () => {
    const savedId = saveFormRecord('equip_list', {
      id: recordId,
      title: docDate ? `List of Equipment — ${docDate}` : `List of Equipment (${new Date().toLocaleDateString()})`,
      docDate,
      rows,
      approvedBy
    });
    setRecordId(savedId);
    setSavedNotice('List of Equipment saved successfully!');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  const handleReset = () => {
    if (window.confirm('Reset List of Equipment to default 39 entries?')) {
      setDocDate('');
      setRows(INITIAL_EQUIPMENT);
      setApprovedBy('');
    }
  };

  const handlePrintOrPdf = (isPdf = false) => {
    const prevTitle = document.title;
    if (isPdf) {
      document.title = 'List_of_Equipment_6.4_F-01';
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
          .eq-print-wrapper, .eq-print-wrapper * { visibility: visible; }
          .eq-print-wrapper { position: absolute; left: 0; top: 0; width: 210mm; }
          .eq-page-sheet {
            width: 210mm !important;
            min-height: 288mm !important;
            margin: 0 !important;
            box-shadow: none !important;
          }
          .eq-page-break { page-break-after: always; break-after: page; }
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
          onClick={() => navigate('/nabl-technical/form/equip_list')}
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
              <FaPlus size={11} /> Add Equipment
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
              document.title = 'Blank_List_of_Equipment_6.4_F-01';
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

      <div className="eq-print-wrapper">
        {pages.map((pageRows, pageIdx) => {
          const isFirst = pageIdx === 0;
          const isLast = pageIdx === pages.length - 1;
          return (
            <div
              key={pageIdx}
              className={`eq-page-sheet ${!isLast ? 'eq-page-break' : ''}`}
              style={{
                width: '210mm',
                minHeight: '288mm',
                margin: '0 auto 1.25rem auto',
                padding: '6mm 10mm',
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
                {/* Header */}
                <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', tableLayout: 'fixed' }}>
                  <tbody>
                    <tr>
                      <td rowSpan={5} style={{ width: '42%', border: '1px solid #555555', padding: '4px 8px', textAlign: 'center', verticalAlign: 'middle' }}>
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
                      <td style={{ border: '1px solid #555555', padding: '1px 4px', fontSize: '0.66rem' }}>6.4 F-01</td>
                    </tr>
                  </tbody>
                </table>

                <div style={{ borderTop: '1px solid #555555', marginTop: '6px', marginBottom: '4px' }} />

                {isFirst && (
                  <>
                    <div style={{ textAlign: 'right', fontSize: '0.72rem', fontWeight: 'bold', marginBottom: '2px' }}>
                      <span>Date: </span>
                      {isPreview ? (
                        <span style={{ fontWeight: 'normal' }}>{docDate}</span>
                      ) : (
                        <input
                          type="text"
                          value={docDate}
                          onChange={(e) => setDocDate(e.target.value)}
                          placeholder="DD/MM/YYYY"
                          style={{ border: 'none', borderBottom: '1px dashed #94a3b8', fontFamily: 'inherit', fontSize: '0.72rem', width: '90px', outline: 'none', background: 'transparent' }}
                        />
                      )}
                    </div>
                    <div style={{ textAlign: 'center', marginBottom: '6px' }}>
                      <span style={{ fontWeight: 'bold', textDecoration: 'underline', fontSize: '0.94rem' }}>
                        LIST OF EQUIPMENT
                      </span>
                    </div>
                  </>
                )}

                {/* 11-Column Equipment Table */}
                <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', tableLayout: 'fixed', fontSize: '0.62rem' }}>
                  <colgroup>
                    <col style={{ width: '4%' }} />
                    <col style={{ width: '15%' }} />
                    <col style={{ width: '9%' }} />
                    <col style={{ width: '9%' }} />
                    <col style={{ width: '8%' }} />
                    <col style={{ width: '8%' }} />
                    <col style={{ width: '9%' }} />
                    <col style={{ width: '14%' }} />
                    <col style={{ width: '8%' }} />
                    <col style={{ width: '8%' }} />
                    <col style={{ width: '8%' }} />
                  </colgroup>
                  <thead>
                    <tr style={{ backgroundColor: '#e2e8f0', fontWeight: 'bold', textAlign: 'center' }}>
                      <th style={{ border: '1px solid #555555', padding: '3px 1px' }}>Sr. No.</th>
                      <th style={{ border: '1px solid #555555', padding: '3px 2px' }}>Name of Instruments</th>
                      <th style={{ border: '1px solid #555555', padding: '3px 2px' }}>Instruments code</th>
                      <th style={{ border: '1px solid #555555', padding: '3px 2px' }}>Make/Model</th>
                      <th style={{ border: '1px solid #555555', padding: '3px 2px' }}>Range/Size</th>
                      <th style={{ border: '1px solid #555555', padding: '3px 2px' }}>Accuracy</th>
                      <th style={{ border: '1px solid #555555', padding: '3px 2px' }}>Calibrated by</th>
                      <th style={{ border: '1px solid #555555', padding: '3px 2px' }}>Cal. Certificate No. &amp; Traceability</th>
                      <th style={{ border: '1px solid #555555', padding: '3px 2px' }}>Date of Calibration</th>
                      <th style={{ border: '1px solid #555555', padding: '3px 2px' }}>Calibration Valid up to</th>
                      <th style={{ border: '1px solid #555555', padding: '3px 2px' }}>Frequency of Calibration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pageRows.map((row, rIdx) => {
                      const globalIdx = pageIdx * ROWS_PER_PAGE + rIdx;
                      return (
                        <tr key={globalIdx}>
                          <td style={{ border: '1px solid #555555', textAlign: 'center', padding: '2px 1px', verticalAlign: 'middle' }}>
                            <div>{row.srNo}</div>
                            {!isPreview && (
                              <button
                                type="button"
                                className="no-print"
                                onClick={() => handleDeleteRow(globalIdx)}
                                title="Delete row"
                                style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', padding: '1px', marginTop: '2px' }}
                              >
                                <FaTrash size={9} />
                              </button>
                            )}
                          </td>
                          {['name', 'code', 'makeModel', 'rangeSize', 'accuracy', 'calibratedBy', 'certNo', 'calDate', 'validUpto', 'frequency'].map((field) => (
                            <td key={field} style={{ border: '1px solid #555555', padding: '2px', verticalAlign: 'middle' }}>
                              <AutoWrapCell
                                value={row[field]}
                                isPreview={isPreview}
                                align={field === 'name' ? 'left' : 'center'}
                                fontSize="0.62rem"
                                onChange={(val) => handleCellChange(globalIdx, field, val)}
                              />
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {isLast && (
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px', paddingRight: '20px' }}>
                    <div style={{ textAlign: 'center', width: '160px' }}>
                      {isPreview ? (
                        <div style={{ minHeight: '16px', fontSize: '0.75rem' }}>{approvedBy}</div>
                      ) : (
                        <input
                          type="text"
                          value={approvedBy}
                          onChange={(e) => setApprovedBy(e.target.value)}
                          placeholder="Name / Sign"
                          style={{ width: '100%', border: 'none', textAlign: 'center', fontFamily: 'inherit', fontSize: '0.75rem', outline: 'none', background: 'transparent' }}
                        />
                      )}
                      <div style={{ borderTop: '1px solid #555555', paddingTop: '3px', fontWeight: 'bold', fontSize: '0.74rem' }}>
                        Approved by (Technical Manager)
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div style={{ marginTop: '10px' }}>
                <div style={{ borderTop: '1px solid #555555', marginBottom: '4px' }} />
                <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #555555', fontSize: '0.66rem', tableLayout: 'fixed' }}>
                  <tbody>
                    <tr>
                      <td colSpan={2} style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '71%' }}>Doc No: JLT/ 6.4 F-01</td>
                      <td style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '29%' }}>Page {pageIdx + 1} of {pages.length}</td>
                    </tr>
                    <tr>
                      <td style={{ border: '1px solid #555555', padding: '1.5px 5px', width: '31%' }}>Format No. 6.4 F-01</td>
                      <td colSpan={2} style={{ border: '1px solid #555555', padding: '1.5px 5px' }}>Format: List of Equipment</td>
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
          );
        })}
      </div>
    </div>
  );
};

export default ListOfEquipment;

