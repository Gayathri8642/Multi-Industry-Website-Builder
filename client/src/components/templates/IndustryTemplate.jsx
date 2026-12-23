import React from 'react';
import { INDUSTRY_CONTENT } from '../../data/industryContent.js';
import '../../styles/IndustryTemplate.css';
const imageUrl=(id,w=1200)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
export default function IndustryTemplate({business,theme,features,kind}){
 const c=INDUSTRY_CONTENT[kind]; const premium=features.premiumDesign;
 const services=business.services?.length?business.services:c.services.map(([title,description])=>({title,description}));
 const projects=business.projects?.length?business.projects:c.projects.map(([title,description])=>({title,description}));
 const gallery=business.gallery?.length?business.gallery:c.gallery.map(id=>imageUrl(id,900));
 const stats=business.stats?.length?business.stats:[{value:'10+',label:'Years of experience'},{value:'500+',label:'Customers served'},{value:'4.9/5',label:'Customer rating'}];
 const reviews=business.reviews?.length?business.reviews:c.reviews.map(([quote,author])=>({quote,author}));
 const hero=business.heroImage||imageUrl(c.hero,1400);
 const map=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address||'')}`;
 return <div className={`industry-site ${kind} ${premium?'premium-site':'professional-site'}`} style={{'--primary':theme.colors.primary,'--secondary':theme.colors.secondary,'--ink':theme.colors.ink,'--paper':theme.colors.paper,'--accent':theme.colors.accent,fontFamily:theme.font}}>
  <nav className="site-nav"><a className="site-logo" href="#home">{business.logo?<img src={business.logo} alt="Business logo"/>:business.name}</a><div className="nav-links"><a href="#about">About</a><a href="#services">{kind==='restaurant'?'Menu':'Services'}</a>{features.projects&&<a href="#projects">Projects</a>}<a href="#contact">Contact</a></div><a className="nav-button" href="#contact">Let’s talk</a></nav>
  <section className={`hero-section ${premium?'premium-hero':''}`} id="home"><div className="hero-content"><span className="section-eyebrow">{premium?'THE SIGNATURE EXPERIENCE':theme.eyebrow}</span><h1>{business.tagline||c.heading}</h1><p>{business.description||c.subheading}</p><a className="primary-button" href="#services">Discover more</a>{premium&&<span className="premium-label">Thoughtfully designed. Distinctly yours.</span>}</div><div className="hero-image-wrapper"><img className="hero-image" src={hero} alt={`${business.name} showcase`}/>{premium&&<div className="hero-image-caption">A closer look at {business.name}</div>}</div></section>
  <section className="about-section" id="about"><span className="section-eyebrow">OUR STORY</span><h2>{c.about}</h2><p>{business.description}</p>{features.profile&&<div className="founder-card">{business.ownerPhoto&&<img src={business.ownerPhoto} alt={business.ownerName}/>}<div><h3>{business.ownerName}</h3><p>{business.ownerRole||'Founder'}</p></div></div>}</section>
  <section className="services-section" id="services"><span className="section-eyebrow">WHAT WE DO</span><h2>{c.servicesHeading}</h2><div className="service-grid">{services.map((s,i)=><article className="service-card" key={i}><span className="service-number">0{i+1}</span><h3>{s.title}</h3><p>{s.description}</p></article>)}</div></section>
  {features.stats&&<section className="stats-section">{stats.map((s,i)=><div className="stat-item" key={i}><strong>{s.value}</strong><span>{s.label}</span></div>)}</section>}
  {features.projects&&<section className="projects-section" id="projects"><span className="section-eyebrow">SELECTED WORK</span><h2>Featured projects</h2><div className="project-grid">{projects.map((p,i)=><article className="project-card" key={i}><span>FEATURE {String(i+1).padStart(2,'0')}</span><h3>{p.title}</h3><p>{p.description}</p></article>)}</div></section>}
  {features.gallery&&<section className="gallery-section"><span className="section-eyebrow">A VISUAL TOUR</span><h2>Explore our world</h2><div className="gallery-grid">{gallery.map((src,i)=><img src={src} alt={`${business.name} gallery ${i+1}`} key={i} loading="lazy"/>)}</div></section>}
  {features.reviews&&<section className="reviews-section"><span className="section-eyebrow">KIND WORDS</span><h2>What people say</h2><div className="review-grid">{reviews.map((r,i)=><article className="review-card" key={i}><div className="review-stars">★★★★★</div><p>“{r.quote}”</p><strong>{r.author}</strong></article>)}</div></section>}
  {features.map&&<section className="location-section"><span className="section-eyebrow">COME FIND US</span><h2>Visit our location</h2><div className="location-card"><p>{business.address}</p><a href={map} target="_blank" rel="noreferrer">Open Google Maps ↗</a></div></section>}
  <footer className="site-footer" id="contact"><div><span className="section-eyebrow">LET’S CONNECT</span><h2>{business.name}</h2><p>{business.address}</p></div><div className="footer-contact"><p>{business.phone}</p><p>{business.email}</p></div><div className="footer-bottom">© {new Date().getFullYear()} {business.name}. All rights reserved.</div></footer>
 </div>;
}
