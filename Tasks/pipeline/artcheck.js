// Usage: node pipeline/artcheck.js <page_dir> [--hostile]
// Loads artifact.html the way the Artifact viewer shows it (with --hostile: the host's img{max-width:100%;height:auto} reset)
// and lists every panel (.pn/.panel) whose direct-child images leave part of the panel box uncovered (gaps in pt).
// A panel that leaves a gap on purpose (e.g. a painted band behind text) must carry data-gap-ok.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const dir=path.resolve(process.argv[2]);const hostile=process.argv.includes('--hostile');
const body=fs.readFileSync(path.join(dir,'artifact.html'),'utf8');
const html=`<!doctype html><html><head><meta charset="utf-8"><base href="file://${dir}/">${hostile?'<style>img,video{max-width:100%;height:auto}</style>':''}</head><body>${body}</body></html>`;
const tmp=path.join(dir,'.covtest.html');fs.writeFileSync(tmp,html);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1152,height:864}});
await p.goto('file://'+tmp);await p.waitForTimeout(300);
const bad=await p.evaluate(()=>{const out=[];document.querySelectorAll('.pn,.panel').forEach((pn,i)=>{if(pn.hasAttribute('data-gap-ok'))return;const r=pn.getBoundingClientRect();
 const im=[...pn.querySelectorAll(':scope > img')];if(!im.length)return;
 // union of direct-child images
 let L=1e9,T=1e9,R=-1e9,B=-1e9;im.forEach(x=>{const q=x.getBoundingClientRect();L=Math.min(L,q.left);T=Math.min(T,q.top);R=Math.max(R,q.right);B=Math.max(B,q.bottom)});
 const gap={left:L-r.left,top:T-r.top,right:r.right-R,bottom:r.bottom-B};
 if(Object.values(gap).some(v=>v>1.5))out.push({panel:i+1,src:im[0].getAttribute('src'),gap:Object.fromEntries(Object.entries(gap).map(([k,v])=>[k,Math.round(v*0.75)]))});});return out;});
console.log(JSON.stringify(bad));fs.unlinkSync(tmp);await b.close();})();
