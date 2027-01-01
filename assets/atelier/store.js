(() => {
  const one = s => document.querySelector(s)
  const many = s => [...document.querySelectorAll(s)]
  const stage = one('.stage'), journey = one('#categories')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const small = matchMedia('(max-width: 700px)')
  const collections = ['Flower Pots','Bouquets','Keychains','Smiley Stars','Animal Charms','Sweet Treats','Nazar & Luck']
  const art = ['Potted_Rose','Bouquet_Royal_Navy','Avocado_2','Blue_Smiley_Star','Panda_Face','Cupcake','Eyeball']
  const colors = ['#ffeed7','#f9edbb','#f6dce3','#e9e3f4','#fff1c7','#f6dfe3','#dcebd8','#e3eef6','#e9e3f4','#ffdfcf','#ddebe8']
  const names = ['Maa Ki Kala',...collections.slice(0,3)]
  const lines = ["A mother's love, <em>in every stitch.</em>",'Flowers that <em>never fade.</em>','Some feelings deserve to <em>last forever.</em>','Little things. <em>Big feelings.</em>']
  const shop = (name,label) => `<a href="#featured-products" data-shop="${name}">${label}</a>`
  one('#choices').innerHTML = collections.map(c=>shop(c,c)).join('')
  one('#titles').innerHTML = names.map(c=>`<div>${c}</div>`).join('')
  one('#captions').innerHTML = lines.map((line,i)=>`
    <div class="caption"><h${i?2:1}>${line}</h${i?2:1}>
    ${i===0?'<p>Handcrafted by mothers across India, made to stay with you forever.</p>':i===1?'<p>A little sunshine, handmade to last.</p>':''}
    <div class="ctas">${shop(i?names[i]:'All',i?'Shop '+names[i]:'Explore Creations')}${i?'':'<a href="#story">Our Story</a>'}</div></div>`).join('')

  // Each item defines the asset, catalogue ID, scene, horizontal and vertical
  // centre, height and rotation. Last three coordinates adapt narrow screens.
  const pieces = [
    ['Potted_Sunflower','potted-sunflower',0,50,59,75,4,50,56,69],
    ['Pink_Smiley_Star','smiley-star-keychain',0,23,64,34,-18,15,63,24],
    ['Strawberry','strawberry',0,77,57,37,18,85,57,29],
    ['Potted_Rose','potted-rose',1,51,62,63,-4,50,59,55],
    ['Potted_Three_Flowers','potted-three-flowers',1,71,70,48,7,82,66,36],
    ['Bouquet_Royal_Navy','bouquet-royal-navy',2,50,59,79,-6,50,60,64],
    ['Yellow_Smiley_Flower','yellow-smiley-flower',2,23,48,25,-24,12,39,16],
    ['Cherries','cherries',2,76,67,36,20,87,72,19],
    ['Avocado_2','avocado-2',3,14,54,36,-8,11,48,22],
    ['Panda_Face','panda-face',3,31,64,40,4,29,69,25],
    ['Pink_Smiley_Star','smiley-star-keychain',3,50,51,49,-3,50,46,27],
    ['White_Heart_Character','white-heart-character',3,69,63,49,7,70,68,26],
    ['Strawberry','strawberry',3,86,50,40,-8,89,46,23]
  ]
  one('#pieces').innerHTML = pieces.map(([file,id,scene],i)=>`
    <button class="piece ${scene===3?'charm':''}" aria-label="View ${file.replaceAll('_',' ')}" data-item="${id}">
      <img ${scene ? 'data-src' : 'src'}="assets/atelier/${file}.webp" decoding="async" alt="" draggable="false" fetchpriority="${i===0?'high':scene?'low':'auto'}">
    </button>`).join('')
  stage.insertAdjacentHTML('beforeend',`<div class="overview"><h2>Shop by <em>collection</em></h2>
    <div class="rail">${collections.map((c,i)=>`<article style="background:${colors[i+4]}"><img data-src="assets/atelier/${art[i]}.webp" decoding="async" alt="" fetchpriority="low"><h3>${c}</h3>${shop(c,'Shop now')}</article>`).join('')}</div>
    <div class="dots">${collections.map((c,i)=>`<button aria-label="${c}" data-slide="${i}"></button>`).join('')}</div></div>`)
  const titles=many('#titles div'), captions=many('.caption'), objects=many('.piece')
  const rail=one('.rail'), overview=one('.overview'), dots=many('.dots button')
  const thread=one('.thread'), draw=one('#draw'), nav=one('.site-header')
  const clamp=x=>Math.max(0,Math.min(1,x))
  const ease=x=>x*x*(3-2*x)
  const blend=(a,b,t)=>'rgb('+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t)).join(',')+')'
  // Fractions along the fixed #strand path at the four 1440-unit scene
  // boundaries. The SVG viewBox scales with the screen, these never change.
  const ends=[.227,.462,.715,.86,1,1]

  // Load the next scene as scrolling begins, including on reverse navigation.
  const pending=[[],[],[],[],many('.rail img')]
  objects.forEach((button,i)=>{
    const scene=pieces[i][2]
    if(scene)pending[scene].push(button.firstElementChild)
  })
  function prepare(scene){
    const images=pending[scene]
    if(!images?.length)return
    for(const img of images){
      if(scene===3)img.addEventListener('load',schedule,{once:true})
      img.src=img.dataset.src
    }
    images.length=0
  }
  function schedule(){
    if(!scheduled){scheduled=true;requestAnimationFrame(render)}
  }
  let viewport, current=0, slide=0, distance, start, travel, scheduled=false
  function measure(){
    viewport=innerWidth+"x"+innerHeight
    start=journey.offsetTop-nav.offsetHeight
    distance=journey.offsetHeight-stage.offsetHeight
    travel=rail.scrollWidth-stage.clientWidth
    render()
  }
  function display(el,opacity,active){
    el.style.opacity=opacity
    el.style.visibility=opacity?'visible':'hidden'
    el.inert=!active
  }
  function render(){
    scheduled=false
    const p=clamp((scrollY-start)/distance)*5
    if(p>0 && scrollY<=distance+innerHeight){
      const near=Math.min(4,Math.floor(p))
      prepare(near)
      prepare(near+1)
      if(near && p-near<.25)prepare(near-1)
    }
    const base=Math.floor(p)
    const f=ease(clamp((p-base-.24)/.76))
    const t=reduced.matches?Math.round(base+f):base+f
    current=Math.min(4,Math.round(t))
    slide=clamp((p-4)*1.1)*6
    const bg=blend(colors[Math.min(4,base)],colors[Math.min(4,base+1)],t-base)
    stage.style.backgroundColor=bg
    nav.style.backgroundColor=scrollY>distance+10?'#fff9f2':bg
    nav.classList.toggle('compact',scrollY>60)
    one('.meter').style.transform='scaleX('+clamp(scrollY/(document.documentElement.scrollHeight-innerHeight))+')'
    one('#number').textContent='0'+(current+1)+' / 05'
    titles.forEach((el,i)=>{
      const d=t-i, alpha=clamp(1-Math.abs(d)*1.3)
      display(el,current===i?1:0,false)
      const mask=100*clamp((Math.abs(d)-.24)/.26)
      el.style.clipPath=d>0?`inset(0 0 ${mask}% 0)`:`inset(${mask}% 0 0 0)`
      el.style.transform=`translateY(${-d*40}%)`
      display(captions[i],current===i?Math.max(.76,alpha):0,current===i)
      captions[i].style.transform=`translateY(${-d*12}%)`
    })
    objects.forEach((el,i)=>{
      const [,,scene,x,y,h,r,mx,my,mh]=pieces[i]
      const mobile=small.matches
      const delta=t-scene
      const d=i===0?Math.max(0,t-1):delta
      const alpha=clamp(1.1-Math.abs(d)*1.65)
      display(el,alpha,current===scene||(!i&&current===1))
      if(!alpha)return
      const shift=i?0:Math.min(1,t)
      el.style.left=((mobile?mx:x)-shift*(mobile?32:20))+'%'
      el.style.top=((mobile?my:y)+shift*6)+'%'
      el.style.height=((mobile?mh:h)-shift*(mobile?22:17))+'%'
      if(scene===3 && el.firstElementChild.naturalWidth && el.dataset.viewport!==viewport) {
        el.dataset.viewport=viewport
        const image=el.firstElementChild
        const ratio=image.naturalWidth/image.naturalHeight
        const actualHeight=Math.min(el.clientWidth/ratio,el.clientHeight)
        el.style.setProperty('--gap',(el.clientHeight-actualHeight)/2+'px')
      }
      const dy=scene===3?Math.min(0,d)*(210+i*13): -d*(42+i%3*24)
      const angle=scene===3?r*Math.cos(p*17+i):r-shift*11+d*32
      el.style.transform=`translate(-50%,${-50+dy}%) rotate(${angle}deg)`
    })
    thread.style.transform=`translateY(${Math.sin(t*2)*6}%) scaleY(${1-.24*Math.sin(t*1.5)})`
    const spool=Math.min(t,4)
    const segment=Math.floor(spool)
    thread.setAttribute('viewBox', (1440*spool)+' 0 1440 540')
    draw.style.strokeDashoffset=String(1-(ends[segment]+(ends[segment+1]-ends[segment])*(spool-segment)))
    display(overview,clamp((t-3.45)*2),current===4)
    if(!small.matches && !reduced.matches){
      rail.style.transform=`translate3d(${-travel*slide/6}px,0,0)`
      dots.forEach((dot,i)=>dot.classList.toggle('selected',i===Math.round(slide)))
    }else {
      rail.style.transform=''
      const index=Math.round(rail.scrollLeft/Math.max(1,rail.scrollWidth-rail.clientWidth)*6)
      dots.forEach((dot,i)=>dot.classList.toggle('selected',i===index))
    }
  }
  function go(scene){
    prepare(Math.trunc(scene))
    if(scene>=5) return one('#featured-products').scrollIntoView({behavior:'instant'})
    scrollTo({top:start+distance*Math.max(0,scene)/5,behavior:reduced.matches?'instant':'smooth'})
  }
  // Support bookmarked page URLs as well as in-page links from the footer.
  function revealDetail(hash){
    const section=document.getElementById(hash.slice(1))
    if(section?.matches('.care-detail'))section.open=true
  }
  revealDetail(location.hash)
  window.addEventListener('hashchange',()=>revealDetail(location.hash))
  window.addEventListener('load',()=>{
    const section=document.getElementById(location.hash.slice(1))
    if(section?.matches('#contact, .care-detail'))section.scrollIntoView()
  })
  const sectionObserver=new IntersectionObserver(entries=>{
    for(const entry of entries){
      const link=one('#links > a[href="#'+entry.target.id+'"]')
      if(entry.isIntersecting)link.setAttribute('aria-current','location')
      else link.removeAttribute('aria-current')
    }
  },{rootMargin:'-20% 0px -55% 0px'})
  for(const id of ['contact','story','featured-products'])sectionObserver.observe(one('#'+id))

  one('#care-form').addEventListener('submit',e=>{
    e.preventDefault()
    const fields=new FormData(e.currentTarget)
    const order=fields.get('order').trim()
    const body=[
      fields.get('message').trim(), '',
      fields.get('name').trim(), fields.get('email').trim(),
      ...(order ? ['Order ID: '+order] : [])
    ].join('\r\n')
    location.href=e.currentTarget.action+'?subject=Maa%20Ki%20Kala%20enquiry&body='+encodeURIComponent(body)
  })

  const details=one('#links details'), menu=one('.menu')
  function closeMenus(){
    details.open=false
    nav.classList.remove('expanded')
    menu.setAttribute('aria-expanded','false')
  }
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()})
  document.addEventListener('click',e=>{
    const target=e.target.closest('a,button')
    if(!details.contains(e.target))details.open=false
    if(target===menu){
      menu.setAttribute('aria-expanded',nav.classList.toggle('expanded'))
      return
    }
    if(target||!nav.contains(e.target))closeMenus()
    if(!target)return
    const data=target.dataset
    if(target.hash)revealDetail(target.hash)
    if(data.shop){
      e.preventDefault()
      if(location.hash!=='#featured-products')history.pushState(null,'','#featured-products')
      window.filterCatalogByCategory(data.shop)
      one('#featured-products').focus({preventScroll:true})
    }
    if(data.item)window.openProductModal(data.item)
    if('next' in data)go(current+1)
    if('prev' in data)go(current-1)
    if('slide' in data){
      if(small.matches||reduced.matches)rail.children[data.slide].scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})
      else go(4+Number(data.slide)/6.6)
    }
  })
  rail.addEventListener('scroll',()=>{
    const index=Math.round(rail.scrollLeft/(rail.scrollWidth-rail.clientWidth)*6)
    dots.forEach((dot,i)=>dot.classList.toggle('selected',i===index))
  })
  dots[0].classList.add('selected')
  one('#featured-products').tabIndex=-1
  stage.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||reduced.matches)return
    objects.forEach((el,i)=>el.firstElementChild.style.translate=
      `${(e.clientX/innerWidth-.5)*(i%2?22:-16)}px ${(e.clientY/innerHeight-.5)*14}px`)
  })
  let from
  document.addEventListener('pointerdown',e=>{
    if(e.target.id==='PdpMainImage'){
      from=e.clientX
      e.target.setPointerCapture(e.pointerId)
    }
  })
  document.addEventListener('dragstart',e=>{if(e.target.id==='PdpMainImage')e.preventDefault()})
  document.addEventListener('pointerup',e=>{
    if(e.target.id==='PdpMainImage' && Math.abs(from-e.clientX)>35){
      const buttons=many('.pdp-thumb-btn')
      const i=buttons.findIndex(b=>b.classList.contains('active'))
      buttons[(i+Math.sign(from-e.clientX)+buttons.length)%buttons.length]?.click()
    }
    from=undefined
  })
  let origin
  document.addEventListener('click',e=>{origin=e.target.getBoundingClientRect()},true)
  window.flyToBag=src=>{
    if(!origin||reduced.matches)return
    const bag=one('.js-cart-trigger').getBoundingClientRect()
    const img=new Image()
    img.src=src
    img.className='fly'
    document.body.append(img)
    const x=origin.x+origin.width/2-25,y=origin.y-25
    img.animate([{transform:`translate(${x}px,${y}px)`},{transform:`translate(${bag.x-8}px,${bag.y-10}px) scale(.15)`,opacity:.2}],{duration:610,easing:'cubic-bezier(.25,.65,.4,1)'}).onfinish=()=>img.remove()
  }
  window.addEventListener('scroll',()=>{
    if(scrollY>distance+innerHeight && current===4){
      one('.meter').style.transform='scaleX('+clamp(scrollY/(document.documentElement.scrollHeight-innerHeight))+')'
      nav.style.backgroundColor='#fff9f2'
      return
    }
    schedule()
  },{passive:true})
  window.addEventListener('resize',measure)
  window.addEventListener('load',measure)
  reduced.addEventListener('change',measure)
  document.fonts.ready.then(measure)
  measure()
})()
