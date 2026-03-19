'use client';

import { Product } from '../types/product';

interface PDFGeneratorProps {
  products: Product[];
  companyName?: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PdfMakeType = any;

export default function PDFGenerator({ products, companyName = 'Ürün Kataloğu' }: PDFGeneratorProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
    }).format(price);
  };

  const generatePDF = async () => {
    if (products.length === 0) return;

    const pdfMakeModule = await import('pdfmake/build/pdfmake');
    const pdfFontsModule = await import('pdfmake/build/vfs_fonts');
    
    const pdfMake = pdfMakeModule.default as PdfMakeType;
    const pdfFonts = pdfFontsModule.default as PdfMakeType;
    
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    pdfMake.vfs = pdfFonts.pdfMake?.vfs || pdfFonts.vfs;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const tableBody: any[][] = [
      [
        { text: 'Görsel', style: 'tableHeader' },
        { text: 'Ürün', style: 'tableHeader' },
        { text: 'Kategori', style: 'tableHeader' },
        { text: 'Fiyat', style: 'tableHeader' },
        { text: 'Stok', style: 'tableHeader' },
      ],
    ];

    for (const product of products) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const row: any[] = [
        product.image
          ? { image: product.image, width: 60, height: 60, fit: [60, 60] }
          : { text: 'Görsel yok', style: 'noImage' },
        { text: product.name, style: 'productName' },
        { text: product.category, style: 'category' },
        { text: formatPrice(product.price), style: 'price' },
        { text: product.stock.toString(), style: 'stock' },
      ];
      tableBody.push(row);
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const docDefinition: any = {
      content: [
        {
          text: companyName,
          style: 'header',
          alignment: 'center',
        },
        {
          text: 'Ürün Kataloğu',
          style: 'subheader',
          alignment: 'center',
          margin: [0, 0, 0, 10],
        },
        {
          text: new Date().toLocaleDateString('tr-TR'),
          style: 'date',
          alignment: 'center',
          margin: [0, 0, 0, 20],
        },
        {
          table: {
            headerRows: 1,
            widths: ['auto', '*', 'auto', 'auto', 'auto'],
            body: tableBody,
          },
          layout: {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            fillColor: function (rowIndex: number) {
              return rowIndex === 0 ? '#f3f4f6' : null;
            },
            hLineWidth: function () {
              return 1;
            },
            vLineWidth: function () {
              return 1;
            },
            hLineColor: function () {
              return '#e5e7eb';
            },
            vLineColor: function () {
              return '#e5e7eb';
            },
            paddingLeft: function () {
              return 8;
            },
            paddingRight: function () {
              return 8;
            },
            paddingTop: function () {
              return 8;
            },
            paddingBottom: function () {
              return 8;
            },
          },
        },
        {
          text: `Toplam ${products.length} ürün`,
          style: 'footer',
          alignment: 'center',
          margin: [0, 20, 0, 0],
        },
      ],
      styles: {
        header: {
          fontSize: 24,
          bold: true,
          color: '#111827',
          margin: [0, 0, 0, 5],
        },
        subheader: {
          fontSize: 16,
          color: '#6b7280',
        },
        date: {
          fontSize: 10,
          color: '#9ca3af',
        },
        tableHeader: {
          bold: true,
          fontSize: 12,
          color: '#374151',
          fillColor: '#f3f4f6',
        },
        productName: {
          fontSize: 11,
          bold: true,
          color: '#111827',
        },
        category: {
          fontSize: 10,
          color: '#2563eb',
        },
        price: {
          fontSize: 11,
          bold: true,
          color: '#059669',
        },
        stock: {
          fontSize: 10,
          color: '#6b7280',
        },
        noImage: {
          fontSize: 9,
          color: '#9ca3af',
          italics: true,
        },
        footer: {
          fontSize: 10,
          color: '#9ca3af',
        },
      },
      defaultStyle: {
        font: 'Roboto',
      },
    };

    pdfMake.createPdf(docDefinition).download(`${companyName.replace(/\s+/g, '_')}_Katalog.pdf`);
  };

  return (
    <button
      onClick={generatePDF}
      disabled={products.length === 0}
      className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      PDF Katalog İndir
    </button>
  );
}
