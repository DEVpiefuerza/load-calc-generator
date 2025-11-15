import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { LoadCalculationData, CalculationResult } from "@/types/load-calculation";

export function generateLoadCalculationPDF(
  data: LoadCalculationData,
  result: CalculationResult
): void {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  
  // Header
  doc.setFontSize(10);
  doc.text("Prepared by:", 14, 20);
  doc.text(`${data.projectInfo.preparedBy}, ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`, 14, 25);
  doc.text(`${data.projectInfo.company} • License: #${data.projectInfo.license}`, 14, 30);
  doc.text(`${data.projectInfo.phone}   •   ${data.projectInfo.email}`, 14, 35);

  doc.text("Load calculation for:", pageWidth - 14, 20, { align: "right" });
  doc.text(data.projectInfo.address, pageWidth - 14, 25, { align: "right" });
  doc.text(`${data.projectInfo.city} ${data.projectInfo.state}, ${data.projectInfo.zipCode}`, pageWidth - 14, 30, { align: "right" });
  doc.text(`Job #: ${data.projectInfo.jobNumber}`, pageWidth - 14, 35, { align: "right" });

  let yPos = 50;

  // General Load
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("General load", 14, yPos);
  yPos += 5;

  autoTable(doc, {
    startY: yPos,
    head: [["Count", "VA", "Total"]],
    body: [
      [`${data.generalLoad.squareFootage.toLocaleString()} ft²`, "3 VA", `${(data.generalLoad.squareFootage * 3).toLocaleString()} VA`],
      [data.generalLoad.smallApplianceCircuits.toString(), "1,500 VA", `${(data.generalLoad.smallApplianceCircuits * 1500).toLocaleString()} VA`],
      [data.generalLoad.laundryCircuits.toString(), "1,500 VA", `${(data.generalLoad.laundryCircuits * 1500).toLocaleString()} VA`],
    ],
    theme: "plain",
    styles: { fontSize: 10 },
  });

  yPos = (doc as any).lastAutoTable.finalY + 10;

  // Heating Load
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Heating load", 14, yPos);
  yPos += 5;

  autoTable(doc, {
    startY: yPos,
    head: [["Count", "VA", "Total"]],
    body: data.heatingLoad.heatingVA > 0 
      ? [["1", `${data.heatingLoad.heatingVA.toLocaleString()} VA`, `${data.heatingLoad.heatingVA.toLocaleString()} VA`]]
      : [["—", "—", "—"]],
    theme: "plain",
    styles: { fontSize: 10 },
  });

  yPos = (doc as any).lastAutoTable.finalY + 10;

  // Cooling Load
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Cooling load", 14, yPos);
  yPos += 5;

  autoTable(doc, {
    startY: yPos,
    head: [["Count", "VA", "Total"]],
    body: data.coolingLoad.acUnits > 0
      ? [[
          data.coolingLoad.acUnits.toString(),
          `${data.coolingLoad.vaPerUnit.toLocaleString()} VA`,
          `${(data.coolingLoad.acUnits * data.coolingLoad.vaPerUnit).toLocaleString()} VA`
        ]]
      : [["—", "—", "—"]],
    theme: "plain",
    styles: { fontSize: 10 },
  });

  yPos = (doc as any).lastAutoTable.finalY + 10;

  // Other Load
  if (data.otherLoads.length > 0) {
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Other load", 14, yPos);
    yPos += 5;

    autoTable(doc, {
      startY: yPos,
      head: [["Count", "VA", "Total"]],
      body: data.otherLoads.map(load => [
        load.count.toString(),
        `${load.vaPerItem.toLocaleString()} VA`,
        `${(load.count * load.vaPerItem).toLocaleString()} VA`
      ]),
      theme: "plain",
      styles: { fontSize: 10 },
    });

    yPos = (doc as any).lastAutoTable.finalY + 10;
  }

  // Final Calculation
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Final calculation", 14, yPos);
  yPos += 5;

  autoTable(doc, {
    startY: yPos,
    body: [
      ["First 8,000 VA at 100%", `${result.first8000VA.toLocaleString()} VA`],
      ["Remaining load at 40%", `${result.remainingLoad.toLocaleString()} VA`],
      ["HVAC load", `${result.hvacLoad.toLocaleString()} VA`],
      ["Total calculated load for single dwelling unit", `${result.totalCalculatedLoad.toLocaleString()} VA`],
      ["Calculated amperage (load / 240V)", `${result.calculatedAmperage} A`],
      ["Existing or proposed service amperage", `${result.proposedServiceAmperage} A`],
    ],
    theme: "plain",
    styles: { fontSize: 10, fontStyle: "bold" },
  });

  // Footer
  const footerY = doc.internal.pageSize.getHeight() - 15;
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.text(
    `Report generated on ${new Date().toLocaleDateString('en-US')}`,
    pageWidth / 2,
    footerY,
    { align: "center" }
  );

  // Save
  const fileName = `Load_calculation_-_${new Date().toISOString().split('T')[0]}_-_${data.projectInfo.address.replace(/\s+/g, '_')}.pdf`;
  doc.save(fileName);
}
