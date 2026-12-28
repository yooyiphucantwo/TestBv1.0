import {DIALOG} from '../data/dialogue.js';
const msg=document.getElementById('msg');
let T,RBox;
try{T=await import('three');({RoundedBoxGeometry:RBox}=await import('three/addons/geometries/RoundedBoxGeometry.js'))}
catch(e){msg.textContent='Không tải được thư viện 3D. Hãy kiểm tra mạng rồi tải lại trang.';throw e}
if(!document.createElement('canvas').getContext('webgl2')){msg.textContent='Trình duyệt hoặc máy này không hỗ trợ WebGL2. Hãy thử Chrome, Edge hoặc Firefox mới.';throw new Error('no webgl2')}
const PI=Math.PI,R=new T.WebGLRenderer({antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.shadowMap.enabled=true;R.toneMapping=T.ACESFilmicToneMapping;document.body.prepend(R.domElement);
const S=new T.Scene();S.background=new T.Color(0x0c1233);
const cam=new T.PerspectiveCamera(60,1,.08,200);
const fit=()=>{R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?75:60;cam.updateProjectionMatrix()};addEventListener('resize',fit);fit();
function tex(kind,rx=2,ry=2){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#eee';g.fillRect(0,0,256,256);
for(let i=0;i<2500;i++){g.fillStyle=`rgba(0,0,0,${Math.random()*.07})`;g.fillRect(Math.random()*256,Math.random()*256,2,kind=='wood'?18:2)}
g.fillStyle='#0005';if(kind=='wood')for(let i=0;i<8;i++){g.fillRect(i*32,0,1,256);g.fillRect(i*32,(i*97)%256,32,1)}if(kind=='tile')for(let i=0;i<4;i++){g.fillRect(i*64,0,2,256);g.fillRect(0,i*64,256,2)}
const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.colorSpace=T.SRGBColorSpace;return t}
const cache={};const M=(c,k='plain',r=.8,m=0)=>cache[c+k+r+m]??=new T.MeshStandardMaterial({color:c,map:tex(k),bumpMap:tex(k),bumpScale:.4,roughness:r,metalness:m});
const oak=M(0xc28c62,'wood',.6),white=M(0xfaf3ea),rose=M(0xc96f86),teal=M(0x6f9e9a),dark=M(0x35303c,'plain',.4),steel=M(0xc8ccd0,'plain',.3,.8),stone=M(0xb9b2aa,'tile',.6),
glass=new T.MeshStandardMaterial({color:0xaad4ff,transparent:true,opacity:.25,roughness:.05,depthWrite:false}),glow=new T.MeshStandardMaterial({color:0xfff0d0,emissive:0xffb866});
const group=(name,parent=S,x=0,y=0,z=0)=>{const g=new T.Group();g.name=name;g.position.set(x,y,z);parent.add(g);return g};
function mesh(p,geo,mat,x,y,z,name){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=mat!==glass;m.receiveShadow=true;m.name=name||p.name+'_'+p.children.length;p.add(m);return m}
const box=(p,w,h,d,mat,x,y,z,n)=>mesh(p,new RBox(w,h,d,2,Math.min(.03,w/3,h/3,d/3)),mat,x,y,z,n);
const cyl=(p,a,b,h,mat,x,y,z)=>mesh(p,new T.CylinderGeometry(a,b,h,24),mat,x,y,z);
const ball=(p,r,mat,x,y,z)=>mesh(p,new T.SphereGeometry(r,20,14),mat,x,y,z);
const house=group('House'),ceil=group('House_Ceiling',house),roof=group('House_Roof',house);

// Mặt bằng (mét): x đông, z nam (mặt tiền). Tường dày 0,15; cao 2,8
const H=2.8,TH=.15;
function wall(name,axis,at,a,b,holes=[],mat=M(0xf1ddd0)){const g=group(name,house);
const part=(u0,u1,y0,y1,m=mat,t=TH)=>{if(u1-u0<.01||y1-y0<.01)return;const u=(u0+u1)/2,l=u1-u0;box(g,axis=='x'?l:t,y1-y0,axis=='x'?t:l,m,axis=='x'?u:at,(y0+y1)/2,axis=='x'?at:u)};
let u=a;for(const [c,w,type] of holes){const l=c-w/2,r=c+w/2,y0=type=='win'?.9:0,y1=2.1;part(u,l,0,H);part(l,r,y1,H);part(l,r,0,y0);u=r;
if(type){part(l,l+.06,y0,y1,oak,.19);part(r-.06,r,y0,y1,oak,.19);part(l+.06,r-.06,y1-.06,y1,oak,.19)}
if(type=='win'){part(l+.06,r-.06,y0,y0+.06,oak,.24);part(c-.025,c+.025,y0+.06,y1-.06,white,.07);part(l+.06,r-.06,y0+.06,y1-.06,glass,.02)}
if(type=='door'){const d=group(name+'_Door',g,axis=='x'?l+.06:at,0,axis=='x'?at:l+.06);d.rotation.y=axis=='x'?0:-PI/2;const dw=w-.13;
box(d,dw,2.03,.05,oak,dw/2,1.02,0);for(const y of [.55,1.45])box(d,dw*.7,.6,.07,M(0xb07c55,'wood'),dw/2,y,0);
for(const s of [-1,1])ball(d,.035,steel,dw-.1,1,s*.07);for(const y of [.3,1.7])cyl(d,.015,.015,.12,steel,.01,y,.04)}}
part(u,b,0,H);for(const [c,w,t] of [[(a+b)/2,b-a]]){const sk=holes.filter(h=>h[2]!='win');let s=a;for(const [hc,hw] of [...sk,[b,0]]){part(s,hc-hw/2,0,.09,white,.18);s=hc+hw/2}}}
wall('Wall_South','x',4.5,-6.075,6.075,[[-4.6,1.5,'win'],[-1.2,1,'door'],[3,1.6,'win']]);
wall('Wall_North','x',-4.5,-6.075,6.075,[[-4.3,1.4,'win'],[-.7,1.4,'win'],[2.3,.6,'win'],[4.3,.6,'win']]);
wall('Wall_West','z',-6,-4.425,4.425,[[-2.6,1.2,'win'],[.1,.8,'win'],[2.7,1.4,'win']]);
wall('Wall_East','z',6,-4.425,4.425,[[.1,.8,'win']]);
wall('Wall_CorridorSouth','x',.8,-5.925,5.925,[[-3.3,1.4],[2.7,1.4]]);
wall('Wall_CorridorNorth','x',-.6,-5.925,5.925,[[-3.3,.95,'door'],[-1.5,.95,'door'],[2.3,.95,'door'],[4.2,.95,'door']]);
wall('Wall_LivingKitchen','z',0,.875,4.425,[[2.6,1.6]]);
for(const [n,x] of [['Wall_Bed1_Bed2',-2.4],['Wall_Bed2_WC',1.2],['Wall_WC_Bath',3.4]])wall(n,'z',x,-4.425,-.675);
const ROOMS=[['LivingRoom',-6,0,.8,4.5,oak],['Kitchen',0,6,.8,4.5,stone],['Corridor',-6,6,-.6,.8,oak],['Bedroom01',-6,-2.4,-4.5,-.6,oak],['Bedroom02',-2.4,1.2,-4.5,-.6,oak],['Toilet',1.2,3.4,-4.5,-.6,stone],['Bathroom',3.4,6,-4.5,-.6,M(0x9fc4cc,'tile',.3)]];
for(const [n,a,b,c,d,m] of ROOMS){box(house,b-a,.1,d-c,m,(a+b)/2,-.05,(c+d)/2,n+'_Floor');box(ceil,b-a,.06,d-c,white,(a+b)/2,H+.03,(c+d)/2,n+'_Ceiling');
const x=(a+b)/2,z=(c+d)/2;cyl(house,.18,.22,.07,glow,x,H-.04,z);const l=new T.PointLight(0xffd3a0,5,6,1.6);l.position.set(x,H-.35,z);S.add(l);
box(house,.09,.14,.02,white,a+.5,1.2,d-.085,n+'_Switch')}
for(const s of [-1,1]){const p=box(roof,12.8,.14,5.3,M(0x8f4f5c,'tile'),0,3.65,s*2.35);p.rotation.x=s*.33}

// Nội thất: [tên, x, z, rộng x, sâu z, loại, hướng 0..3]
/*DATA*/const F=[
['LivingRoom_Sofa',-4.9,3.5,2,.9,'sofa',2],['LivingRoom_CoffeeTable',-4.9,2.3,1.1,.6,'table',0],['LivingRoom_TV',-4.95,1.1,1.6,.4,'tv',0],['LivingRoom_Bookshelf',-2.9,4.24,1.2,.35,'shelf',2],['LivingRoom_Cabinet',-1.6,1.1,1,.4,'cab',0],['LivingRoom_Lamp',-5.7,2.2,.3,.3,'lamp',0],['LivingRoom_Plant',-.35,1.2,.4,.4,'plant',0],
['Kitchen_Counter',5.6,2.2,.65,2.6,'counter',3],['Kitchen_Fridge',5.57,4,.7,.7,'fridge',3],['Kitchen_Table',2.2,3,1.4,.8,'table',0],['Kitchen_Chair01',1.75,2.3,.45,.45,'chair',0],['Kitchen_Chair02',2.65,2.3,.45,.45,'chair',0],['Kitchen_Chair03',1.75,3.7,.45,.45,'chair',2],['Kitchen_Chair04',2.65,3.7,.45,.45,'chair',2],
['Bedroom01_Bed',-4.9,-3.35,1.6,2.1,'bed',0],['Bedroom01_Nightstand',-3.8,-4.15,.45,.45,'night',0],['Bedroom01_Wardrobe',-5.6,-1.5,.6,1.4,'ward',1],['Bedroom01_Desk',-2.8,-2.6,.55,1.1,'table',3],['Bedroom01_Chair',-3.4,-2.6,.45,.45,'chair',3],
['Bedroom02_Bed',.5,-3.35,1.1,2.1,'bed',0],['Bedroom02_Nightstand',-.4,-4.15,.45,.45,'night',0],['Bedroom02_Wardrobe',.8,-1.6,.6,1.3,'ward',3],['Bedroom02_Desk',-1.7,-4.1,1.1,.55,'table',0],['Bedroom02_Chair',-1.7,-3.5,.45,.45,'chair',2],
['Toilet_Bowl',1.9,-4,.5,.75,'wc',0],['Toilet_Basin',3.05,-2.7,.5,.7,'basin',3],
['Bathroom_Shower',5.3,-3.8,1.2,1.2,'shower',0],['Bathroom_TowelRack',5.8,-1.8,.2,.9,'towel',3],['Bathroom_Basket',3.75,-4.1,.45,.45,'basket',0]];
// Vùng cửa quét: [x0,x1,z0,z1]
const SW=[[-1.65,-.75,3.5,4.4],[-3.75,-2.85,-1.6,-.675],[-1.95,-1.05,-1.6,-.675],[1.85,2.75,-1.6,-.675],[3.75,4.65,-1.6,-.675]];/*END*/
const legs=(g,w,d,h,m)=>{for(const x of [-1,1])for(const z of [-1,1])cyl(g,.028,.022,h,m,x*(w/2-.06),h/2,z*(d/2-.06))};
const B={
sofa(g,w,d){legs(g,w,d,.1,dark);box(g,w,.25,d,teal,0,.22,0);box(g,w,.55,.2,teal,0,.6,-d/2+.1);for(const s of [-1,1]){box(g,.18,.3,d-.2,teal,s*(w/2-.09),.49,.1);box(g,w/2-.22,.14,d-.25,M(0x86b5b0),s*(w/4-.09),.41,.09);box(g,.4,.3,.12,rose,s*.5,.62,-.18).rotation.x=-.2}},
table(g,w,d){legs(g,w,d,.72,oak);box(g,w,.05,d,oak,0,.745,0);box(g,w-.12,.08,d-.12,oak,0,.68,0);cyl(g,.05,.04,.11,white,w/5,.825,0);box(g,.2,.04,.15,rose,-w/5,.79,0)},
chair(g,w,d){legs(g,w,d,.45,oak);box(g,w,.06,d,rose,0,.47,0);for(const s of [-1,1])box(g,.04,.45,.04,oak,s*(w/2-.04),.72,-d/2+.04);box(g,w,.2,.04,oak,0,.86,-d/2+.04)},
cab(g,w,d,h=.7){box(g,w,h,d-.04,oak,0,h/2,-.02);for(const s of [-1,1]){box(g,w/2-.03,h-.08,.03,white,s*w/4,h/2,d/2-.025);ball(g,.022,steel,s*.05,h/2,d/2)}},
tv(g,w,d){B.cab(g,w,d,.45);box(g,.3,.03,.2,dark,0,.465,0);box(g,.05,.15,.05,dark,0,.54,0);box(g,1.25,.72,.05,dark,0,.96,0);box(g,1.18,.65,.01,M(0x151b30,'plain',.1,.5),0,.96,.03)},
shelf(g,w,d){for(const s of [-1,1])box(g,.04,1.7,d,oak,s*(w/2-.02),.85,0);for(let k=0;k<4;k++){const y=.08+k*.52;box(g,w,.04,d,oak,0,y,0);if(k<3)for(let i=0;i<9;i++)box(g,.06,.24+i%3*.05,.2,[rose,teal,white][(i+k)%3],-.45+i*.08,y+.14+i%3*.025,0)}},
lamp(g){cyl(g,.14,.15,.03,dark,0,.015,0);cyl(g,.015,.015,1.4,steel,0,.73,0);cyl(g,.1,.15,.25,glow,0,1.52,0)},
plant(g){cyl(g,.18,.13,.35,M(0xc9785a),0,.175,0);for(let i=0;i<14;i++)ball(g,.09,M(0x4f8a5b),Math.sin(i*2.4)*.1,.42+i*.035,Math.cos(i*2.4)*.1).scale.y=.45},
counter(g,w,d){box(g,w,.85,d-.05,white,0,.425,-.025);box(g,w,.05,d,stone,0,.875,0);for(let i=0;i<4;i++){const x=-w/2+w/8+i*w/4;box(g,w/4-.03,.65,.03,teal,x,.45,d/2-.03);box(g,.18,.025,.025,steel,x,.7,d/2);box(g,w/4-.02,.6,.33,teal,x,1.85,-d/2+.17)}
box(g,.6,.02,.42,steel,-.6,.91,0);box(g,.5,.012,.32,dark,-.6,.924,0);cyl(g,.018,.018,.3,steel,-.6,1.05,-.23);box(g,.03,.03,.18,steel,-.6,1.2,-.15);box(g,.65,.02,.5,dark,.6,.91,0);for(const x of [.45,.75])cyl(g,.1,.1,.02,steel,x,.93,0)},
fridge(g,w,d){box(g,w,1.8,d-.06,steel,0,.9,-.03);for(const [h,y] of [[1.15,.6],[.6,1.49]]){box(g,w-.02,h,.04,white,0,y,d/2-.04);box(g,.03,.3,.03,dark,-w/2+.09,y,d/2-.005)}},
bed(g,w,d){legs(g,w,d,.2,oak);box(g,w,.18,d,oak,0,.27,0);box(g,w,1,.1,oak,0,.6,-d/2+.05);box(g,w-.08,.2,d-.14,white,0,.46,.04);const c=w>1.3?rose:teal;box(g,w-.02,.08,d*.62,c,0,.59,d*.16);box(g,w-.02,.04,.2,white,0,.635,-d*.14);for(const s of w>1.3?[-1,1]:[0])box(g,.55,.13,.35,white,s*.38,.62,-d/2+.35)},
night(g,w,d){B.cab(g,w,d,.5);cyl(g,.05,.07,.03,steel,0,.515,0);cyl(g,.012,.012,.2,steel,0,.62,0);cyl(g,.07,.11,.14,glow,0,.76,0)},
ward(g,w,d){B.cab(g,w,d,2);box(g,w+.02,.06,d,oak,0,2.03,-.01)},
wc(g){cyl(g,.14,.1,.38,white,0,.19,.08);cyl(g,.21,.15,.1,white,0,.4,.1);mesh(g,new T.TorusGeometry(.17,.035,10,28),white,0,.46,.1).rotation.x=PI/2;box(g,.4,.4,.03,white,0,.65,-.13,'Toilet_Lid').rotation.x=-.08;box(g,.45,.4,.18,white,0,.65,-.27);cyl(g,.06,.06,.1,white,.19,.75,.02).rotation.z=PI/2},
basin(g,w,d){cyl(g,.07,.1,.78,white,0,.39,0);cyl(g,.24,.16,.14,white,0,.85,.03);cyl(g,.18,.18,.01,stone,0,.925,.05);cyl(g,.015,.015,.14,steel,0,.98,-.15);box(g,.03,.03,.13,steel,0,1.05,-.1);box(g,.56,.7,.03,oak,0,1.55,-d/2+.02);box(g,.5,.64,.01,M(0xbfd4e0,'plain',.08,.9),0,1.55,-d/2+.04)},
shower(g,w,d){box(g,w,.04,d,stone,0,.02,0);box(g,.6,.008,.07,dark,0,.044,.3);cyl(g,.018,.018,1.5,steel,0,1.35,-d/2+.08);box(g,.03,.03,.3,steel,0,2.1,-d/2+.2);cyl(g,.12,.12,.03,steel,0,2.08,-d/2+.35);box(g,.02,1.9,d,glass,-w/2+.02,1,0);box(g,.04,.04,d,steel,-w/2+.02,1.96,0)},
towel(g,w){box(g,w,.03,.03,steel,0,1.25,0);box(g,w-.2,.55,.05,rose,0,.98,.02);for(const s of [-1,1])box(g,.03,.05,.12,steel,s*(w/2-.02),1.25,-.05)},
basket(g){cyl(g,.21,.17,.5,oak,0,.25,0);ball(g,.16,white,0,.46,0).scale.y=.5}};
for(const [n,x,z,w,d,type,r] of F){const g=group(n,house,x,0,z);g.rotation.y=r*PI/2;g.userData={id:n,footprint:[w,d]};B[type](g,r%2?d:w,r%2?w:d)}
const rug=(n,x,z,w,d,m)=>box(house,w,.012,d,m,x,.008,z,n);rug('LivingRoom_Rug',-4.7,2.4,2.4,1.5,M(0xe9c9b5));rug('Corridor_Runner',0,.1,9,.7,M(0xa85d72));
for(const [x,y,z] of [[-3.2,1.7,-4.41],[0,1.7,-.51],[-1.7,1.7,.89]]){const g=group('Decor_Picture_'+x,house,x,y,z);box(g,.5,.38,.04,oak,0,0,0);box(g,.42,.3,.01,teal,0,0,.026);ball(g,.06,rose,.06,.03,.03).scale.z=.1}
for(const [x,z] of [[-5.91,1.6],[5.91,3.7]])box(house,.02,.09,.14,white,x,.35,z,'Outlet_'+x);

// Sân, nhà kho, hàng xóm, bầu trời
const yard=group('Yard'),grass=M(0x3f6b48);grass.map.repeat.set(60,60);
mesh(yard,new T.CircleGeometry(45,64),grass,0,-.12,0,'Ground').rotation.x=-PI/2;
for(let i=0;i<22;i++)box(yard,1.2,.04,.6,stone,-1.2,-.095,4.95+i*.68,'Path_'+i);
box(yard,2,.1,.5,stone,-1.2,-.07,4.82,'Porch');
function tree(x,z,s){const g=group('Tree',yard,x,-.12,z);g.scale.setScalar(s);cyl(g,.12,.2,1.6,oak,0,.8,0);for(const [a,b,c,r] of [[0,2,0,.8],[.5,1.7,.2,.55],[-.5,1.8,-.2,.6],[0,2.6,0,.55]])ball(g,r,M(0x356b50),a,b,c)}
for(let i=0;i<72;i++){const a=i/72*PI*2,x=Math.sin(a)*20,z=Math.cos(a)*20;if(Math.abs(x+1.2)<1.5&&z>0)continue;const p=group('Fence_'+i,yard,x,-.12,z);p.rotation.y=a;for(const s of [-.6,0,.6])box(p,.1,.9,.06,white,s,.45,0);box(p,1.76,.09,.04,white,0,.65,-.05);if(i%6==3)tree(x*.9,z*.9,1.1)}
tree(-10,3,1.3);tree(9,8,1);
box(yard,46,.02,4,dark,0,-.1,23,'Road');
const shed=group('Shed',yard,10.5,-.12,-3);box(shed,3,2.3,2.6,M(0x9a6a50,'wood'),0,1.15,0);for(const s of [-1,1])box(shed,1.85,.12,3,dark,s*.8,2.65,0).rotation.z=-s*.45;
const sd=group('Shed_Door_Locked',shed,0,0,1.33);box(sd,1.1,1.95,.06,oak,0,.98,0);for(const y of [.4,1.55])box(sd,1.05,.07,.03,dark,0,y,.045);box(sd,.14,.16,.06,steel,.38,1,.07);mesh(sd,new T.TorusGeometry(.05,.012,8,20),steel,.38,1.1,.07);
for(let i=0;i<9;i++){const a=i/9*PI*2+.4,g=group('Neighbor_'+i,yard,Math.sin(a)*30,-.12,Math.cos(a)*30);g.rotation.y=a+PI;const h=2.6+i%3*.5;box(g,5,h,4,M([0xd9c2b0,0xb7c4cf,0xcfb3bd][i%3]),0,h/2,0);const r=cyl(g,0,3.8,1.6,M(0x6d4652,'tile'),0,h+.8,0);r.rotation.y=PI/4;for(const x of [-1.4,1.4])box(g,.8,.9,.06,glow,x,1.5,2.02);box(g,.9,1.8,.07,oak,0,.9,2.02)}
const rnd=(a,b)=>a+Math.random()*(b-a);
function points(n,size,color,fn){const a=[];for(let i=0;i<n;i++)a.push(...fn());const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));const p=new T.Points(g,new T.PointsMaterial({size,color}));S.add(p);return p}
points(1200,.35,0xffffff,()=>{const a=rnd(0,7),e=rnd(.05,1.5);return[90*Math.cos(e)*Math.cos(a),90*Math.sin(e),90*Math.cos(e)*Math.sin(a)]});
const flies=points(70,.09,0xd8ff6a,()=>{const a=rnd(0,7),r=rnd(12,18);return[Math.sin(a)*r,rnd(.3,1.8),Math.cos(a)*r]});
const ac=document.createElement('canvas');ac.width=512;ac.height=128;const q=ac.getContext('2d');for(let x=0;x<512;x+=3){const y=25+22*Math.sin(x*PI/64),l=q.createLinearGradient(0,y,0,125);l.addColorStop(0,'#8a5cf600');l.addColorStop(.45,'#55f0b077');l.addColorStop(1,'#55f0b000');q.fillStyle=l;q.fillRect(x,y,3,125-y)}
const au=mesh(S,new T.CylinderGeometry(80,80,28,64,1,true),new T.MeshBasicMaterial({map:new T.CanvasTexture(ac),transparent:true,side:T.BackSide,depthWrite:false}),0,30,0,'Aurora');au.castShadow=false;
S.add(new T.HemisphereLight(0x8ea6ff,0x3a2c30,.9));const moon=new T.DirectionalLight(0xaabfff,1.2);moon.position.set(8,14,10);moon.castShadow=true;moon.shadow.mapSize.set(1024,1024);Object.assign(moon.shadow.camera,{left:-15,right:15,top:15,bottom:-15});moon.shadow.bias=-.001;S.add(moon);

