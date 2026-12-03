// Mobile uses three left-hand index tabs inside the white intro area.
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
    sheet.classList.add('is-animating');
    open=Boolean(next);sync();
    if(!open && restoreFocus)tabs[active].button.focus({preventScroll:true});
  }
  tabs.forEach((tab,i)=>tab.button.addEventListener('click',()=>{
    const next=!open || active!==i;
    active=i;setOpen(next);
  }));
  mobile.addEventListener('change',()=>{
    // Responsive relocation must never inherit a running opening spring.
    sheet.classList.remove('is-animating');
    const focusWasOverview=document.activeElement===tabs[0].button;
    if(!mobile.matches && active===0)active=1;
    sync();
    if(!mobile.matches && focusWasOverview)tabs[active].button.focus({preventScroll:true});
    void sheet.offsetWidth;
  });

  function update({initial,width}){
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
    close:options=>setOpen(false,options),
    get isOpen(){return open;}
  };
};
