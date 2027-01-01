const film=document.getElementById('film'), journey=document.getElementById('journey'),copy=[...document.querySelectorAll('.copy')], bar=document.querySelector('.track i'), timeLabel=document.querySelector('#progress span'), chapter=document.getElementById('chapter');
let p=0,want=0,raf=0,duration=20,isReady=false,lastTick=0;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let journeyStart=0,journeyTravel=1,pendingFrame=0,lastIssued=-1,activeCopy=-2,activeChapter=-1,lastTime='',aisleState=false;
const fps=24, stage=journey.querySelector('.stage');
function clamp(x){return Math.max(0,Math.min(1,x))}
function measure(){journeyStart=journey.offsetTop;journeyTravel=Math.max(1,journey.offsetHeight-innerHeight)}
function queueTick(){if(!raf)raf=requestAnimationFrame(tick)}
function readScroll(){want=clamp((scrollY-journeyStart)/journeyTravel);queueTick()}
// Keep exactly one media seek in flight. Continually replace the pending target
// with the most recent integer video frame, rather than flooding the decoder.
function seekLatest(){if(!isReady||film.seeking||pendingFrame===lastIssued)return;lastIssued=pendingFrame;film.currentTime=Math.min(duration-1/fps,pendingFrame/fps)}
function tick(now){raf=0;const dt=lastTick?Math.min(35,Math.max(8,now-lastTick)):16.67;lastTick=now;p=reduce?want:p+(want-p)*(1-Math.exp(-dt/88));if(Math.abs(want-p)<.0008)p=want;
 const t=p*duration;pendingFrame=Math.min(Math.round(duration*fps)-1,Math.round(t*fps));seekLatest();bar.style.transform=`scaleX(${p})`;
 const label=t.toFixed(2).padStart(5,'0');if(label!==lastTime){timeLabel.textContent=label;lastTime=label}
 let current=0;copy.forEach((el,i)=>{if(p>=+el.dataset.start)current=i});const el=copy[current];const showing=!el.dataset.showStart||p>=+el.dataset.showStart&&p<=+el.dataset.showEnd;const active=showing?current:-1;
 if(active!==activeCopy){copy.forEach((n,i)=>{const on=i===active;n.classList.toggle('on',on);n.inert=!on;n.setAttribute('aria-hidden',on?'false':'true')});activeCopy=active}
 const aisle=active>=0&&copy[active].classList.contains('light-aisle');if(aisle!==aisleState){stage.classList.toggle('aisle-on',aisle);aisleState=aisle}
 if(current!==activeChapter){chapter.textContent=String(current+1).padStart(2,'0');activeChapter=current}
 if(Math.abs(want-p)>.0008)queueTick();else lastTick=0;
}
film.addEventListener('loadedmetadata',()=>{duration=film.duration;isReady=true;document.querySelector('#progress span:last-child').textContent=duration.toFixed(2);readScroll();seekLatest()});film.addEventListener('seeked',seekLatest);window.addEventListener('scroll',readScroll,{passive:true});window.addEventListener('resize',()=>{measure();readScroll()});measure();readScroll();
function go(v){window.scrollTo({top:journey.offsetTop+v*(journey.offsetHeight-innerHeight),behavior:reduce?'instant':'smooth'})}document.querySelectorAll('[data-at]').forEach(n=>n.addEventListener('click',()=>go(+n.dataset.at)));document.getElementById('replay').onclick=()=>go(0);
const dlg=document.getElementById('viewer'),box=document.getElementById('viewCanvas');let viewer,initPromise;
async function init3D(){try{const THREE=await import('three');const {OrbitControls}=await import('three/addons/controls/OrbitControls.js');const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');const {RoomEnvironment}=await import('three/addons/environments/RoomEnvironment.js');const scene=new THREE.Scene();scene.background=new THREE.Color(0x172124);const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.3;box.appendChild(renderer.domElement);const gen=new THREE.PMREMGenerator(renderer);const environment=new RoomEnvironment();scene.environment=gen.fromScene(environment,.04).texture;
const camera=new THREE.PerspectiveCamera(40,1,.05,150);camera.position.set(12,9.75,13.5);const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,1,0);controls.enableDamping=true;controls.minDistance=3;controls.maxDistance=60;controls.update();
const light=new THREE.DirectionalLight(0xe3eeff,3);light.position.set(5,9,7);scene.add(light);const rim=new THREE.DirectionalLight(0x6cb7ff,1.8);rim.position.set(-8,5,-2);scene.add(rim);
const gltf=await new GLTFLoader().loadAsync('keyboard.glb');scene.add(gltf.scene);const parts=[];gltf.scene.traverse(o=>{if(/^(PCB assembly|Switch plate and housing|Keycaps)$/.test(o.name.replaceAll('_',' ')))parts.push([o,o.position.clone()])});const scale={};for(const [o,base] of parts){scale[o.name]=o.name.includes('Keycaps')?3:o.name.includes('Switch')?1.65:.7}
document.getElementById('explode').addEventListener('input',e=>{const f=+e.target.value/100;for(const [o,base] of parts){o.position.copy(base);o.position.y+=scale[o.name]*f}});
document.getElementById('resetView').onclick=()=>{camera.position.set(12,9.75,13.5);controls.target.set(0,1,0);controls.update();const r=document.getElementById('explode');r.value=0;r.dispatchEvent(new Event('input'))}; 
const resize=()=>{const w=box.clientWidth,h=box.clientHeight;if(w&&h){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();if(!camera.userData.fitted){const s=Math.max(1,1.15/camera.aspect);camera.position.multiplyScalar(s);controls.update();camera.userData.fitted=true}}};new ResizeObserver(resize).observe(box);resize();renderer.setAnimationLoop(()=>{if(dlg.open){controls.update();renderer.render(scene,camera)}});viewer={renderer};}catch(error){console.error(error);document.getElementById('viewError').hidden=false}}
function openViewer(){dlg.showModal();if(!initPromise)initPromise=init3D()}
for(const id of ['inspectBtn','inspectEnd','inspectFooter'])document.getElementById(id).onclick=openViewer;document.getElementById('closeViewer').onclick=()=>dlg.close();





