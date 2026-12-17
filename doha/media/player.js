(() => {
  'use strict';
  const script = document.currentScript;
  const assets = {"welcome":[["welcome-00.bin",9437184],["welcome-01.bin",9437184],["welcome-02.bin",9437184],["welcome-03.bin",9437184],["welcome-04.bin",9437184],["welcome-05.bin",4514699]],"overview":[["overview-00.bin",9437184],["overview-01.bin",5525046]]};
  const files = assets[script.dataset.video];
  if (!files) return;
  const directory = new URL('.', script.src);
  const copy = {
    pt:{loading:'A carregar o vídeo original',ready:'Vídeo pronto.',error:'Não foi possível carregar o vídeo. Verifique a ligação à internet e tente novamente.',retry:'Tentar novamente',welcome:'Mensagem de boas-vindas',overview:'Apresentação do projeto'},
    en:{loading:'Loading the original video',ready:'Video ready.',error:'Unable to load the video. Check your internet connection and try again.',retry:'Try again',welcome:'Welcome message',overview:'Project overview'},
    ar:{loading:'جارٍ تحميل الفيديو الأصلي',ready:'الفيديو جاهز.',error:'تعذر تحميل الفيديو. تحقق من اتصال الإنترنت وحاول مجدداً.',retry:'إعادة المحاولة',welcome:'رسالة الترحيب',overview:'عرض المشروع'}
  };
  const box=document.createElement('section');
  box.style.cssText='max-width:960px;margin:24px auto;padding:0 20px';
  const video=document.createElement('video');
  video.controls=true;video.playsInline=true;video.preload='metadata';
  video.style.cssText='width:100%;display:block;aspect-ratio:16/9;border-radius:12px;background:#101917;object-fit:contain';
  const status=document.createElement('p');status.setAttribute('role','status');
  status.style.cssText='font-size:14px;line-height:1.5;margin:8px 0;color:inherit';
  const retry=document.createElement('button');retry.type='button';retry.hidden=true;
  retry.style.cssText='padding:10px 16px;border:1px solid #93ad91;background:#254b35;color:#fff;border-radius:5px;font:inherit;cursor:pointer';
  box.append(video,status,retry);
  const anchor=document.querySelector('header');if(anchor)anchor.after(box);else document.body.prepend(box);
  let percent=0, phase='loading', source=null, active=false;
  const total=files.reduce((sum,x)=>sum+x[1],0);
  function language(){
    const t=copy[document.documentElement.lang]||copy.pt;
    box.setAttribute('aria-label',t[script.dataset.video]);
    video.setAttribute('aria-label',t[script.dataset.video]);
    retry.textContent=t.retry;retry.hidden=phase!=='error';
    status.hidden=phase==='ready';
    status.textContent=phase==='loading'?t.loading+'… '+percent+'%':t[phase];
  }
  new MutationObserver(language).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  video.addEventListener('loadedmetadata',()=>{phase='ready';language()});
  video.addEventListener('error',()=>{phase='error';language()});
  async function load(){
    if(active)return;active=true;phase='loading';percent=0;language();
    try{
      let received=0;
      const buffers=await Promise.all(files.map(async ([name,length])=>{
        const response=await fetch(new URL(name,directory),{cache:'force-cache'});
        if(!response.ok)throw Error('HTTP '+response.status);
        const data=await response.arrayBuffer();
        if(data.byteLength!==length)throw Error('Unexpected video part length');
        received+=length;percent=Math.floor(received*100/total);language();
        return data;
      }));
      if(source)URL.revokeObjectURL(source);
      source=URL.createObjectURL(new Blob(buffers,{type:'video/mp4'}));
      video.src=source;video.load();
    }catch(error){phase='error';language();console.warn('Video unavailable',error)}
    finally{active=false}
  }
  retry.addEventListener('click',load);
  window.addEventListener('pagehide',event=>{video.pause();if(!event.persisted&&source)URL.revokeObjectURL(source)});
  language();load();
})();