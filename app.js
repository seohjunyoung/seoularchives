(() => {
  'use strict';
  const topics = window.ARCHIVE_TOPICS;
  const motion = window.ARCHIVE_MOTION;
  const root = document.getElementById('archive');
  const intro = document.getElementById('intro');
  const introCopy = document.getElementById('intro-copy');
  const resetButton = document.getElementById('reset');
  const mobile = matchMedia('(max-width:700px), (orientation:portrait)');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const viewport={width:root.clientWidth,height:root.clientHeight};
  let resizeId=0;
  let selected = -1;
  let returningToStart = false;
  const last = topics.map(() => -1);
  let frames = [];
  let animationId = 0;
  let fitVersion = 0;
  const panels = topics.map((topic,i) => {
    const section = document.createElement('section');
    section.className = 'panel';
    section.style.background = topic.color;
    section.style.color = topic.textColor || "#FFFFFF";
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'trigger';
    button.setAttribute('aria-expanded','false');
    button.setAttribute('aria-controls',`quote-${topic.id}`);
    const railLabel = document.createElement('span');
    railLabel.className = 'label label-rail';
    const openLabel = document.createElement('span');
    openLabel.className = 'label label-open';
    for(const label of [railLabel,openLabel]){
      topic.label.split('&').forEach((part,index)=>{
        if(index){
          const amp=document.createElement('span');
          amp.className='label-amp';amp.textContent='&';label.append(amp);
        }
        part.split(/( +)/).filter(Boolean).forEach(chunk=>{
          if(chunk.trim())label.append(document.createTextNode(chunk));
          else{
            const gap=document.createElement('span');
            gap.className='label-gap';gap.textContent=chunk;label.append(gap);
          }
        });
      });
    }
    railLabel.setAttribute('aria-hidden','true');
    openLabel.setAttribute('aria-hidden','true');
    button.append(railLabel,openLabel);
    const quote = document.createElement('figure');
    quote.id = `quote-${topic.id}`; quote.className = 'quote'; quote.hidden = true;
    const text = document.createElement('blockquote'); text.className = 'quote-text';
    const source = document.createElement('figcaption'); source.className = 'source';
    quote.append(text,source); section.append(button,quote); root.append(section);
    button.addEventListener('click',()=>select(i));
    button.addEventListener('keydown',e=>{
      const next = mobile.matches ? 'ArrowDown' : 'ArrowRight';
      const prev = mobile.matches ? 'ArrowUp' : 'ArrowLeft';
      let target;
      if(e.key===next) target=(i+1)%topics.length;
      if(e.key===prev) target=(i+topics.length-1)%topics.length;
      if(e.key==='Home') target=0;
      if(e.key==='End') target=topics.length-1;
      if(target!==undefined){e.preventDefault();panels[target].button.focus();}
    });
    return {section,button,railLabel,openLabel,quote,text,source,quoteWidth:0};
  });

  const classification=window.createArchiveClassification({topics,mobile});

  const clamp = x=>Math.max(0,Math.min(1,x));
  const smooth = x=>{x=clamp(x);return x*x*(3-2*x);};
  function targetFrames(){return motion.layout(viewport.width,viewport.height,mobile.matches,selected);}

  function render(){
    const vertical = mobile.matches;
    const rail = motion.railSize(viewport.width,viewport.height,vertical);
    // Follow the same spring as the color panels; never squeeze the SVG itself.
    const blank=Math.max(0,frames[0]?(vertical?frames[0].y:frames[0].x):0);
    const initialBlank=(vertical?viewport.height:viewport.width)-rail*topics.length;
    // Keep the text measure stable while the enclosing white area collapses.
    introCopy.style.width=`${vertical?Math.min(340,Math.max(0,viewport.width-48)):Math.min(600,Math.max(0,initialBlank-228))}px`;
    const logoOpacity=smooth((blank/Math.max(1,initialBlank)-.15)/.85);
    Object.assign(intro.style,{
      width:`${vertical?viewport.width:blank}px`,
      height:`${vertical?blank:viewport.height}px`,
      opacity:String(logoOpacity),
      visibility:logoOpacity>.001?'visible':'hidden'
    });
    classification.update({initial:initialBlank,width:viewport.width,selected,returning:returningToStart});
    panels.forEach((p,i)=>{
      const f=frames[i]; if(!f)return;
      const opening=clamp(f.opening);
      Object.assign(p.section.style,{
        left:`${f.x}px`,top:`${f.y}px`,
        // A subpixel overlap also prevents rasterization hairlines between colors.
        width:`${f.width+(vertical?0:.5)}px`,height:`${f.height+(vertical?.5:0)}px`
      });
      if(vertical){
        // The mobile label stays attached to the same top inset in BOTH states.
        p.railLabel.style.left='50%';
        p.railLabel.style.top=`${rail/2}px`;
        p.railLabel.style.opacity='1';
        p.openLabel.style.opacity='0';
      }else{
        p.railLabel.style.left='50%';
        p.railLabel.style.top='25px';
        p.railLabel.style.opacity=String(1-smooth(opening/.5));
        p.openLabel.style.opacity=String(smooth((opening-.12)/.65));
        p.openLabel.style.transform=`translateX(-50%) scale(${.9+.1*opening})`;
      }
      const visible=opening>.015 && last[i]>=0;
      if(p.quote.hidden===visible)p.quote.hidden=!visible;
      if(visible){
        p.quote.style.opacity=String(smooth((opening-.18)/.65));
        // Fixed final text width prevents rewrapping while a color panel moves.
        p.quote.style.left=`${(f.width-p.quoteWidth)/2}px`;
      }
    });
  }

  function finishReturn(){
    if(!returningToStart)return;
    returningToStart=false;
    render();
    if(mobile.matches && !reduced.matches)classification.revealTabs();
  }

  function layout(animate=false){
    const target=targetFrames();
    cancelAnimationFrame(animationId);
    if(!animate || reduced.matches || !frames.length){frames=target;render();finishReturn();return;}
    const start=frames.map(f=>({...f}));
    const startTime=performance.now();
    const limit=motion.overshootLimit(start,target);
    function tick(now){
      const time=Math.min(1,(now-startTime)/800);
      const progress=Math.min(limit,motion.spring(time));
      frames=motion.interpolate(start,target,progress);
      if(time>=1)frames=target;
      render();
      if(time<1)animationId=requestAnimationFrame(tick);
      else finishReturn();
    }
    animationId=requestAnimationFrame(tick);
  }

  function updateAccess(){
    intro.inert=selected>=0;
    intro.setAttribute('aria-hidden',String(selected>=0));
    resetButton.hidden=selected<0;
    resetButton.style.color=topics[0].textColor || "#FFFFFF";
    panels.forEach((p,i)=>{
      p.quote.setAttribute('aria-hidden',String(i!==selected));
      p.button.setAttribute('aria-expanded',String(i===selected));
      p.button.setAttribute('aria-label',`${topics[i].label} — ${i===selected?'다른 문장 보기':'문장 보기'}`);
    });
  }

  function formatSource(quote){
    const knownSpeaker=!['개인 미표기','집필자 서술','집필자 서술 안의 인용'].includes(quote.speaker);
    const attribution=knownSpeaker?`${quote.speaker}, ${quote.organization}`:quote.organization;
    const sourceLabels={
      '인터뷰 직접인용':'인터뷰',
      '인터뷰 안의 인용구':'인터뷰 중 인용',
      '고민문장록 기관표기':'고민문장록',
      '고민문장록 기명':'고민문장록',
      '워크숍 메모 기명':'워크숍 메모',
      '워크숍 응답 무기명':'워크숍 응답',
      '기명 자문 메모':'자문 메모',
      '서문 기명기관':'서문'
    };
    const kind=sourceLabels[quote.source_type] || quote.source_type;
    const title=quote.source_book==='a'?'a: Process Records':'A';
    // Publication year confirmed by the user; PDF page numbers are retained.
    return `${attribution}, ${kind}\n서울기록원, 『${title}』, 2018, PDF ${quote.pdf_page}쪽`;
  }

  function choose(i){
    const count=topics[i].quotes.length;
    if(!count){
      last[i]=-1;
      panels[i].text.textContent='';
      panels[i].source.textContent='';
      document.getElementById('announcement').textContent=`${topics[i].label} — 표시할 문장이 없습니다.`;
      return;
    }
    const draw=count===1?0:Math.floor(Math.random()*(last[i]<0?count:count-1));
    const index=count>1 && last[i]>=0 && draw>=last[i]?draw+1:draw;
    last[i]=index;
    const quote=topics[i].quotes[index];
    const narrative=quote.source_type.includes('설명문') || quote.source_type.includes('서문');
    const source=formatSource(quote);
    panels[i].text.textContent=narrative?quote.text:`“${quote.text}”`;
    panels[i].quote.dataset.quoteId=quote.id;
    panels[i].quote.dataset.sourceType=quote.source_type;
    panels[i].source.textContent=source;
    document.getElementById('announcement').textContent=`${topics[i].label}。${quote.text} — ${source}`;
  }

  function select(i){
    returningToStart=false;
    classification.cancelTabReveal();
    if(mobile.matches && classification.isOpen)classification.close({restoreFocus:false});
    const same=selected===i;
    selected=i;choose(i);updateAccess();fitQuote();
    // Cycling a quote must not cancel a panel's in-flight opening animation.
    if(!same)layout(true);
    if(same && !reduced.matches){
      panels[i].quote.getAnimations().forEach(a=>a.cancel());
      panels[i].quote.animate([{opacity:0},{opacity:1}],{duration:240,easing:'ease-out'});
    }
    document.querySelector('meta[name="theme-color"]').content=topics[i].color;
  }

  function fitQuote(){
    if(selected<0)return;
    const version=++fitVersion;
    const index=selected;
    const p=panels[index];
    const f=targetFrames()[index];
    const vertical=mobile.matches;
    const width=vertical?f.width*.84:Math.min(f.width*.84,f.height*2.6);
    const sourceSize=vertical?Math.max(13,Math.min(19,f.width*.036,f.height*.045)):Math.max(14,Math.min(21,f.width*.015));
    let size=vertical?Math.max(19,Math.min(34,f.width*.06,f.height*.075)):Math.max(30,Math.min(88,f.width*.069));
    const gap=vertical?Math.max(18,Math.min(44,f.height*.07)):Math.max(20,Math.min(32,f.height*.035));
    p.quoteWidth=width;
    p.quote.style.width=`${width}px`;
    p.quote.style.setProperty('--quote-header-space',`${vertical?motion.railSize(viewport.width,viewport.height,true):0}px`);
    p.text.style.fontSize=`${size}px`;
    p.source.style.fontSize=`${sourceSize}px`;
    p.source.style.marginTop=`${gap}px`;
    // Measure at FINAL width, with all figure insets reset. Inheriting bottom:15%
    // previously stretched the probe and shrank every desktop quote to 16px.
    const probe=p.quote.cloneNode(true);
    probe.removeAttribute('id');probe.hidden=false;
    probe.setAttribute('aria-hidden','true');
    probe.style.cssText=`position:fixed;inset:auto;left:-10000px;top:0;bottom:auto;right:auto;width:${width}px;height:auto;transform:none;opacity:0;visibility:hidden;margin:0;`;
    document.body.append(probe);
    const block=probe.querySelector('.quote-text');
    const angle=12*Math.PI/180;
    const allowedHeight=vertical?f.height*.64:Math.max(80,(f.height*.76-width*Math.sin(angle))/Math.cos(angle));
    // Find the largest fitting integer size with at most eight height probes.
    if(probe.offsetHeight>allowedHeight && size>16){
      let low=16,high=Math.ceil(size)-1,best=16;
      while(low<=high){
        const candidate=Math.floor((low+high)/2);
        block.style.fontSize=`${candidate}px`;
        if(probe.offsetHeight<=allowedHeight){best=candidate;low=candidate+1;}
        else high=candidate-1;
      }
      size=best;block.style.fontSize=`${size}px`;
    }
    // Rotate around the main quote, rather than the quote + caption group.
    // The caption below otherwise pushes the main text left when tilted -12deg.
    const textCenter=block.offsetTop+block.offsetHeight/2;
    probe.remove();
    if(version===fitVersion && index===selected){
      p.text.style.fontSize=`${size}px`;
      p.quote.style.setProperty('--quote-pivot-y',vertical?'50%':`${textCenter}px`);
    }
    render();
  }

  function reset(){
    const restoreFocus=document.activeElement===resetButton;
    returningToStart=mobile.matches && selected>=0 && !reduced.matches;
    classification.cancelTabReveal();
    selected=-1;++fitVersion;updateAccess();
    document.getElementById('announcement').textContent='';
    document.querySelector('meta[name="theme-color"]').content='#ffffff';
    layout(true);
    if(restoreFocus)panels[0].button.focus({preventScroll:true});
  }
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return;
    if(classification.isOpen){e.preventDefault();classification.close();}
    else reset();
  });
  resetButton.addEventListener('click',reset);
  function resize(){
    if(resizeId)return;
    resizeId=requestAnimationFrame(()=>{
      resizeId=0;
      viewport.width=root.clientWidth;viewport.height=root.clientHeight;
      layout();fitQuote();
    });
  }
  new ResizeObserver(resize).observe(root);
  mobile.addEventListener('change',resize);
  reduced.addEventListener('change',resize);
  document.fonts.ready.then(fitQuote);
  updateAccess();layout();
})();
