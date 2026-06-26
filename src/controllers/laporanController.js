const ReservasiModel = require('../models/reservasiModel');
const PelangganModel = require('../models/pelangganModel');
const LapanganModel = require('../models/lapanganModel');
const PDFDocument = require('pdfkit');
const ExcelJS = require('exceljs');

// ADMIN: dashboard summary
const getDashboardSummary = async (req, res) => {
  try {
    const totalPelanggan = await PelangganModel.countAll();
    const totalReservasi = await ReservasiModel.countAll();
    const totalLapangan = await LapanganModel.countAll();
    const totalPendapatan = await ReservasiModel.getPendapatan();

    res.json({
      total_pelanggan: totalPelanggan,
      total_reservasi: totalReservasi,
      total_lapangan: totalLapangan,
      total_pendapatan: totalPendapatan,
    });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// ADMIN: laporan transaksi (harian/mingguan/bulanan via query startDate-endDate)
const getLaporanTransaksi = async (req, res) => {
  try {
    const { start_date, end_date } = req.query;

    if (!start_date || !end_date) {
      return res.status(400).json({ message: 'start_date dan end_date wajib diisi' });
    }

    const data = await ReservasiModel.getLaporan(start_date, end_date);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// ADMIN: export laporan ke PDF
const exportLaporanPDF = async (req, res) => {
  try {
    const { start_date, end_date } = req.query;
    const data = await ReservasiModel.getLaporan(start_date, end_date);

    const doc = new PDFDocument({ margin: 40 });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=laporan_${start_date}_${end_date}.pdf`);

    doc.pipe(res);

    doc.fontSize(16).text('Laporan Transaksi Reservasi Lapangan Futsal', { align: 'center' });
    doc.fontSize(10).text(`Periode: ${start_date} - ${end_date}`, { align: 'center' });
    doc.moveDown(2);

    let totalPendapatan = 0;

    data.forEach((item, index) => {
      doc
        .fontSize(10)
        .text(
          `${index + 1}. ${item.tanggal} | ${item.nama_lapangan} | ${item.nama_pelanggan} | ` +
          `${item.jam_mulai}-${item.jam_selesai} | Rp${item.total_bayar} | ${item.status}`
        );
      totalPendapatan += Number(item.total_bayar);
    });

    doc.moveDown(1);
    doc.fontSize(12).text(`Total Pendapatan: Rp${totalPendapatan}`, { align: 'right' });

    doc.end();
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// ADMIN: export laporan ke Excel
const exportLaporanExcel = async (req, res) => {
  try {
    const { start_date, end_date } = req.query;
    const data = await ReservasiModel.getLaporan(start_date, end_date);

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Laporan Transaksi');

    sheet.columns = [
      { header: 'Tanggal', key: 'tanggal', width: 15 },
      { header: 'Lapangan', key: 'nama_lapangan', width: 20 },
      { header: 'Pelanggan', key: 'nama_pelanggan', width: 20 },
      { header: 'Jam Mulai', key: 'jam_mulai', width: 12 },
      { header: 'Jam Selesai', key: 'jam_selesai', width: 12 },
      { header: 'Total Bayar', key: 'total_bayar', width: 15 },
      { header: 'Status', key: 'status', width: 12 },
    ];

    data.forEach((item) => sheet.addRow(item));

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename=laporan_${start_date}_${end_date}.xlsx`);

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

module.exports = {
  getDashboardSummary,
  getLaporanTransaksi,
  exportLaporanPDF,
  exportLaporanExcel,
};