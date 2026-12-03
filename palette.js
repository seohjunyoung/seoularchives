// Seven reference swatches plus five complementary colors; 12 unique colors, no black/charcoal.
// Only color assignments change; existing keyword groups and quote pools stay intact.
(() => {
  'use strict';
  const colors={
  "K01": "#F25452",
  "K02": "#7362F3",
  "K03": "#C8F300",
  "K04": "#02AB51",
  "K05": "#00C7F3",
  "K06": "#3472E8",
  "K07": "#E48EF5",
  "K08": "#90552B",
  "K09": "#F28B32",
  "K10": "#00A6A6",
  "K11": "#E34D98",
  "K12": "#E9B62E"
};
  const swatches={
  "coral": "#F25452",
  "violet": "#7362F3",
  "lime": "#C8F300",
  "green": "#02AB51",
  "cyan": "#00C7F3",
  "pink": "#E48EF5",
  "ochre": "#90552B",
  "cobalt": "#3472E8",
  "orange": "#F28B32",
  "teal": "#00A6A6",
  "magenta": "#E34D98",
  "gold": "#E9B62E"
};
  const topics=window.ARCHIVE_TOPICS;
  topics.forEach(topic=>{
    const color=colors[topic.id] || topic.color;
    const textColor='#FFFFFF';
    Object.assign(topic,{color,textColor});
    const config=window.ARCHIVE_TOPIC_CONFIG.find(item=>item.id===topic.id);
    if(config)Object.assign(config,{color,textColor});
  });
  const groups=[...new Set(topics.map(topic=>topic.group))].map(group=>({
    group,
    colors:topics.filter(topic=>topic.group===group).map(({id,color,textColor})=>({id,color,textColor}))
  }));
  window.ARCHIVE_PALETTE={mode:'fixed',style:'reference-inspired-12-distinct',textColor:'#FFFFFF',swatches,groups};
})();
