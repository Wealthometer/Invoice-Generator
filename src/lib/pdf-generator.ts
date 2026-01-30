interface InvoiceData {
  invoiceNumber: string
  clientName: string
  clientEmail: string
  clientAddress: string
  date: string
  dueDate: string
  items: Array<{
    description: string
    quantity: number
    rate: number
    amount: number
  }>
  subtotal: number
  tax: number
  total: number
  notes: string
  terms: string
}

export function generatePDF(invoice: InvoiceData) {
  // Create a new window with the invoice content
  const printWindow = window.open("", "_blank")

  if (!printWindow) {
    alert("Please allow popups to download PDF")
    return
  }

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Invoice ${invoice.invoiceNumber}</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
          line-height: 1.6;
        }
        .header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 40px;
          border-bottom: 2px solid #3b82f6;
          padding-bottom: 20px;
        }
        .company-info h1 {
          color: #3b82f6;
          margin: 0;
          font-size: 28px;
        }
        .invoice-info {
          text-align: right;
        }
        .invoice-info h2 {
          margin: 0;
          font-size: 24px;
        }
        .details {
          display: flex;
          justify-content: space-between;
          margin-bottom: 40px;
        }
        .bill-to h3, .invoice-details h3 {
          margin-bottom: 10px;
          color: #374151;
        }
        .items-table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 30px;
        }
        .items-table th {
          background-color: #f3f4f6;
          padding: 12px;
          text-align: left;
          border: 1px solid #d1d5db;
        }
        .items-table td {
          padding: 12px;
          border: 1px solid #d1d5db;
        }
        .items-table .text-right {
          text-align: right;
        }
        .items-table .text-center {
          text-align: center;
        }
        .totals {
          margin-left: auto;
          width: 300px;
        }
        .totals table {
          width: 100%;
        }
        .totals td {
          padding: 8px 0;
        }
        .total-row {
          font-weight: bold;
          font-size: 18px;
          border-top: 2px solid #374151;
        }
        .notes, .terms {
          margin-top: 30px;
        }
        .notes h4, .terms h4 {
          margin-bottom: 10px;
          color: #374151;
        }
        .footer {
          margin-top: 40px;
          text-align: center;
          color: #6b7280;
          font-size: 12px;
          border-top: 1px solid #d1d5db;
          padding-top: 20px;
        }
        @media print {
          body { margin: 0; }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="company-info">
          <h1>📄 DocuMentor</h1>
          <p>Professional Invoice</p>
        </div>
        <div class="invoice-info">
          <h2>INVOICE</h2>
          <p>#${invoice.invoiceNumber}</p>
        </div>
      </div>

      <div class="details">
        <div class="bill-to">
          <h3>Bill To:</h3>
          <p><strong>${invoice.clientName}</strong></p>
          <p>${invoice.clientEmail}</p>
          ${invoice.clientAddress ? `<p>${invoice.clientAddress.replace(/\n/g, "<br>")}</p>` : ""}
        </div>
        <div class="invoice-details">
          <h3>Invoice Details:</h3>
          <p><strong>Date:</strong> ${invoice.date}</p>
          ${invoice.dueDate ? `<p><strong>Due Date:</strong> ${invoice.dueDate}</p>` : ""}
        </div>
      </div>

      <table class="items-table">
        <thead>
          <tr>
            <th>Description</th>
            <th class="text-center">Quantity</th>
            <th class="text-center">Rate</th>
            <th class="text-right">Amount</th>
          </tr>
        </thead>
        <tbody>
          ${invoice.items
            .map(
              (item) => `
            <tr>
              <td>${item.description}</td>
              <td class="text-center">${item.quantity}</td>
              <td class="text-center">$${item.rate.toFixed(2)}</td>
              <td class="text-right">$${item.amount.toFixed(2)}</td>
            </tr>
          `,
            )
            .join("")}
        </tbody>
      </table>

      <div class="totals">
        <table>
          <tr>
            <td>Subtotal:</td>
            <td class="text-right">$${invoice.subtotal.toFixed(2)}</td>
          </tr>
          <tr>
            <td>Tax (10%):</td>
            <td class="text-right">$${invoice.tax.toFixed(2)}</td>
          </tr>
          <tr class="total-row">
            <td>Total:</td>
            <td class="text-right">$${invoice.total.toFixed(2)}</td>
          </tr>
        </table>
      </div>

      ${
        invoice.notes
          ? `
        <div class="notes">
          <h4>Notes:</h4>
          <p>${invoice.notes.replace(/\n/g, "<br>")}</p>
        </div>
      `
          : ""
      }

      ${
        invoice.terms
          ? `
        <div class="terms">
          <h4>Terms & Conditions:</h4>
          <p>${invoice.terms.replace(/\n/g, "<br>")}</p>
        </div>
      `
          : ""
      }

      <div class="footer">
        <p>Generated by DocuMentor - AI-Powered Document Generator</p>
      </div>
    </body>
    </html>
  `

  printWindow.document.write(htmlContent)
  printWindow.document.close()

  // Wait for content to load, then print
  printWindow.onload = () => {
    setTimeout(() => {
      printWindow.print()
      printWindow.close()
    }, 250)
  }
}