// ===== Build 2: điều khiển, va chạm, tương tác =====
const C=await import('https://cdn.jsdelivr.net/npm/cannon-es@0.20.0/dist/cannon-es.js').catch(e=>{msg.textContent='Không tải được thư viện vật lý. Hãy tải lại trang.';throw e});
document.head.insertAdjacentHTML('beforeend',`<style>body{user-select:none;-webkit-user-select:none}
#joy{position:fixed;left:calc(env(safe-area-inset-left,0px) + 18px);bottom:calc(env(safe-area-inset-bottom,0px) + 22px);width:116px;height:116px;border-radius:50%;background:#fff2;border:2px solid #fff6;touch-action:none}
#knob{position:absolute;left:36px;top:36px;width:44px;height:44px;border-radius:50%;background:#fff1e6;pointer-events:none}
nav{left:auto;width:52vw;flex-wrap:wrap;justify-content:flex-end;overflow:visible;padding-right:calc(env(safe-area-inset-right,0px) + 10px)}
#dot{position:fixed;left:50%;top:50%;width:7px;height:7px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px #0007;pointer-events:none}
#set{position:fixed;right:10px;top:calc(env(safe-area-inset-top,0px) + 40px);background:#2a2035ee;padding:12px;border-radius:12px}[hidden]{display:none!important}</style>`);
document.body.insertAdjacentHTML('beforeend',`<div id="dot"></div><div id="joy"><div id="knob"></div></div><button id="gear" style="position:fixed;right:10px;top:env(safe-area-inset-top,0px)">⚙</button>
<div id="set" hidden><label>Độ nhạy <input id="sens" type="range" min="1" max="10" value="5"></label><br><label><input id="inv" type="checkbox"> Đảo trục dọc</label></div>`);
const $=i=>document.getElementById(i),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),nav=document.querySelector('nav');
const btn=(text,fn)=>{const e=document.createElement('button');e.textContent=text;e.onclick=()=>{fn();e.blur()};nav.append(e);return e};
$('gear').onclick=()=>$('set').hidden=!$('set').hidden;
ceil.visible=roof.visible=true;S.add(cam);cam.rotation.order='YXZ';

