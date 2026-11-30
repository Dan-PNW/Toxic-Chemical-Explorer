import fs from 'fs';import {feature} from 'topojson-client';import {geoPath} from 'd3-geo';import {presimplify,simplify} from 'topojson-simplify';
const topo=JSON.parse(fs.readFileSync('./node_modules/us-atlas/states-albers-10m.json','utf8'));
const simp=simplify(presimplify(topo),1.2);const fc=feature(simp,simp.objects.states);const path=geoPath();
const AB={'01':'AL','02':'AK','04':'AZ','05':'AR','06':'CA','08':'CO','09':'CT','10':'DE','11':'DC','12':'FL','13':'GA','15':'HI','16':'ID','17':'IL','18':'IN','19':'IA','20':'KS','21':'KY','22':'LA','23':'ME','24':'MD','25':'MA','26':'MI','27':'MN','28':'MS','29':'MO','30':'MT','31':'NE','32':'NV','33':'NH','34':'NJ','35':'NM','36':'NY','37':'NC','38':'ND','39':'OH','40':'OK','41':'OR','42':'PA','44':'RI','45':'SC','46':'SD','47':'TN','48':'TX','49':'UT','50':'VT','51':'VA','53':'WA','54':'WV','55':'WI','56':'WY','72':'PR'};
const out={};for(const f of fc.features){const ab=AB[f.id];if(!ab||ab==='PR')continue;
 const d=path(f).replace(/(\d+)\.\d+/g,'$1').replace(/L(\d+),(\d+)(?=L\1,\2)/g,'');const c=path.centroid(f).map(v=>Math.round(v));out[ab]={n:f.properties.name,d,c}}
fs.writeFileSync('../../daily-states.js','// US state outlines (us-atlas, US Census Bureau, public domain), Albers USA, viewBox 0 0 975 610.\nwindow.DAILY_STATES='+JSON.stringify(out)+';\n');
console.log(Object.keys(out).length,fs.statSync('../../daily-states.js').size);
