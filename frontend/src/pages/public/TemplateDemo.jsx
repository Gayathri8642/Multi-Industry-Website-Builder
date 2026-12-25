import { useState } from 'react';
import { Eye, X, Check, Minus, Monitor, Smartphone, ArrowUpRight, Sparkles, ShieldCheck } from 'lucide-react';
import IndustryWebsiteTemplate from '../../components/website/IndustryWebsiteTemplate';
import { WEBSITE_PLANS, FEATURE_ROWS, INDUSTRY_THEMES, hasFeature } from '../../data/websitePlans';
import './templateDemo.css';

const INDUSTRY_BUSINESSES = {
  healthcare: {
    companyName: 'Everwell Medical Centre', companyLogo: 'https://cdn-icons-png.flaticon.com/512/2966/2966327.png', founderName: 'Dr. Ananya Rao', founderPhoto: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=240&q=80', yearsExperience: '12+', clientLogos: [{name:'Apollo'}, {name:'HealthFirst'}, {name:'MedLabs'}], tagline: 'Compassionate care. Better health.',
    aboutCompany: 'A patient-first healthcare team bringing trusted doctors, modern diagnostics and thoughtful care together under one roof.',
    services: [
      { title: 'Expert consultations', description: 'Personalised appointments with experienced medical professionals.' },
      { title: 'Diagnostics & testing', description: 'Reliable diagnostic services with clear, timely results.' },
      { title: 'Preventive wellness', description: 'Health checks and guidance to help you stay well.' },
    ], totalProjects: 24, totalClients: 4800,
    aboutFounder: 'Led by a care-focused team committed to accessible, respectful and evidence-led healthcare.',
    businessAddress: '12 Wellness Avenue, Hyderabad, India', phone: '+91 98765 43210', businessEmail: 'care@everwell.example',
    projects: [{ title: 'Community health programme', description: 'Preventive screening and wellness education for local communities.', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80' }],
    galleryImages: ['https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80','https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=700&q=80','https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=80','https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=700&q=80'], reviews: [{ name: 'Patient feedback', comment: 'Professional team, clear communication and a reassuring experience.' }],
  },
  'it-software': {
    companyName: 'Nexora Digital', companyLogo: 'https://cdn-icons-png.flaticon.com/512/1006/1006363.png', founderName: 'Arjun Mehta', founderPhoto: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=240&q=80', yearsExperience: '9+', clientLogos: [{name:'Cloudwise'}, {name:'Vertex'}, {name:'Northstar'}], tagline: 'Technology that moves your business forward.',
    aboutCompany: 'We design and build reliable digital products, cloud platforms and software experiences that help ambitious teams work smarter.',
    services: [
      { title: 'Web & app development', description: 'Scalable web and mobile products built around your users.' },
      { title: 'Cloud solutions', description: 'Secure cloud architecture, migration and optimisation.' },
      { title: 'AI & automation', description: 'Practical automation that streamlines everyday operations.' },
    ], totalProjects: 86, totalClients: 42,
    aboutFounder: 'Our leadership team combines product thinking, engineering depth and a strong focus on delivery.',
    businessAddress: 'Tech Park, Madhapur, Hyderabad, India', phone: '+91 98765 43210', businessEmail: 'hello@nexora.example',
    projects: [{ title: 'Enterprise workflow platform', description: 'A modern platform that simplifies complex business processes.', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80' }],
    galleryImages: ['https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=700&q=80','https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80','https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=700&q=80','https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=700&q=80'], reviews: [{ name: 'Technology client', comment: 'A thoughtful team that delivered a dependable product.' }],
  },
  'real-estate': {
    companyName: 'Havenstone Realty', companyLogo: 'https://cdn-icons-png.flaticon.com/512/619/619153.png', founderName: 'Kavya Sharma', founderPhoto: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=240&q=80', yearsExperience: '15+', clientLogos: [{name:'UrbanNest'}, {name:'Prestige'}, {name:'Greenview'}], tagline: 'Find a place that feels like yours.',
    aboutCompany: 'From thoughtfully designed homes to strategic commercial spaces, we make every property decision more informed and personal.',
    services: [
      { title: 'Residential properties', description: 'Explore apartments, villas and homes selected around your lifestyle.' },
      { title: 'Commercial spaces', description: 'Find offices and retail spaces for your next stage of growth.' },
      { title: 'Property guidance', description: 'Get clear support through visits, negotiation and documentation.' },
    ], totalProjects: 58, totalClients: 310,
    aboutFounder: 'Our property advisors believe in transparent guidance and long-term client relationships.',
    businessAddress: 'Jubilee Hills, Hyderabad, India', phone: '+91 98765 43210', businessEmail: 'homes@havenstone.example',
    projects: [{ title: 'The Courtyard Residences', description: 'A contemporary residential community designed around light and space.', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80' }],
    galleryImages: ['https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=700&q=80','https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=700&q=80','https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80','https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=80'], reviews: [{ name: 'Home buyer', comment: 'The team made the property search clear and straightforward.' }],
  },
  restaurant: {
    companyName: 'The Saffron Table', companyLogo: 'https://cdn-icons-png.flaticon.com/512/3448/3448609.png', founderName: 'Chef Rohan Kapoor', founderPhoto: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=240&q=80', yearsExperience: '8+', clientLogos: [{name:'Zomato'}, {name:'Swiggy'}, {name:'Foodie Club'}], tagline: 'Fresh flavours. Memorable moments.',
    aboutCompany: 'A neighbourhood dining destination serving seasonal ingredients, familiar favourites and dishes made to bring people together.',
    services: [
      { title: 'Dine-in experience', description: 'A warm setting for relaxed meals, celebrations and catch-ups.' },
      { title: 'Private events', description: 'Thoughtful menus and hosting for your special occasions.' },
      { title: 'Takeaway & catering', description: 'Freshly prepared favourites for home, office and events.' },
    ], totalProjects: 36, totalClients: 6200,
    aboutFounder: 'Our kitchen and service teams share one goal: great food, genuine hospitality and consistent quality.',
    businessAddress: 'Road No. 2, Banjara Hills, Hyderabad, India', phone: '+91 98765 43210', businessEmail: 'hello@saffrontable.example',
    projects: [{ title: 'Seasonal tasting menu', description: 'A rotating menu celebrating fresh produce and regional flavours.', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80' }],
    galleryImages: ['https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80','https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=80','https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80','https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80'], reviews: [{ name: 'Dining guest', comment: 'Lovely atmosphere, delicious food and warm service.' }],
  },
};

const PLAN_COPY = {
  basic: 'Everything essential to introduce your business online.',
  standard: 'Add credibility with your founder story and business highlights.',
  professional: 'Showcase your work, gallery and customer experiences.',
  premium: 'A refined, high-impact presentation with premium visual details.',
};

export default function TemplateDemo() {
  const [industry, setIndustry] = useState('healthcare');
  const [preview, setPreview] = useState(null);
  const [device, setDevice] = useState('desktop');
  const theme = INDUSTRY_THEMES[industry];
  const business = INDUSTRY_BUSINESSES[industry];

  return (
    <main className="template-demo" style={{ '--td-accent': theme.primary, '--td-soft': theme.secondary }}>
      <header className="td-topbar">
        <a className="td-brand" href="#top" aria-label="BuildSpace home"><span className="td-brand-mark">B</span><span>BuildSpace<small>WEBSITE STUDIO</small></span></a>
        <div className="td-topbar-note"><ShieldCheck size={16}/> Four flexible plans. One industry-aware design system.</div>
      </header>

      <section className="td-hero-intro" id="top">
        <div className="td-intro-copy"><span className="td-eyebrow"><Sparkles size={14}/> YOUR BUSINESS, BEAUTIFULLY ONLINE</span>
          <h1>A website that feels<br/><em>made for your business.</em></h1>
          <p>Choose your industry, compare the plans and explore a live website preview. Every plan adapts its colours, imagery and content to your business category.</p>
        </div>
        <div className="td-intro-art" aria-hidden="true"><div className="td-art-window"><div className="td-art-bar"><i/><i/><i/></div><div className="td-art-content"><span/><b/><b/><small/></div></div><div className="td-art-tag">DESIGNED AROUND YOU</div></div>
      </section>

      <section className="td-industry-panel">
        <div className="td-panel-copy"><span className="td-eyebrow">01 / CHOOSE YOUR INDUSTRY</span><h2>What does your business do?</h2><p>Switch industries to see the design language and sample website update instantly.</p></div>
        <label className="td-select-label"><span>Business category</span><select value={industry} onChange={e => setIndustry(e.target.value)}>{Object.entries(INDUSTRY_THEMES).map(([key, value]) => <option key={key} value={key}>{value.label}</option>)}</select></label>
        <div className="td-theme-chip"><span className="td-theme-icon">{theme.icon}</span><div><b>{theme.label}</b><small>Applied across all four plans</small></div><span className="td-theme-dot"/></div>
      </section>

      <section className="td-plans-section">
        <div className="td-section-heading"><div><span className="td-eyebrow">02 / SIMPLE, TRANSPARENT PRICING</span><h2>Choose the right plan</h2><p>Start with the essentials and unlock more ways to tell your story as you grow.</p></div><span className="td-count">4 plans <i/> One-time payment</span></div>
        <div className="td-plan-grid">
          {WEBSITE_PLANS.map((plan, index) => (
            <article className={`td-plan-card ${plan.id === 'premium' ? 'is-premium' : ''}`} key={plan.id}>
              <div className="td-plan-top"><span>0{index + 1}</span>{plan.id === 'premium' && <b><Sparkles size={12}/> MOST COMPLETE</b>}</div>
              <h3>{plan.name}</h3><p className="td-plan-desc">{PLAN_COPY[plan.id]}</p>
              <div className="td-price">₹{plan.price.toLocaleString('en-IN')}<small> one-time</small></div>
              <button className="td-preview-button" onClick={() => { setPreview(plan.id); setDevice('desktop'); }}><Eye size={17}/> Explore {plan.name}<ArrowUpRight size={16}/></button>
              <div className="td-feature-title">WHAT'S INCLUDED</div>
              <ul>{FEATURE_ROWS.map(([label, key]) => <li key={key}>{hasFeature(plan, key) ? <Check className="yes" size={16}/> : <Minus className="no" size={16}/>}<span>{label}</span></li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <footer className="td-footer"><span className="td-brand-mark">B</span><div><b>BuildSpace</b><small>Industry-ready websites, made simple.</small></div><span className="td-footer-note">Preview content is illustrative. Business data and publishing connect through the team backend.</span></footer>

      {preview && <div className="td-modal" role="dialog" aria-modal="true" aria-label={`${preview} website preview`}>
        <div className="td-modal-toolbar"><div className="td-modal-title"><b>{WEBSITE_PLANS.find(p => p.id === preview)?.name} website</b><span>{theme.label} <i/> ₹{WEBSITE_PLANS.find(p => p.id === preview)?.price.toLocaleString('en-IN')}</span></div><div className="td-toolbar-actions"><button className={device === 'desktop' ? 'active' : ''} onClick={() => setDevice('desktop')} aria-label="Desktop preview"><Monitor size={17}/><span>Desktop</span></button><button className={device === 'mobile' ? 'active' : ''} onClick={() => setDevice('mobile')} aria-label="Mobile preview"><Smartphone size={17}/><span>Mobile</span></button><button className="td-modal-close" onClick={() => setPreview(null)} aria-label="Close preview"><X size={20}/></button></div></div>
        <div className="td-preview-stage"><div className={`td-preview-frame ${device === 'mobile' ? 'mobile' : ''}`}><IndustryWebsiteTemplate business={business} industry={industry} planId={preview} preview/></div></div>
      </div>}
    </main>
  );
}