const world=new C.World({gravity:new C.Vec3(0,-9.8,0)});world.broadphase=new C.SAPBroadphase(world);world.allowSleep=true;
const solids=new Map();
function solid(key,obj){const b=new T.Box3().setFromObject(obj),s=b.getSize(V()),c=b.getCenter(V());
const body=new C.Body({mass:0,shape:new C.Box(new C.Vec3(Math.max(s.x,.02)/2,Math.max(s.y,.02)/2,Math.max(s.z,.02)/2))});body.position.set(c.x,c.y,c.z);world.addBody(body);solids.set(key,{b,body})}
S.updateMatrixWorld(true);const doors=[];
house.traverse(o=>{if(o.name.endsWith('_Door'))doors.push(o)});
house.traverse(o=>{if(!o.isMesh)return;for(let p=o;p;p=p.parent)if(p===ceil||p===roof||doors.includes(p))return;solid(o,o)});
S.getObjectByName('Shed').traverse(o=>o.isMesh&&solid(o,o));
for(const t of S.getObjectByName('Yard').children)if(t.name=='Tree')solid(t,t.children[0]);
const gr=new C.Body({mass:0,shape:new C.Plane()});gr.quaternion.setFromEuler(-PI/2,0,0);gr.position.y=-.12;world.addBody(gr);

// Cửa bản lề
for(const d of doors){const base=d.rotation.y;let open=false;solid(d,d);d.userData.target=base;
d.userData.act={label:()=>open?'Đóng cửa':'Mở cửa',fn:()=>{open=!open;d.userData.target=base+(open?1.45:0);
world.removeBody(solids.get(d).body);const now=d.rotation.y;d.rotation.y=d.userData.target;d.updateMatrixWorld(true);solid(d,d);d.rotation.y=now;items.forEach(i=>i.body.wakeUp())}}}
// Công tắc
const lamps=S.children.filter(o=>o.isPointLight);
ROOMS.forEach(([n],i)=>{const s=house.getObjectByName(n+'_Switch');s.position.x={LivingRoom:-2.05,Bedroom01:-2.65,Bedroom02:-.7,Bathroom:4.95}[n]??s.position.x;s.scale.set(1.6,1.5,1.5);const bulb=house.children.find(o=>o.isMesh&&o.material===glow&&Math.abs(o.position.x-lamps[i].position.x)<.01&&Math.abs(o.position.z-lamps[i].position.z)<.01),bm=glow.clone();if(bulb)bulb.material=bm;
s.userData.act={label:()=>lamps[i].visible?'Tắt đèn':'Bật đèn',fn:()=>{lamps[i].visible=!lamps[i].visible;bm.emissiveIntensity=lamps[i].visible?1:0}}});
// Ngồi, nằm: [x, cao mắt, z, hướng nhìn]
let pose=null;const at=n=>house.getObjectByName(n);
function rest(x,y,z,yaw,pitch=0){pose={back:P.clone()};cam.position.set(x,y,z);cam.rotation.set(pitch,yaw,0);vel.set(0,0,0)}
function stand(){P.copy(pose.back);pose=null}
for(const [n,,x,z,,,type,r] of F.map(f=>[f[0],...f])){const g=at(n),fy=r*PI/2+PI;
if(type=='chair'||type=='sofa')g.userData.act={label:()=>'Ngồi',fn:()=>rest(x,1.15,z,fy)};
if(type=='bed')g.userData.act={label:()=>'Ngồi',fn:()=>rest(x,1.3,z+.6,PI),label2:'Nằm',fn2:()=>rest(x,.95,z-.6,PI,.5)}}
// Nước và bồn cầu
const water=new T.MeshStandardMaterial({color:0x8fd4ff,transparent:true,opacity:.6}),streams=[];
function tap(n,x,y,z,h,r){const g=at(n),m=mesh(g,new T.CylinderGeometry(r,r*1.6,h,8,1,true),water,x,y,z,n+'_Water');m.visible=false;m.raycast=()=>{};streams.push(m);
g.userData.act={label:()=>m.visible?'Khóa nước':'Mở nước',fn:()=>m.visible=!m.visible}}
tap('Bathroom_Shower',0,1.05,-.25,2,.07);tap('Toilet_Basin',0,.99,-.04,.12,.012);
{const g=at('Kitchen_Counter'),m=mesh(g,new T.CylinderGeometry(.012,.018,.28,8),water,-.6,1.06,-.07,'Sink_Water');m.visible=false;streams.push(m);
g.userData.act={label:()=>m.visible?'Khóa vòi bếp':'Mở vòi bếp',fn:()=>m.visible=!m.visible}}
{const g=at('Toilet_Bowl'),lid=g.getObjectByName('Toilet_Lid'),w=cyl(g,.14,.14,.01,water,0,.44,.1);let up=true,flush=0;g.userData.busy=()=>flush>0;
g.userData.act={label:()=>up?'Đóng nắp':'Mở nắp',fn:()=>{up=!up;lid.position.set(0,up?.65:.51,up?-.13:.08);lid.rotation.x=up?-.08:-PI/2},label2:'Xả nước',fn2:()=>flush=2};
g.userData.tick=dt=>{flush=Math.max(0,flush-dt);w.position.y=.44-.08*Math.sin(flush/2*PI);w.rotation.y+=flush*dt*8}}

// Đồ cầm được
const items=[];let held=null,turn=0;
function item(name,x,y,z,w,h,d,color,wallOnly){const g=group('Item_'+name,S,x,y,z);box(g,w,h,d,M(color),0,0,0);
const body=new C.Body({mass:wallOnly?0:.3,shape:new C.Box(new C.Vec3(w/2,h/2,d/2)),linearDamping:.2,angularDamping:.5});body.position.set(x,y,z);world.addBody(body);
const it={name,g,body,w,h,d,wallOnly,home:[x,y,z]};items.push(it);g.userData.act={label:()=>held?'':'Cầm '+name,fn:()=>{if(held)return;held=it;turn=0;world.removeBody(body);items.forEach(i=>i.body.wakeUp());cam.add(g);g.position.set(.25,-.22,-.55);g.quaternion.identity()}}}
item('cốc nước',1.9,.85,3,.08,.12,.08,0xfaf3ea);item('quyển sách',-1.7,.8,-4.1,.24,.05,.18,0x7b5ea7);item('hộp quà',-4.5,.9,2.3,.2,.18,.2,0xc96f86);item('gấu bông',-4.9,.85,-2.9,.22,.3,.18,0xc68b5e);item('cái gối',.5,.8,-3.2,.5,.12,.3,0xfaf3ea);item('khung ảnh',-2,1.6,.88,.4,.3,.04,0x6f9e9a,true);
const ghost=new T.Mesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:0x66ffaa,wireframe:true}));S.add(ghost);let spot=null;
function release(pos,v){const i=held;held=null;S.add(i.g);i.body.position.set(pos.x,pos.y,pos.z);i.body.quaternion.setFromEuler(0,turn,0);i.body.velocity.set(v.x,v.y,v.z);i.body.angularVelocity.set(0,0,0);i.g.position.copy(pos);i.g.quaternion.copy(i.body.quaternion);world.addBody(i.body);i.body.wakeUp()}

// Nhân vật
const P=V(-2,0,2.3),vel=V(),keys={},joy={x:0,y:0};let vy=0,ground=true,run=false;cam.rotation.set(0,PI/2,0);
const look=(dx,dy,k=1)=>{const s=+$('sens').value*.001*k;cam.rotation.y-=dx*s;cam.rotation.x=T.MathUtils.clamp(cam.rotation.x-dy*s*($('inv').checked?-1:1),-1.35,1.35)};
const cv=R.domElement;let lp=null;
cv.onpointerdown=e=>{if(e.pointerType=='mouse')cv.requestPointerLock?.();else if(!lp){lp={id:e.pointerId,x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)}};
cv.onpointermove=e=>{if(lp?.id!==e.pointerId)return;look(e.clientX-lp.x,e.clientY-lp.y);lp.x=e.clientX;lp.y=e.clientY};
cv.onpointerup=cv.onpointercancel=e=>{if(lp?.id===e.pointerId)lp=null};
addEventListener('mousemove',e=>document.pointerLockElement===cv&&look(e.movementX,e.movementY,.6));
let jid=null;const J=$('joy'),move=e=>{const r=J.getBoundingClientRect();let x=(e.clientX-r.left-58)/45,y=(e.clientY-r.top-58)/45;const l=Math.max(1,Math.hypot(x,y));joy.x=x/l;joy.y=y/l;$('knob').style.transform=`translate(${joy.x*36}px,${joy.y*36}px)`};
J.onpointerdown=e=>{if(jid!==null)return;jid=e.pointerId;J.setPointerCapture(jid);move(e)};J.onpointermove=e=>e.pointerId===jid&&move(e);
J.onpointerup=J.onpointercancel=e=>{if(e.pointerId!==jid)return;jid=null;joy.x=joy.y=0;$('knob').style.transform=''};
const jump=()=>{if(ground&&!pose){vy=3.4;ground=false}};
let cur=null;const act=()=>cur?.fn();
addEventListener('keydown',e=>{keys[e.code]=1;if(e.code=='Space'){e.preventDefault();jump()}if(e.repeat)return;if(e.code=='KeyE')act();if(e.code=='KeyF')cur?.fn2?.()});
addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
const bUse=btn('',act),bUse2=btn('',()=>cur?.fn2?.()),bPut=btn('Đặt vào đây',()=>spot&&release(spot,V())),
bRot=btn('Xoay',()=>turn+=PI/4),bThrow=btn('Ném',()=>{const d=cam.getWorldDirection(V());release(cam.position.clone().addScaledVector(d,.25),d.multiplyScalar(4))}),
bRun=btn('Chạy',()=>{run=!run;bRun.textContent=run?'Đi bộ':'Chạy'}),bJump=btn('Nhảy',jump),bStand=btn('Đứng dậy',stand);
const walls=()=>[...solids.values()].map(s=>s.b);let boxes=walls();
const blocked=(x,z,y)=>boxes.some(b=>b.max.y>y+.22&&b.min.y<y+1.5&&Math.hypot(x-T.MathUtils.clamp(x,b.min.x,b.max.x),z-T.MathUtils.clamp(z,b.min.z,b.max.z))<.24);
let padA=0,padX=0;
function step(dt){boxes=walls();let mx=joy.x+(keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0),mz=joy.y+(keys.KeyS||keys.ArrowDown||0)-(keys.KeyW||keys.ArrowUp||0);
const p=navigator.getGamepads?.()[0];if(p){const a=p.axes.map(v=>Math.abs(v)>.15?v:0);mx+=a[0];mz+=a[1];look(a[2]*12,a[3]*12);if(p.buttons[0].pressed&&!padA)jump();if(p.buttons[2].pressed&&!padX)act();padA=p.buttons[0].pressed;padX=p.buttons[2].pressed}
if(pose||talk||uiOpen||cine||paused)return;const sp=(run||keys.ShiftLeft?3.5:2)/Math.max(1,Math.hypot(mx,mz)),yaw=cam.rotation.y,c=Math.cos(yaw),s=Math.sin(yaw);
vel.lerp(V((mx*c+mz*s)*sp,0,(mz*c-mx*s)*sp),Math.min(1,dt*12));
if(!blocked(P.x+vel.x*dt,P.z,P.y))P.x+=vel.x*dt;else vel.x=0;if(!blocked(P.x,P.z+vel.z*dt,P.y))P.z+=vel.z*dt;else vel.z=0;
const r=Math.hypot(P.x,P.z);if(r>19.4){P.x*=19.4/r;P.z*=19.4/r}
let floor=-.12;for(const b of boxes)if(b.max.y<=P.y+.22&&P.x>b.min.x&&P.x<b.max.x&&P.z>b.min.z&&P.z<b.max.z)floor=Math.max(floor,b.max.y);
vy-=9.8*dt;P.y+=vy*dt;ground=P.y<=floor;if(ground){P.y=floor;vy=0}
for(const h of [ansel,...mates]){const ex=P.x-h.g.position.x,ez=P.z-h.g.position.z,el=Math.hypot(ex,ez);if(el<.42&&el>.01&&!blocked(P.x+ex*.05,P.z+ez*.05,P.y)){P.x+=ex*.05;P.z+=ez*.05}}
cam.position.set(P.x,P.y+1.45,P.z)}

