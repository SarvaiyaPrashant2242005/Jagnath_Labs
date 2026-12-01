import React, { useState, useEffect, useMemo } from 'react';
import { FaFileInvoiceDollar, FaTimes, FaPrint, FaDownload, FaEye } from 'react-icons/fa';
import testRequestService from '../../../shared/services/testRequestService';
import companyService from '../../../shared/services/companyService';
import TaxInvoiceDocument from '../components/TaxInvoiceDocument';

const Invoices = () => {
  const [requests, setRequests] = useState([]);
  const [companyInfo, setCompanyInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Selected invoice for preview drawer
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const loadData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const trRes = await testRequestService.getTestRequests();
      const compRes = await companyService.getCompany();

      if (trRes.success && trRes.data) {
        setRequests(trRes.data);
      }
      if (compRes.success && compRes.data) {
        setCompanyInfo(compRes.data);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to load invoice list.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Map requests to a formatted invoice objects list
  const invoices = useMemo(() => {
    return requests.map(r => {
      const shortId = (r.id || '').substring(0, 8).toUpperCase();
      const invoiceNo = `INV-${shortId}`;
      const amount = 450; // Average base testing cost
      
      const clientObj = typeof r.client === 'object' && r.client ? r.client : (typeof r.Client === 'object' && r.Client ? r.Client : {});
      const compObj = typeof r.company === 'object' && r.company ? r.company : (typeof r.Company === 'object' && r.Company ? r.Company : (companyInfo || {}));

      const clientName = clientObj.clientName || r.clientName || (typeof r.client === 'string' ? r.client : 'Client');
      const contactPerson = clientObj.contactPerson || clientObj.contact_person || r.contactPerson || r.contact_person || '';
      const clientGstNo = clientObj.gstNo || clientObj.gst_no || r.gstNo || r.gst_no || '';
      const clientUdyamNo = clientObj.udyamNo || clientObj.udyam_no || r.udyamNo || r.udyam_no || '';
      const workOrderNo = clientObj.workOrderNo || clientObj.work_order_no || r.workOrderNo || r.work_order_no || '';
      const workOrderDate = clientObj.workOrderDate || clientObj.work_order_date || r.workOrderDate || r.work_order_date || '';
      const clientAddress = clientObj.plantAddress || clientObj.officeAddress || clientObj.address || r.address || '';

      const companyName = compObj.company_name || compObj.companyName || r.companyName || (typeof r.company === 'string' ? r.company : 'Company');
      const companyGstNo = compObj.gst_no || compObj.gstNo || companyInfo?.gst_no || companyInfo?.gstNo || '';
      const companyUdyamNo = compObj.udyam_no || compObj.udyamNo || companyInfo?.udyam_no || companyInfo?.udyamNo || '';
      const companyAddress = compObj.address || companyInfo?.address || '';

      return {
        id: r.id,
        invoiceNo,
        trNo: `TR-${shortId}`,
        company: companyName,
        companyGstNo,
        companyUdyamNo,
        companyAddress,
        client: clientName,
        contactPerson,
        clientGstNo,
        clientUdyamNo,
        workOrderNo,
        workOrderDate,
        clientAddress,
        date: r.date || (r.createdAt ? String(r.createdAt).slice(0, 10) : '2026-07-10'),
        amount,
        status: r.status === 'Completed' || r.status === 'Inactive' ? 'Paid' : 'Unpaid',
        category: r.category || r.sampleParticular || 'Diagnostics'
      };
    });
  }, [requests, companyInfo]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = (inv) => {
    const text = `
========================================
           JAGANATH LABS LIMS
               INVOICE
========================================
Invoice No  : ${inv.invoiceNo}
TR Number   : ${inv.trNo}
Date        : ${inv.date}
Status      : ${inv.status}
----------------------------------------
Billed By   :
Company     : ${inv.company}
${inv.companyGstNo ? `GSTIN       : ${inv.companyGstNo}\n` : ''}${inv.companyUdyamNo ? `Udyam No    : ${inv.companyUdyamNo}\n` : ''}----------------------------------------
Billed To   :
Client      : ${inv.client}
${inv.contactPerson ? `Contact     : ${inv.contactPerson}\n` : ''}${inv.clientGstNo ? `GSTIN       : ${inv.clientGstNo}\n` : ''}${inv.clientUdyamNo ? `Udyam No    : ${inv.clientUdyamNo}\n` : ''}${inv.workOrderNo ? `Work Order  : ${inv.workOrderNo}${inv.workOrderDate ? ` (Dt: ${String(inv.workOrderDate).slice(0, 10)})` : ''}\n` : ''}----------------------------------------
Description              Qty     Amount
Testing Services (Base)   1      ₹${inv.amount}.00
----------------------------------------
TOTAL DUE                        ₹${inv.amount}.00
========================================
    Thank you for choosing Jagnath Labs!
========================================
`;
    const element = document.createElement("a");
    const file = new Blob([text], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${inv.invoiceNo}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="invoices-container" style={{ padding: '0.25rem' }}>
      {error && (
        <div className="form-alert form-alert-error" style={{ marginBottom: '1.25rem' }}>
          <span>{error}</span>
        </div>
      )}

      {/* Invoice list table block */}
      <div style={{ background: '#ffffff', borderRadius: '14px', border: '1px solid #e2e8f0', boxShadow: '0 4px 16px -2px rgba(15, 23, 42, 0.06)', overflow: 'hidden' }}>
        <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <FaFileInvoiceDollar style={{ color: '#059669', fontSize: '1.1rem' }} />
            <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700, color: '#0f172a' }}>Tax Invoices</h2>
          </div>
          <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600, background: '#e2e8f0', padding: '0.25rem 0.65rem', borderRadius: '999px' }}>
            {isLoading ? 'Loading...' : `${invoices.length} invoices`}
          </span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', textAlign: 'left', color: '#475569', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                <th style={{ padding: '12px 16px' }}>Invoice No</th>
                <th style={{ padding: '12px 16px' }}>TR Number</th>
                <th style={{ padding: '12px 16px' }}>Company</th>
                <th style={{ padding: '12px 16px' }}>Client</th>
                <th style={{ padding: '12px 16px' }}>Amount</th>
                <th style={{ padding: '12px 16px' }}>Status</th>
                <th style={{ padding: '12px 16px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
                    Loading invoice registry...
                  </td>
                </tr>
              ) : invoices.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
                    No invoices registered. Create test requests to generate invoices.
                  </td>
                </tr>
              ) : (
                invoices.map(inv => (
                  <tr key={inv.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '12px 16px', fontWeight: 700, color: '#0f172a' }}>{inv.invoiceNo}</td>
                    <td style={{ padding: '12px 16px', color: '#64748b' }}>{inv.trNo}</td>
                    <td style={{ padding: '12px 16px', color: '#334155' }}>{inv.company}</td>
                    <td style={{ padding: '12px 16px', color: '#334155', fontWeight: 500 }}>{inv.client}</td>
                    <td style={{ padding: '12px 16px', fontWeight: 700, color: '#0f172a' }}>₹{inv.amount}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span
                        style={{
                          display: 'inline-block',
                          padding: '0.2rem 0.6rem',
                          borderRadius: '999px',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          backgroundColor: inv.status === 'Paid' ? '#dcfce7' : '#fee2e2',
                          color: inv.status === 'Paid' ? '#15803d' : '#dc2626'
                        }}
                      >
                        {inv.status}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <button
                          onClick={() => setSelectedInvoice(inv)}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: '#eff6ff', color: '#2563eb', border: '1px solid #bfdbfe', borderRadius: '6px', padding: '0.35rem 0.65rem', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600 }}
                          title="View Invoice Detail"
                        >
                          <FaEye size={12} />
                          <span>View</span>
                        </button>
                        <button
                          onClick={() => handleDownload(inv)}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: '#ecfdf5', color: '#059669', border: '1px solid #a7f3d0', borderRadius: '6px', padding: '0.35rem 0.65rem', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600 }}
                          title="Download Invoice"
                        >
                          <FaDownload size={12} />
                          <span>Download</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice details preview modal */}
      {selectedInvoice && (
        <div
          onClick={() => setSelectedInvoice(null)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(3px)',
            zIndex: 9999,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '1.25rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '860px',
              maxWidth: '95vw',
              maxHeight: '92vh',
              background: '#ffffff',
              borderRadius: '14px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}
          >
            <div style={{ padding: '0.9rem 1.25rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
              <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700, color: '#0f172a' }}>
                TAX INVOICE — {selectedInvoice.invoiceNo}
              </h2>
              <button
                onClick={() => setSelectedInvoice(null)}
                style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '8px', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#475569' }}
              >
                <FaTimes />
              </button>
            </div>

            <div id="printable-invoice-content" style={{ padding: '1rem', overflowY: 'auto', backgroundColor: '#f1f5f9', flex: 1 }}>
              <style>{`
                @media print {
                  @page { size: A4 portrait; margin: 0; }
                  body * { visibility: hidden; }
                  .tax-invoice-sheet, .tax-invoice-sheet * { visibility: visible; }
                  .tax-invoice-sheet { position: absolute; left: 0; top: 0; width: 210mm; }
                }
              `}</style>
              <div style={{ transform: 'scale(0.85)', transformOrigin: 'top center', marginBottom: '-40mm' }}>
                <TaxInvoiceDocument invoice={selectedInvoice} company={companyInfo} />
              </div>
            </div>

            <div style={{ padding: '0.85rem 1.25rem', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', background: '#ffffff' }}>
              <button
                onClick={handlePrint}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: '#2563eb', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '0.5rem 1.1rem', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}
              >
                <FaPrint />
                <span>Print Invoice</span>
              </button>
              <button
                onClick={() => handleDownload(selectedInvoice)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: '#059669', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '0.5rem 1.1rem', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}
              >
                <FaDownload />
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Invoices;
