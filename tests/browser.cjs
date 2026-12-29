const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/disclosure-folio-press/";
const known=new Set(fs.readdirSync(root,{recursive:true})
  .filter(f=>fs.statSync(path.join(root,f)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",
  ".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  const ok=known.has(file);
  if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});

async function run(browser,url,width,motion){
  const c=await browser.newContext({viewport:{width,height:900},
    hasTouch:width<=390,reducedMotion:motion});
  const p=await c.newPage(),errors=[],requests=[];
  p.on("pageerror",e=>errors.push(e.message));p.on("request",r=>requests.push(r));
  assert.equal((await p.goto(url)).status(),200);
  await p.getByRole("link",{name:"Enter the disclosure bench ↗"}).click();
  const read=id=>p.locator("#"+id).textContent();
  const l=id=>p.locator("#"+id);
  const click=async selector=>{
    if(width<=390)await p.locator(selector).tap();else await p.locator(selector).click();
  };
  const order=async expected=>p.waitForFunction(value=>
    document.querySelector("#order-receipt").textContent===value,expected);
  const actual=()=>p.locator("#leaves details").evaluateAll(els=>els.map(e=>e.open));
  await order("Threshold");
  assert.deepEqual(await actual(),[true,false,false,false,false,false]);
  assert.ok(await l("leaf-1").locator(".leaf-body").isHidden());
  assert.equal(await p.locator("#register [data-leaf]").count(),6);
  assert.deepEqual(await p.locator('#register [data-leaf="0"]').evaluate(el=>
    [el.getAttribute("points"),el.getAttribute("fill"),el.getAttribute("data-open")]),
    ["10 87 46 26 95 26 59 87","#d6a24c","true"]);
  await l("leaf-1").locator("summary").focus();await p.keyboard.press("Space");
  await order("Threshold → Plate");assert.ok(await l("leaf-1").locator(".leaf-body").isVisible());
  await l("leaf-4").locator("summary").focus();await p.keyboard.press("Enter");
  await order("Threshold → Plate → Margin");
  assert.equal(await read("history"),"2");
  await l("mode").selectOption("exclusive");await order("Margin");
  assert.deepEqual(await actual(),[false,false,false,false,true,false]);
  assert.deepEqual(await p.locator("#leaves details").evaluateAll(els=>els.map(e=>e.name)),
    Array(6).fill("folio"));
  assert.equal(await read("history"),"3");
  await l("filter").selectOption("material");
  assert.ok(await l("leaf-4").isHidden());
  assert.equal(await read("visible-receipt"),"0 visible open · 1 hidden open");
  await click("#open-visible");await order("Threshold");
  assert.equal(await read("history"),"4");
  await click("#undo");await order("Margin");
  assert.equal(await l("filter").inputValue(),"material");
  assert.equal(await read("history"),"3");
  await click("#close-visible");await order("Margin");
  assert.equal(await read("history"),"3");
  await l("filter").selectOption("all");
  await click("#leaf-2 summary");await order("Contour");
  assert.deepEqual(await actual(),[false,false,true,false,false,false]);
  assert.equal(await read("history"),"4");
  await l("mode").selectOption("independent");await order("Contour");
  assert.deepEqual(await p.locator("#leaves details").evaluateAll(els=>els.map(e=>e.name)),
    Array(6).fill(""));
  await l("filter").selectOption("layout");
  await click("#open-visible");await order("Contour → Fold → Margin → Index");
  assert.equal(await read("visible-receipt"),"3 visible open · 1 hidden open");
  assert.equal(await p.locator("#register [data-open=true]").count(),4);
  assert.equal(await read("history"),"6");
  await click("#close-visible");await order("Contour");
  assert.equal(await read("history"),"7");
  await click("#undo");await order("Contour → Fold → Margin → Index");
  assert.deepEqual(await actual(),[false,false,true,true,true,true]);
  await click("#reset");await order("Threshold");
  assert.equal(await l("mode").inputValue(),"independent");
  assert.equal(await l("filter").inputValue(),"all");
  assert.equal(await read("history"),"0");
  assert.deepEqual(await actual(),[true,false,false,false,false,false]);
  const layout=await p.evaluate(()=>({viewport:innerWidth,width:document.documentElement.scrollWidth}));
  assert.ok(layout.width<=layout.viewport,JSON.stringify({width,motion,layout}));
  for(const route of ["","work.html","notes.html"]){
    assert.equal((await p.goto(url+route)).status(),200);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  assert.equal((await p.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  assert.ok(requests.every(r=>r.method()==="GET"&&r.url().startsWith(url)));
  await c.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
    headless:true,args:["--no-sandbox"]});
  try{
    for(const width of [1280,768,390,320]){
      for(const motion of ["reduce","no-preference"]){
        await run(browser,"http://127.0.0.1:"+server.address().port+prefix,width,motion);
      }
    }
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