const ray=new T.Raycaster(),mid=new T.Vector2();let last=performance.now(),acc=0;
function aim(){ray.setFromCamera(mid,cam);ray.far=2.4;
const hit=ray.intersectObjects([house,S.getObjectByName('Shed'),ansel.g,...mates.map(m=>m.g),...items.filter(i=>i!==held).map(i=>i.g)],true)[0];
let o=hit?.object;while(o&&!o.userData.act)o=o.parent;cur=pose?null:o?.userData.act;spot=null;ghost.visible=false;
if(held&&hit&&!pose){const n=hit.face.normal.clone().transformDirection(hit.object.matrixWorld),ok=held.wallOnly?Math.abs(n.y)<.2:n.y>.8;
const c=Math.abs(Math.cos(turn)),s=Math.abs(Math.sin(turn));let {w,h,d}=held;let sx=w*c+d*s,sz=w*s+d*c;
if(held.wallOnly){turn=Math.atan2(n.x,n.z);const side=Math.abs(n.x)>.5;sx=side?d:w;sz=side?w:d}
const q=hit.point.clone().addScaledVector(n,(held.wallOnly?d/2:h/2)+.006);if($('snap').checked&&!held.wallOnly){q.x=Math.round(q.x*10)/10;q.z=Math.round(q.z*10)/10}const bb=new T.Box3().setFromCenterAndSize(q,V(sx-.008,h-.008,sz-.008));
const free=ok&&!boxes.some(b=>b.intersectsBox(bb))&&!items.some(i=>i!==held&&new T.Box3().setFromObject(i.g).intersectsBox(bb));
ghost.visible=true;ghost.position.copy(q);ghost.scale.set(sx,h,sz);ghost.material.color.set(free?0x66ffaa:0xff5566);if(free)spot=q}
const l=cur?.label();bUse.hidden=!l;bUse.textContent=l||'';bUse2.hidden=!cur?.label2;bUse2.textContent=cur?.label2||'';
bPut.hidden=!spot;bRot.hidden=!held||held.wallOnly;bThrow.hidden=!held||held.wallOnly||!!pose;bStand.hidden=!pose;bJump.hidden=!!pose;bRun.hidden=!!pose}
addEventListener('gamepadconnected',()=>msg.textContent='Đã nhận tay cầm');
msg.textContent='Bản 1.0. Cảm ứng: cần gạt để đi, vuốt để nhìn. Máy tính: WASD, chuột, E, F';
// Đầu hồi mái nhà chính và nhà kho
function gable(p,half,y0,y1,x,z,ry,color){const sh=new T.Shape();sh.moveTo(-half,y0);sh.lineTo(half,y0);sh.lineTo(0,y1);const m=mesh(p,new T.ExtrudeGeometry(sh,{depth:.1,bevelEnabled:false}),M(color),x,0,z,'Gable');m.rotation.y=ry}
for(const x of [-6.075,5.975])gable(roof,4.55,2.8,4.4,x,0,PI/2,0xf1ddd0);
for(const z of [-1.3,1.2])gable(S.getObjectByName('Shed'),1.5,2.3,2.98,0,z,0,0x9a6a50);
// Gương, quạt, máy lạnh, rèm
const {Reflector}=await import('three/addons/objects/Reflector.js');
const mirror=new Reflector(new T.PlaneGeometry(.5,.64),{textureWidth:256,textureHeight:320});mirror.position.set(0,1.55,-.2);at('Toilet_Basin').add(mirror);
const fan=group('LivingRoom_Fan',house,-2.35,0,1.15),blades=group('Fan_Blades',fan,0,1.15,.1);cyl(fan,.2,.22,.05,dark,0,.03,0);cyl(fan,.02,.02,1.1,steel,0,.6,0);for(let i=0;i<3;i++){const a=group('Blade'+i,blades);a.rotation.z=i*PI*2/3;box(a,.09,.22,.02,teal,0,.12,0)}
let fanOn=false;fan.userData.act={label:()=>fanOn?'Tắt quạt':'Bật quạt',fn:()=>fanOn=!fanOn};
const aircon=group('Bedroom01_AC',house,-5.82,2.3,-2.6);box(aircon,.2,.3,.9,white,0,0,0);const wind=[0,1,2].map(i=>box(aircon,.01,.01,.7,water,.15,-.2,0));let acOn=false;wind.forEach(w=>w.visible=false);
aircon.userData.act={label:()=>acOn?'Tắt máy lạnh':'Bật máy lạnh',fn:()=>{acOn=!acOn;wind.forEach(w=>w.visible=acOn)}};
const curtains=[[-4.6,4.3,1.5],[-4.3,-4.37,1.4],[-.7,-4.37,1.4]].map(([x,z,w],i)=>{const g=group('Curtain_'+i,house,x,1.5,z),c={shut:false,parts:[-1,1].map(k=>({k,m:box(g,.3,1.35,.05,rose,k*(w/2),0,0)})),w};g.userData.act={label:()=>c.shut?'Mở rèm':'Kéo rèm',fn:()=>c.shut=!c.shut};return c});
// Nhân vật (mô hình tạm bằng khối bo, chờ model GLB)
function human(name,shirt,pants,hair,long){const g=group(name,S),skin=M(0xf2c9ac),limb=(x,y,len,r,m)=>{const j=group(name+'_Joint',g,x,y,0);mesh(j,new T.CapsuleGeometry(r,len,4,10),m,0,-len/2,0);return j};
mesh(g,new T.CapsuleGeometry(.17,.38,6,14),M(shirt),0,1.13,0);const legs=[-.1,.1].map(x=>limb(x,.86,.74,.075,M(pants))),arms=[-.24,.24].map(x=>limb(x,1.38,.52,.052,M(shirt)));
const head=group(name+'_Head',g,0,1.56,0);ball(head,.14,skin,0,0,0);ball(head,.15,M(hair),0,.04,-.035);for(const x of [-.05,.05])ball(head,.018,dark,x,0,.133);box(head,.05,.012,.01,rose,0,-.06,.132);if(long)box(head,.27,.34,.08,M(hair),0,-.13,-.1);return{g,legs,arms,head,path:[],wait:3}}
const vyBody=human('Vy',0xe58ca4,0x6b5a8a,0x3a2420,true);vyBody.g.scale.setScalar(1.56/1.7);vyBody.g.visible=false;
const draw=mirror.onBeforeRender;mirror.onBeforeRender=(...a)=>{vyBody.g.visible=true;draw.apply(mirror,a);vyBody.g.visible=false};
const DEF={name:'Ansel',height:1.7,photo:''};let prof={...DEF};try{prof={...DEF,...JSON.parse(localStorage.getItem('ansel'))}}catch{}
const spawnCharacter=p=>{const n=human(p.name,0x5b7fa6,0x39404f,0x231a18);n.g.position.set(-3.2,0,2.5);return n};
const ansel=spawnCharacter(prof);let tag;
function applyProfile(){ansel.g.scale.setScalar(prof.height/1.7);if(tag)ansel.g.remove(tag);const c=document.createElement('canvas');c.width=256;c.height=64;const q=c.getContext('2d');q.font='bold 34px sans-serif';q.textAlign='center';q.lineWidth=6;q.strokeText(prof.name,128,44);q.fillStyle='#fff';q.fillText(prof.name,128,44);tag=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c)}));tag.scale.set(.8,.2,1);tag.position.y=1.93;tag.raycast=()=>{};ansel.g.add(tag)}
applyProfile();
document.head.insertAdjacentHTML('beforeend',`<style>.panel{position:fixed;background:#2a2035ee;border-radius:14px;padding:12px;z-index:5}#chat{left:8px;top:calc(env(safe-area-inset-top,0px) + 64px);width:min(230px,56vw);max-height:26vh;overflow-y:auto}#chat p{margin:0 0 6px}#chat .me{color:#ffc4d4}#talk,#edit{left:50%;transform:translateX(-50%);width:min(380px,90vw)}#talk{bottom:12px}#edit{top:60px}#talk button{display:block;width:100%;margin-top:8px}#edit input{width:100%;margin:4px 0 10px}#edit img{max-width:90px;display:block}#tg{position:fixed;left:8px;top:calc(env(safe-area-inset-top,0px) + 30px);padding:6px 10px}</style>`);
document.body.insertAdjacentHTML('beforeend',`<button id="tg">Chat</button><div id="chat" class="panel"></div><div id="talk" class="panel" hidden></div><div id="edit" class="panel" hidden><label>Tên<input id="en" maxlength="20"></label><label>Chiều cao (1,40–2,00 m)<input id="eh" type="number" step="0.01" min="1.4" max="2"></label><img id="ei" alt="Ảnh chân dung"><input id="ef" type="file" accept="image/*"><button id="ex">Xóa ảnh</button> <button id="ok">Lưu</button> <button id="no">Hủy</button></div>`);
const chat=$('chat');let readAt=-1e5;for(const e of ['pointerdown','wheel','touchmove'])chat.addEventListener(e,()=>readAt=Date.now(),{passive:true});
$('tg').onclick=()=>chat.hidden=!chat.hidden;
function post(who,text,me){const p=document.createElement('p');p.textContent=who+': '+text;if(me)p.className='me';chat.append(p);while(chat.children.length>60)chat.firstChild.remove()}
setInterval(()=>{if(Date.now()-readAt>10000)chat.scrollTop=chat.scrollHeight},500);
let photo='';const show=()=>{$('ei').src=photo;$('ei').hidden=!photo};
function editCharacterProfile(){document.exitPointerLock?.();$('en').value=prof.name;$('eh').value=prof.height;photo=prof.photo;show();$('ef').value='';$('edit').hidden=false}
$('ef').onchange=async()=>{const f=$('ef').files[0];if(!f)return;try{if(!f.type.startsWith('image/')||f.size>8e6)throw 0;const im=await createImageBitmap(f),c=document.createElement('canvas'),k=Math.min(1,256/Math.max(im.width,im.height));c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);photo=c.toDataURL('image/jpeg',.8);show()}catch{msg.textContent='Ảnh không đọc được hoặc lớn hơn 8 MB'}};
$('ex').onclick=()=>{photo='';show()};$('no').onclick=()=>$('edit').hidden=true;
$('ok').onclick=()=>{prof={name:$('en').value.trim()||'Ansel',height:T.MathUtils.clamp(+$('eh').value||1.7,1.4,2),photo};applyProfile();$('edit').hidden=true;try{localStorage.setItem('ansel',JSON.stringify(prof))}catch{msg.textContent='Không lưu được hồ sơ trên máy này'}};
// Hội thoại: [chủ đề, câu mở, [lựa chọn của Vy, Ansel đáp] × 3]

