export const titles=Object.freeze(["Threshold","Plate","Contour","Fold","Margin","Index"]);
export const groups=Object.freeze(["material","layout"]);
export const initial=Object.freeze({mode:"independent",order:Object.freeze([0])});
const ids=Object.freeze([0,1,2,3,4,5]);
const modes=["independent","exclusive"];
function listOK(a){
  return Array.isArray(a)&&a.length<=6&&Array.from(a).every(i=>ids.includes(i))
    &&new Set(a).size===a.length;
}
export function valid(s){
  return Boolean(s&&modes.includes(s.mode)&&listOK(s.order)
    &&(s.mode!=="exclusive"||s.order.length<=1));
}
export function visible(filter){
  if(filter==="all")return [...ids];
  if(filter==="material")return [0,1,2];
  if(filter==="layout")return [3,4,5];
  throw new RangeError("Unknown filter");
}
function requireState(s){if(!valid(s))throw new RangeError("Invalid disclosure state");}
export function setMode(s,mode){
  requireState(s);if(!modes.includes(mode))throw new RangeError("Unknown mode");
  return {mode,order:mode==="exclusive"?s.order.slice(-1):[...s.order]};
}
export function reconcile(s,opened){
  requireState(s);
  if(!listOK(opened)||(s.mode==="exclusive"&&opened.length>1))throw new RangeError("Invalid open list");
  const survivors=s.order.filter(i=>opened.includes(i));
  return {mode:s.mode,order:[...survivors,...ids.filter(i=>opened.includes(i)&&!survivors.includes(i))]};
}
export function bulk(s,filter,on){
  requireState(s);if(typeof on!=="boolean")throw new RangeError("Invalid bulk action");
  const scope=visible(filter);
  if(!on)return {mode:s.mode,order:s.order.filter(i=>!scope.includes(i))};
  if(s.mode==="exclusive")return {mode:s.mode,order:[scope[0]]};
  return {mode:s.mode,order:[...s.order,...scope.filter(i=>!s.order.includes(i))]};
}
export function same(a,b){
  return a.mode===b.mode&&a.order.length===b.order.length&&a.order.every((x,i)=>x===b.order[i]);
}
