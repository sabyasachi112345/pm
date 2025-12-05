// src/components/generateProjectPDF.js
import jsPDF from "jspdf";
import "jspdf-autotable";

export const generateProjectPDF = async (project) => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Project Details", 14, 22);

  doc.setFontSize(12);
  doc.text(`Name: ${project.name}`, 14, 40);
  doc.text(`Status: ${project.status}`, 14, 50);

  if (project.created_at) {
    doc.text(`Created At: ${new Date(project.created_at).toLocaleString()}`, 14, 60);
  }

  doc.save(`${project.name.replace(/\s+/g, "_")}_details.pdf`);
};
