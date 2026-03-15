import { useState } from "react";
import Upload from "./components/Upload";
import PreviewTable from "./components/PreviewTable";

function App() {
  const [data, setData] = useState([]);

  return (
    <div style={{padding:"30px"}}>
      <h1>Tenant Meter Billing System</h1>
      <Upload setData={setData} />
      {data.length > 0 && <PreviewTable rows={data.slice(0,10)} />}
    </div>
  );
}

export default App;
