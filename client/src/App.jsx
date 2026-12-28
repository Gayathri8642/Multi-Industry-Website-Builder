
import React, { useMemo, useState, useEffect } from 'react';

import TemplateRenderer from './components/TemplateRenderer.jsx';
import { PLANS } from './data/plans.js';
import { sampleBusiness } from './data/sampleBusiness.js';
import { INDUSTRY_CONTENT } from './data/industryContent.js';

const industries = [
  { id: 'restaurant', label: 'Restaurant' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'technology', label: 'Technology' },
  { id: 'realestate', label: 'Real Estate' }
];

export default function App() {
  const [industry, setIndustry] = useState('restaurant');
  const [planId, setPlanId] = useState('professional');

  const [name, setName] = useState(sampleBusiness.name);
  const [tagline, setTagline] = useState(
    INDUSTRY_CONTENT.restaurant.heading
  );
  const [description, setDescription] = useState(
    INDUSTRY_CONTENT.restaurant.subheading
  );

  const [owner, setOwner] = useState(sampleBusiness.ownerName);
  const [address, setAddress] = useState(sampleBusiness.address);

  // Update default tagline and description when industry changes
  useEffect(() => {
    const content = INDUSTRY_CONTENT[industry];

    setTagline(content.heading);
    setDescription(content.subheading);
  }, [industry]);

  // Prepare business information for the selected template
  const business = useMemo(() => ({
    ...sampleBusiness,

    name: name || 'Your Business',
    tagline: tagline || 'Your story starts here.',
    description: description || 'Add a short business introduction.',
    ownerName: owner || 'Your name',
    address: address || 'Add your business address'

  }), [name, tagline, description, owner, address]);

  const selected = PLANS.find(p => p.id === planId);

  return (
    <div className="builder-app">

      {/* LEFT SIDEBAR */}
      <aside className="builder-sidebar">

        <div className="builder-heading">
          <span className="builder-mark">W</span>

          <div>
            <strong>Website Builder</strong>
            <small>Templates & theming</small>
          </div>
        </div>

        {/* INDUSTRY SELECTION */}
        <div className="control-group">
          <label htmlFor="industry">Industry template</label>

          <select
            id="industry"
            value={industry}
            onChange={e => setIndustry(e.target.value)}
          >
            {industries.map(item => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        {/* PLAN SELECTION */}
        <div className="control-group">
          <label htmlFor="plan">Pricing plan</label>

          <select
            id="plan"
            value={planId}
            onChange={e => setPlanId(e.target.value)}
          >
            {PLANS.map(plan => (
              <option key={plan.id} value={plan.id}>
                {plan.name} — ₹
                {plan.price.toLocaleString('en-IN')}
              </option>
            ))}
          </select>
        </div>

        {/* PLAN INFORMATION */}
        {selected && (
          <div className="plan-summary">
            <strong>
              {selected.name} · ₹
              {selected.price.toLocaleString('en-IN')}
            </strong>

            <p>{selected.description}</p>

            <small>
              {selected.features.length} included features
            </small>
          </div>
        )}

        <hr />

        <h2 className="form-heading">
          Business information
        </h2>

        {/* BUSINESS NAME */}
        <div className="control-group">
          <label htmlFor="name">Business name</label>

          <input
            id="name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        {/* TAGLINE */}
        <div className="control-group">
          <label htmlFor="tagline">Tagline</label>

          <input
            id="tagline"
            value={tagline}
            onChange={e => setTagline(e.target.value)}
          />
        </div>

        {/* DESCRIPTION */}
        <div className="control-group">
          <label htmlFor="description">Description</label>

          <textarea
            id="description"
            rows="4"
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </div>

        {/* FOUNDER */}
        <div className="control-group">
          <label htmlFor="owner">
            Founder / contact person
          </label>

          <input
            id="owner"
            value={owner}
            onChange={e => setOwner(e.target.value)}
          />
        </div>

        {/* ADDRESS */}
        <div className="control-group">
          <label htmlFor="address">Address</label>

          <input
            id="address"
            value={address}
            onChange={e => setAddress(e.target.value)}
          />
        </div>

        <p className="sidebar-note">
          Demo preview. Industry-specific sample content and
          images change when you switch industries.
          Customer-specific image upload can be connected
          to your team's upload API.
        </p>

      </aside>

      {/* RIGHT SIDE LIVE PREVIEW */}
      <main className="builder-main">

        <header className="preview-toolbar">

          <div>
            <p className="eyebrow">LIVE PREVIEW</p>

            <h1>Your website, your identity.</h1>
          </div>

          <span className="preview-status">
            <i />
            Preview is live
          </span>

        </header>

        <div className="preview-meta">

          <span>
            {industries.find(
              item => item.id === industry
            )?.label} template
          </span>

          <span>
            {selected?.name} plan
          </span>

        </div>

        <TemplateRenderer
          industry={industry}
          planId={planId}
          business={business}
        />

      </main>

    </div>
  );
}
