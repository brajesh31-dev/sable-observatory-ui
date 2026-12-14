const assert=require('node:assert/strict');
const {readFile,mkdtemp,readdir,rm}=require('node:fs/promises');
const {createServer}=require('node:http');
const {join,resolve,extname}=require('node:path');
const {tmpdir}=require('node:os');
const {execFileSync}=require('node:child_process');
const {chromium}=require('playwright');
const root=resolve(__dirname,'../dist');
const packagesRoot=resolve(__dirname,'../artifacts');
const tag=slug=>'sable-'+slug;
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml'};
(async()=>{
 const {components}=await import('../scripts/catalog.mjs');
 const installed=await mkdtemp(join(tmpdir(),'sable-install-'));
 let browser,server;
 try{
  const names=(await readdir(packagesRoot)).filter(f=>f.endsWith('.tgz'));
  assert.equal(names.length,9,'run npm run pack before browser checks');
  execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',...names.map(n=>join(packagesRoot,n))],{cwd:installed,env:{...process.env,npm_config_cache:join(installed,'cache')},stdio:'pipe'});
  server=createServer(async(req,res)=>{
    const url=new URL(req.url,'http://localhost');
    if(url.pathname.startsWith('/test-install/')){
      const slug=url.pathname.split('/')[2];
      if(slug!=='umbrella'&&!components.includes(slug)){res.writeHead(404).end();return;}
      const p=slug==='umbrella'?'sable-observatory-ui':'sable-observatory-ui-'+slug;
      const main=slug==='umbrella'?'sable-observatory-ui':slug;
      res.setHeader('Content-Type',mime['.html']);res.end('<!doctype html><script type="module" src="/installed/@brajesh31-dev/'+p+'/'+main+'.js"></script>');
      return;
    }
    const mount=url.pathname.startsWith('/installed/')?join(installed,'node_modules'):root;
    let pathname=decodeURIComponent(url.pathname.replace(/^\/installed\//,'/'));
    if(pathname.endsWith('/'))pathname+='index.html';
    const file=resolve(mount,'.'+pathname);
    if(!file.startsWith(mount+'/')){res.writeHead(403).end();return;}
    try{
      const data=await readFile(file);res.setHeader('Content-Type',mime[extname(file)]??'text/plain; charset=utf-8');res.end(data);
    }catch{res.writeHead(404).end();}
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const host='http://127.0.0.1:'+server.address().port;
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
  const desktop=await browser.newContext({viewport:{width:1440,height:960}});
  const page=await desktop.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(host+'/');await page.waitForFunction(()=>customElements.get('sable-finder-reticle'));
  assert.equal(await page.locator('.panel').count(),8);
  assert.ok(await page.locator('.intro img').evaluate(im=>im.naturalWidth>0));
  await page.evaluate(()=>document.addEventListener('observatory-change',e=>{(window.events??=[]).push(e.detail);}));

  const aperture=page.locator('sable-aperture-wheel');
  await aperture.locator('input').focus();
  await aperture.evaluate(el=>{
    window.bladeFrames=[];
    el.addEventListener('observatory-change',()=>{
      const blade=el.shadowRoot.querySelector('.blade');
      const tick=()=>{window.bladeFrames.push(new DOMMatrix(getComputedStyle(blade).transform).e);if(window.bladeFrames.length<18)requestAnimationFrame(tick);};tick();
    },{once:true});
  });
  await page.keyboard.press('End');
  assert.equal(await aperture.locator('output').textContent(),'100%');
  await page.waitForFunction(()=>window.bladeFrames?.length===18);
  const positions=await page.evaluate(()=>window.bladeFrames);
  assert.ok(positions.some(x=>x>32&&x<58),'iris blades travel through an intermediate optical pose');
  await page.waitForFunction(()=>new DOMMatrix(getComputedStyle(document.querySelector('sable-aperture-wheel').shadowRoot.querySelector('.blade')).transform).e===61);

  const clock=page.locator('sable-transit-clock');
  await clock.getByRole('button',{name:'Start transit clock'}).focus();await page.keyboard.press('Space');
  await page.waitForFunction(()=>document.querySelector('sable-transit-clock').minute===1);
  await clock.getByRole('button',{name:'Pause transit clock'}).focus();await page.keyboard.press('Space');
  await page.waitForFunction(()=>!document.querySelector('sable-transit-clock').running);
  assert.match(await clock.locator('output').textContent(),/Paused/);
  await clock.getByRole('button',{name:'Reset'}).focus();await page.keyboard.press('Enter');
  assert.equal(await clock.locator('output').textContent(),'00 / Ready');

  const yoke=page.locator('sable-declination-yoke');await yoke.locator('input').focus();await page.keyboard.press('Home');assert.equal(await yoke.locator('output').textContent(),'-90°');await page.keyboard.press('End');assert.equal(await yoke.locator('output').textContent(),'+90°');

  const parallax=page.locator('sable-parallax-slider');
  await parallax.locator('input').focus();await page.keyboard.press('Home');assert.equal(await parallax.locator('output').textContent(),'-50 mm');
  await parallax.evaluate(el=>{el.baseline=0;});
  const field=parallax.locator('svg');await field.scrollIntoViewIfNeeded();const b=await field.boundingBox();
  const before=await page.evaluate(()=>window.events.filter(x=>Object.hasOwn(x,'baseline')).length);
  await page.mouse.move(b.x+b.width*.42,b.y+b.height*.47);await page.mouse.down();await page.mouse.move(b.x+b.width*.66,b.y+b.height*.47,{steps:8});await page.mouse.up();
  assert.ok(await parallax.evaluate(el=>el.baseline)>20);
  assert.equal(await page.evaluate(()=>window.events.filter(x=>Object.hasOwn(x,'baseline')).length),before+1,'drag emits exactly one commit');
  await page.waitForFunction(()=>{const root=document.querySelector('sable-parallax-slider').shadowRoot;return new DOMMatrix(getComputedStyle(root.querySelector('.near')).transform).e>42&&new DOMMatrix(getComputedStyle(root.querySelector('.far')).transform).e<25;});

  const catalog=page.locator('sable-star-catalog');await catalog.locator('select').focus();await page.keyboard.press('End');
  assert.equal(await catalog.locator('output').textContent(),'Meridian Knot · G04');

  const occult=page.locator('sable-occultation-mask');assert.equal(await occult.locator('output').textContent(),'0% covered');
  await occult.evaluate(el=>{el.separation=1;});
  await occult.locator('input').focus();await page.keyboard.press('ArrowLeft');
  assert.equal(await occult.locator('output').textContent(),'100% covered');
  await occult.evaluate(el=>{el.separation=50;});
  assert.equal(await occult.locator('output').textContent(),'39% covered');

  const spectral=page.locator('sable-spectral-grating');await spectral.locator('input').focus();await page.keyboard.press('Home');assert.equal(await spectral.locator('output').textContent(),'380 nm');
  await page.keyboard.press('ArrowRight');assert.equal(await spectral.locator('output').textContent(),'385 nm');

  const finder=page.locator('sable-finder-reticle');await finder.locator('input').focus();for(let i=0;i<35;i++)await page.keyboard.press('ArrowLeft');
  assert.equal(await finder.locator('output').textContent(),'0 μm · in focus');
  await page.waitForFunction(()=>getComputedStyle(document.querySelector('sable-finder-reticle').shadowRoot.querySelector('.target')).filter==='blur(0px)');
  assert.ok((await page.evaluate(()=>window.events)).some(e=>e.focusOffset===0));

  const mobile=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce',isMobile:true,hasTouch:true});
  const phone=await mobile.newPage();phone.on('pageerror',e=>errors.push(e.message));
  for(const slug of ['',...components]){
    const response=await phone.goto(host+'/'+(slug?slug+'/':''));
    assert.equal(response.status(),200);await phone.waitForFunction(t=>customElements.get(t),tag(slug||components[0]));
    assert.equal(await phone.evaluate(()=>document.documentElement.scrollWidth),390,slug+' must fit 390px');
    if(slug)assert.equal(await phone.locator('main '+tag(slug)).count(),1);
  }
  await phone.goto(host+'/parallax-slider/');
  const mobileParallax=phone.locator('sable-parallax-slider');const plate=mobileParallax.locator('svg');await plate.scrollIntoViewIfNeeded();const px=await plate.boundingBox();
  const mx=Math.round(px.x+px.width*.44),my=Math.round(px.y+px.height*.51),touch=await phone.context().newCDPSession(phone);
  await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:mx,y:my}]});
  await touch.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:mx+70,y:my}]});
  assert.ok(await mobileParallax.evaluate(el=>el.baseline)>20);
  await touch.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
  assert.equal(await mobileParallax.evaluate(el=>el.baseline),0,'touch cancellation restores baseline');
  const range=mobileParallax.locator('input');await range.scrollIntoViewIfNeeded();const rb=await range.boundingBox();
  await phone.touchscreen.tap(rb.x+rb.width*.82,rb.y+rb.height*.52);
  const baseline=await mobileParallax.evaluate(el=>el.baseline);assert.ok(baseline>20);
  assert.equal(await mobileParallax.locator('.near').evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
  const near=await mobileParallax.locator('.near').evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).e);
  assert.ok(Math.abs(near-1.85*baseline)<.04,'reduced motion directly applies near-star shift');

  for(const slug of [...components,'umbrella']){
    await page.goto(host+'/test-install/'+slug);
    await page.waitForFunction(t=>customElements.get(t),tag(slug==='umbrella'?components[0]:slug));
    const registered=await page.evaluate(tags=>tags.filter(t=>customElements.get(t)),components.map(tag));
    assert.deepEqual(registered,slug==='umbrella'?components.map(tag):[tag(slug)],slug+' registered tags');
  }
  assert.deepEqual(errors,[]);
  console.log('PASS: 8 real keyboard instruments, aperture travel, working clock, differential parallax and touch cancellation, equal-disc geometry, 8 narrow standalone routes, reduced-motion immediate end poses and 9 cold offline installs.');
 }finally{
  await browser?.close();
  if(server)await new Promise(r=>server.close(r));
  await rm(installed,{recursive:true,force:true});
 }
})().catch(error=>{console.error(error);process.exitCode=1;});
