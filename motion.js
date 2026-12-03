// One shared spring clock keeps all neighboring color edges connected.
window.ARCHIVE_MOTION = (() => {
  const points=[[0,0],[.04,.035],[.09,.13],[.17,.32],[.26,.56],[.36,.77],[.47,.92],[.60,1.006],[.71,1.022],[.83,1.012],[1,1]];
  function spring(t){
    if(t<=0)return 0;if(t>=1)return 1;
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i], [px,py]=points[i-1];
      if(t<=x)return py+(y-py)*(t-px)/(x-px);
    }
    return 1;
  }
  function railSize(width,height,vertical){
    const count=window.ARCHIVE_TOPICS.length;
    const length=vertical?height:width;
    return (9/count)*Math.min(length/10.5,vertical?Math.min(57,Math.max(33,length*.064)):Math.min(64,Math.max(38,length*.04)));
  }
  function layout(width,height,vertical,selected){
    const length=vertical?height:width;
    const rail=railSize(width,height,vertical);
    const count=window.ARCHIVE_TOPICS.length;
    const open=length-rail*(count-1);
    let cursor=selected<0?length-rail*count:0;
    return Array.from({length:count},(_,i)=>{
      const size=i===selected?open:rail;
      const f=vertical?{x:0,y:cursor,width,height:size,opening:i===selected?1:0}:{x:cursor,y:0,width:size,height,opening:i===selected?1:0};
      cursor+=size;return f;
    });
  }
  function interpolate(from,to,t){
    return to.map((end,i)=>Object.fromEntries(Object.keys(end).map(key=>[key,from[i][key]+(end[key]-from[i][key])*t])));
  }
  function overshootLimit(from,to){
    let limit=1.022;
    to.forEach((end,i)=>{
      for(const key of ['width','height']){
        const change=from[i][key]-end[key];
        if(change>0)limit=Math.min(limit,1+end[key]*.45/change);
      }
    });
    return limit;
  }
  return {spring,railSize,layout,interpolate,overshootLimit};
})();
