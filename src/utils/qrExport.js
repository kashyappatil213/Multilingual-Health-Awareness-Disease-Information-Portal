/**
 * Generates high-resolution QR code PNGs and print-ready A4 PDFs.
 * Libraries are dynamically imported so normal patient pages stay ultra-lightweight.
 */

export async function generateQrDataUrl(url, size = 1024) {
  const QRCode = (await import('qrcode')).default;
  return QRCode.toDataURL(url, {
    width: size,
    margin: 4, // Guaranteed generous white quiet zone for printed paper scanning
    errorCorrectionLevel: 'H', // High error correction (30%) for paper wear/creases
    color: {
      dark: '#000000',
      light: '#FFFFFF'
    }
  });
}

export async function downloadQrPng(url, filename = 'NSS-Health-Portal-QR.png') {
  const dataUrl = await generateQrDataUrl(url, 1200);
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function downloadQrPdf(url, filename = 'NSS-Health-Portal-A4-Poster.pdf') {
  const [{ jsPDF }, qrDataUrl] = await Promise.all([
    import('jspdf'),
    generateQrDataUrl(url, 1200)
  ]);

  // Standard A4 portrait (210mm x 297mm)
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  // Outer calm border frame
  doc.setDrawColor(11, 94, 168);
  doc.setLineWidth(1.2);
  doc.rect(12, 12, 186, 273);

  // Header band
  doc.setFillColor(11, 94, 168);
  doc.rect(12, 12, 186, 40, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('NSS Health Awareness Portal', 105, 29, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.text('National Service Scheme  |  Community Health Education', 105, 39, { align: 'center' });
  doc.setFontSize(10);
  doc.text('Free  •  No Login Required  •  English  |  Hindi  |  Marathi', 105, 46, { align: 'center' });

  // Call to action
  doc.setTextColor(23, 37, 54);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('Scan Here for Free Health Information', 105, 68, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.setTextColor(61, 82, 104);
  doc.text(
    'Open your phone camera or any QR scanner app to read simple information',
    105,
    76,
    { align: 'center' }
  );
  doc.text('in English, Hindi, or Marathi — no app installation needed.', 105, 82, { align: 'center' });

  // QR Code block (108mm x 108mm with crisp white quiet zone)
  const qrSize = 108;
  const qrX = (210 - qrSize) / 2;
  const qrY = 92;

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(200, 214, 229);
  doc.setLineWidth(0.6);
  doc.rect(qrX - 6, qrY - 6, qrSize + 12, qrSize + 12, 'FD');

  doc.addImage(qrDataUrl, 'PNG', qrX, qrY, qrSize, qrSize);

  // URL under QR code
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(8, 74, 133);
  doc.text(url, 105, qrY + qrSize + 14, { align: 'center' });

  // Five diseases box
  const boxY = 224;
  doc.setFillColor(232, 242, 252);
  doc.setDrawColor(196, 222, 247);
  doc.rect(24, boxY, 162, 30, 'FD');

  doc.setTextColor(8, 74, 133);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('ONE QR Code Covers All 5 Diseases:', 105, boxY + 9, { align: 'center' });

  doc.setTextColor(23, 37, 54);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text('1. Type 2 Diabetes   •   2. Cholera   •   3. Tuberculosis (TB)', 105, boxY + 17.5, { align: 'center' });
  doc.text('4. Hypertension (High Blood Pressure)   •   5. Malaria', 105, boxY + 24.5, { align: 'center' });

  // Disclaimer & Emergency Footer
  doc.setTextColor(75, 96, 119);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.text(
    'Educational information only — not a substitute for professional medical advice, diagnosis, or treatment.',
    105,
    266,
    { align: 'center' }
  );
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(185, 28, 28);
  doc.text('Emergency Ambulance (India): 108 / 112   |   Health Helpline: 104', 105, 273, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(100, 116, 139);
  doc.text('Print at 100% scale on white A4 paper. Do not crop the white border around the QR code.', 105, 280, { align: 'center' });

  doc.save(filename);
}
