"use client";

export default function IdentificationResult({ result }) {
  return (
    <div className="card mt-5 shadow-sm">
      <div className="card-header bg-light">
        <h4 className="mb-0">Identification Result</h4>
      </div>
      <div className="card-body">
        <h5 className="card-title">{result.name}</h5>
        <p className="card-text">
          <strong>Category:</strong> 
          <span className="badge bg-secondary ms-2">{result.category}</span>
        </p>
        <p className="card-text">
          <strong>Confidence:</strong> 
          <span className="badge bg-success ms-2">{result.confidence}</span>
        </p>
        <hr />
        <p className="card-text">{result.description}</p>
      </div>
    </div>
  );
}