let talk=false,turnNo=0,choices=[];
const endDialogue=()=>{timers.forEach(clearTimeout);timers=[];speaker=null;choices=[];talk=false;$('talk').hidden=true};
function startDialogue(){if(held||pose||talk||!$('edit').hidden)return;document.exitPointerLock?.();talk=true;vel.set(0,0,0);ansel.path=[];if(cur?.group)return groupTalk();speaker=ansel;setAnim(ansel,'wave',1.2);const [,open,...opts]=pickTopic(),line=(lastPick===null?'':RECALL[lastPick])+open;post(prof.name,line);
const box_=$('talk');box_.textContent=line;box_.hidden=false;choices=opts.map(([a,b],i)=>{const e=document.createElement('button');e.textContent=(i+1)+'. '+a;e.onclick=()=>{lastPick=i;post('Vy',a,true);box_.textContent=b;post(prof.name,b);choices=[];timers.push(setTimeout(endDialogue,2500))};box_.append(e);return e});const x=document.createElement('button');x.textContent='Kết thúc';x.onclick=endDialogue;box_.append(x)}
addEventListener('keydown',e=>talk&&choices[+e.key-1]?.click());
ansel.g.userData.act={hold:true,label:()=>'Giữ để trò chuyện',fn:()=>{},label2:'✎ Hồ sơ',fn2:editCharacterProfile};
let press=false,hold=0;bUse.style.touchAction='none';bUse.oncontextmenu=e=>e.preventDefault();bUse.onpointerdown=()=>press=true;for(const e of ['pointerup','pointercancel','pointerleave'])bUse.addEventListener(e,()=>press=false);
function path(tx,tz,near,far){boxes=walls();const n=ansel.g.position,key=(i,j)=>i+','+j,si=Math.round(n.x*4),sj=Math.round(n.z*4),from={[key(si,sj)]:null},q=[[si,sj]];
for(let h=0;h<q.length&&h<1800;h++){const [i,j]=q[h],d=Math.hypot(i/4-tx,j/4-tz);if(d>=near&&d<=far){const out=[];for(let c=[i,j];c;c=from[key(...c)])out.unshift([c[0]/4,c[1]/4]);return out}
for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const u=i+a,v=j+b;if(key(u,v) in from||Math.abs(u)>24||Math.abs(v)>18||blocked(u/4,v/4,0))continue;from[key(u,v)]=[i,j];q.push([u,v])}}return[]}
let sought=false;
function people(dt,t){const n=ansel.g.position;hold=cur?.hold&&(press||keys.KeyE||navigator.getGamepads?.()[0]?.buttons[2].pressed)?hold+dt:0;if(cur?.hold&&hold)bUse.textContent=`Đang gọi… ${Math.min(100,hold/1.5*100|0)}%`;if(hold>=1.5){hold=0;press=false;startDialogue()}
if(talk&&!sought){sought=true;if(Math.hypot(n.x-P.x,n.z-P.z)>1.4)ansel.path=path(P.x,P.z,.8,1.3)}if(!talk){sought=false;ansel.wait-=dt;if(ansel.wait<0){ansel.wait=7+Math.random()*5;ansel.path=path(-3.5+Math.random()*2.3,1.7+Math.random()*1.6,0,.3)}}
let walking=false;const next=ansel.path[0];if(next){const dx=next[0]-n.x,dz=next[1]-n.z,l=Math.hypot(dx,dz),go=.9*dt;if(l<=go){n.x=next[0];n.z=next[1];ansel.path.shift()}else{n.x+=dx/l*go;n.z+=dz/l*go;ansel.g.rotation.y=Math.atan2(dx,dz)}walking=true}else if(Math.hypot(P.x-n.x,P.z-n.z)<2.6)ansel.g.rotation.y=Math.atan2(P.x-n.x,P.z-n.z);
const w=walking?Math.sin(t/150)*.55:0;ansel.legs.forEach((j,i)=>j.rotation.x=i?w:-w);ansel.arms.forEach((j,i)=>j.rotation.x=walking?(i?-w:w):talk&&i?-.6+Math.sin(t/220)*.2:0);ansel.head.rotation.x=talk?Math.sin(t/350)*.06:0;
vyBody.g.position.set(cam.position.x,P.y,cam.position.z);vyBody.g.rotation.y=cam.rotation.y+PI;
if(fanOn)blades.rotation.z+=dt*14;wind.forEach((m,i)=>{const k=(t/900+i/3)%1;m.position.set(.12+k*.6,-.15-k*.5,0)});
for(const c of curtains)for(const {k,m} of c.parts){const sc=c.shut?c.w/2/.3:1;m.scale.x+=(sc-m.scale.x)*.1;m.position.x=k*(c.w/2+.15-.15*m.scale.x)}}
const flushing=()=>at('Toilet_Bowl').userData.busy();
// Cửa sổ trượt
house.traverse(m=>{if(!m.isMesh||m.material!==glass||!m.parent.name.startsWith('Wall_'))return;m.geometry.computeBoundingBox();const s=m.geometry.boundingBox.getSize(V()),k=s.x>s.z?'x':'z',base=m.position[k];let open=false;m.userData.act={label:()=>open?'Đóng cửa sổ':'Mở cửa sổ',fn:()=>{open=!open;m.position[k]=base+(open?s[k]*.8:0)}}});
// Cánh tủ
const leaves=[];for(const n of ['LivingRoom_Cabinet','LivingRoom_TV','Bedroom01_Wardrobe','Bedroom02_Wardrobe','Bedroom01_Nightstand','Bedroom02_Nightstand']){const g=at(n);let open=false;
for(const p of g.children.filter(o=>o.isMesh&&o.material===white)){p.geometry.computeBoundingBox();const s=p.geometry.boundingBox.getSize(V()),k=Math.sign(p.position.x),piv=group(n+'_Leaf',g,p.position.x+k*s.x/2,p.position.y,p.position.z),knob=g.children.find(o=>o.material===steel&&Math.abs(o.position.x-k*.05)<.001);
box(g,s.x,s.y,.002,dark,p.position.x,p.position.y,p.position.z-.0135);piv.attach(p);if(knob)piv.attach(knob);leaves.push({piv,a:()=>open?k*1.6:0})}
g.userData.act={label:()=>open?'Đóng tủ':'Mở tủ',fn:()=>open=!open}}
// Nước đọng và âm thanh
const puddles=streams.map(m=>{const n=m.parent.name,[x,y,z]=n=='Bathroom_Shower'?[0,.046,.1]:n=='Kitchen_Counter'?[-.6,.006,.55]:[0,.006,.4];const p=mesh(m.parent,new T.CircleGeometry(.5,24),water,x,y,z,n+'_Puddle');p.rotation.x=-PI/2;p.scale.setScalar(.001);p.raycast=()=>{};return{p,m,time:0,wait:n=='Bathroom_Shower'?0:15}});
let au3,gain;const sound=()=>{if(au3)return au3.resume();au3=new AudioContext();const b=au3.createBuffer(1,au3.sampleRate*2,au3.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const src=au3.createBufferSource(),f=au3.createBiquadFilter();src.buffer=b;src.loop=true;f.frequency.value=1400;gain=au3.createGain();gain.gain.value=0;src.connect(f).connect(gain).connect(au3.destination);src.start()};
addEventListener('pointerdown',sound);addEventListener('keydown',sound);
$('set').insertAdjacentHTML('beforeend','<br><label><input id="snap" type="checkbox"> Bắt điểm 10 cm</label>');
// Thêm chủ đề

const recent=[];let lastPick=null;const RECALL=['Nghe bà nói hồi nãy, tôi vui đó. ','À, tiếp chuyện nha. ','Bà hồi nãy lém ghê. '];
function pickTopic(){let i;do i=Math.random()*DIALOG.length|0;while(recent.includes(i));recent.push(i);if(recent.length>5)recent.shift();return DIALOG[i]}
// Bạn bè (tên tạm) và thoại nhóm, xưng hô: mình – bạn
const mates=[['Minh',0x7a9a5b,-2,3.3,false],['Thảo',0xc9a24f,-3.3,3.4,true]].map(([n,c,x,z,long])=>{const h=human(n,c,0x444a5a,0x2a1d18,long);h.g.position.set(x,0,z);h.name=n;h.g.userData.act={hold:true,group:true,label:()=>'Giữ để trò chuyện nhóm',fn:()=>{}};return h});
let speaker=null,timers=[];
const GROUP=[['Minh','Mình thấy đêm nay trời đẹp ghê.'],['Thảo','Ừ, nhìn cực quang mà mình muốn ra sân.'],['Ansel','Tôi thì chờ coi bà này chịu ra không.']];
function groupTalk(){talk=true;const box_=$('talk');box_.hidden=false;choices=[];
const say1=(who,text)=>{speaker=who=='Ansel'?ansel:mates.find(m=>m.name==who);box_.textContent=who+': '+text;post(who=='Ansel'?prof.name:who,text)};
const n1=mates[0]?.name||'Minh',n2=mates[1]?.name||n1,as=w=>w=='Minh'?n1:w=='Thảo'?n2:w;GROUP.forEach(([w,x],i)=>timers.push(setTimeout(()=>say1(as(w),x),i*2200)));
timers.push(setTimeout(()=>{speaker=null;box_.textContent='Vy trả lời:';choices=[['Ra sân liền!','Thảo','Đi, mình đi trước nha.'],['Tui lười lắm.','Minh','Lười vậy mà vẫn đứng đây nói chuyện.'],['Ông Ansel ra trước đi.','Ansel','Được, tôi mở đường cho bà.']].map(([a,w,b],i)=>{const e=document.createElement('button');e.textContent=(i+1)+'. '+a;e.onclick=()=>{post('Vy',a,true);say1(as(w),b);choices=[];timers.push(setTimeout(endDialogue,2500))};box_.append(e);return e})},6600))}
// Biểu cảm, hoạt ảnh, ảnh chân dung, GLB tùy chọn
const ANIM={wave:(h,t)=>h.arms[1].rotation.set(0,0,2.6+Math.sin(t/120)*.3),celebrate:(h,t)=>h.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(2.6+Math.sin(t/150)*.2)),sit:h=>h.legs.forEach(l=>l.rotation.x=-PI/2),lie:h=>h.g.rotation.x=-PI/2,hug:h=>h.arms.forEach(a=>a.rotation.x=-1.4),blow:h=>h.head.rotation.x=.3};
const setAnim=(h,name,sec=2)=>{h.anim=name;h.until=performance.now()+sec*1000};
let face,glb,mixer,clips={},playing;
import('three/addons/loaders/GLTFLoader.js').then(({GLTFLoader})=>new GLTFLoader().load('assets/models/characters/ansel.glb',f=>{glb=f.scene;ansel.g.children.forEach(o=>o.visible=o===tag||o===face);ansel.g.add(glb);mixer=new T.AnimationMixer(glb);f.animations.forEach(a=>clips[a.name.toLowerCase()]=a)},undefined,()=>{}));
function portrait(){if(face)ansel.g.remove(face);face=null;if(!prof.photo)return;face=new T.Sprite(new T.SpriteMaterial({map:new T.TextureLoader().load(prof.photo)}));face.scale.set(.3,.3,1);face.position.y=2.2;face.raycast=()=>{};ansel.g.add(face)}
portrait();$('ok').addEventListener('click',()=>{portrait();if(glb){tag.visible=true;glb.visible=true}});
try{JSON.parse(localStorage.getItem('chat')||'[]').forEach(([w,x,me])=>post(w,x,me))}catch{}
setInterval(()=>{try{localStorage.setItem('chat',JSON.stringify([...chat.children].slice(-60).map(p=>{const i=p.textContent.indexOf(': ');return[p.textContent.slice(0,i),p.textContent.slice(i+2),p.className=='me']})))}catch{}},3000);
let pad=[],sel=0;
function extras(dt,t){const now=performance.now();
for(const l of leaves)l.piv.rotation.y+=(l.a()-l.piv.rotation.y)*.12;
for(const u of puddles){u.time=Math.max(0,u.time+(u.m.visible?dt:-dt*2));u.time=Math.min(u.time,u.wait+20);const k=Math.max(.001,Math.min(1,(u.time-u.wait)/20));u.p.scale.setScalar(k)}
if(gain)gain.gain.value=(opt.mute?0:opt.sfx)*(streams.filter(m=>m.visible).length*.03+(fanOn?.008:0)+(acOn?.012:0)+(at('Toilet_Bowl').children.length&&flushing()?.08:0));
const speaking=talk?speaker||ansel:null;
for(const h of [ansel,...mates]){h.g.rotation.x=0;if(h!==ansel){const look_=speaking&&speaking!==h?speaking.g.position:P;h.g.rotation.y=Math.atan2(look_.x-h.g.position.x,look_.z-h.g.position.z);h.arms.forEach(a=>a.rotation.set(0,0,0));if(speaking===h)h.arms[1].rotation.x=-.6+Math.sin(t/220)*.2}else h.arms.forEach(a=>a.rotation.z=0);
const [eyeL,eyeR,mouth]=h.head.children.slice(2,5),blink=(t+h.g.id*700)%4000<120?.15:1;eyeL.scale.y=eyeR.scale.y=blink;mouth.scale.y=speaking===h?1+Math.abs(Math.sin(t/90))*3:1;
if(h.anim&&now<h.until)ANIM[h.anim](h,t)}
if(mixer){const want=ansel.path.length?'walk':talk?'talk':'idle',c=clips[want]||clips.idle;if(c&&c!==playing){const a=mixer.clipAction(c).reset().fadeIn(.25).play();if(playing)mixer.clipAction(playing).fadeOut(.25);playing=c}mixer.update(dt)}
const g=navigator.getGamepads?.()[0];if(g&&choices.length){const down=i=>g.buttons[i].pressed&&!pad[i];if(down(13))sel++;if(down(12))sel+=2;choices[sel%3].focus();if(down(0))choices[sel%3].click()}pad=g?g.buttons.map(b=>b.pressed):[]}
// Build 4: thiết bị
let uiOpen=false;const {initDevices}=await import('./phone.js');
const Dev=initDevices({snap:()=>{R.render(S,cam);return R.domElement.toDataURL('image/jpeg',.85)},setOpen:v=>{uiOpen=v;if(v){document.exitPointerLock?.();for(const k in keys)keys[k]=0;joy.x=joy.y=0;press=false}},notify:t=>msg.textContent=t});
item('điều khiển',-4.95,.8,2.48,.26,.05,.1,0xe0364f);item('điện thoại',-4.95,.8,2.12,.24,.04,.13,0x1fb6ff);
for(const i of items.slice(-2)){const hit=new T.Mesh(new T.SphereGeometry(.14),new T.MeshBasicMaterial());hit.visible=false;i.g.add(hit);const c=document.createElement('canvas');c.width=256;c.height=64;const q=c.getContext('2d');q.fillStyle='#000b';q.fillRect(0,0,256,64);q.fillStyle='#fff';q.font='bold 32px sans-serif';q.textAlign='center';q.fillText(i.name.toUpperCase(),128,43);const l=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c)}));l.scale.set(.28,.07,1);l.position.y=i.name=='điện thoại'?.22:.13;l.raycast=()=>{};i.g.add(l);i.label=l;i.body.sleep()}
const bPhone=btn('Mở điện thoại',()=>Dev.openPhone());
const crtTV=group('Yard_TV',house,7.5,-.12,2);box(crtTV,.7,.6,.6,oak,0,.3,0);box(crtTV,.9,.72,.55,dark,0,.96,0);box(crtTV,.64,.48,.02,M(0x1b2a3a,'plain',.1,.5),-.08,.96,.28);

