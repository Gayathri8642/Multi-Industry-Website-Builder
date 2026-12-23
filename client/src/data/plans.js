export const PLANS = [
 {id:'basic',name:'Basic',price:999,description:'Essential online presence',features:['businessDetails','branding','services']},
 {id:'standard',name:'Standard',price:1999,description:'Build trust with customers',features:['businessDetails','branding','services','profile','stats','map']},
 {id:'professional',name:'Professional',price:2999,description:'Showcase your work professionally',features:['businessDetails','branding','services','profile','stats','map','projects','gallery','reviews']},
 {id:'premium',name:'Premium',price:3999,description:'A refined, high-end website experience',features:['businessDetails','branding','services','profile','stats','map','projects','gallery','reviews','premiumDesign']}
];
export const getPlan=id=>PLANS.find(p=>p.id===id)||PLANS[0];
export const hasFeature=(plan,key)=>plan.features.includes(key);
