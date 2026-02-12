import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import axios from "axios";

const exportPDF = async () => {
  const res = await axios.get("/api/books");

  const doc = new jsPDF();

  const tableColumn = ["Judul", "Penulis", "Tahun"];
  const tableRows = [];

  res.data.data.forEach(book => {
    tableRows.push([
      book.title,
      book.author,
      book.year
    ]);
  });

  autoTable(doc, {
    head: [tableColumn],
    body: tableRows,
  });

  doc.save("laporan-buku.pdf");
};

export default exportPDF