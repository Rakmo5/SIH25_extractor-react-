import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async () => {
    if (!file) return alert("Please select a file!");
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://127.0.0.1:8000/extract", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Error uploading file");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="mb-4 text-center">🎨 Kolam Design Extractor</h1>

      <div className="mb-3">
        <input
          type="file"
          className="form-control"
          onChange={handleFileChange}
        />
      </div>
      <button
        className="btn btn-primary mb-4"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "Processing..." : "Upload & Extract"}
      </button>

      {result && (
        <div className="card shadow p-4">
          <h4 className="mb-3">📊 Extraction Results</h4>

          <p>
            <strong>File:</strong> {result.filename}
          </p>
          <p>
            <strong>Number of Dots:</strong> {result.num_dots}
          </p>
          <p>
            <strong>Grid Type:</strong>{" "}
            <span className="badge bg-info">{result.grid_type}</span>
          </p>

          <h5 className="mt-3">Strokes</h5>
          <ul>
            <li>
              <strong>Single Stroke:</strong>{" "}
              {result.strokes.single_stroke ? "Yes ✅" : "No ❌"}
            </li>
            <li>
              <strong>Total Strokes:</strong> {result.strokes.num_strokes}
            </li>
          </ul>

          <h5 className="mt-3">Symmetry Scores</h5>
          <table className="table table-bordered">
            <tbody>
              <tr>
                <td>Vertical</td>
                <td>{result.symmetry.vertical.toFixed(2)}</td>
              </tr>
              <tr>
                <td>Horizontal</td>
                <td>{result.symmetry.horizontal.toFixed(2)}</td>
              </tr>
              <tr>
                <td>Rotational</td>
                <td>{result.symmetry.rotational.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>

          <p>
            <strong>Arc vs Straight Ratio:</strong>{" "}
            {result.arc_vs_straight_ratio.toFixed(2)}
          </p>
          <p>
            <strong>Enclosure Rate:</strong>{" "}
            {(result.enclosure_rate * 100).toFixed(0)}%
          </p>

          <h5 className="mt-3">Grid Pattern (sample)</h5>
          <div className="bg-light p-2 rounded">
            {result.grid_pattern.slice(0, 20).join(", ")}{" "}
            {result.grid_pattern.length > 20 ? "..." : ""}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
