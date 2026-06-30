import { GarmentTemplate } from './templates';

export const exportToDXF = (template: GarmentTemplate, filename: string) => {
  let dxfContent = "0\nSECTION\n2\nENTITIES\n";

  template.pieces.forEach((piece) => {
    dxfContent += "0\nLWPOLYLINE\n5\n" + Math.random().toString(16).substring(2, 5) + "\n100\nAcDbEntity\n8\n0\n100\nAcDbPolyline\n90\n" + piece.points.length + "\n70\n1\n";

    piece.points.forEach(([x, y]) => {
      dxfContent += "10\n" + x.toFixed(4) + "\n20\n" + y.toFixed(4) + "\n";
    });
  });

  dxfContent += "0\nENDSEC\n0\nEOF";

  const blob = new Blob([dxfContent], { type: 'application/dxf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  console.log(`Exported ${filename} successfully.`);
};
