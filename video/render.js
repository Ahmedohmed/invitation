const puppeteer=require('puppeteer-core'); const fs=require('fs');
(async()=>{
  const start=+process.argv[2], end=+process.argv[3], tag=process.argv[4]||'f';
  const browser=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',
    args:['--no-sandbox','--disable-gpu','--hide-scrollbars','--force-device-scale-factor=1','--font-render-hinting=none']});
  const page=await browser.newPage();
  await page.setViewport({width:1080,height:1920,deviceScaleFactor:1});
  await page.goto('file:///downloads/build/invite.html',{waitUntil:'networkidle0'});
  await page.evaluate(()=>document.fonts.ready);
  await page.evaluate(()=>Promise.all(Array.from(document.images).map(i=>i.complete?Promise.resolve():new Promise(r=>{i.onload=r;i.onerror=r;}))));
  fs.mkdirSync('/downloads/build/frames',{recursive:true});
  for(let f=start;f<=end;f++){
    const t=f/30;
    await page.evaluate(tt=>window.render(tt),t);
    await page.screenshot({path:'/downloads/build/frames/'+tag+String(f).padStart(5,'0')+'.jpg',type:'jpeg',quality:94,clip:{x:0,y:0,width:1080,height:1920}});
  }
  await browser.close();
  console.log('rendered',start,'-',end);
})();
