const PDFDocument = require('pdfkit');
const ExcelJS = require('exceljs');

async function exportPDF(data, title = 'Report') {
  const doc = new PDFDocument();
  let buffers = [];
  doc.on('data', buffers.push.bind(buffers));
  doc.on('end', () => {});
  doc.fontSize(18).text(title, { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text(JSON.stringify(data, null, 2));
  doc.end();
  return new Promise(resolve => {
    doc.on('end', () => {
      resolve(Buffer.concat(buffers));
    });
  });
}

async function exportExcel(data, sheetName = 'Report') {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet(sheetName);
  if (Array.isArray(data) && data.length > 0) {
    sheet.columns = Object.keys(data[0]).map(key => ({ header: key, key }));
    data.forEach(row => sheet.addRow(row));
  }
  return workbook.xlsx.writeBuffer();
}

module.exports = { exportPDF, exportExcel }; 