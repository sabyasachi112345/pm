// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import EditProjectModal from "./modals/EditProjectModal";
// import { jsPDF } from "jspdf";

// export default function ProjectList({ projects = [], onDelete, onUpdate }) {
//   const [editing, setEditing] = useState(null);

//   return (
//     <div>
//       <h2>Projects</h2>

//       <table style={{ width: "100%", borderCollapse: "collapse" }}>
//         <thead>
//           <tr>
//             <th>Name</th><th>Status</th><th>Client</th>
//             <th>Manager</th><th>Value</th><th>Location</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {projects.map((p) => (
//             <tr key={p.id}>
//               <td>{p.projectName}</td>
//               <td>{p.status}</td>
//               <td>{p.client}</td>
//               <td>{p.manager}</td>
//               <td>{p.value}</td>
//               <td>{p.location}</td>
//               <td>
//                 <Link to={`/beneficiation/${p.id}`}>
//                   <button>Open</button>
//                 </Link>

//                 <button onClick={() => setEditing(p)} style={{ marginLeft: 8 }}>
//                   Edit
//                 </button>

//                 <button
//                   onClick={() => onDelete(p.id)}
//                   style={{ marginLeft: 8 }}
//                 >
//                   Delete
//                 </button>

//                 <button
//                   onClick={() => {
//                     const doc = new jsPDF();
//                     doc.text(`Project: ${p.projectName}`, 10, 20);
//                     doc.save(`${p.projectName}.pdf`);
//                   }}
//                   style={{ marginLeft: 8 }}
//                 >
//                   PDF
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {editing && (
//         <EditProjectModal
//           project={editing}
//           onClose={() => setEditing(null)}
//           onSave={(updated) => onUpdate(editing.id, updated)}
//         />
//       )}
//     </div>
//   );
// }



import React, { useState } from "react";
import { Link } from "react-router-dom";
import EditProjectModal from "./modals/EditProjectModal";
import { jsPDF } from "jspdf";

export default function ProjectList({ projects, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(null);

  return (
    <div>
      <h2>Projects</h2>

      <table style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Name</th><th>Status</th><th>Client</th><th>Manager</th>
            <th>Value</th><th>Location</th><th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {projects.map((p) => (
            <tr key={p.id}>
              <td>{p.projectName}</td>
              <td>{p.status}</td>
              <td>{p.client}</td>
              <td>{p.manager}</td>
              <td>{p.value}</td>
              <td>{p.location}</td>

              <td>
                <Link to={`/beneficiation/${p.id}`}>
                  <button>Open</button>
                </Link>

                <button onClick={() => setEditing(p)}>Edit</button>

                <button onClick={() => onDelete(p.id)}>Delete</button>

                <button
                  onClick={() => {
                    const doc = new jsPDF();
                    doc.text(`Project: ${p.projectName}`, 10, 20);
                    doc.save(`${p.projectName}.pdf`);
                  }}
                >
                  PDF
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editing && (
        <EditProjectModal
          project={editing}
          onClose={() => setEditing(null)}
          onSave={(updated) => onUpdate(updated)}
        />
      )}
    </div>
  );
}
