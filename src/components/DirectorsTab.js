import React from 'react';

export default function DirectorsTab({ directors }) {
  return (
    <div className="cf-section">
      <div className="cf-section-title">Personal Details</div>
      <table className="cf-table">
        <thead>
          <tr>
            <th>Client Name</th>
            <th>Relation</th>
            <th>Share (%)</th>
          </tr>
        </thead>
        <tbody>
          {directors.length === 0 ? (
            <tr>
              <td colSpan={3} className="cf-no-records">No records to display.</td>
            </tr>
          ) : (
            directors.map((d, i) => (
              <tr key={i}>
                <td>{d.clientName}</td>
                <td>{d.relation}</td>
                <td>{d.share}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
