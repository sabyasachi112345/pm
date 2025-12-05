import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export const generateProjectPDF = async (project) => {
  try {
    const html = `
      <div style="font-family: Arial; padding: 20px; width: 600px;">
        <h2>${project.name}</h2>
        <p><strong>Status:</strong> ${project.status}</p>
        <p><strong>Progress:</strong> ${project.progress}%</p>
        <p><strong>Manager:</strong> ${project.manager}</p>
        <p><strong>Phone:</strong> ${project.phone_number}</p>
        <p><strong>Deadline:</strong> ${project.deadline ? new Date(project.deadline).toLocaleDateString() : ""}</p>
      </div>
    `;

    const wrapper = document.createElement("div");
    wrapper.style.position = "fixed";
    wrapper.style.top = "-9999px";
    wrapper.innerHTML = html;
    document.body.appendChild(wrapper);

    const canvas = await html2canvas(wrapper, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    document.body.removeChild(wrapper);

    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const imgProps = pdf.getImageProperties(imgData);
    const imgHeight = (imgProps.height * pageWidth) / imgProps.width;

    pdf.addImage(imgData, "PNG", 0, 0, pageWidth, imgHeight);
    pdf.save(`${project.name || "project"}.pdf`);
  } catch (err) {
    console.error("PDF generation error:", err);
    alert("Failed to generate PDF.");
  }
};
