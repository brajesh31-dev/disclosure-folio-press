import {titles,initial,visible,setMode,reconcile,bulk,same} from "./model.mjs";
const $=id=>document.getElementById(id);
const panels=titles.map((_,i)=>$("leaf-"+i));
let state={mode:initial.mode,order:[...initial.order]},history=[],filter="all";
const copy=s=>({mode:s.mode,order:[...s.order]});
const svg=(tag,attrs)=>{
  const node=document.createElementNS("http://www.w3.org/2000/svg",tag);
  for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));
  return node;
};
function paint(){
  const g=$("register");
  g.replaceChildren(svg("rect",{width:300,height:200,fill:"#e9dfcc"}));
  for(const [i] of titles.entries()){
    const x=10+(i%3)*97,y=21+Math.floor(i/3)*93;
    const open=state.order.includes(i);
    g.append(svg("rect",{x,y,width:85,height:68,fill:"#504066"}));
    const points=open?
      [x,y+66,x+36,y+5,x+85,y+5,x+49,y+66]:
      [x,y+8,x+85,y+8,x+85,y+66,x,y+66];
    g.append(svg("polygon",{points:points.join(" "),fill:open?"#d6a24c":"#ad9ac3",
      stroke:"#302637","stroke-width":1,"data-leaf":i,"data-open":open}));
  }
}
function render(){
  const shown=visible(filter);
  // Set the intended open states before installing native exclusive names.
  for(const el of panels)el.removeAttribute("name");
  for(const [i,el] of panels.entries()){
    el.open=state.order.includes(i);el.hidden=!shown.includes(i);
    if(state.mode==="exclusive")el.setAttribute("name","folio");
  }
  $("mode").value=state.mode;$("filter").value=filter;
  $("open-visible").textContent=state.mode==="exclusive"?"Open first visible":"Open visible";
  $("open-receipt").textContent=state.order.length+" / 6 leaves open globally";
  $("visible-receipt").textContent=state.order.filter(i=>shown.includes(i)).length+
    " visible open · "+state.order.filter(i=>!shown.includes(i)).length+" hidden open";
  $("order-receipt").textContent=state.order.map(i=>titles[i]).join(" → ")||"None open";
  $("history").textContent=String(history.length);$("undo").disabled=!history.length;
  paint();
}
function commit(next,message){
  if(same(state,next)){render();return;}
  history.push(copy(state));state=next;render();$("status").textContent=message;
}
function captureNative(){
  const opened=panels.flatMap((el,i)=>el.open?[i]:[]);
  const next=reconcile(state,opened);
  if(!same(state,next))commit(next,"Native disclosure changed.");
}
for(const el of panels)el.addEventListener("toggle",captureNative);
$("mode").addEventListener("change",()=>{
  const chosen=$("mode").value;captureNative();commit(setMode(state,chosen),"Opening mode changed.");
});
$("filter").addEventListener("change",()=>{
  const chosen=$("filter").value;captureNative();filter=chosen;render();
});
$("open-visible").addEventListener("click",()=>{
  captureNative();commit(bulk(state,filter,true),"Visible leaves opened.");
});
$("close-visible").addEventListener("click",()=>{
  captureNative();commit(bulk(state,filter,false),"Visible leaves closed.");
});
$("undo").addEventListener("click",()=>{
  captureNative();if(!history.length)return;
  state=history.pop();render();$("status").textContent="Previous disclosure state restored.";
});
$("reset").addEventListener("click",()=>{
  state=copy(initial);history=[];filter="all";render();$("status").textContent="Initial folio restored.";
});
render();
