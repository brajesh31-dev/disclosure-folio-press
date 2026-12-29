import {test} from "node:test";
import assert from "node:assert/strict";
import {titles,initial,valid,visible,setMode,reconcile,bulk,same} from "../site/model.mjs";
const all=[0,1,2,3,4,5],filters={all,material:[0,1,2],layout:[3,4,5]};
function enumerate(prefix,rest,out){
  out.push(prefix);
  for(const value of rest)enumerate([...prefix,value],rest.filter(x=>x!==value),out);
}
test("all ordered open sets and observed native masks against independent list oracle",()=>{
  const orders=[];enumerate([],all,orders);assert.equal(orders.length,1957);
  let transitions=0;
  for(const order of orders){
    for(const mode of ["independent","exclusive"]){
      if(mode==="exclusive"&&order.length>1)continue;
      const s={mode,order};assert.ok(valid(s));
      for(const next of ["independent","exclusive"]){
        assert.deepEqual(setMode(s,next),{mode:next,order:next==="exclusive"&&order.length?
          [order[order.length-1]]:order});
      }
      for(const [filter,scope] of Object.entries(filters)){
        assert.deepEqual(visible(filter),scope);
        const off=order.filter(i=>!scope.includes(i));
        const on=mode==="exclusive"?[scope[0]]:[...new Set(order.concat(scope))];
        assert.deepEqual(bulk(s,filter,false),{mode,order:off});
        assert.deepEqual(bulk(s,filter,true),{mode,order:on});
      }
      for(let bits=0;bits<64;bits++){
        const opened=all.filter(i=>Math.floor(bits/2**i)%2);
        if(mode==="exclusive"&&opened.length>1)continue;
        const expected=[...order,...all].filter((i,k,a)=>opened.includes(i)&&a.indexOf(i)===k);
        assert.deepEqual(reconcile(s,opened),{mode,order:expected});
        transitions++;
      }
    }
  }
  assert.equal(transitions,125297);
});
test("malformed states, exact initial and global mode semantics",()=>{
  assert.equal(titles.length,6);assert.deepEqual(initial,{mode:"independent",order:[0]});
  for(const s of [null,{}, {mode:"other",order:[]},{mode:"independent",order:Array(1)},
    {mode:"independent",order:[1,1]},{mode:"exclusive",order:[0,1]},
    {mode:"independent",order:[6]},{mode:"independent",order:["1"]}]){
    assert.equal(valid(s),false);assert.throws(()=>bulk(s,"all",true),RangeError);
  }
  assert.throws(()=>reconcile(initial,[0,0]),RangeError);
  assert.throws(()=>reconcile({mode:"exclusive",order:[]},[0,1]),RangeError);
  assert.throws(()=>visible("missing"),RangeError);
  assert.throws(()=>setMode(initial,"missing"),RangeError);
  assert.ok(same(reconcile(initial,[0]),initial));
  assert.deepEqual(setMode({mode:"independent",order:[3,0,5]},"exclusive"),
    {mode:"exclusive",order:[5]});
});
