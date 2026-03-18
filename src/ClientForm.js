import React, { useState } from 'react';
import './ClientForm.css';
import CorporateTab     from './components/CorporateTab';
import AddressTab       from './components/AddressTab';
import SpecialOffersTab from './components/SpecialOffersTab';
import DirectorsTab     from './components/DirectorsTab';

const initialForm = {
  clientId: '', clientType: 'Enterprises', segmentType: 'Corporate',
  subSegmentType: 'Public Limited Compa', clientClassification: '',
  applicationId: '', clientName: '', baseId: '',
  // Corporate
  companyName: '', lineOfBusiness: 'Proprietary', lineOfBusinessMoreInfo: '',
  natureOfBusiness: '', identificationType: '', registrationNo: '',
  dateOfRegistration: '', registeredAt: '', registeredOffice: '',
  businessStartedYear: '', noOfEmployees: '', comments: '', website: '',
  openedBy: '', relationshipManager: '', openedOn: '', tinNumber: '',
  // Address
  residentialAddress: '', businessAddress: '', officeAddress: '',
  mailingAddress: '', homeCountryAddress: '', address2: '', street: '',
  region: '', zipCode: '', country: 'Tanzania', phoneHome: '',
  regionDropdown: 'ARUSHA', district: 'HAI', ward: 'BONAMBUZI',
  phoneWork: '', mobile: '', faxNo: '', emailId: '', landMark: '',
  // Special Offers
  canSendGreetings: false, canSendAssociateSpecialOffer: false,
  canSendOurSpecialOffers: false, statementOnline: false, mobileAlert: false,
  // Behind the Scene (read-only display)
  status: '', openDate: '', closedDate: '', createdBy: '', modifiedBy: '',
  supervisedBy: '', createdOn: '', modifiedOn: '', supervisedOn: '',
};

const TABS = ['Corporate', 'Address', 'Special Offers', 'Directors\' Details'];

