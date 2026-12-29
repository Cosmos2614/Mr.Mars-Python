'use strict'

function playLessonLaunch(scene){
 if(motionPreference.matches)return
 const rocket=scene.querySelector('.completion-rocket')
 rocket.addEventListener('animationstart',()=>{
  window.setTimeout(()=>{
   if(scene.isConnected&&!motionPreference.matches)celebrateWithConfetti(scene)
  },620)
 },{once:true})
}

function celebrateWithConfetti(scene){
 if(!globalThis.confetti||motionPreference.matches)return
 const canvas=document.createElement('canvas')
 canvas.width=scene.clientWidth
 canvas.height=scene.clientHeight
 if(!canvas.width||!canvas.height)return
 canvas.className='lesson-confetti'
 scene.append(canvas)
 const burst=globalThis.confetti.create(canvas,{disableForReducedMotion:true,useWorker:false})
 Promise.resolve(burst({
  particleCount:36,spread:105,startVelocity:19,ticks:65,gravity:.7,scalar:.72,
  origin:{x:.5,y:.83},colors:['#ffd07a','#fa7f84','#64ddcf','#c3a0ff'],
 })).finally(()=>canvas.remove())
}

function startProjectMotion(){
 const projects=document.querySelector('.project-list')
 if(!projects)return
 if(globalThis.AOS&&!motionPreference.matches){
  projects.querySelector(':scope > div').dataset.aos='fade-up'
  globalThis.AOS.init({once:true,duration:450,offset:35,easing:'ease-out'})
 }
 const mascot=projects.querySelector('.project-mascot')
 if(!mascot||!globalThis.lottie)return
 const stage=mascot.querySelector('.mascot-stage')
 const animation=globalThis.lottie.loadAnimation({
  container:stage,renderer:'canvas',loop:false,autoplay:false,
  animationData:projectMascotData(),
 })
 animation.addEventListener('DOMLoaded',()=>{
  mascot.classList.add('mascot-ready')
  animation.goToAndStop(0,true)
  if(motionPreference.matches||!('IntersectionObserver' in window))return
  const observer=new IntersectionObserver(entries=>{
   if(!entries.some(entry=>entry.isIntersecting))return
   observer.disconnect()
   if(!motionPreference.matches)animation.play()
  },{threshold:.5})
  observer.observe(mascot)
 })
 motionPreference.addEventListener('change',()=>{
  if(motionPreference.matches)animation.goToAndStop(0,true)
 })
}

function projectMascotData(){
 const fixed=k=>({a:0,k})
 const transform={
  a:fixed([0,0]),p:fixed([0,0]),s:fixed([100,100]),
  r:fixed(0),o:fixed(100),sk:fixed(0),sa:fixed(0),
 }
 const shape=(kind,position,size,color,radius=0)=>({
  ty:'gr',it:[
   {ty:kind,d:1,p:fixed(position),s:fixed(size),r:fixed(radius)},
   {ty:'fl',c:fixed([...color,1]),o:fixed(100),r:1},
   {ty:'tr',...transform},
  ],
 })
 const mint=[.39,.87,.81],dark=[.08,.12,.20],gold=[1,.75,.43],silver=[.83,.88,.96]
 const pose=(t,x,y)=>({t,s:[x,y,0],i:{x:.6,y:1},o:{x:.35,y:0}})
 return {
  v:'5.13.0',fr:30,ip:0,op:57,w:80,h:80,assets:[],
  layers:[{
   ty:4,ind:1,ip:0,op:57,st:0,sr:1,bm:0,
   ks:{...transform,a:fixed([40,40,0]),p:{a:1,k:[pose(0,40,42),pose(18,40,34),pose(34,40,44),pose(55,40,42)]}},
   shapes:[
    shape('el',[33,36],[6,7],mint),shape('el',[47,36],[6,7],mint),
    shape('rc',[40,36],[29,14],dark,6),shape('rc',[40,35],[40,30],silver,9),
    shape('el',[40,15],[8,8],gold),shape('rc',[40,19],[3,12],silver,1),
    shape('rc',[40,56],[28,14],mint,5),shape('el',[24,63],[10,10],dark),
    shape('el',[56,63],[10,10],dark),shape('rc',[18,39],[6,12],gold,3),
    shape('rc',[62,39],[6,12],gold,3),
   ],
  }],
 }
}
