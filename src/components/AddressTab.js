import React from 'react';
import { FieldRow } from './FieldRow';

export default function AddressTab({ form, onChange, errors = {} }) {
  return (
    <div className="cf-section">
      <div className="cf-section-title">Mailing Address</div>
      <div className="cf-form-grid">
        <FieldRow label={<>Residential Address {errors.residentialAddress && <span style={{ color: 'red', fontSize: '10px' }}>*Required</span>}</>}>
          <input name="residentialAddress" value={form.residentialAddress} onChange={onChange} className="cf-full-width" style={{ borderColor: errors.residentialAddress ? 'red' : '' }} />
        </FieldRow>
        <FieldRow label="Business Address">
          <input name="businessAddress" value={form.businessAddress} onChange={onChange} className="cf-full-width" />
        </FieldRow>
        <FieldRow label="Office Address">
          <input name="officeAddress" value={form.officeAddress} onChange={onChange} className="cf-full-width" />
        </FieldRow>
        <FieldRow label="Mailing Address">
          <input name="mailingAddress" value={form.mailingAddress} onChange={onChange} className="cf-full-width" />
        </FieldRow>
        <FieldRow label="Home Country Address">
          <input name="homeCountryAddress" value={form.homeCountryAddress} onChange={onChange} className="cf-full-width" />
        </FieldRow>

        <div className="cf-two-col">
          <FieldRow label="Address 2">
            <input name="address2" value={form.address2} onChange={onChange} />
          </FieldRow>
          <FieldRow label="Street">
            <input name="street" value={form.street} onChange={onChange} />
          </FieldRow>
        </div>

        <div className="cf-two-col">
          <FieldRow label="Region">
            <input name="region" value={form.region} onChange={onChange} />
          </FieldRow>
          <FieldRow label="Zip Code">
            <input name="zipCode" value={form.zipCode} onChange={onChange} />
          </FieldRow>
        </div>

        <div className="cf-two-col">
          <FieldRow label="Country">
            <select name="country" value={form.country} onChange={onChange}>
              <option>Tanzania</option>
              <option>Kenya</option>
              <option>Uganda</option>
            </select>
          </FieldRow>
          <FieldRow label={<>Phone(Home) {errors.phoneHome && <span style={{ color: 'red', fontSize: '10px' }}>*Required</span>}</>}>
            <input name="phoneHome" value={form.phoneHome} onChange={onChange} style={{ borderColor: errors.phoneHome ? 'red' : '' }} />
          </FieldRow>
        </div>

        <div className="cf-two-col">
          <FieldRow label="Region">
            <select name="regionDropdown" value={form.regionDropdown} onChange={onChange}>
              <option>ARUSHA</option>
              <option>DAR ES SALAAM</option>
              <option>MWANZA</option>
            </select>
          </FieldRow>
          <FieldRow label="District">
            <select name="district" value={form.district} onChange={onChange}>
              <option>HAI</option>
              <option>ARUSHA URBAN</option>
              <option>MOSHI</option>
            </select>
          </FieldRow>
        </div>

        <div className="cf-two-col">
          <FieldRow label="Ward">
            <select name="ward" value={form.ward} onChange={onChange}>
              <option>BONAMBUZI</option>
              <option>ENGARI</option>
              <option>NGARAMTONI</option>
            </select>
          </FieldRow>
          <FieldRow label="Mobile">
            <input name="mobile" value={form.mobile} onChange={onChange} />
          </FieldRow>
        </div>

        <div className="cf-two-col">
          <FieldRow label="Phone(Work)">
            <input name="phoneWork" value={form.phoneWork} onChange={onChange} />
          </FieldRow>
          <FieldRow label="Email ID">
            <input name="emailId" value={form.emailId} onChange={onChange} />
          </FieldRow>
        </div>

        <FieldRow label="Fax No">
          <input name="faxNo" value={form.faxNo} onChange={onChange} />
        </FieldRow>
        <FieldRow label="Land Mark">
          <input name="landMark" value={form.landMark} onChange={onChange} className="cf-full-width" />
        </FieldRow>
      </div>
    </div>
  );
}
