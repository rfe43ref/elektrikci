// Oto elektrik: kaputu açık araba. Her şey 3D sahnede canlı olur, resimli panel yok.
import * as THREE from 'three';import {yap,MS,PI,tuval} from './kit.js';const R=Math.random;
const AD=['Akü','Kutup başı','Ana sigorta','Marş rölesi','Marş kablosu'];
export function oto(sahne,c,kur,zemin){const E=kur(sahne,'Oto servis',[0,0,10,9],'aksam'),{kok,kutu,nok}=E,b=yap();E.kapi=[.27,1,7.4];E.kapiZ=.27;E.bas={x:5,z:7.1,h:0};
 zemin(E,10,9,5,4.5,tuval(512,512,g=>{g.fillStyle='#6f7274';g.fillRect(0,0,512,512);for(let i=0;i<6000;i++){g.fillStyle=i%2?'#00000016':'#ffffff12';g.fillRect(R()*512,R()*512,3,3)}for(let i=0;i<9;i++){const x=R()*512,y=R()*512,r=10+R()*34,q=g.createRadialGradient(x,y,1,x,y,r);q.addColorStop(0,'rgba(10,10,12,.5)');q.addColorStop(1,'rgba(10,10,12,0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.strokeStyle='#d9a520';g.lineWidth=7;g.strokeRect(150,60,212,330)},1,1),{roughness:.55});
 const dv=tuval(256,256,g=>{g.fillStyle='#8a5a48';g.fillRect(0,0,256,256);for(let y=0;y<16;y++)for(let x=-1;x<8;x++){const v=.8+R()*.35;g.fillStyle=`rgb(${150*v|0},${88*v|0},${68*v|0})`;g.fillRect(x*34+(y%2)*17,y*16,32,14)}},5,1.6);
 for(const [w,x,z,ry] of [[10,5,0,0],[10,5,9,PI],[9,0,4.5,PI/2],[9,10,4.5,-PI/2]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,3.2),MS({map:dv,bumpMap:dv,bumpScale:1.2,roughness:.92}));m.position.set(x,1.6,z);m.rotation.y=ry;m.yer=1;kok.add(m)}
 // Gövde: yan profilden kabartmalı kalıp, vernikli boya
 const boya=new THREE.MeshPhysicalMaterial({color:[0xb3202a,0x1d4f9c,0x1f7a5a,0xd9a016][R()*4|0],roughness:.32,metalness:.35,clearcoat:1,clearcoatRoughness:.08}),cam=new THREE.MeshPhysicalMaterial({color:0x0d1a22,roughness:.05,metalness:.6,clearcoat:1});
 const prof=(pt,w,mat,x=5)=>{const s=new THREE.Shape();pt.forEach(([z,y],i)=>i?s.lineTo(-z,y):s.moveTo(-z,y));const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:true,bevelThickness:.05,bevelSize:.05,bevelSegments:3});g.translate(0,0,-w/2);const m=new THREE.Mesh(g,mat);m.rotation.y=PI/2;m.position.x=x;kok.add(m);return m};
 prof([[1.15,.38],[3.55,.38],[3.55,.98],[2.95,1.0],[1.9,.98],[1.2,.9]],1.7,boya);
 prof([[1.55,.98],[1.9,1.45],[2.75,1.45],[3.25,1.0]],1.46,boya);prof([[1.72,1.05],[1.98,1.38],[2.68,1.38],[3.04,1.05]],1.585,cam);
 for(const s of [-1,1])prof([[3.55,.38],[5.0,.38],[5.05,.62],[4.95,.93],[3.55,.98]],.13,boya,5+s*.83);
 prof([[4.93,.4],[5.02,.4],[5.05,.6],[4.97,.84],[4.93,.84]],1.56,boya);
 const kp=yap().k(1.7,.05,1.35,0,0,.68,0x1b1f22,.02).m(),kpu=new THREE.Mesh(new THREE.BoxGeometry(1.74,.03,1.37),boya);kpu.position.set(0,.04,.68);const kpg=new THREE.Group();kpg.add(kp,kpu);kpg.position.set(5,1.02,3.56);kpg.rotation.x=-1.9;kok.add(kpg);
 b.k(1.56,.06,1.34,5,.44,4.24,0x14171a,.02).k(1.56,.5,.05,5,.7,3.58,0x23282b,.01).k(.62,.3,.56,5,.62,4.12,0x4a5054,.08).k(.5,.09,.44,5,.82,4.12,0x14171a,.04);
 for(let i=0;i<4;i++)b.s(.032,.032,.1,4.82+i*.12,.91,4.12,0xd8641f).k(.035,.035,.3,4.82+i*.12,.95,3.93,0x23282b,.014);
 b.k(1.1,.42,.06,5,.64,4.86,0x23282b,.02).k(1.62,.16,.1,5,.45,5.06,0x1b1f22,.05).k(.7,.14,.03,5,.62,5.075,0x0d0f10,.02).k(.34,.09,.02,5,.46,5.12,0xf4f5f4,.01);for(let i=0;i<4;i++)b.k(.66,.008,.012,5,.575+i*.032,5.095,0x9aa0a3,.003);
 const teker=(x,z)=>{const g=new THREE.TorusGeometry(.27,.11,14,28);g.rotateY(PI/2);b.g(g,x,.38,z,0x15171a);const j=new THREE.CylinderGeometry(.19,.19,.14,20);j.rotateZ(PI/2);b.g(j,x,.38,z,0xc7cdd0);for(let i=0;i<5;i++){const a=i*PI*2/5;b.k(.03,.3,.05,x+(x<5?-.075:.075),.38,z,0x8b9497,.01,a)}};for(const x of [4.12,5.88]){teker(x,1.75);teker(x,4.4)}
 for(const x of [4.04,5.96])b.k(.1,.1,.16,x,1.1,3.2,0x23282b,.04);for(const x of [4.5,5.5])b.k(.26,.1,.05,x,.72,1.1,0xb3141c,.03);
 // Atölye eşyaları
 b.k(2,.08,.7,1.6,.92,.45,0x8a6240,.02).k(1.9,.8,.6,1.6,.45,.45,0x2f5560,.04).k(1,1.5,.5,8.6,.75,.35,0xb3141c,.05);for(let i=0;i<6;i++)b.k(.9,.02,.02,8.6,.25+i*.22,.61,0xc7cdd0,.008);for(let i=0;i<4;i++){const g=new THREE.TorusGeometry(.27,.11,12,22);g.rotateX(PI/2);b.g(g,9.3,.11+i*.22,7.9,0x15171a)}for(let i=0;i<7;i++)b.k(.05,.3+R()*.2,.03,.9+i*.24,1.6,.04,0x9aa0a3,.012);
 kutu.push([3.95,1.0,6.05,5.2],[.55,0,2.65,.85],[8,0,9.2,.7],[8.9,7.5,9.8,8.3]);
 // Parçalar: her biri kendi grubu, onarımda yerinden çıkıp yenisi oturur
 const parca=(x,y,z,m)=>{m.position.set(x,y,z);m.y0=y;kok.add(m);return m};
 const P=[parca(4.42,.93,3.9,yap().k(.36,.24,.24,0,-.05,0,0x14171a,.025).k(.36,.04,.24,0,.085,0,0x2f55c0,.01).s(.025,.025,.05,-.11,.13,0,0xc9a14c).s(.025,.025,.05,.11,.13,0,0xc9a14c).k(.14,.07,.004,0,-.05,.124,0xf5b921,.002).m({roughness:.4})),
  parca(4.53,1.08,4.32,yap().k(.09,.055,.09,0,0,0,0xc9a14c,.015).s(.012,.012,.08,0,.02,0,0x8b9497).k(.025,.025,.42,0,.01,-.21,0xc2342a,.01).m({metalness:.7,roughness:.35})),
  parca(5.56,.93,3.92,yap().k(.34,.14,.26,0,-.03,0,0x1b1f22,.025).k(.05,.07,.02,-.09,.07,0,0xe0c21f,.006).k(.05,.07,.02,0,.07,0,0x2f9a58,.006).k(.05,.07,.02,.09,.07,0,0xd8641f,.006).m({roughness:.45})),
  parca(5.58,.96,4.5,yap().k(.14,.15,.14,0,0,0,0x23282b,.025).k(.09,.004,.09,0,.078,0,0xf4f5f4,.002).m({roughness:.4}))];
 const kablo=(pts,renk,r=.016)=>{const C=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),m=new THREE.Mesh(new THREE.TubeGeometry(C,30,r,8),MS({color:renk,roughness:.45}));m.C=C;kok.add(m);return m};
 const kb=kablo([[5.55,.94,4.55],[5.45,.9,4.75],[5.2,.72,4.72],[5.05,.66,4.62]],0xc2342a,.022);P.push(kb);kb.y0=0;
 kablo([[4.53,1.09,4.11],[4.8,1.0,3.75],[5.42,.98,3.8]],0xc2342a);kablo([[5.62,.98,4.05],[5.7,1.0,4.3],[5.6,1.0,4.45]],0xc2342a);kablo([[4.31,1.06,3.9],[4.2,.9,3.7],[4.3,.55,3.65]],0x14171a,.02);
 const mars=yap().s(.09,.09,.22,0,0,0,0x8b9497).s(.05,.05,.1,0,.15,0,0xc9a14c).m({metalness:.8,roughness:.35});mars.rotation.z=PI/2;mars.position.set(4.95,.62,4.6);kok.add(mars);
 const fan=new THREE.Group();for(let i=0;i<6;i++){const k=yap().k(.055,.17,.012,0,.09,0,0x2b3338,.005).m();k.rotation.z=i*PI/3;fan.add(k)}fan.position.set(5,.64,4.82);kok.add(fan);
 const titre=new THREE.Group();titre.add(yap().k(.18,.1,.16,0,0,0,0x3a4146,.04).s(.07,.07,.05,0,0,.1,0x9aa0a3).m({metalness:.6,roughness:.4}));titre.position.set(5.22,.78,4.45);kok.add(titre);
 // Farlar
 const isM=tuval(64,64,g=>{const q=g.createRadialGradient(32,32,1,32,32,31);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(.3,'rgba(255,255,255,.25)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)});
 const olu=R()*2|0,F=[4.34,5.66].map((x,i)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.11,20,14),new THREE.MeshPhysicalMaterial({color:0xdfe8ea,roughness:.05,clearcoat:1,emissive:0xfff2c0,emissiveIntensity:0}));m.scale.set(1.3,.8,.6);m.position.set(x,.72,5.07);const h=new THREE.Sprite(new THREE.SpriteMaterial({map:isM,color:0xfff2c0,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));h.position.set(x,.72,5.16);h.scale.setScalar(.75);const l=new THREE.SpotLight(0xfff0c8,0,7,.55,.6,1.2);l.position.set(x,.72,5.14);l.target.position.set(x,.15,8.4);kok.add(m,h,l,l.target);return{m,h,l,sag:i!==olu}});
 // Test arabası: ölçü aleti ve canlı osiloskop
 const ar=yap().k(.62,.05,.42,0,.78,0,0x59646a,.015).k(.62,.05,.42,0,.3,0,0x59646a,.015);for(const x of [-.28,.28])for(const z of [-.18,.18])ar.s(.02,.02,.8,x,.4,z,0x8b9497).s(.04,.04,.03,x,.02,z,0x15171a);ar.k(.6,.44,.1,0,1.06,-.1,0x23282b,.04).k(.12,.06,.12,.2,.83,.08,0xf5b921,.02);const arm=ar.m({roughness:.5});arm.position.set(6.7,0,4.9);arm.rotation.y=-.35;kok.add(arm);
 const cv=document.createElement('canvas');cv.width=384;cv.height=272;const g=cv.getContext('2d'),tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;const ek=new THREE.Mesh(new THREE.PlaneGeometry(.53,.375),new THREE.MeshBasicMaterial({map:tx}));ek.position.set(0,1.06,-.047);arm.add(ek);
 const dug=new THREE.Mesh(new THREE.CylinderGeometry(.055,.06,.05,20),MS({color:0xcf3f2e,roughness:.35}));dug.position.set(-.17,.83,.09);arm.add(dug);
 const etk=tuval(256,96,q=>{}),es=new THREE.Sprite(new THREE.SpriteMaterial({map:etk,transparent:true,depthTest:false}));es.scale.set(.34,.128,1);es.visible=false;es.renderOrder=9;kok.add(es);
 const yazE=(v,x,y,z)=>{const q=etk.image.getContext('2d');q.clearRect(0,0,256,96);q.fillStyle=v?'#f5b921':'#2b3338';q.beginPath();q.roundRect(6,6,244,84,22);q.fill();q.fillStyle=v?'#101418':'#ff8a70';q.font='800 56px system-ui,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(v?'12,6 V':'0,0 V',128,52);etk.needsUpdate=true;es.position.set(x,y+.26,z);es.visible=true;es.sure=3};
 const T=R();const ar1=1+(R()*4|0),bozuk=new Set([ar1]);if(T<.45){let j=1+(R()*4|0);bozuk.add(j)}window.__ot=()=>({bozuk:[...bozuk],olu});
 let cev=0,t=0,son='—',ciz=0,anim=null,amp=0;const enerji=i=>![...bozuk].some(j=>j<=i),farYan=()=>cev&&enerji(2),calisir=()=>cev&&enerji(4),kiv=[];
 const kv=(x,y,z)=>{if(c.SAKIN)return;for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.008,5,4),new THREE.MeshBasicMaterial({color:0xffd060}));m.position.set(x,y,z);m.v=[(R()-.5)*1.6,R()*1.8,(R()-.5)*1.6];m.s=.5;kok.add(m);kiv.push(m)}};
 const bitti=()=>{if(!E.tam&&calisir()&&F[olu].sag){E.tam=1;c.Z.para();c.msg('Motor çalıştı, iki far da yanıyor!',4)}};
 const degis=(i,x,y,z,ad)=>{if(anim)return;if(cev)return c.carpil('Kontak açıkken parça sökülmez! Önce kontağı kapat.');const m=P[i],sag=!bozuk.has(i);c.Z.vida?.();anim={m,t:0,son:()=>{bozuk.delete(i);c.Z.tak();kv(x,y,z);if(sag){c.J.c++;c.msg(ad+' zaten sağlamdı. Boşa değiştirdin!',3)}else c.msg(ad+' yenilendi.');son='—';c.tazele()}}};
 const YER=[[4.42,1.02,3.9],[4.53,1.12,4.34],[5.56,1.02,3.92],[5.58,1.05,4.52],[5.2,.9,4.72]],FIIL=['','Temizle ve sık','Sigortayı değiştir','Röleyi değiştir','Kabloyu değiştir'];
 YER.forEach(([x,y,z],i)=>nok.push({t:'o'+i,x,y,z,hd:()=>['olcu',AD[i]],ey:()=>[['olcu','Ölç',()=>{const v=enerji(i);son=v?'12,6 V':'0,0 V';c.Z.bip(.1,v?1500:420);yazE(v,x,y,z);c.msg(`${AD[i]}: ${son}`,2)}],...(i?[['ayar',FIIL[i],()=>degis(i,x,y,z,AD[i])]]:[])]}));
 const far=F[olu];nok.push({t:'far',x:olu?5.66:4.34,y:.72,z:5.12,hd:()=>far.sag?null:['ampul','Far ampulü'],ey:()=>far.sag?[]:[['ampul','Ampulü değiştir',()=>{if(cev)return c.carpil('Kontak açıkken ampul değişmez!');far.sag=1;c.Z.tak();kv(far.m.position.x,.72,5.16);c.msg('Yeni far ampulü takıldı.');c.tazele()}]]});
 nok.push({t:'kontak',x:6.64,y:.85,z:5.06,hd:()=>['guc',cev?'Kontağı kapat':'Marşa bas'],ey:()=>[['guc',cev?'Kontağı kapat':'Marşa bas',()=>{cev=cev?0:1;E.denendi=1;c.Z.tik();if(cev){if(calisir()){c.Z.mars?.();c.msg(F[olu].sag?'Motor çalışıyor!':'Motor çalışıyor ama bir far yanmıyor.',3)}else c.msg(enerji(2)?'Tık! Farlar yanıyor ama marş dönmüyor.':'Hiç ses yok, farlar da sönük.',3);bitti()}else c.msg('Kontak kapalı, güvenli.');c.tazele()}]]});
 E.tik=dt=>{t+=dt;const run=calisir();if(anim){anim.t+=dt*1.6;const k=Math.min(1,anim.t);anim.m.position.y=anim.m.y0+Math.sin(k*PI)*.28;if(k>=.5&&!anim.yeni){anim.yeni=1;c.Z.sprey&&anim.m.rotation&&(anim.m.rotation.y+=PI*2)}if(k>=1){const s=anim.son;anim.m.position.y=anim.m.y0;anim=null;s()}}
  P[1].rotation.z=bozuk.has(1)?.16:0;amp+=((run?1:0)-amp)*Math.min(1,dt*3);fan.rotation.z+=dt*amp*22;const sl=c.SAKIN?0:amp*.006;titre.position.set(5.22+Math.sin(t*61)*sl,.78+Math.sin(t*47)*sl,4.45);titre.rotation.z=Math.sin(t*55)*sl*4;
  F.forEach(f=>{const on=farYan()&&f.sag;f.m.material.emissiveIntensity=on?2.2:0;f.h.visible=!!on;f.l.intensity=on?14:0});dug.position.y=cev?.815:.835;dug.material.emissive.setHex(cev?0x661408:0);
  c.Z.motor?.(run?.07:0);
  for(let i=kiv.length-1;i>=0;i--){const m=kiv[i];m.s-=dt;m.v[1]-=5*dt;m.position.x+=m.v[0]*dt;m.position.y+=m.v[1]*dt;m.position.z+=m.v[2]*dt;if(m.s<=0){m.removeFromParent();m.geometry.dispose();m.material.dispose();kiv.splice(i,1)}}
  if(es.visible&&(es.sure-=dt)<=0)es.visible=false;
  ciz-=dt;if(ciz<=0){ciz=.08;g.fillStyle='#071014';g.fillRect(0,0,384,272);g.strokeStyle='#1d3a38';g.lineWidth=1;for(let x=0;x<=384;x+=48){g.beginPath();g.moveTo(x,100);g.lineTo(x,272);g.stroke()}for(let y=100;y<=272;y+=34){g.beginPath();g.moveTo(0,y);g.lineTo(384,y);g.stroke()}
   g.fillStyle=son==='0,0 V'?'#ff8a70':'#7df08a';g.font='800 62px ui-monospace,monospace';g.textAlign='center';g.fillText(son,192,66);g.fillStyle='#9fb8c0';g.font='600 20px system-ui,sans-serif';g.fillText(run?'MOTOR ÇALIŞIYOR':cev?'KONTAK AÇIK':'KONTAK KAPALI',192,92);
   g.strokeStyle='#f5d021';g.lineWidth=4;g.beginPath();for(let x=0;x<=384;x+=4){const q=x*.07+t*9,v=run?Math.sin(q*2)*22+Math.sin(q*5)*9+(R()-.5)*6:cev&&enerji(3)?(Math.sin(q*.6)>.3?-26:8)+(R()-.5)*5:cev?(R()-.5)*3:0;x?g.lineTo(x,186-v):g.moveTo(x,186-v)}g.stroke();tx.needsUpdate=true}
  bitti()};E.tik(0);
 E.adim=()=>[[E.denendi,'Marşa basıp arızayı gör'],[enerji(4),'Ölçerek arızayı bul ve onar'],[F[olu].sag,'Yanmayan farın ampulünü değiştir'],[E.tam&&cev,'Motoru çalıştır'],[0,'Kamyonete dön']];
 const pl=new THREE.PointLight(0xffe4bc,9,11,1.5);pl.position.set(5,3,5.4);const pl2=new THREE.PointLight(0x9cc4ff,4,9,1.6);pl2.position.set(1.5,2.6,2);kok.add(pl,pl2);
 kok.add(b.m({roughness:.55,metalness:.15}));E.golge();return E}
