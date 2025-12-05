import jsPDF from "jspdf";
import "jspdf-autotable";

export const generateProjectPDF = (project) => {
  const doc = new jsPDF();

  // 🏢 Company info
  const logoUrl = "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg";
  const companyName = "Your Company Name";
  const currentDate = new Date().toLocaleDateString();

  // ✅ Define reusable header
  const addHeader = () => {
    doc.addImage(logoUrl, "PNG", 14, 10, 20, 20);
    doc.setFontSize(16);
    doc.text(companyName, 40, 20);
    doc.setFontSize(10);
    doc.text(`Date: ${currentDate}`, 195, 15, { align: "right" });
    doc.line(10, 32, 200, 32); // Divider line
  };

  // Add header for the first page
  addHeader();

  // Title
  doc.setFontSize(14);
  doc.text("Project Summary", 105, 45, { align: "center" });

  // Project details
  const detailsY = 60;
  const projectDetails = [
    ["Project Name", project.name || "—"],
    ["Client", project.client || "—"],
    ["Location", project.location || "—"],
    ["Manager", project.manager || "—"],
    ["Status", project.status || "—"],
    ["Value", `₹${project.value || "—"}`],
  ];

  doc.autoTable({
    startY: detailsY,
    body: projectDetails.map(([label, value]) => [label, value]),
    styles: { fontSize: 12, cellPadding: 5 },
    theme: "grid",
    columnStyles: { 0: { fontStyle: "bold" } },
  });

  // Example long table or data (so it spans multiple pages)
  const activities = [
    ["Survey", "Team A", "Completed", "Site ready"],
    ["Installation", "Team B", "Ongoing", "90% complete"],
    ["Testing", "Team C", "Pending", "Scheduled for tomorrow"],
  ];

  doc.autoTable({
    startY: doc.lastAutoTable.finalY + 10,
    head: [["Task", "Assigned To", "Progress", "Remarks"]],
    body: activities,
    styles: { fontSize: 10 },
    headStyles: { fillColor: [60, 120, 216], textColor: 255 },
    didDrawPage: addHeader, // 👈 Adds header to each new page
  });

  // Save file
  doc.save(`${project.name || "Project"}_Report.pdf`);
};
