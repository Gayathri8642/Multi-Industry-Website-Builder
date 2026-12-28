
import React from 'react';
import IndustryTemplate from './IndustryTemplate.jsx';

export default function RestaurantTemplate(props) {
  return (
    <IndustryTemplate
      {...props}
      kind="restaurant"
    />
  );
}
