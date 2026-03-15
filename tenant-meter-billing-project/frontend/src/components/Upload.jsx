import React from "react";
import { parseExcelFile } from "../utils/parseExcel";

export default function Upload({ setData }) {

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    const rows = await parseExcelFile(file);
    setData(rows);
  };

  return (
    <div>
      <h3>Upload Tenant Meter File</h3>
      <input type="file" accept=".xlsx,.xls,.csv" onChange={handleUpload} />
    </div>
  );
}
