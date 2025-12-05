import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export const exportProjectsToExcel = (projects = []) => {
  if (!projects || projects.length === 0) {
    alert("No projects to export");
    return;
  }

  const data = projects.map((p) => ({
    id: p.id,
    name: p.name,
    status: p.status,
    progress: p.progress,
    manager: p.manager,
    phone_number: p.phone_number,
    deadline: p.deadline ? new Date(p.deadline).toLocaleDateString() : "",
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Projects");

  const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
  const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
  saveAs(blob, `Projects_${new Date().toISOString().slice(0,10)}.xlsx`);
};