export default function ClientForm() {
  const [activeTab, setActiveTab] = useState('Corporate');
  const [form, setForm] = useState(initialForm);
  const [directors, setDirectors] = useState([]);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: false }));
    }
  };

  const handleSave = () => alert('Record saved.');
  
  const handlePrevPage = () => {
    const currentIndex = TABS.indexOf(activeTab);
    if (currentIndex > 0) {
      setActiveTab(TABS[currentIndex - 1]);
    }
  };

  const handleNextPage = () => {
    const currentIndex = TABS.indexOf(activeTab);
    if (currentIndex < TABS.length - 1) {
      setActiveTab(TABS[currentIndex + 1]);
    }
  };

  const handleAdd = () => {
    const requiredFields = [
      { key: 'clientId', label: 'Client ID', tab: 'Header' },
      { key: 'applicationId', label: 'Application ID', tab: 'Header' },
      { key: 'clientName', label: 'Client Name', tab: 'Header' },
      { key: 'baseId', label: 'Base ID', tab: 'Header' },
      // Corporate Tab Required Fields
      { key: 'companyName', label: 'Company Name', tab: 'Corporate' },
      { key: 'natureOfBusiness', label: 'Nature Of Business', tab: 'Corporate' },
      // Address Tab Required Fields
      { key: 'residentialAddress', label: 'Residential Address', tab: 'Address' },
      { key: 'phoneHome', label: 'Phone(Home)', tab: 'Address' }
    ];

    const newErrors = {};
    requiredFields.forEach(f => {
      if (!form[f.key] || !String(form[f.key]).trim()) {
        newErrors[f.key] = true;
      }
    });
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Optional: you could switch to the tab that has the first error here
      const firstErrorKey = Object.keys(newErrors)[0];
      const errorField = requiredFields.find(f => f.key === firstErrorKey);
      if (errorField && errorField.tab !== 'Header' && errorField.tab !== activeTab) {
        setActiveTab(errorField.tab);
      }
      return;
    }

    setErrors({});
    alert('Add new record.');
  };
  const handleEdit = () => alert('Edit record.');
  const handleClose = () => alert('Close form.');
  const handleCancel = () => setForm(initialForm);
  const handleView = () => alert('View record.');

  return (
    <div className="cf-wrapper">
      {/* ── HEADER ── */}
      <div className="cf-header">
        <div className="cf-header-left">
          <div className="cf-row">
            <label>Client ID {errors.clientId && <span style={{ color: 'red', fontSize: '10px' }}>*Required</span>}</label>
            <div className="cf-input-icon">
              <input name="clientId" value={form.clientId} onChange={handleChange} style={{ borderColor: errors.clientId ? 'red' : '' }} />
              <span className="cf-icon">&#128269;</span>
            </div>
          </div>
          <div className="cf-row">
            <label>Application ID {errors.applicationId && <span style={{ color: 'red', fontSize: '10px' }}>*Required</span>}</label>
            <div className="cf-input-icon">
              <input name="applicationId" value={form.applicationId} onChange={handleChange} style={{ borderColor: errors.applicationId ? 'red' : '' }} />
              <span className="cf-icon">&#128269;</span>
            </div>
          </div>
          <div className="cf-row">
            <label>Client Name {errors.clientName && <span style={{ color: 'red', fontSize: '10px' }}>*Required</span>}</label>
            <input name="clientName" value={form.clientName} onChange={handleChange} className="cf-wide" style={{ borderColor: errors.clientName ? 'red' : '' }} />
          </div>
          <div className="cf-row">
            <label>Base ID {errors.baseId && <span style={{ color: 'red', fontSize: '10px' }}>*Required</span>}</label>
            <div className="cf-input-icon">
              <input name="baseId" value={form.baseId} onChange={handleChange} style={{ borderColor: errors.baseId ? 'red' : '' }} />
              <span className="cf-icon">&#128269;</span>
            </div>
          </div>
        </div>

        <div className="cf-header-right">
          <div className="cf-row">
            <label>Client Type</label>
            <select name="clientType" value={form.clientType} onChange={handleChange}>
              <option>Enterprises</option>
              <option>Individual</option>
            </select>
          </div>
          <div className="cf-row">
            <label>Segment Type</label>
            <select name="segmentType" value={form.segmentType} onChange={handleChange}>
              <option>Corporate</option>
              <option>Retail</option>
            </select>
          </div>
          <div className="cf-row">
            <label>Sub-Segment Type</label>
            <select name="subSegmentType" value={form.subSegmentType} onChange={handleChange}>
              <option>Public Limited Compa</option>
              <option>Private Limited</option>
              <option>Partnership</option>
            </select>
          </div>
          <div className="cf-row">
            <label>Client Classification</label>
            <input name="clientClassification" value={form.clientClassification} onChange={handleChange} />
          </div>
        </div>

        <div className="cf-nav-arrows">
          <button className="cf-arrow-btn" onClick={handlePrevPage} disabled={TABS.indexOf(activeTab) === 0} title="Previous">&#8678;</button>
          <button className="cf-arrow-btn" onClick={handleNextPage} disabled={TABS.indexOf(activeTab) === TABS.length - 1} title="Next">&#8680;</button>
        </div>
      </div>

      <div className="cf-body">
        {/* ── TABS ── */}
        <div className="cf-tabs">
          {TABS.map(tab => (
            <button
              key={tab}
              className={`cf-tab${activeTab === tab ? ' cf-tab-active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* ── TAB CONTENT ── */}
        <div className="cf-tab-content">
          {activeTab === 'Corporate' && <CorporateTab form={form} onChange={handleChange} errors={errors} />}
          {activeTab === 'Address' && <AddressTab form={form} onChange={handleChange} errors={errors} />}
          {activeTab === 'Special Offers' && <SpecialOffersTab form={form} onChange={handleChange} />}
          {activeTab === 'Directors\' Details' && <DirectorsTab directors={directors} />}
        </div>

        {/* ── ACTION BUTTONS ── */}
        <div className="cf-actions">
          <button onClick={handleView}>View</button>
          <button onClick={handleAdd}>Add</button>
          <button onClick={handleEdit}>Edit</button>
          <button onClick={handleClose}>Close</button>
          <button onClick={handleSave} className="cf-btn-save">Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </div>
      </div>

      {/* ── BEHIND THE SCENE ── */}
      <div className="cf-behind">
        <div className="cf-behind-title">Behind The Scene</div>
        <div className="cf-behind-grid">
          <BehindField label="Status" value={form.status} />
          <BehindField label="Open Date" value={form.openDate} />
          <BehindField label="Closed Date" value={form.closedDate} />
          <BehindField label="Created By" value={form.createdBy} />
          <BehindField label="Modified By" value={form.modifiedBy} />
          <BehindField label="Supervised By" value={form.supervisedBy} />
          <BehindField label="Created On" value={form.createdOn} />
          <BehindField label="Modified On" value={form.modifiedOn} />
          <BehindField label="Supervised On" value={form.supervisedOn} />
        </div>
      </div>
    </div>
  );
}

/* ─── SUB-COMPONENTS ─────────────────────────────────────── */

function BehindField({ label, value }) {
  return (
    <div className="cf-behind-field">
      <span className="cf-behind-label">{label}</span>
      <span className="cf-behind-value">{value}</span>
    </div>
  );
}

