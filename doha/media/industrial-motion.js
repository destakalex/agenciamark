(() => {
  'use strict';
  // Precise, deliberately conservative water masks; no artificial chimney emissions.
  // Normalised polygons stay within visible water, away from buildings and walkways.
  const masks = {
    '01': [
      [[.127,.995],[.197,.84],[.31,.772],[.43,.731],[.55,.717],[.68,.74],[.60,.85],[.49,.897],[.48,.995]],
      [[.628,.99],[.65,.90],[.73,.79],[.79,.746],[.879,.811],[.954,.916],[.988,.995]],
      [[.214,.379],[.30,.356],[.385,.37],[.36,.42],[.25,.418]],
      [[.421,.365],[.493,.377],[.542,.402],[.5,.424],[.407,.427]],
      [[.008,.625],[.11,.63],[.21,.64],[.252,.625],[.225,.676],[.16,.711],[.008,.748]]
    ],
    '03': [
      [[.008,.336],[.069,.329],[.065,.375],[.015,.386]],
      [[.151,.35],[.211,.35],[.257,.371],[.216,.391],[.131,.39]],
      [[.219,.275],[.289,.265],[.337,.269],[.324,.295],[.254,.296]],
      [[.706,.296],[.797,.295],[.859,.312],[.824,.333],[.723,.329]]
    ],
    '05': [
      [[.02,.377],[.1,.348],[.221,.334],[.221,.378],[.12,.412],[.021,.441]],
      [[.25,.335],[.379,.329],[.465,.352],[.45,.372],[.258,.405]],
      [[.477,.293],[.56,.288],[.655,.298],[.685,.317],[.604,.326],[.492,.325]],
      [[.65,.257],[.75,.263],[.86,.273],[.824,.291],[.716,.284]]
    ],
    '07': [
      [[.303,.728],[.453,.654],[.68,.556],[.81,.626],[.917,.694],[.72,.811],[.48,.921],[.366,.969],[.267,.832]],
      [[.124,.514],[.284,.463],[.444,.415],[.528,.432],[.593,.485],[.413,.573],[.201,.62]],
      [[.065,.407],[.197,.367],[.347,.337],[.414,.367],[.303,.415],[.101,.47]],
      [[.741,.249],[.837,.232],[.863,.264],[.831,.309],[.754,.289]],
      [[.926,.243],[.999,.25],[.999,.325],[.885,.319],[.903,.28]]
    ],
    '08': [
      [[.365,.355],[.46,.333],[.62,.31],[.73,.303],[.91,.307],[.998,.311],[.998,.37],[.84,.377],[.758,.39],[.598,.388],[.48,.376]]
    ]
  };
  const host = document.getElementById('models');
  if (!host) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const active = new Map();
  let frame = 0, last = 0;
  let current = [];
  const observer = new IntersectionObserver(entries => {
    for(const entry of entries){
      const scene = entry.target.__motion;
      if(!scene) continue;
      if(entry.isIntersecting) active.set(entry.target,scene); else active.delete(entry.target);
    }
    start();
  },{rootMargin:'60px'});
  function start(){if(!frame && active.size && !reduced.matches && !document.hidden)frame=requestAnimationFrame(tick)}
  function reset(){
    observer.disconnect();active.clear();
    for(const s of current) {s.move.style.transform='';s.ctx?.clearRect(0,0,s.canvas.width,s.canvas.height)}
    current=[];
    if(frame)cancelAnimationFrame(frame);frame=0;
    host.querySelectorAll('.scene-frame').forEach(el=>{
      const img=el.querySelector('img'),move=el.querySelector('.scene-move'),canvas=el.querySelector('canvas'),fallback=el.querySelector('.scene-fallback');
      const ctx=canvas.getContext('2d',{alpha:true});const index=Number(el.dataset.scene),polygons=masks[el.dataset.scene]||[];
      const s={el,img,move,canvas,ctx,polygons,index,seed:index*1.713,ready:img.complete&&img.naturalWidth>0};
      el.__motion=s;current.push(s);
      img.addEventListener('load',()=>{s.ready=true;fallback.hidden=true;start()});
      img.addEventListener('error',()=>{s.ready=false;fallback.hidden=false});
      if(img.complete&&!img.naturalWidth && img.getAttribute('src'))fallback.hidden=false;
      observer.observe(el);
    });
    start();
  }
  function tick(now){
    frame=0;if(reduced.matches||document.hidden||!active.size)return;
    if(now-last>62){
      last=now;const t=now/1000;
      for(const s of active.values()){
        if(!s.ready)continue;
        // The slow drift uses unrelated periods; there is no short repeating loop.
        const x=1.6*Math.sin(t*.027+s.seed)+.7*Math.sin(t*.043+s.seed*2);
        const y=1.4*Math.sin(t*.021+s.seed*1.4);
        const z=1.015+.003*Math.sin(t*.019+s.seed);
        s.move.style.transform='translate('+x.toFixed(2)+'px,'+y.toFixed(2)+'px) scale('+z.toFixed(5)+')';
        if(s.polygons.length&&s.ctx)water(s,t);
      }
    }
    start();
  }
  function water(s,t){
    const c=s.ctx,w=s.canvas.width,h=s.canvas.height,im=s.img;
    c.clearRect(0,0,w,h);c.save();c.beginPath();
    for(const poly of s.polygons){for(let i=0;i<poly.length;i++){const [x,y]=poly[i];if(i===0)c.moveTo(x*w,y*h);else c.lineTo(x*w,y*h)}c.closePath()}
    c.clip();
    // Displace a very small amount of the actual water texture, not the surrounding site.
    c.globalAlpha=.37;
    const stride=7,iw=im.naturalWidth,ih=im.naturalHeight;
    for(let y=0;y<h;y+=stride){
      const band=Math.min(stride,h-y),sx=.85*Math.sin(y*.055+t*.54+s.seed)+.38*Math.sin(y*.097-t*.31);
      c.drawImage(im,0,y/h*ih,iw,band/h*ih,sx,y,w,band);
    }
    // Soft intermittent reflections, at low opacity and with different phases.
    c.lineWidth=.55;
    for(let k=0;k<64;k++){
      const a=k*2.399963+s.seed,px=((Math.sin(a*7.37)*43758.5453)%1+1)%1,py=((Math.cos(a*11.83)*24734.19)%1+1)%1;
      const xx=(px*w+3.4*Math.sin(t*.16+a)),yy=py*h+1.6*Math.sin(t*.21+a*2);
      const alpha=.018+.035*(.5+.5*Math.sin(t*(.11+k%5*.017)+a));
      c.globalAlpha=alpha;c.strokeStyle=k%3===0?'#142d29':'#f1ffff';
      c.beginPath();c.moveTo(xx,yy);c.quadraticCurveTo(xx+2.7,yy-.5,xx+5.5+k%7,yy+.15);c.stroke();
    }
    c.restore();c.globalAlpha=1;
  }
  new MutationObserver(reset).observe(host,{childList:true});
  reduced.addEventListener('change',()=>{if(reduced.matches){if(frame)cancelAnimationFrame(frame);frame=0;for(const s of current){s.move.style.transform='';s.ctx?.clearRect(0,0,s.canvas.width,s.canvas.height)}}else start()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame){cancelAnimationFrame(frame);frame=0}else start()});
  reset();
})();