// Đồ vật rơi và đỡ trên mặt phẳng (không xuyên bàn)
function itemStep(dt){for(const i of items){const b=i.body;if(i===held||!b.mass)continue;const p=b.position,v=b.velocity,r=Math.min(i.w,i.d)/2,old=p.y-i.h/2;v.y-=9.8*dt;
for(const k of ['x','z']){const n=p[k]+v[k]*dt,x=k=='x'?n:p.x,z=k=='z'?n:p.z;if(boxes.some(o=>o.max.y>old+.05&&o.min.y<old+i.h&&x+r>o.min.x&&x-r<o.max.x&&z+r>o.min.z&&z-r<o.max.z))v[k]=0;else p[k]=n}
let f=-.12;for(const o of boxes)if(o.max.y<=old+.03&&p.x>o.min.x-r&&p.x<o.max.x+r&&p.z>o.min.z-r&&p.z<o.max.z+r)f=Math.max(f,o.max.y);
p.y+=v.y*dt;if(p.y-i.h/2<=f){p.y=f+i.h/2;v.y=0;v.x*=.85;v.z*=.85}}}
// TV phát ngay trên màn hình 3D
function makeTV(g,w,h,x,y,z){const c=document.createElement('canvas');c.width=512;c.height=288;const ct=new T.CanvasTexture(c),v=document.createElement('video');v.playsInline=true;v.crossOrigin='anonymous';const vt=new T.VideoTexture(v);ct.colorSpace=vt.colorSpace=T.SRGBColorSpace;
const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({toneMapped:false}));m.position.set(x,y,z);m.visible=false;g.add(m);const tv={g,m,v,list:[],n:0,on:false};
const text=t=>{const k=c.getContext('2d');k.fillStyle='#123';k.fillRect(0,0,512,288);k.fillStyle='#fff';k.font='26px sans-serif';k.textAlign='center';k.fillText(t,256,150);ct.needsUpdate=true;m.material.map=ct;m.material.needsUpdate=true;m.scale.set(1,1,1)};
v.onplaying=()=>{const a=v.videoWidth/v.videoHeight,s=w/h;m.scale.set(a<s?a/s:1,a>s?s/a:1,1);m.material.map=vt;m.material.needsUpdate=true};const bad=new Set();let dir=1;v.onerror=()=>{const f=tv.list[tv.n]?.file;if(!tv.on||!f)return;if(v.src.includes('/assets/')){v.src=f;v.play().catch(()=>{})}else{bad.add(tv.n);tv.play(dir)}};v.onended=()=>tv.play(1);
tv.play=(d=0)=>{tv.on=m.visible=true;if(!tv.list.length)return text('Chưa có danh sách video');const L=tv.list.length;if(d){dir=d;tv.n=(tv.n+d+L)%L}if(bad.size>=L){bad.clear();return text('Chưa có video nào trong assets/videos')}while(bad.has(tv.n))tv.n=(tv.n+dir+L)%L;text('Đang tải…');v.src='assets/videos/'+tv.list[tv.n].file;v.play().catch(e=>{if(e.name=='NotAllowedError'){v.muted=true;v.play().catch(()=>{})}})};
tv.off=()=>{tv.on=m.visible=false;v.pause()};return tv}
const tvs=[makeTV(at('LivingRoom_TV'),1.18,.65,0,.96,.04),makeTV(crtTV,.64,.48,-.08,.96,.295)];
['home','yard'].forEach((n,i)=>fetch(`assets/videos/tv-${n}.json`).then(r=>r.json()).then(l=>tvs[i].list=l).catch(()=>tvs[i].list=(i?['ytb1.mp4']:['Anvy1.mp4','Anvy2.mp4','Anvy3.mp4']).map(file=>({file}))));
let near=null;const remote=[['⏻ TV',t=>t.on?t.off():(t.v.muted=false,t.play())],['⏮',t=>t.play(-1)],['⏭',t=>t.play(1)],['⏯',t=>t.v.paused?t.v.play().catch(()=>{}):t.v.pause()],['🔉',t=>t.v.volume=Math.max(0,t.v.volume-.15)],['🔊',t=>{t.v.muted=false;t.v.volume=Math.min(1,t.v.volume+.15)}]].map(([n,f])=>btn(n,()=>near&&f(near)));
// ===== Build 5: cốt truyện =====
const KEY='story2';let st={t:0,done:{},m:1,f:0};try{st={...st,...JSON.parse(localStorage.getItem(KEY))}}catch{}
let cine=false,paused=false,Q=[],movers=[],confetti=null,saveT=0;
document.body.insertAdjacentHTML('beforeend',`<div id="fade" style="position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity 2s;z-index:30;display:grid;place-content:center;text-align:center;font-size:26px;gap:16px"></div><div id="clock" style="position:fixed;right:56px;top:env(safe-area-inset-top,0px);padding:8px;background:#0008;border-radius:8px"></div><div id="sub" class="panel" hidden style="left:8%;right:8%;top:20%;text-align:center"></div>`);
const say=(who,text,sec=Math.max(2.4,text.length*.07))=>Q.push({sec,go:()=>{focusWho=who;$('sub').hidden=false;$('sub').textContent=who+': '+text;post(who,text,who=='Vy')}}),then=(go,sec=0)=>Q.push({go,sec}),until=ok=>Q.push({ok,sec:0});
const gy=(x,z)=>z>4.5||x>6?-.12:0,walk=(h,pts)=>movers.push({h,pts:[...pts]}),teleport=(h,x,z)=>h.g.position.set(x,gy(x,z),z);
const front=()=>{const d=doors.find(d=>d.parent.name=='Wall_South');if(d.userData.act.label()=='Mở cửa')d.userData.act.fn()};
const lock=v=>{cine=v;focusWho=null;manual=false;if(!v&&started)cam.rotation.set(0,vyYaw+PI,0);if(v){if(held)release(new T.Vector3(P.x,P.y+1,P.z),new T.Vector3());Dev.close();$('edit').hidden=true;document.exitPointerLock?.();endDialogue();for(const k in keys)keys[k]=0;joy.x=joy.y=0;vel.set(0,0,0);pose=null}else $('sub').hidden=true};
const view=(x,z,yaw)=>{vyYaw=yaw+PI;P.set(x,gy(x,z),z);cam.position.set(x,P.y+1.45,z);cam.rotation.set(0,yaw,0)};
function guests(arrive){for(const h of mates)S.remove(h.g);mates.length=0;const names=[...['Minh','Khoa','Huy','Nam'].slice(0,st.m-1),...['Thảo','Linh','Mai','Ngọc'].slice(0,st.f)];
[ansel,...names.map((n,i)=>{const girl=i>=st.m-1,h=human(n,[0x7a9a5b,0xc9a24f,0x8a6fb0,0xb06a5a][i%4],0x444a5a,0x2a1d18,girl);h.name=n;h.g.userData.act={label:()=>'Chào '+n,fn:()=>post(n,'Chúc Vy tuổi mới thiệt vui nha!')};mates.push(h);return h})].forEach((h,i)=>{const spot=[-3.3+i*.55,2.3+i%2*.9];if(arrive){teleport(h,-1.2+(i%2)*.4,13+i*1.3);walk(h,[[-1.2,5.2],[-1.2,3.6],spot])}else teleport(h,...spot)});setupGuests()}
function openShed(){const s=S.getObjectByName('Shed'),old=s.children[0];if(!old.visible)return;old.visible=false;old.raycast=()=>{};const o=solids.get(old);if(o){world.removeBody(o.body);solids.delete(old)}
const w=M(0x9a6a50,'wood'),add=[box(s,3,2.3,.08,w,0,1.15,-1.26),box(s,.08,2.3,2.6,w,-1.46,1.15,0),box(s,.08,2.3,2.6,w,1.46,1.15,0),box(s,.9,2.3,.08,w,-1.05,1.15,1.26),box(s,.9,2.3,.08,w,1.05,1.15,1.26),box(s,1.3,.06,.5,white,0,.75,-.7)];
s.updateMatrixWorld(true);add.forEach(m=>solid(m,m));const sd2=s.getObjectByName('Shed_Door_Locked');sd2.position.set(-.95,0,1.42);s.updateMatrixWorld(true);sd2.traverse(m=>{const e=solids.get(m);if(e){world.removeBody(e.body);solids.delete(m);solid(m,m)}});
cyl(s,.3,.3,.18,white,0,.88,-.7);cyl(s,.22,.22,.14,rose,0,1.04,-.7);for(let i=0;i<5;i++){cyl(s,.01,.01,.12,teal,(i-2)*.07,1.17,-.7);ball(s,.022,glow,(i-2)*.07,1.25,-.7).name='Flame'}
for(let i=0;i<14;i++)ball(s,.11,M([0xe5678a,0x7ac7d9,0xf2c14e][i%3]),-1.3+i*.2,1.95-Math.sin(i)*.15,i%2?-1.1:-1.18);for(let i=0;i<22;i++)ball(s,.025,glow,-1.4+i*.133,2.12-Math.sin(i*1.5)*.05,-1.15);
const l=new T.PointLight(0xffc48a,7,6);l.position.set(10.5,1.9,-3);S.add(l)}
function wishTree(){if(S.getObjectByName('WishGarden'))return;const g=group('WishGarden',house,13,-.12,.8);cyl(g,.06,.1,1.4,oak,0,.7,0);ball(g,.55,M(0x356b50),0,1.6,0);
[ansel.g.userData,...mates].forEach((h,i)=>{const n=i?h.name:prof.name,o=ball(group('Wish'+i,g),.09,M([0xe5678a,0xf2c14e,0x7ac7d9][i%3]),Math.sin(i*1.4)*.55,1.35+i%3*.2,Math.cos(i*1.4)*.55);o.parent.userData.act={label:()=>'Mở lời chúc của '+n,fn:()=>post(n,i?'Chúc Vy lúc nào cũng cười tươi.':'Chúc bà tuổi mới bình yên, muốn gì làm được nấy.')}})}
const flames=()=>{const a=[];S.getObjectByName('Shed').traverse(o=>o.name=='Flame'&&a.push(o));return a};
const EVENTS=[['intro',0,()=>{lock(true);view(-1.2,3.2,PI);front();teleport(ansel,-1.2,5.3);
say('Ansel','Thôi tôi về nha bà. Ngủ sớm đó.');say('Vy','Ừ, ông về cẩn thận.');then(()=>walk(ansel,[[-1.2,12],[-1.2,18]]),4);then(()=>{ansel.g.position.set(0,-50,0);front()},1);say('Vy','Mai là ngày gì… chắc không ai nhớ đâu ha.',4.5);then(()=>lock(false))}],
['pick',3600,()=>{lock(true);const max=4;$('sub').hidden=false;$('sub').innerHTML=`Ai đến chung vui?<br>Nam (gồm Ansel) <input id="gm" type="number" min="1" max="${max}" value="1" style="width:50px"><br>Nữ <input id="gf" type="number" min="0" max="3" value="0" style="width:50px"><br><b id="gt"></b><br><button id="go">Xác nhận</button><br><small>Tối đa 5 khách để máy chạy mượt.</small>`;
let ok=false;const read=()=>{st.m=T.MathUtils.clamp(+$('gm').value|0||1,1,max);st.f=T.MathUtils.clamp(+$('gf').value|0,0,Math.min(3,5-st.m));$('gt').textContent='Tổng: '+(st.m+st.f)};$('gm').oninput=$('gf').oninput=read;read();$('go').onclick=()=>{read();ok=true};let left=10;Q.push({sec:0,ok:dt=>{left-=dt;if($('go'))$('go').textContent='Xác nhận ('+Math.ceil(left)+')';if(left<=0)read();return ok||left<=0}});then(()=>lock(false))}],
['arrive',4200,()=>{lock(true);view(-1.2,2.2,PI);front();guests(true);then(()=>{},3);say('Vy','Ủa… ai tới giờ này vậy?');say(prof.name,'Bất ngờ chưa bà?');say('Vy','Trời đất, mấy người…');then(()=>lock(false),1)}],
['party',4800,()=>{lock(true);movers=[];const all=[...mates,ansel];all.forEach((h,i)=>say(i<mates.length?h.name:prof.name,i<mates.length?['Sinh nhật vui vẻ nha Vy!','Tuổi mới bớt bướng xíu nha!','Chúc bà ngủ ngon ăn khỏe!','Luôn vui nha Vy!'][i%4]:'Sinh nhật vui vẻ, Khánh Vy. Đi với tôi, tôi có cái này cho bà.'));
then(()=>{openShed();front();all.forEach((h,i)=>walk(h,[[-1.2,3.6],[-1.2,5.6],[9,5],[9.4+i*.55,i%2*.8]]));$('fade').style.opacity=1},2.5);then(()=>{view(10.5,1.8,0);$('fade').style.opacity=0},4);
then(()=>[0,120,260].forEach((d,i)=>beep(700+i*250,.25)));then(()=>confetti=points(250,.06,0xff8fbf,()=>[rnd(9,12),rnd(1,4),rnd(-2.5,2)]),2);say('Vy','Trời ơi… mấy người làm hồi nào vậy?');say(prof.name,'Ước đi bà, rồi thổi nến.');say('Vy','(nhắm mắt ước thầm)',4);then(()=>{beep(300,.5,'sine');flames().forEach(f=>f.visible=false);all.forEach(h=>setAnim(h,'celebrate',4));wishTree()},4);
say(prof.name,'Giờ chụp hình đi. Điện thoại, Camera, “Chụp cảnh trong game”.');then(()=>{confetti&&S.remove(confetti);lock(false)},1)}],
['song',5700,()=>{lock(true);movers=[];
then(()=>{mates.forEach((h,i)=>walk(h,[[6.6+i*.6,4]]))},5);carryTV();then(()=>{tvs[1].play();picnic();});say(prof.name,'Cắm điện xong rồi. Mọi người ngồi coi đi.');then(()=>mates.forEach(h=>setAnim(h,'sit',40)),20);
say(prof.name,'Giờ để tôi hát cho bà nghe.');let heard=false,left=40;then(()=>{focusWho='Ansel';tvs[1].v.pause();$('sub').hidden=false;$('sub').textContent='♪ Ansel đang hát chúc mừng sinh nhật…';song.volume=opt.music;song.muted=opt.mute;song.currentTime=0;song.onended=()=>heard=true;song.onerror=()=>heard=true;song.play().catch(()=>heard=true)});Q.push({sec:0,ok:dt=>heard||(left-=dt)<0});say('Vy','Nghe cũng được đó nha ông.');then(()=>lock(false),1)}],
['end',7200,()=>{lock(true);movers=[];say('Chat','Trễ rồi, mọi người chào tạm biệt.');mates.forEach((h,i)=>{say(h.name,i%2?'Người nhà đón mình rồi, bye Vy!':'Tụi mình về chung nha, bye!',2.5);then(()=>walk(h,[[-1.2,6],[-1.2,19]]))});then(()=>{},12);
then(()=>{mates.forEach(h=>S.remove(h.g));mates.length=0;tvs.forEach(t=>t.off());view(-1.2,7,PI);teleport(ansel,-1.2,8.1);ansel.g.rotation.y=PI},1);
say(prof.name,'Rồi tụi mình sẽ gặp nhau thôi.');say('Vy','Ông khùng hả? Ông đang đứng trước mặt tui nè.');say(prof.name,'…Đúng ha, tụi mình đang ở cạnh nhau mà.');say('Vy','Trễ rồi, ông về đi.');
then(()=>{ansel.g.position.z=7.45;setAnim(ansel,'hug',12)},3.5);let k=0;then(()=>$('sub').hidden=true);Q.push({sec:0,ok:dt=>{manual=true;k+=dt;cam.position.y+=dt*1.6;cam.rotation.x=Math.min(1.2,k*.2);return k>6}});
const F1=t=>then(()=>{$('fade').style.opacity=1;$('fade').style.pointerEvents='auto';$('fade').textContent=t},4);F1('');F1('Sinh nhật vui vẻ ♥, Moaw');F1('Dạ~~~ 😸');
then(()=>{$('fade').innerHTML='<button id="again">Chơi lại</button><button id="quit">Thoát game</button>';$('again').onclick=()=>{localStorage.removeItem(KEY);location.reload()};$('quit').onclick=()=>$('fade').textContent='Cảm ơn bà đã chơi. Bạn có thể đóng tab.'});until(()=>false)}]];
// Build 5 bổ sung: hồ sơ khách, bê TV, cắm dây, đồ tiệc, tiếng nến và pháo
let guest=null;const saveAnsel=$('ok').onclick,editAnsel=ansel.g.userData.act.fn2;ansel.g.userData.act.fn2=()=>{guest=null;editAnsel()};
function sprite(h,key,map,y,w,ht){if(h[key])h.g.remove(h[key]);const s=h[key]=new T.Sprite(new T.SpriteMaterial({map}));s.scale.set(w,ht,1);s.position.y=y;s.raycast=()=>{};h.g.add(s)}
function dress(h){const p=h.p;h.name=p.name;h.g.scale.setScalar(p.height/1.7);const c=document.createElement('canvas');c.width=256;c.height=64;const k=c.getContext('2d');k.font='bold 34px sans-serif';k.textAlign='center';k.lineWidth=6;k.strokeText(p.name,128,44);k.fillStyle='#fff';k.fillText(p.name,128,44);sprite(h,'nameTag',new T.CanvasTexture(c),1.93,.8,.2);if(p.photo)sprite(h,'face',new T.TextureLoader().load(p.photo),2.2,.3,.3);else if(h.face){h.g.remove(h.face);h.face=null}}
function setupGuests(){st.g??={};mates.forEach((h,i)=>{h.p=st.g[i]??={name:h.name,height:1.65,photo:''};dress(h);h.g.userData.act={hold:true,group:true,label:()=>'Giữ để trò chuyện nhóm',fn:()=>{},label2:'✎ Hồ sơ',fn2:()=>{guest=h;document.exitPointerLock?.();$('en').value=h.p.name;$('eh').value=h.p.height;photo=h.p.photo;show();$('ef').value='';$('edit').hidden=false}}})}
$('ok').onclick=e=>{if(!guest)return saveAnsel(e);Object.assign(guest.p,{name:$('en').value.trim()||guest.p.name,height:T.MathUtils.clamp(+$('eh').value||1.65,1.4,2),photo});dress(guest);$('edit').hidden=true;try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}};
function beep(f,d,type='triangle'){if(!au3||opt.mute||!opt.sfx)return;const o=au3.createOscillator(),g=au3.createGain();o.type=type;o.frequency.setValueAtTime(f,au3.currentTime);o.frequency.exponentialRampToValueAtTime(f/3,au3.currentTime+d);g.gain.setValueAtTime(.12*opt.sfx,au3.currentTime);g.gain.exponentialRampToValueAtTime(.001,au3.currentTime+d);o.connect(g).connect(au3.destination);o.start();o.stop(au3.currentTime+d)}
function picnic(){if(house.getObjectByName('Picnic'))return;const g=group('Picnic',house,7.6,-.12,4.2);box(g,3.2,.02,1.8,rose,0,.01,0);for(let i=0;i<5;i++){const x=-1.2+i*.6;cyl(g,.15,.15,.02,white,x,.03,0);ball(g,.07,M([0xf2c14e,0xe5678a,0x9a6a50][i%3]),x,.09,0);cyl(g,.04,.035,.12,teal,x+.18,.08,.2);box(g,.42,.08,.42,M(0x6f9e9a,'plain'),x,.05,.65)}}
function cord(){if(house.getObjectByName('TV_Cord'))return;box(house,.05,.12,.12,white,6.09,.3,2,'Yard_Outlet');mesh(house,new T.TubeGeometry(new T.CatmullRomCurve3([V(6.12,.28,2),V(6.4,-.1,1.9),V(7,-.1,1.5),V(7.45,.1,1.72)]),30,.018,6),dark,0,0,0,'TV_Cord')}
function carryTV(){const busy=()=>movers.some(m=>m.h===ansel);
then(()=>{crtTV.position.set(10,-.12,3);walk(ansel,[[9.6,3.2]])});until(()=>!busy());
then(()=>{walk(ansel,[[7.5,2.6]]);setAnim(ansel,'hug',8)});until(()=>{crtTV.position.set(ansel.g.position.x,.25,ansel.g.position.z-.5);return!busy()});
then(()=>{crtTV.position.set(7.5,-.12,2);ansel.g.rotation.y=PI;setAnim(ansel,'blow',2)},1.5);then(()=>{cord();beep(900,.15,'square')},1.5)}
// Khôi phục checkpoint
if(st.done.arrive&&!st.done.end){guests(false)}else for(const h of mates.splice(0))S.remove(h.g);
if(st.done.party){openShed();wishTree()}
ansel.wait=1e9;if(st.done.intro&&!st.done.arrive)ansel.g.position.set(0,-50,0);
const bPause=btn('Tạm dừng',()=>{paused=!paused;bPause.textContent=paused?'Tiếp tục':'Tạm dừng';tvs.forEach(t=>t.on&&(paused?t.v.pause():t.v.play().catch(()=>{})))});

