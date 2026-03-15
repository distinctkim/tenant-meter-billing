export default function PreviewTable({ rows }) {
  return (
    <table border="1" style={{marginTop:"20px"}}>
      <thead>
        <tr>
          <th>Tenant</th>
          <th>Phone</th>
          <th>Previous</th>
          <th>Current</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            <td>{row.tenant_name}</td>
            <td>{row.phone}</td>
            <td>{row.previous_reading}</td>
            <td>{row.current_reading}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
