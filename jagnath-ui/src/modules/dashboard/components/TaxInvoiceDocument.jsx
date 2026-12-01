import React from 'react';

const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
  'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

const numToWords = (num) => {
  const n = Math.round(Number(num) || 0);
  if (n === 0) return 'Zero';
  const convert = (val) => {
    if (val < 20) return ones[val];
    if (val < 100) return tens[Math.floor(val / 10)] + (val % 10 ? ' ' + ones[val % 10] : '');
    if (val < 1000) return ones[Math.floor(val / 100)] + ' Hundred' + (val % 100 ? ' ' + convert(val % 100) : '');
    if (val < 100000) return convert(Math.floor(val / 1000)) + ' Thousand' + (val % 1000 ? ' ' + convert(val % 1000) : '');
    if (val < 10000000) return convert(Math.floor(val / 100000)) + ' Lakh' + (val % 100000 ? ' ' + convert(val % 100000) : '');
    return convert(Math.floor(val / 10000000)) + ' Crore' + (val % 10000000 ? ' ' + convert(val % 10000000) : '');
  };
  return `${convert(n)} Only`;
};

const formatCurrency = (val) => {
  const num = Number(val) || 0;
  return num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

export const TaxInvoiceDocument = ({ invoice = {}, company = {} }) => {
  const items = Array.isArray(invoice.items) && invoice.items.length > 0
    ? invoice.items
    : [{
        srNo: 1,
        productName: invoice.category || 'Testing & Analysis Services',
        itemCode: invoice.trNo || '',
        hsnSac: invoice.hsnSac || '998346',
        qty: 1,
        rate: Number(invoice.amount) || 0,
        gstPercent: Number(invoice.gstPercent ?? 18),
        amount: Number(invoice.amount) || 0
      }];

  const subTotal = items.reduce((sum, it) => sum + (Number(it.amount) || (Number(it.qty || 1) * Number(it.rate || 0))), 0);
  const gstRate = Number(items[0]?.gstPercent ?? 18);
  const halfRate = gstRate / 2;
  const cgstAmt = (subTotal * halfRate) / 100;
  const sgstAmt = (subTotal * halfRate) / 100;
  const totalGst = cgstAmt + sgstAmt;
  const grandTotal = subTotal + totalGst;

  const companyName = company?.company_name || company?.companyName || invoice.company || 'JAGNATH LAB TECHNOLOGIES';
  const companyAddress = company?.address || 'Shop No. 5-6, Nayajyot Chambers, Opp. Vikramsinhji Complex,\nVachhera Vada Road, Gondal (360311), Rajkot, Gujarat';
  const companyEmail = company?.email || 'purvin@jagnath.com, jagnathtechnologies@yahoo.com';
  const companyGstin = invoice.companyGstNo || company?.gst_no || company?.gstNo || '24BQVPR7876P1ZC';
  const companyPan = company?.pan_no || (companyGstin.length >= 12 ? companyGstin.substring(2, 12) : '24BQV7876P');

  return (
    <div
      className="tax-invoice-sheet"
      style={{
        width: '210mm',
        minHeight: '290mm',
        margin: '0 auto',
        padding: '8mm 10mm',
        boxSizing: 'border-box',
        backgroundColor: '#ffffff',
        fontFamily: 'Arial, Helvetica, sans-serif',
        color: '#000000',
        fontSize: '0.78rem',
        lineHeight: 1.3
      }}
    >
      <div style={{ border: '1px solid #000000' }}>
        {/* 1. Header */}
        <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #000000', padding: '6px 10px' }}>
          <div style={{ width: '18%', display: 'flex', alignItems: 'center' }}>
            <img
              src={company?.logo || '/Images/Navbar_Logo.png'}
              alt="Logo"
              style={{ maxHeight: '72px', maxWidth: '100%', objectFit: 'contain' }}
            />
          </div>
          <div style={{ width: '82%', textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', fontFamily: '"Times New Roman", Times, serif', letterSpacing: '0.5px' }}>
              {String(companyName).toUpperCase()}
            </div>
            <div style={{ fontSize: '0.72rem', whiteSpace: 'pre-line', marginTop: '2px' }}>
              {companyAddress}
            </div>
            <div style={{ fontSize: '0.72rem', marginTop: '1px' }}>{companyEmail}</div>
          </div>
        </div>

        {/* 2. Title Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #000000', padding: '2px 8px', fontWeight: 'bold' }}>
          <span style={{ fontSize: '0.76rem' }}>{invoice.memoType || 'Debit Memo'}</span>
          <span style={{ fontSize: '0.95rem', letterSpacing: '0.5px' }}>TAX INVOICE</span>
          <span style={{ fontSize: '0.76rem' }}>{invoice.copyType || 'Original'}</span>
        </div>

        {/* 3. Customer (60%) & Billing (40%) */}
        <div style={{ display: 'flex', borderBottom: '1px solid #000000' }}>
          <div style={{ width: '60%', borderRight: '1px solid #000000', padding: '4px 6px' }}>
            <div style={{ fontWeight: 'bold', fontSize: '0.78rem' }}>
              M/s. : &nbsp;{invoice.client || '-'}
            </div>
            <div style={{ paddingLeft: '36px', minHeight: '28px', whiteSpace: 'pre-wrap' }}>
              {invoice.clientAddress || '-'}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
              <span><strong>Place of Supply :</strong> {invoice.placeOfSupply || '24-Gujarat'}</span>
              <span><strong>{invoice.contactPerson || ''}</strong></span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2px' }}>
              <span><strong>GSTIN No.:</strong> {invoice.clientGstNo || '-'}</span>
              <span><strong>Mo. :</strong> {invoice.clientMobile || '-'}</span>
            </div>
          </div>

          <div style={{ width: '40%', padding: '4px 6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span><strong>Bill No. :</strong> {invoice.invoiceNo || '-'}</span>
              <span><strong>Bill Date :</strong> {invoice.date || '-'}</span>
            </div>
            <div style={{ marginTop: '2px' }}><strong>W.O. Date :</strong> {invoice.workOrderDate ? String(invoice.workOrderDate).slice(0, 10) : '-'}</div>
            <div style={{ marginTop: '2px' }}><strong>W.O. No. :</strong> {invoice.workOrderNo || '-'}</div>
            <div style={{ marginTop: '2px', borderTop: '1px solid #000000', paddingTop: '2px' }}>
              <strong>UAN :</strong> {invoice.uan || invoice.companyUdyamNo || '-'}
            </div>
            <div style={{ marginTop: '2px' }}><strong>MODE OF PAYMENT :</strong> {invoice.modeOfPayment || 'NEFT/RTGS/NET'}</div>
            <div style={{ marginTop: '2px' }}><strong>REF. Q.P.I No. :</strong> {invoice.refQpiNo || ''}</div>
          </div>
        </div>

        {/* 4. Main Product / Service Table */}
        <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
          <colgroup>
            <col style={{ width: '6%' }} />
            <col style={{ width: '44%' }} />
            <col style={{ width: '8%' }} />
            <col style={{ width: '10%' }} />
            <col style={{ width: '11%' }} />
            <col style={{ width: '8%' }} />
            <col style={{ width: '13%' }} />
          </colgroup>
          <thead>
            <tr style={{ borderBottom: '1px solid #000000', textAlign: 'center', fontWeight: 'bold' }}>
              <th style={{ padding: '3px 2px', borderRight: '1px solid #000000' }}>SrNo</th>
              <th style={{ padding: '3px 4px', borderRight: '1px solid #000000' }}>Product Name</th>
              <th style={{ padding: '3px 2px', borderRight: '1px solid #000000' }}>HSN/SAC</th>
              <th style={{ padding: '3px 2px', borderRight: '1px solid #000000' }}>Qty</th>
              <th style={{ padding: '3px 2px', borderRight: '1px solid #000000' }}>Rate</th>
              <th style={{ padding: '3px 2px', borderRight: '1px solid #000000' }}>GST %</th>
              <th style={{ padding: '3px 4px' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => {
              const rowAmt = Number(item.amount) || (Number(item.qty || 1) * Number(item.rate || 0));
              return (
                <tr key={idx}>
                  <td style={{ textAlign: 'center', padding: '4px 2px', borderRight: '1px solid #000000', verticalAlign: 'top' }}>{item.srNo || idx + 1}</td>
                  <td style={{ padding: '4px 5px', borderRight: '1px solid #000000', verticalAlign: 'top' }}>
                    <div>{item.productName}</div>
                    {item.itemCode && <div style={{ fontWeight: 'bold', marginTop: '2px' }}>Item code : &nbsp;{item.itemCode}</div>}
                  </td>
                  <td style={{ textAlign: 'center', padding: '4px 2px', borderRight: '1px solid #000000', verticalAlign: 'top' }}>{item.hsnSac || '998346'}</td>
                  <td style={{ textAlign: 'right', padding: '4px 4px', borderRight: '1px solid #000000', verticalAlign: 'top' }}>{Number(item.qty || 1).toFixed(3)}</td>
                  <td style={{ textAlign: 'right', padding: '4px 4px', borderRight: '1px solid #000000', verticalAlign: 'top' }}>{Number(item.rate || 0).toFixed(2)}</td>
                  <td style={{ textAlign: 'right', padding: '4px 4px', borderRight: '1px solid #000000', verticalAlign: 'top' }}>{Number(item.gstPercent ?? 18).toFixed(2)}</td>
                  <td style={{ textAlign: 'right', padding: '4px 4px', verticalAlign: 'top' }}>{rowAmt.toFixed(2)}</td>
                </tr>
              );
            })}
            {/* Spacer row to maintain reference table height */}
            <tr style={{ height: `${Math.max(20, 95 - items.length * 14)}mm` }}>
              <td style={{ borderRight: '1px solid #000000' }} />
              <td style={{ borderRight: '1px solid #000000' }} />
              <td style={{ borderRight: '1px solid #000000' }} />
              <td style={{ borderRight: '1px solid #000000' }} />
              <td style={{ borderRight: '1px solid #000000' }} />
              <td style={{ borderRight: '1px solid #000000' }} />
              <td />
            </tr>
          </tbody>
        </table>

        {/* 5. GSTIN, PAN & Sub Total */}
        <div style={{ display: 'flex', borderTop: '1px solid #000000', borderBottom: '1px solid #000000', fontWeight: 'bold', backgroundColor: '#f8fafc' }}>
          <div style={{ width: '44%', padding: '3px 6px' }}>GSTIN No.: &nbsp;{companyGstin}</div>
          <div style={{ width: '24%', padding: '3px 6px', borderRight: '1px solid #000000' }}>PAN No.: &nbsp;{companyPan}</div>
          <div style={{ width: '32%', padding: '3px 6px', display: 'flex', justifyContent: 'space-between' }}>
            <span>Sub Total</span>
            <span>{subTotal.toFixed(2)}</span>
          </div>
        </div>

        {/* 6. Bank Details & Tax Calculation */}
        <div style={{ display: 'flex', borderBottom: '1px solid #000000' }}>
          <div style={{ width: '68%', borderRight: '1px solid #000000' }}>
            <div style={{ padding: '4px 6px', borderBottom: '1px solid #000000' }}>
              <div><strong>Bank Name</strong> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {company?.bank_name || 'HDFC BANK'}</div>
              <div><strong>Branch Name</strong> &nbsp;&nbsp;&nbsp;&nbsp;: {company?.branch_name || 'GONDAL'}</div>
              <div><strong>Bank A/c. No.</strong> &nbsp;&nbsp;&nbsp;: {company?.account_no || '50200094473602'}</div>
              <div><strong>RTGS/IFSC Code</strong> : {company?.ifsc_code || 'HDFC0000550'}</div>
            </div>
            <div style={{ padding: '4px 6px', borderBottom: '1px solid #000000' }}>
              <strong>Total GST :</strong> &nbsp;<em>{numToWords(totalGst)}</em>
            </div>
            <div style={{ padding: '4px 6px', borderBottom: '1px solid #000000' }}>
              <strong>Bill Amount :</strong> &nbsp;<em>{numToWords(grandTotal)}</em>
            </div>
            <div style={{ padding: '3px 6px' }}>
              <strong>Note :</strong> {invoice.note || ''}
            </div>
          </div>

          <div style={{ width: '32%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ padding: '4px 6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                <span>Taxable Amount</span>
                <span>{subTotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3px' }}>
                <span>CGST</span>
                <span>{halfRate.toFixed(2)}%</span>
                <span>{cgstAmt.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2px' }}>
                <span>SGST</span>
                <span>{halfRate.toFixed(2)}%</span>
                <span>{sgstAmt.toFixed(2)}</span>
              </div>
            </div>

            <div style={{ borderTop: '1px solid #000000', padding: '5px 6px', backgroundColor: '#f1f5f9', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '0.88rem' }}>
              <span>Grand Total</span>
              <span>{formatCurrency(grandTotal)}</span>
            </div>
          </div>
        </div>

        {/* 7. Terms & Conditions + Authorization */}
        <div style={{ display: 'flex', padding: '5px 6px', minHeight: '115px' }}>
          <div style={{ width: '64%', fontSize: '0.66rem', lineHeight: 1.3 }}>
            <div style={{ fontWeight: 'bold', textDecoration: 'underline', marginBottom: '2px' }}>Terms & Condition :</div>
            <div>1. The sample is accepted by us subject to general condition of services which is available on request.</div>
            <div>2. The testing is been performed to the best of our ability &amp; total liability of our laboratory is limited to the invoice charges only.</div>
            <div>3. No complaints regarding this invoice will be entertained unless reporting within 7 days.</div>
            <div>4. Payment requested by Cheque/D.D or RTGS/NEFT within 7 Days.</div>
            <div>5. Interest @24% p.a. will be charged if payment is not made within due date.</div>
            <div>6. "Subject to 'GONDAL' Jurisdiction only. &nbsp;E.&amp;.O.E"</div>
            <div style={{ fontWeight: 'bold', marginTop: '6px', fontSize: '0.67rem', whiteSpace: 'nowrap' }}>
              *2% TDS DEDUCTION APPLICABLE ON ALL TECHNICAL TESTING &amp; ANALYSIS SERVICES.
            </div>
          </div>

          <div style={{ width: '36%', textAlign: 'right', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '0.76rem' }}>Thanking you for your business!</div>
              <div style={{ fontWeight: 'bold', fontSize: '0.72rem', marginTop: '2px' }}>For, {String(companyName).toUpperCase()}</div>
            </div>

            <div style={{ minHeight: '45px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
              {company?.signature && (
                <img src={company.signature} alt="Signature" style={{ maxHeight: '45px', objectFit: 'contain' }} />
              )}
            </div>

            <div style={{ fontWeight: 'bold', fontSize: '0.72rem' }}>(Authorized Signatory)</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaxInvoiceDocument;

