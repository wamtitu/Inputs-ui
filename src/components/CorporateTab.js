import React from 'react';
import { FieldRow } from './FieldRow';

export default function CorporateTab({ form, onChange, errors = {} }) {
  return (
    <div className="cf-section">
      <div className="cf-section-title">Corporate Details</div>
      <div className="cf-form-grid">
        <FieldRow label={<>Company Name {errors.companyName && <span style={{ color: 'red', fontSize: '10px' }}>*Required</span>}</>}>
          <input name="companyName" value={form.companyName} onChange={onChange} className="cf-full-width" style={{ borderColor: errors.companyName ? 'red' : '' }} />
        </FieldRow>
        
        <div className="cf-two-col">
          <div className="cf-field-row" style={{ visibility: 'hidden' }}></div>
          <FieldRow label="Line Of Business">
            <select name="lineOfBusiness" value={form.lineOfBusiness} onChange={onChange} className="cf-full-width">
              <option>Proprietary</option>
              <option>Partnership</option>
              <option>Limited Company</option>
            </select>
          </FieldRow>
        </div>

        <FieldRow label="Line Of Business More Info">
          <input name="lineOfBusinessMoreInfo" value={form.lineOfBusinessMoreInfo} onChange={onChange} className="cf-full-width" />
        </FieldRow>
        <FieldRow label={<>Nature Of Business {errors.natureOfBusiness && <span style={{ color: 'red', fontSize: '10px' }}>*Required</span>}</>}>
          <input name="natureOfBusiness" value={form.natureOfBusiness} onChange={onChange} className="cf-full-width" style={{ borderColor: errors.natureOfBusiness ? 'red' : '' }} />
        </FieldRow>

        <div className="cf-two-col">
          <FieldRow label="Identification Type">
            <select name="identificationType" value={form.identificationType} onChange={onChange}>
              <option value="">--Select--</option>
              <option>Passport</option>
              <option>National ID</option>
              <option>Certificate</option>
            </select>
          </FieldRow>
          <FieldRow label="Date Of Registration">
            <select name="dateOfRegistration" value={form.dateOfRegistration} onChange={onChange}>
              <option value="">--Select--</option>
            </select>
          </FieldRow>
        </div>

        <div className="cf-two-col">
          <FieldRow label="Registration No.">
            <input name="registrationNo" value={form.registrationNo} onChange={onChange} />
          </FieldRow>

        </div>

        <FieldRow label="Business Started Year">
          <input name="businessStartedYear" value={form.businessStartedYear} onChange={onChange} />
        </FieldRow>
        <FieldRow label="No Of Employees / Members">
          <input name="noOfEmployees" value={form.noOfEmployees} onChange={onChange} />
        </FieldRow>
        <FieldRow label="Comments">
          <input name="comments" value={form.comments} onChange={onChange} className="cf-full-width" />
        </FieldRow>
        <FieldRow label="WebSite">
          <input name="website" value={form.website} onChange={onChange} className="cf-full-width" />
        </FieldRow>
        <FieldRow label="Opened By">
          <div className="cf-input-icon">
            <input name="openedBy" value={form.openedBy} onChange={onChange} />
            <span className="cf-icon">&#128269;</span>
          </div>
        </FieldRow>

        <div className="cf-two-col">
          <FieldRow label="Relationship Manager">
            <select name="relationshipManager" value={form.relationshipManager} onChange={onChange}>
              <option value="">--Select--</option>
            </select>
          </FieldRow>
          <FieldRow label="Opened On">
            <select name="openedOn" value={form.openedOn} onChange={onChange}>
              <option value="">--Select--</option>
            </select>
          </FieldRow>
        </div>

        <FieldRow label="TIN Number">
          <input name="tinNumber" value={form.tinNumber} onChange={onChange} />
        </FieldRow>
      </div>
    </div>
  );
}
