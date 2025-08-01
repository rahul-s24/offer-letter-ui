import React, { useState } from "react";
import "./App.css";



function App() {
  const [employeeName, setEmployeeName] = useState("");
  const [letter, setLetter] = useState("");
  const [pdfFile, setPdfFile] = useState("");
  const [loading, setLoading] = useState(false);
  const generateLetter = async () => {
  setLoading(true);
  const response = await fetch("http://localhost:8000/generate-letter", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ employee_name: employeeName })
  });

  const data = await response.json();
  if (data.status === "success") {
    setLetter(data.offer_letter);
    setPdfFile(data.pdf_file);  
  } else {
    setLetter("Error: " + data.message);
    setPdfFile("");
  }
  setLoading(false);
};

  return (
    <div className="App">
      <h1>Offer Letter Generator</h1>
      <input
        type="text"
        placeholder="Enter employee name"
        value={employeeName}
        onChange={(e) => setEmployeeName(e.target.value)}
      />
      <button onClick={generateLetter} disabled={loading}>
        {loading ? "Generating..." : "Generate Letter"}
      </button>

      {/* {letter && (
        <>
          <h2>Preview</h2>
          <pre style={{ whiteSpace: "pre-wrap", textAlign: "left" }}>{letter}</pre>
        </>
      )} */}

      {pdfFile && (
  <div style={{ marginTop: "20px" }}>
    <h3>📄 Offer Letter Preview</h3>
    <iframe
      src={`http://localhost:8000/get-pdf/${pdfFile}`}
      width="100%"
      height="500px"
      title="Offer Letter Preview"
      style={{ border: "1px solid #ccc" }}
    ></iframe>
    <a
      href={`http://localhost:8000/get-pdf/${pdfFile}`}
      download
      style={{ display: "block", marginTop: "10px", fontWeight: "bold" }}
    >
      ⬇️ Download PDF
    </a>
  </div>
)}
    </div>
  );
}

export default App;
