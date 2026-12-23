
import React from 'react';

import HealthcareTemplate from './templates/HealthcareTemplate.jsx';
import RestaurantTemplate from './templates/RestaurantTemplate.jsx';
import TechnologyTemplate from './templates/TechnologyTemplate.jsx';
import RealEstateTemplate from './templates/RealEstateTemplate.jsx';

import { INDUSTRY_THEMES } from '../themes/industryThemes.js';
import { getPlan, hasFeature } from '../data/plans.js';

const templates = {
  healthcare: HealthcareTemplate,
  restaurant: RestaurantTemplate,
  technology: TechnologyTemplate,
  realestate: RealEstateTemplate
};

export default function TemplateRenderer({
  industry,
  planId,
  business
}) {
  const Template = templates[industry] || RestaurantTemplate;

  const theme =
    INDUSTRY_THEMES[industry] || INDUSTRY_THEMES.restaurant;

  const plan = getPlan(planId);

  const features = Object.fromEntries(
    [
      'profile',
      'stats',
      'map',
      'projects',
      'gallery',
      'reviews',
      'premiumDesign'
    ].map(key => [key, hasFeature(plan, key)])
  );

  return (
    <div className="preview-frame">
      <Template
        business={business}
        theme={theme}
        features={features}
      />
    </div>
  );
}
