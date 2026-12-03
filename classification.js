// Mobile uses three bottom index tabs inside the white intro area.
window.createArchiveClassification = function({topics,mobile}){
  const sheet=document.getElementById('classification');
  const inner=document.getElementById('classification-inner');
  const groups=document.getElementById('classification-groups');
  const tabs=['overview','classification','source'].map(id=>({
    label:({overview:'개요',classification:'분류',source:'출처'})[id],
    button:document.getElementById(`${id}-toggle`),
    body:document.getElementById(`${id}-body`)
  }));
  let open=false;
  let active=mobile.matches?0:1;
  let geometryKey=null;
  let swipe=null;
  let suppressClickUntil=0;
  let tabAnimations=[];

  function cancelTabReveal(){
    tabAnimations.forEach(animation=>animation.cancel());
    tabAnimations=[];
  }
  function revealTabs(){
    cancelTabReveal();
    if(!mobile.matches)return;
    tabAnimations=tabs.map((tab,i)=>tab.button.animate([
      // Stretch upward from the bottom edge instead of lifting it off the sheet.
      {transform:'translateY(48px) scaleY(.96)',transformOrigin:'50% 100%',opacity:0,offset:0},
      {transform:'translateY(0) scaleY(1.1)',transformOrigin:'50% 100%',opacity:1,offset:.72},
      {transform:'translateY(0) scaleY(1)',transformOrigin:'50% 100%',opacity:1,offset:1}
    ],{duration:380,delay:i*110,easing:'ease-out',fill:'backwards'}));
  }

  const categories=new Map();
  topics.forEach(topic=>{
    if(!categories.has(topic.group))categories.set(topic.group,[]);
    categories.get(topic.group).push(topic.label);
  });
  categories.forEach((labels,name)=>{
    const row=document.createElement('tr');
    const heading=document.createElement('th');
    heading.scope='row';heading.textContent=name;
    const words=document.createElement('td');words.textContent=labels.join(', ');
    row.append(heading,words);groups.append(row);
  });

  function sync(){
    sheet.classList.toggle('is-open',open);
    tabs.forEach((tab,i)=>{
      const current=i===active;
      const expanded=open && current;
      tab.button.classList.toggle('is-active',current);
      tab.body.classList.toggle('is-active',current);
      tab.body.inert=!expanded;
      tab.body.setAttribute('aria-hidden',String(!expanded));
      tab.button.setAttribute('aria-label',`${tab.label} ${expanded?'닫기':'열기'}`);
      tab.button.setAttribute('aria-expanded',String(expanded));
    });
  }

  function setOpen(next,{restoreFocus=true}={}){
    cancelTabReveal();
    swipe=null;
    sheet.classList.add('is-animating');
    open=Boolean(next);sync();
    if(!open && restoreFocus)tabs[active].button.focus({preventScroll:true});
  }
  tabs.forEach((tab,i)=>tab.button.addEventListener('click',()=>{
    const next=!open || active!==i;
    active=i;setOpen(next);
  }));
  // Keep vertical scrolling native; only a deliberate left swipe closes the sheet.
  sheet.addEventListener('pointerdown',event=>{
    if(!event.isPrimary){swipe=null;return;}
    if(!mobile.matches || !open || !['touch','pen'].includes(event.pointerType))return;
    swipe={id:event.pointerId,x:event.clientX,y:event.clientY,horizontal:false};
  });
  sheet.addEventListener('pointermove',event=>{
    if(!swipe || event.pointerId!==swipe.id)return;
    const dx=event.clientX-swipe.x,dy=event.clientY-swipe.y;
    if(!swipe.horizontal){
      if(Math.abs(dy)>10 && Math.abs(dy)>=Math.abs(dx)){swipe=null;return;}
      if(Math.abs(dx)<=10 || Math.abs(dx)<Math.abs(dy)*1.5)return;
      swipe.horizontal=true;
      sheet.setPointerCapture(event.pointerId);
    }
    suppressClickUntil=performance.now()+500;
  });
  sheet.addEventListener('pointerup',event=>{
    if(!swipe || event.pointerId!==swipe.id)return;
    const gesture=swipe;
    swipe=null;
    if(!gesture.horizontal)return;
    suppressClickUntil=performance.now()+500;
    const dx=event.clientX-gesture.x,dy=event.clientY-gesture.y;
    if(mobile.matches && open && dx<=-48 && Math.abs(dx)>Math.abs(dy)*1.5){
      setOpen(false,{restoreFocus:tabs[active].body.contains(document.activeElement)});
    }
  });
  for(const type of ['pointercancel','lostpointercapture']){
    sheet.addEventListener(type,event=>{
      if(swipe && event.pointerId===swipe.id)swipe=null;
    });
  }
  sheet.addEventListener('click',event=>{
    if(event.detail!==0 && performance.now()<suppressClickUntil){
      event.preventDefault();event.stopPropagation();
    }
  },true);
  mobile.addEventListener('change',()=>{
    cancelTabReveal();
    swipe=null;
    // Responsive relocation must never inherit a running opening spring.
    sheet.classList.remove('is-animating');
    const focusWasOverview=document.activeElement===tabs[0].button;
    if(!mobile.matches && active===0)active=1;
    sync();
    if(!mobile.matches && focusWasOverview)tabs[active].button.focus({preventScroll:true});
    void sheet.offsetWidth;
  });

  function update({initial,width,selected=-1,returning=false}){
    const hidden=mobile.matches && (selected>=0 || returning);
    sheet.classList.toggle('is-word-selected',hidden);
    sheet.inert=hidden;
    sheet.setAttribute('aria-hidden',String(hidden));
    // Anchor to the resting layout. Word-panel animation never moves this sheet.
    const key=`${mobile.matches}:${width}:${initial}`;
    if(key===geometryKey)return;
    geometryKey=key;
    sheet.style.setProperty('--intro-blank',`${Math.max(0,initial)}px`);
    const sheetWidth=mobile.matches?width:Math.max(0,initial)+44;
    sheet.style.width=`${sheetWidth}px`;
    inner.style.width=`${sheetWidth}px`;
  }
  sync();
  return {
    update,
    revealTabs,
    cancelTabReveal,
    close:options=>setOpen(false,options),
    get isOpen(){return open;}
  };
};
