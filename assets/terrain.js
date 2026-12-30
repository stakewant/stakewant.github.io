// Illustrative waypoints over an analytic surface. No flight or study data.
(() => {
  const root = document.querySelector('#terrain');
  if (!root) return;
  const px = x => Math.round(10*x)/10;
  const gaussian = (x,y) => Math.exp(-x*x-y*y);
  const height = (x,y) => (
    1.04*gaussian((x-.24)/.48, (y+.39)/.45) +
    .71*gaussian((x+.52)/.43, (y+.07)/.56) +
    .44*gaussian((x-.53)/.49, (y-.56)/.38) +
    .06*Math.sin(4*x+1.4*y)*Math.cos(3*y)
  );
  const project = (u,v,z) => [px(255+143*u-94*v), px(236+44*u+69*v-153*z)];
  const at = (u,v) => project(u,v,height(u,v));
  let svg = '<defs><radialGradient id="wash"><stop offset="40%" stop-color="white"/><stop offset="78%" stop-color="#dcdcdc"/><stop offset="100%" stop-color="#555"/></radialGradient><mask id="edge"><rect width="510" height="358" fill="url(#wash)"/></mask></defs>';
  const line = (points,attrs) => '<path d="M'+points.join(' ')+'" '+attrs+'/>';
  const dot = ([x,y],r,attr) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" '+attr+'/>';
  // Draw from the far edge to the near edge to suppress hidden grid lines.
  svg += '<g stroke="#194db8" stroke-width=".78" stroke-linejoin="round" mask="url(#edge)">';
  const n = 44;
  const row = i => Array.from({length:n+1},(_,j)=>at(j*2/n-1,i*2/n-1));
  for (let i=1;i<=n;i++){
    const far=row(i-1), near=row(i);
    svg+=line([...near,...far.slice().reverse()],'fill="#f9fbff" stroke="none"');
    let d='';
    near.forEach((p,j)=>{d+='M'+far[j]+' '+p});
    svg+='<path d="'+d+'" stroke-opacity=".77"/>'+line(far,'fill="none" stroke-opacity=".9"');
    if(i===n) svg+=line(near,'fill="none"');
  }
  svg+='</g>';
  const nodes=[[-.76,.68,.28],[-.59,.12,1.06],[-.19,.27,.66],[.12,-.08,1.13],[.36,-.57,1.34],[.83,-.78,.78]];
  const route=nodes.map(p=>project(...p));
  nodes.forEach(([u,v],i)=>{
    svg+=line([route[i],at(u,v)],'stroke="#294d94" stroke-dasharray="3 3" stroke-width="1.1" fill="none"');
    svg+=dot(at(u,v),2.6,'fill="#234c9c" stroke="white" stroke-width=".9"');
  });
  svg+=line(route,'fill="none" stroke="white" stroke-width="5"')+
       line(route,'fill="none" stroke="#d05428" stroke-width="2.35" stroke-linejoin="round"');
  route.forEach((p,i)=>{
    svg+=dot(p,5.6,'fill="#d05428" stroke="#fff" stroke-width="2"');
    if(i===0||i===route.length-1)svg+=dot(p,9.3,'stroke="#d05428" stroke-width="1.2" fill="none"');
  });
  root.innerHTML=svg;
})();
