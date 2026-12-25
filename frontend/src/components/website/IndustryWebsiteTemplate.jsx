import { useEffect, useState } from 'react';
import { ImagePlus } from 'lucide-react';
import { getPlan, INDUSTRY_THEMES, normalizeIndustry, hasFeature } from '../../data/websitePlans';
import { resolveImageUrl } from '../../utils/imageHelpers';
import { getGoogleMapsEmbedUrl } from '../../utils/googleMaps';
import './IndustryWebsiteTemplate.css';
const arr = v => Array.isArray(v) ? v : [];
const img = v => resolveImageUrl(typeof v === 'string' ? v : (v?.url || v?.imageUrl || v?.preview || ''));
const fallbackFounder = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=240&q=80';
function CountUp({ value }) {
  const target = Number(String(value ?? '0').replace(/[^0-9]/g, '')) || 0;
  const suffix = String(value ?? '').replace(/[0-9,]/g, '');
  const [count, setCount] = useState(0);
  useEffect(() => { const duration = 850; let start; let raf; const tick = time => { if (!start) start = time; const progress = Math.min((time - start) / duration, 1); const eased = 1 - Math.pow(1 - progress, 3); setCount(Math.round(target * eased)); if (progress < 1) raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf); }, [target]);
  return <>{count.toLocaleString('en-IN')}{suffix}</>;
}
export default function IndustryWebsiteTemplate({ business = {}, planId = 'basic', industry, preview = false }) {
  const plan = getPlan(planId);
  const theme = INDUSTRY_THEMES[normalizeIndustry(industry || business.industry)];
  const name = business.companyName || 'Your Business';
  const services = arr(business.services), projects = arr(business.projects), gallery = arr(business.galleryImages), reviews = arr(business.reviews), logos = arr(business.clientLogos);
  const founderImage = img(business.founderPhoto) || fallbackFounder;
  const mapEmbedUrl = getGoogleMapsEmbedUrl(business.googleMapsUrl) ||
    getGoogleMapsEmbedUrl(business.businessAddress);
  return <main className={`ibt-site ${plan.id === 'premium' ? 'ibt-premium' : ''}`} style={{ '--p': theme.primary, '--s': theme.secondary, '--a': theme.accent, '--ink': theme.ink }}>
    <nav className="ibt-nav"><div className="ibt-brand">{img(business.companyLogo) ? <img src={img(business.companyLogo)} alt={`${name} logo`} /> : <b className="ibt-mark">{theme.icon}</b>}<strong>{name}</strong></div><div><a href="#services">Services</a><a href="#about">About</a>{hasFeature(plan,'projects') && <a href="#work">Our work</a>}<a href="#contact">Contact</a></div></nav>
    <header className={`ibt-hero tier-${plan.id}`} style={{ backgroundImage: `linear-gradient(90deg,rgba(8,18,30,.82) 0%,rgba(8,18,30,.58) 58%,rgba(8,18,30,.18) 100%),url("${theme.image}")` }}><span>{theme.label}</span><h1>{business.tagline || theme.hero}</h1><p>{business.aboutCompany || `Welcome to ${name}. Discover trusted services and a team committed to quality.`}</p><a className="ibt-cta" href="#contact">Get in touch ↗</a>{plan.id === 'premium' && <b className="ibt-seal">✦<small>THOUGHTFULLY<br/>CRAFTED</small></b>}</header>
    <section className="ibt-section ibt-about" id="about"><div><small>ABOUT US</small><h2>Welcome to {name}</h2><p>{business.aboutCompany || `${name} is committed to delivering dependable service and meaningful results.`}</p></div>{hasFeature(plan,'founder') && <div className="ibt-founder"><img src={founderImage} alt={business.founderName || 'Founder'} /><div><small>THE PEOPLE BEHIND THE WORK</small><b>{business.founderName || 'Meet our founder'}</b><p>{business.aboutFounder || 'Driven by a commitment to quality and customer care.'}</p></div></div>}</section>
    {hasFeature(plan,'stats') && <section className="ibt-stats" aria-label="Business highlights"><div><b><CountUp value={business.totalProjects || '50+'} /></b><span>Projects completed</span></div><div><b><CountUp value={business.totalClients || '1,200+'} /></b><span>Happy customers</span></div><div><b><CountUp value={business.yearsExperience || '10+'} /></b><span>Years of experience</span></div></section>}
    <section className="ibt-section" id="services"><small>WHAT WE DO</small><h2>Services designed around you</h2><div className="ibt-grid">{(services.length ? services : [{ title:'Professional services', description:'Explore the services offered by this business.' }]).map((s,i)=><article key={i}><b>{s.icon || theme.icon}</b><h3>{s.title || s.name || `Service ${i+1}`}</h3><p>{s.description || s.details || ''}</p></article>)}</div></section>
    {hasFeature(plan,'projects') && projects.length > 0 && <section className="ibt-section" id="work"><small>SELECTED WORK</small><h2>Projects that make an impact</h2><div className="ibt-project-grid">{projects.map((p,i)=><article key={p.id || i}>{img(p.image || p.imageUrl) ? <img src={img(p.image || p.imageUrl)} alt={p.title || `Project ${i+1}`} /> : <div className="ibt-project-image-placeholder"><ImagePlus size={24} /><span>Upload an image for this project</span></div>}<div><small>PROJECT 0{i+1}</small><h3>{p.title || p.name || `Project ${i+1}`}</h3><p>{p.description || ''}</p></div></article>)}</div></section>}
    {hasFeature(plan,'gallery') && <section className="ibt-section"><small>GALLERY</small><h2>A closer look</h2><div className="ibt-gallery">{(gallery.length ? gallery : projects.map(p=>p.image).filter(Boolean).concat([theme.image,theme.image,theme.image])).slice(0,4).map((g,i)=><img key={i} src={img(g) || theme.image} alt={`${name} gallery ${i+1}`} />)}</div></section>}
    {hasFeature(plan,'reviews') && <section className="ibt-section"><small>CLIENT STORIES</small><h2>Kind words from our customers</h2><div className="ibt-grid">{(reviews.length ? reviews : [{name:'Happy customer',comment:'A professional team and a wonderful experience.'}]).map((r,i)=><article key={i} className="ibt-review"><b className="ibt-stars">★★★★★</b><p>“{r.comment || r.review || r.message || ''}”</p><strong>{r.name || r.customerName || 'Customer'}</strong></article>)}</div></section>}
    {hasFeature(plan,'gallery') && logos.length > 0 && <section className="ibt-section ibt-client-logos"><small>TRUSTED BY</small><h2>Partners & clients</h2><div>{logos.map((l,i)=><span key={i}>{img(l.image) ? <img src={img(l.image)} alt={l.name || 'Client logo'} /> : <b>{l.name || l}</b>}</span>)}</div></section>}
    {hasFeature(plan,'map') && <section className="ibt-section"><small>FIND US</small><h2>Visit our location</h2><p>{business.businessAddress}</p>{mapEmbedUrl && <iframe className="ibt-map" title={`${name} location on Google Maps`} src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />}</section>}
    <footer className="ibt-footer" id="contact"><div><small>LET’S CONNECT</small><h2>Let’s talk about your needs.</h2><p>{business.businessAddress || ''}</p></div><div>{business.phone && <a href={`tel:${business.phone}`}>{business.phone}</a>}{business.businessEmail && <a href={`mailto:${business.businessEmail}`}>{business.businessEmail}</a>}</div><small>© {new Date().getFullYear()} {name}. All rights reserved.</small></footer>{preview && <b className="ibt-preview">Preview · {plan.name} · ₹{plan.price.toLocaleString('en-IN')}</b>}
  </main>;
}