function story(dt){ansel.wait=1e9;
if(!paused&&started){
for(const m of movers){const [x,z]=m.pts[0],p=m.h.g.position,dx=x-p.x,dz=z-p.z,l=Math.hypot(dx,dz),go=1.6*dt;if(l<=go){p.x=x;p.z=z;m.pts.shift()}else{p.x+=dx/l*go;p.z+=dz/l*go;m.h.g.rotation.y=Math.atan2(dx,dz)}p.y=gy(p.x,p.z);const s=Math.sin(performance.now()/150)*.5;m.h.legs.forEach((j,i)=>j.rotation.x=m.pts.length?(i?s:-s):0)}movers=movers.filter(m=>m.pts.length);
if(!Q.length){const i=EVENTS.findIndex(([id])=>!st.done[id]);if(i>=0){const [id,t,fn]=EVENTS[i],gap=GAP[id],from=i?EVENTS[i-1][1]:0;st.w=(st.w||0)+dt;st.t=from+(t-from)*Math.min(1,st.w/(gap||1));if(st.w>=gap){st.w=0;st.t=t;st.done[id]=1;fn()}}}
const a=Q[0];if(a){if(!a.began){a.began=true;a.go?.();a.left=a.sec}a.left-=dt;if(a.ok?a.ok(dt):a.left<=0)Q.shift()}
if(confetti){confetti.visible=opt.fx;confetti.position.y-=dt*.4;if(confetti.position.y<-2)confetti.position.y=0}
if((saveT+=dt)>3){saveT=0;if(!Q.length)try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}}}
const min=(1380+Math.floor(st.t/60))%1440;$('clock').textContent=(st.t<3600?'24/01 ':'25/01 ')+String(min/60|0).padStart(2,'0')+':'+String(min%60).padStart(2,'0');
if(cine){bUse.hidden=bUse2.hidden=true}
near=held?.name=='điều khiển'?tvs.map(t=>[t,t.g.getWorldPosition(V()).distanceTo(P)]).filter(a=>a[1]<6).sort((a,b)=>a[1]-b[1])[0]?.[0]:null;remote.forEach(b=>b.hidden=!near||cine)}
// ===== Build 6: cài đặt, hiệu năng, lưu trữ =====
const DEF_OPT={v:1,q:'auto',shadow:'low',scale:100,sens:5,inv:false,sfx:1,music:1,mute:false,chat:true,sub:true,vib:false,fx:true,left:false,snap:false};
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{msg.textContent='Bộ nhớ bị chặn hoặc đã đầy';return false}};
let opt={...DEF_OPT,...read('opt',{})},tier=1,frames=0,sum=0,prev=0;
document.head.insertAdjacentHTML('beforeend',`<style>#set{max-height:70vh;overflow-y:auto;z-index:25;width:min(300px,80vw)}#set label{display:block;margin:8px 0}#set button{margin:4px 4px 0 0}button{min-height:44px;touch-action:manipulation}body{touch-action:none;overscroll-behavior:none}#set,#chat{touch-action:pan-y}
body.left #joy{left:auto;right:18px}body.left nav{right:auto;left:0;justify-content:flex-start}body.left #chat,body.left #tg{left:auto;right:8px}body.nosub #sub:not(:has(button,input)){opacity:0}@media(hover:hover) and (pointer:fine){#joy{display:none}}</style>`);
const optSel=(k,t,list)=>`<label>${t} <select data-k="${k}">${list.map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select></label>`,chk=(k,t)=>`<label><input type="checkbox" data-k="${k}"> ${t}</label>`,rng=(k,t,a,b,s)=>`<label>${t} <input type="range" data-k="${k}" min="${a}" max="${b}" step="${s}"></label>`;
$('set').innerHTML=optSel('q','Đồ họa',[['auto','Tự động'],['0','Thấp'],['1','Trung bình'],['2','Cao']])+optSel('shadow','Bóng đổ',[['off','Tắt'],['low','Thấp'],['high','Cao']])+rng('scale','Độ phân giải',50,100,10)+'<label>Độ nhạy <input id="sens" data-k="sens" type="range" min="1" max="10"></label><label><input id="inv" data-k="inv" type="checkbox"> Đảo trục dọc</label><label><input id="snap" data-k="snap" type="checkbox"> Bắt điểm 10 cm</label>'+rng('music','Nhạc, video',0,1,.1)+rng('sfx','Hiệu ứng',0,1,.1)+chk('mute','Tắt tiếng')+chk('chat','Hiện chat')+chk('sub','Phụ đề')+chk('vib','Rung khi bấm')+chk('fx','Hiệu ứng hạt')+chk('left','Bố cục tay trái')+'<p>Phím: WASD đi, Shift chạy, Space nhảy, E tương tác, F phụ, Esc thả chuột. Tay cầm: hai cần, A nhảy, X tương tác.</p><button id="dflt">Mặc định</button><button id="full">Toàn màn hình</button><label><input id="private" type="checkbox"> Xuất cả tin nhắn, ghi chú</label><button id="exp">Xuất bản lưu</button><label>Nhập bản lưu <input id="imp" type="file" accept=".json"></label><button id="wipe">Xóa dữ liệu game</button>';
function apply(){tier=opt.q=='auto'?tier:+opt.q;R.setPixelRatio(Math.min(devicePixelRatio,[.75,1,1.5][tier])*opt.scale/100);fit();
moon.castShadow=opt.shadow!='off'&&!(opt.q=='auto'&&tier==0);const sz=opt.shadow=='high'?2048:1024;if(moon.shadow.mapSize.x!=sz){moon.shadow.mapSize.set(sz,sz);moon.shadow.map?.dispose();moon.shadow.map=null}
flies.visible=opt.fx&&tier>0;chat.hidden=!opt.chat;document.body.classList.toggle('left',opt.left);document.body.classList.toggle('nosub',!opt.sub);tvs.forEach(t=>{t.v.volume=opt.music;t.v.muted=opt.mute})}
function fill(){for(const e of $('set').querySelectorAll('[data-k]'))e.type=='checkbox'?e.checked=opt[e.dataset.k]:e.value=opt[e.dataset.k]}
$('set').addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;opt[k]=e.target.type=='checkbox'?e.target.checked:e.target.type=='range'?+e.target.value:e.target.value;write('opt',opt);apply()});
$('dflt').onclick=()=>{opt={...DEF_OPT};tier=1;write('opt',opt);fill();apply()};
$('full').onclick=()=>document.documentElement.requestFullscreen?.().catch(()=>msg.textContent='Trình duyệt không cho toàn màn hình');
nav.addEventListener('click',()=>opt.vib&&navigator.vibrate?.(20));
const PUBLIC=['opt','story2','ansel','pos'],PRIVATE=['msgs','note','calls','chat'];
$('exp').onclick=()=>{const keys=$('private').checked?[...PUBLIC,...PRIVATE]:PUBLIC,a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({v:1,data:Object.fromEntries(keys.map(k=>[k,read(k,null)]))})],{type:'application/json'}));a.download='sinh-nhat-vy-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
let importing=false;$('imp').onchange=async()=>{try{const j=JSON.parse(await $('imp').files[0].text());if(j.v!==1)throw 0;importing=true;for(const k of [...PUBLIC,...PRIVATE])if(j.data[k]!=null)write(k,j.data[k]);location.reload()}catch{msg.textContent='Tệp lưu không hợp lệ'}};
$('wipe').onclick=e=>{if(!e.target.dataset.sure){e.target.dataset.sure=1;e.target.textContent='Bấm lần nữa để xóa (giữ Album)';return}importing=true;for(const k of [...PUBLIC,...PRIVATE,'wallLock','wallHome'])localStorage.removeItem(k);location.reload()};
const pos=read('pos',null);if(pos&&st.done.intro){P.set(pos[0],pos[1],pos[2]);cam.rotation.set(0,pos[3],0)}
const keep=()=>{if(!importing&&!cine&&!pose&&localStorage.getItem('story2'))write('pos',[P.x,P.y,P.z,cam.rotation.y])};addEventListener('pagehide',keep);document.addEventListener('visibilitychange',()=>document.hidden&&keep());
R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();msg.textContent='Mất kết nối đồ họa, đang chờ khôi phục…'});R.domElement.addEventListener('webglcontextrestored',()=>msg.textContent='Đã khôi phục đồ họa');
function perf(t){if(prev&&t-prev<500){sum+=t-prev;frames++}prev=t;if(sum<4000)return;const avg=sum/frames;sum=frames=0;if(opt.q!='auto')return;const next=avg>30&&tier>0?tier-1:avg<18&&tier<2?tier+1:tier;if(next!=tier){tier=next;apply()}}
fill();apply();
// Tua 5 phút trong game và ánh sáng TV theo video
const bSkip=btn('⏩ Tua',()=>{st.w=1e9});
const tiny=document.createElement('canvas');tiny.width=tiny.height=8;const tg=tiny.getContext('2d',{willReadFrequently:true});
const glows=tvs.map(tv=>{const l=new T.PointLight(0x8fb4ff,0,5,1.5);l.position.set(tv.m.position.x,tv.m.position.y,tv.m.position.z+.45);tv.g.add(l);return{tv,l,c:new T.Color(0x8fb4ff),i:0}});
let glowAt=0;
function tvLight(t){bSkip.hidden=cine||paused;const sample=t-glowAt>120;if(sample)glowAt=t;
for(const g of glows){const v=g.tv.v;if(!g.tv.on)g.i=0;else if(sample){if(v.readyState>=2&&!v.paused){tg.drawImage(v,0,0,8,8);const d=tg.getImageData(0,0,8,8).data;let r=0,gr=0,b=0;for(let k=0;k<d.length;k+=4){r+=d[k];gr+=d[k+1];b+=d[k+2]}const n=64*255,max=Math.max(r,gr,b,1);g.c.setRGB(r/max,gr/max,b/max,T.SRGBColorSpace);g.i=.3+max/n*4}else{g.c.set(0x6f8fd0);g.i=.8}}
g.l.color.lerp(g.c,.2);g.l.intensity+=(g.i-g.l.intensity)*.2}}
// Đạo diễn: camera tự quay, ẩn hết nút khi đang diễn
const GAP={intro:0,pick:40,arrive:0,party:6,song:50,end:30};const song=new Audio('assets/audio/happybirthday.m4a');
let started=false,focusWho=null,manual=false,vyYaw=PI,clockA=0,lastWho=null;
document.head.insertAdjacentHTML('beforeend',`<style>body.cine :is(nav,#joy,#dot,#gear,#tg,#chat,#set,#clock,#msg,#talk,#edit){display:none!important}#sub{top:auto!important;bottom:calc(env(safe-area-inset-bottom,0px) + 28px);left:6%!important;right:6%!important;background:#0007!important;backdrop-filter:blur(5px);font-size:17px;line-height:1.4}#start{position:fixed;inset:0;z-index:40;display:grid;place-content:center;background:#0c1233}</style>`);
document.body.insertAdjacentHTML('beforeend','<div id="start"><button id="begin">▶ Bắt đầu</button></div>');
$('begin').onclick=()=>{started=true;$('start').remove();sound();song.muted=true;song.play().then(()=>{if(song.muted){song.pause();song.currentTime=0}}).catch(()=>{})};
const actor=who=>who=='Vy'?vyBody:mates.find(h=>h.name==who)||(who=='Ansel'||who==prof.name?ansel:null);
const aimAt=new T.Vector3(),wantPos=new T.Vector3(),look0=new T.Vector3(),dray=new T.Raycaster();
function direct(dt,t){document.body.classList.toggle('cine',cine);vyBody.g.visible=cine;if(!cine){lastWho=null;return}cur=null;ghost.visible=false;
const h=focusWho&&actor(focusWho),other=h===vyBody?ansel:vyBody;vyBody.g.position.copy(P);
if(h&&h!==vyBody)vyYaw=Math.atan2(h.g.position.x-P.x,h.g.position.z-P.z);else if(ansel.g.position.y>-10)vyYaw=Math.atan2(ansel.g.position.x-P.x,ansel.g.position.z-P.z);vyBody.g.rotation.y=vyYaw;
if(manual)return;clockA+=dt;
if(h){const p=h.g.position,o=other.g.position.y>-10?other.g.position:P,a=Math.atan2(o.x-p.x,o.z-p.z)+.45+Math.sin(clockA*.25)*.12;aimAt.set(p.x,p.y+1.4*h.g.scale.y,p.z);wantPos.set(p.x+Math.sin(a)*1.45,aimAt.y+.1,p.z+Math.cos(a)*1.45)}
else{const list=[vyBody,ansel,...mates].filter(x=>x.g.position.y>-10);aimAt.set(0,0,0);list.forEach(x=>aimAt.add(x.g.position));aimAt.divideScalar(list.length);aimAt.y+=1;const a=clockA*.12+.6;wantPos.set(aimAt.x+Math.sin(a)*3.2,aimAt.y+.8,aimAt.z+Math.cos(a)*3.2)}
const d=wantPos.clone().sub(aimAt),len=d.length();dray.set(aimAt,d.normalize());dray.far=len;dray.camera=cam;const hit=dray.intersectObject(house,true).find(i=>i.object.visible&&i.distance>.4);if(hit)wantPos.copy(aimAt).addScaledVector(d,hit.distance-.15);
const cut=lastWho!==focusWho;lastWho=focusWho;const k=cut?1:Math.min(1,dt*2);cam.position.lerp(wantPos,k);look0.lerp(aimAt,k);cam.lookAt(look0)}
R.setAnimationLoop(t=>{const dt=Math.min(.1,(t-last)/1000);last=t;acc+=Math.max(0,dt);
while(acc>=1/60){step(1/60);if(!paused)itemStep(1/60);acc-=1/60}
for(const i of items){if(i===held)continue;if(i.body.position.y<-2){i.body.position.set(...i.home);i.body.velocity.setZero()}i.g.position.copy(i.body.position);i.g.quaternion.copy(i.body.quaternion)}
for(const d of doors)d.rotation.y+=(d.userData.target-d.rotation.y)*.12;
at('Toilet_Bowl').userData.tick(dt);for(const m of streams)if(m.visible)m.scale.x=m.scale.z=1+Math.sin(t/60)*.12;
flies.position.y=Math.sin(t/900)*.2;au.rotation.y=t/90000;aim();bPhone.hidden=held?.name!='điện thoại';for(const i of items)if(i.label)i.label.visible=i!==held;people(dt,t);extras(dt,t);story(dt);direct(dt,t);perf(t);tvLight(t);R.render(S,cam)});
