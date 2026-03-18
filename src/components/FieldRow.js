import React from 'react';

export function FieldRow({ label, children, half }) {
  return (
    <div className={`cf-field-row${half ? ' cf-half' : ''}`}>
      <label className="cf-field-label">{label}</label>
      <div className="cf-field-input">{children}</div>
    </div>
  );
}
