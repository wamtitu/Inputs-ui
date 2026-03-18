import React from 'react';

const OFFERS = [
  { name: 'canSendGreetings',            label: 'Can Send Greetings' },
  { name: 'canSendAssociateSpecialOffer', label: 'Can Send Associate Special Offer' },
  { name: 'canSendOurSpecialOffers',      label: 'Can Send Our Special Offers' },
  { name: 'statementOnline',             label: 'Statement Online' },
  { name: 'mobileAlert',                 label: 'Mobile Alert' },
];

export default function SpecialOffersTab({ form, onChange }) {
  return (
    <div className="cf-section">
      <div className="cf-section-title">Special Offers</div>
      <div className="cf-special-offers">
        {OFFERS.map(o => (
          <div key={o.name} className="cf-checkbox-row">
            <label>{o.label}</label>
            <input
              type="checkbox"
              name={o.name}
              checked={form[o.name]}
              onChange={onChange}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
