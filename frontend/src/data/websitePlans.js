export const WEBSITE_PLANS = [
 {id:'basic',name:'Basic',price:999,features:['business','services','theme']},
 {id:'standard',name:'Standard',price:1999,features:['business','services','theme','founder','stats','map']},
 {id:'professional',name:'Professional',price:2999,features:['business','services','theme','founder','stats','map','projects','gallery','reviews']},
 {id:'premium',name:'Premium',price:3999,features:['business','services','theme','founder','stats','map','projects','gallery','reviews','premium']},
];
export const FEATURE_ROWS=[['Company info, logo, tagline & about','business'],['Services & contact footer','services'],['Industry-specific theme','theme'],['Founder photo & profile','founder'],['Stats counters','stats'],['Free Google Maps embed','map'],['Portfolio / projects','projects'],['Image gallery & client reviews','gallery'],['Enhanced hero, polish & animations','premium']];
export const INDUSTRY_THEMES={
 healthcare:{label:'Hospital / Healthcare',primary:'#087f8c',secondary:'#e7f7f7',accent:'#13b8a6',ink:'#153b4a',icon:'✚',hero:'Care that puts people first',image:'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1600&q=85'},
 'it-software':{label:'IT & Software',primary:'#4338ca',secondary:'#eef0ff',accent:'#818cf8',ink:'#1e2354',icon:'⌘',hero:'Technology built for what’s next',image:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85'},
 'real-estate':{label:'Real Estate',primary:'#80613b',secondary:'#f6f0e7',accent:'#c49a62',ink:'#34291f',icon:'⌂',hero:'Find a place to call yours',image:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85'},
 restaurant:{label:'Restaurant',primary:'#a33b24',secondary:'#fff1e9',accent:'#e69a55',ink:'#42251c',icon:'✦',hero:'Good food. Great moments.',image:'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85'}
};
export const getPlan=id=>WEBSITE_PLANS.find(p=>p.id===id)||WEBSITE_PLANS[0];
export const hasFeature=(plan,key)=>Boolean(plan?.features?.includes(key));
export const normalizeIndustry=value=>{const v=String(value||'').toLowerCase();if(v.includes('health')||v.includes('hospital'))return 'healthcare';if(v.includes('software')||v==='it'||v.includes('it &'))return 'it-software';if(v.includes('real'))return 'real-estate';if(v.includes('restaurant'))return 'restaurant';return 'healthcare';};
