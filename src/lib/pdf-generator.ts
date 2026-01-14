import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { LoadCalculationData, CalculationResult } from "@/types/load-calculation";

export function generateLoadCalculationPDF(
  data: LoadCalculationData,
  result: CalculationResult
): void {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  
  // Add footer function with page numbers
  const addFooter = () => {
    const totalPages = (doc as any).internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setFont("helvetica", "normal");
      
      // Page number on the left
      doc.text(
        `Page ${i} of ${totalPages}`,
        14,
        pageHeight - 10
      );
      
      // Reference number in center
      doc.text(
        `Reference / Permit #: ${data.projectInfo.jobNumber}`,
        pageWidth / 2,
        pageHeight - 10,
        { align: "center" }
      );
      
      // Date on the right
      doc.text(
        `Generated: ${new Date().toLocaleDateString('en-US')}`,
        pageWidth - 14,
        pageHeight - 10,
        { align: "right" }
      );
    }
  };
  
  // Header
  doc.setFontSize(9);
  doc.text("Prepared by:", 14, 20);
  doc.text(`${data.projectInfo.preparedBy}, ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`, 14, 24);
  doc.text(`${data.projectInfo.company} • License: #${data.projectInfo.license}`, 14, 28);
  doc.text(`${data.projectInfo.phone}   •   ${data.projectInfo.email}`, 14, 32);

  doc.text("Load calculation for:", pageWidth - 14, 20, { align: "right" });
  doc.text(data.projectInfo.address, pageWidth - 14, 24, { align: "right" });
  doc.text(`${data.projectInfo.city} ${data.projectInfo.state}, ${data.projectInfo.zipCode}`, pageWidth - 14, 28, { align: "right" });
  doc.text(`Reference / Permit #: ${data.projectInfo.jobNumber}`, pageWidth - 14, 32, { align: "right" });

  let yPos = 42;

  // General Load
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("General load", 14, yPos);
  yPos += 4;

  const generalLoadBody = [];
  if (data.generalLoad.squareFootage > 0) {
    generalLoadBody.push(["General lighting and receptacles", `${data.generalLoad.squareFootage.toLocaleString()} ft²`, "3 VA", `${(data.generalLoad.squareFootage * 3).toLocaleString()} VA`]);
  }
  if (data.generalLoad.smallApplianceCircuits > 0) {
    generalLoadBody.push(["Small appliance circuits", data.generalLoad.smallApplianceCircuits.toString(), "1,500 VA", `${(data.generalLoad.smallApplianceCircuits * 1500).toLocaleString()} VA`]);
  }
  if (data.generalLoad.laundryCircuits > 0) {
    generalLoadBody.push(["Laundry circuits", data.generalLoad.laundryCircuits.toString(), "1,500 VA", `${(data.generalLoad.laundryCircuits * 1500).toLocaleString()} VA`]);
  }

  autoTable(doc, {
    startY: yPos,
    head: [["Description", "Count", "VA", "Total"]],
    body: generalLoadBody,
    theme: "striped",
    styles: { fontSize: 8, cellPadding: 2 },
    headStyles: { fillColor: [240, 240, 240], textColor: [0, 0, 0], fontStyle: "bold", fontSize: 8 },
    alternateRowStyles: { fillColor: [250, 250, 250] },
    margin: { bottom: 20 },
  });

  yPos = (doc as any).lastAutoTable.finalY + 6;

  // Heating Load - filter out zero-count loads
  const activeHeatingLoads = data.heatingLoads.filter(load => load.count > 0);
  if (activeHeatingLoads.length > 0) {
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("Heating load", 14, yPos);
    yPos += 4;

    autoTable(doc, {
      startY: yPos,
      head: [["Description", "Count", "VA", "Total"]],
      body: activeHeatingLoads.map(load => [
        load.name,
        load.count.toString(),
        `${load.vaPerItem.toLocaleString()} VA`,
        `${(load.count * load.vaPerItem).toLocaleString()} VA`
      ]),
      theme: "striped",
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [240, 240, 240], textColor: [0, 0, 0], fontStyle: "bold", fontSize: 8 },
      alternateRowStyles: { fillColor: [250, 250, 250] },
      margin: { bottom: 20 },
    });

    yPos = (doc as any).lastAutoTable.finalY + 6;
  }

  // Cooling Load - filter out zero-count loads
  const activeCoolingLoads = data.coolingLoads.filter(load => load.count > 0);
  if (activeCoolingLoads.length > 0) {
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("Cooling load", 14, yPos);
    yPos += 4;

    autoTable(doc, {
      startY: yPos,
      head: [["Description", "Count", "VA", "Total"]],
      body: activeCoolingLoads.map(load => [
        load.name,
        load.count.toString(),
        `${load.vaPerItem.toLocaleString()} VA`,
        `${(load.count * load.vaPerItem).toLocaleString()} VA`
      ]),
      theme: "striped",
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [240, 240, 240], textColor: [0, 0, 0], fontStyle: "bold", fontSize: 8 },
      alternateRowStyles: { fillColor: [250, 250, 250] },
      margin: { bottom: 20 },
    });

    yPos = (doc as any).lastAutoTable.finalY + 6;
  }

  // Other Load - filter out zero-count loads
  const activeOtherLoads = data.otherLoads.filter(load => load.count > 0);
  if (activeOtherLoads.length > 0) {
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("Other load", 14, yPos);
    yPos += 4;

    autoTable(doc, {
      startY: yPos,
      head: [["Description", "Count", "VA", "Total"]],
      body: activeOtherLoads.map(load => [
        load.name,
        load.count.toString(),
        `${load.vaPerItem.toLocaleString()} VA`,
        `${(load.count * load.vaPerItem).toLocaleString()} VA`
      ]),
      theme: "striped",
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [240, 240, 240], textColor: [0, 0, 0], fontStyle: "bold", fontSize: 8 },
      alternateRowStyles: { fillColor: [250, 250, 250] },
      margin: { bottom: 20 },
    });

    yPos = (doc as any).lastAutoTable.finalY + 6;
  }

  // EVSE Load - filter out zero-count loads (calculated at 100% per NEC 625.42)
  const activeEVSELoads = data.evseLoads.filter(load => load.count > 0);
  if (activeEVSELoads.length > 0) {
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("EVSE load (per NEC 625.42 - calculated at 100%)", 14, yPos);
    yPos += 4;

    autoTable(doc, {
      startY: yPos,
      head: [["Description", "Count", "VA", "Total"]],
      body: activeEVSELoads.map(load => [
        load.name,
        load.count.toString(),
        `${load.vaPerItem.toLocaleString()} VA`,
        `${(load.count * load.vaPerItem).toLocaleString()} VA`
      ]),
      theme: "striped",
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [240, 240, 240], textColor: [0, 0, 0], fontStyle: "bold", fontSize: 8 },
      alternateRowStyles: { fillColor: [250, 250, 250] },
      margin: { bottom: 20 },
    });

    yPos = (doc as any).lastAutoTable.finalY + 6;
  }

  // Final Calculation
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Final calculation", 14, yPos);
  yPos += 4;

  autoTable(doc, {
    startY: yPos,
    body: [
      ["First 8,000 VA at 100% (per NEC 220.82(B)(1))", `${result.first8000VA.toLocaleString()} VA`],
      ["Remaining load at 40% (per NEC 220.82(B)(1))", `${result.remainingLoad.toLocaleString()} VA`],
      ["HVAC load (per NEC 220.82(C))", `${result.hvacLoad.toLocaleString()} VA`],
      ["EVSE load at 100% (per NEC 625.42)", `${result.evseLoadTotal.toLocaleString()} VA`],
      ["Total calculated load for single dwelling unit", `${result.totalCalculatedLoad.toLocaleString()} VA`],
      ["Calculated amperage (load / 240V)", `${result.calculatedAmperage} A`],
      ["Existing or proposed service amperage", `${result.proposedServiceAmperage} A`],
    ],
    theme: "striped",
    styles: { fontSize: 8, fontStyle: "bold", cellPadding: 2 },
    alternateRowStyles: { fillColor: [250, 250, 250] },
    margin: { bottom: 20 },
  });

  // Add footer with page numbers
  addFooter();

  // Save
  const fileName = `Load_calculation_-_${new Date().toISOString().split('T')[0]}_-_${data.projectInfo.address.replace(/\s+/g, '_')}.pdf`;
  doc.save(fileName);
}
