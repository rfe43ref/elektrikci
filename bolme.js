// Motor bölmesi: tepeden bakınca dolu dolu görünen, tamamı 3D parçalar
import * as THREE from 'three';import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';import {MODEL} from './model.js';import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';import {yap,MS,PI,tuval} from './kit.js';
// Düzen 700x369'luk bir çizim üzerinde tarif edilir
const S=1.56/700,X=u=>5+(u-350)*S,Z=v=>4.36+(v-185)*S,L=n=>n*S;
export const yer=(u,y,v)=>[X(u),y,Z(v)];
export function bolme(kok,boya){
 const once=new Set(kok.children);
 const kut=(b,u,v,w,h,y,t,c,r=8)=>b.k(L(w),t,L(h),X(u),y,Z(v),c,L(r)),sil=(b,u,v,r,y,t,c,r2)=>b.s(L(r),L(r2??r),t,X(u),y,Z(v),c);
 const boru=(noktalar,r,c,ru=.55)=>{const C=new THREE.CatmullRomCurve3(noktalar.map(([u,v,y])=>new THREE.Vector3(X(u),y,Z(v)))),m=new THREE.Mesh(new THREE.TubeGeometry(C,48,L(r),10),MS({color:c,roughness:ru}));m.C=C;m.castShadow=m.receiveShadow=true;kok.add(m);return m};
 const govde=yap(),pl=yap(),al=yap();
 // taban ve dipteki karanlık aksam
 kut(govde,350,185,700,369,.62,.06,0x0b0d0f);
 let q=7;const rs=()=>(q=(q*48271)%2147483647)/2147483647;
 for(let i=0;i<110;i++){const u=20+rs()*660,v=20+rs()*330;if(rs()<.5)kut(govde,u,v,18+rs()*60,14+rs()*40,.66+rs()*.1,.04+rs()*.08,[0x14171a,0x1d2125,0x262b30,0x101214][rs()*4|0]);else sil(govde,u,v,7+rs()*20,.68+rs()*.1,.05+rs()*.09,[0x1b1f23,0x2b3035,0x50575c][rs()*3|0])}
 // ön cam altı ve yanlar
 kut(govde,350,-52,720,100,.93,.07,0x16191c,30);kut(govde,350,-8,690,12,.95,.04,0x3a4045,5);for(let i=0;i<22;i++)kut(govde,60+i*27,-58,16,44,.97,.01,0x0b0d0f,3);
 kut(govde,350,392,700,40,.86,.12,0x14171a,14);for(let i=0;i<9;i++)sil(al,60+i*72,388,5,.93,.02,0x9aa0a3);
 // amortisör kuleleri (araba renginde)
 const kule=yap();for(const u of [52,646]){sil(kule,u,62,62,.86,.16,0xffffff,70);sil(kule,u,62,40,.96,.05,0xd8d8d8,46);for(let i=0;i<3;i++){const a=i*PI*2/3+.6;sil(al,u+Math.cos(a)*51,62+Math.sin(a)*51,6,.95,.035,0xc4cacc)}sil(al,u,62,17,.995,.03,0xaeb6ba);sil(al,u,62,7,1.02,.04,0x2b3035)}
 const km=kule.m();km.material.color.copy(boya.color);km.material.roughness=.35;km.material.metalness=.3;kok.add(km);
 // emme manifoldu (üstte koyu kubbe) ve kelebek
 const kub=new THREE.Mesh(new THREE.SphereGeometry(1,28,16,0,PI*2,0,PI/2),MS({color:0x343a44,roughness:.38,metalness:.35}));kub.scale.set(L(128),.14,L(62));kub.position.set(X(285),.78,Z(102));kub.castShadow=true;kok.add(kub);
 kut(pl,285,112,250,30,.86,.08,0x22272c,12);for(const u of [190,260,330,385])boru([[u,112,.86],[u-4,80,.9],[u-12,56,.84]],9,0x2b3138,.4);
 sil(al,437,128,27,.9,.09,0x7b8388);sil(pl,437,128,17,.95,.05,0x14171a);sil(al,437,128,7,.98,.02,0x9aa0a3);
 // fren hidroliği haznesi ve kapaklar
 sil(pl,132,78,27,.87,.1,0xd8d2b8);sil(pl,132,78,14,.945,.04,0x15181b);
 // antifriz tankı, cam suyu haznesi
 sil(pl,55,322,42,.84,.14,0xe4e6da,46);sil(pl,55,322,18,.935,.045,0xf0b81c);for(let i=0;i<10;i++){const a=i*PI/5;sil(pl,55+Math.cos(a)*17,322+Math.sin(a)*17,3,.945,.035,0xd89a10)}
 sil(pl,252,340,28,.85,.11,0x9fc4d8);sil(pl,252,340,14,.925,.05,0x2f6fd0);
 // yağ çubuğu
 boru([[126,352,.93],[150,330,.82],[185,318,.72]],4,0xb4bbbd,.3);pl.t(L(11),L(4.5),X(122),.945,Z(355),0xf0b81c,PI/2);sil(pl,205,362,13,.9,.05,0xd89a10);
 // beyin kutusu (ECU)
 kut(al,44,192,100,86,.87,.1,0xbfc5c8,7);for(let i=0;i<5;i++)kut(al,44,160+i*5,86,2,.925,.008,0x8d9599,1);kut(pl,102,192,20,62,.875,.07,0x1b1f22,4);
 const yazi=(u,v,w,h,y,ciz,px=256,py=128)=>{const t=tuval(px,py,ciz),m=new THREE.Mesh(new THREE.PlaneGeometry(L(w),L(h)),MS({map:t,roughness:.55}));m.rotation.x=-PI/2;m.position.set(X(u),y,Z(v));kok.add(m);return m};
 yazi(36,206,52,36,.923,g=>{g.fillStyle='#eef0f0';g.fillRect(0,0,256,128);g.fillStyle='#14171a';for(let x=18;x<238;){const w=2+rs()*8;g.fillRect(x,20,w,68);x+=w+3+rs()*6}g.font='700 24px monospace';g.fillText('ECU-7 41208',42,116)});
 // hava filtresi kutusu
 kut(pl,627,188,112,100,.86,.15,0x15181b,14);kut(pl,627,188,92,78,.945,.025,0x1f2327,10);for(let i=0;i<5;i++)kut(pl,627,164+i*12,70,4,.962,.012,0x121416,2);for(const [u,v] of [[580,146],[674,146],[580,230],[674,230]])sil(al,u,v,5,.95,.025,0x8d9599);
 // silindir kapağı altı ve emme boğazları
 kut(al,280,282,285,50,.83,.11,0xb4babd,12);kut(pl,280,310,300,28,.8,.1,0x1b1f23,10);for(const u of [190,232,292,352]){boru([[u,262,.9],[u+4,292,.93],[u+2,318,.82]],13,0x23282d,.4)}
 for(const u of [165,263,325,395]){sil(al,u,290,9,.9,.04,0xdfe3e4);sil(al,u,290,4,.925,.025,0x6d757a)}
 // yakıt rayı
 boru([[150,258,.945],[260,256,.955],[405,258,.945]],6,0x9aa2a6,.3);boru([[170,318,.93],[300,322,.94],[420,312,.93],[455,276,.9]],5,0xc9cfd1,.25);
 // yanık sigortalar, kutular
 const sg=yap();kut(sg,543,54,74,86,.88,.09,0x15181b,7);for(let s=0;s<3;s++)for(let i=0;i<7;i++){kut(sg,520+s*23,24+i*9,16,6,.94,.035,[0xd23b30,0x2f7fd0,0xf0c01c,0x2f9a58,0xe07820][(s*3+i)%5],1)}
 const sigK=sg.m({roughness:.45});kok.add(sigK);
 for(let s=0;s<3;s++){kut(pl,518+s*25,106,20,24,.89,.07,0x23282d,3);for(let i=0;i<3;i++)kut(al,513+s*25+i*5,106,2,12,.93,.012,0xc9a14c,0)}
 kut(pl,483,122,34,26,.9,.06,0x1b1f22,4);kut(pl,556,172,30,44,.92,.07,0x23282d,5);
 // kablo demetleri ve soketler
 const demet=[[[10,118,.93],[105,108,.95],[240,104,.96],[420,100,.95],[500,128,.95],[560,120,.93]],[[108,110,.93],[104,200,.92],[118,268,.94],[260,296,.96],[420,284,.95],[462,230,.93],[470,160,.95],[556,150,.95],[690,126,.93]],[[96,20,.9],[108,70,.95],[112,150,.93],[96,190,.92]],[[470,14,.9],[478,60,.93],[462,104,.95],[440,100,.94]],[[566,90,.94],[592,120,.96],[640,130,.97],[690,108,.9]],[[80,250,.9],[140,296,.95],[150,345,.86]],[[420,330,.88],[500,345,.9],[600,354,.9],[640,330,.86]]];
 demet.forEach((p,i)=>{boru(p,i<2?6.5:4.5,0x121416);if(i<3)boru(p.map(([u,v,y])=>[u+7,v+5,y-.012]),2.4,[0xc2342a,0x2f55c0,0x8b9497][i])});
 boru([[498,8,.9],[500,90,.95],[498,200,.9]],7,0xc4cacc,.25);boru([[515,6,.9],[518,86,.94],[522,190,.9]],7,0xc4cacc,.25);
 for(const [u,v] of [[140,70],[150,116],[112,230],[420,96],[470,126],[556,150],[430,345],[140,300],[596,122],[84,118]]){kut(pl,u,v,20,14,.965,.035,0x23282d,3);for(let i=0;i<3;i++)kut(pl,u-6+i*6,v,3,9,.987,.006,[0x2f9a58,0xf0c01c,0x2f7fd0,0xd23b30][(u+i)%4],0)}
 // körüklü hava hortumu
 const hor=boru([[590,176,.93],[534,178,.95],[482,210,.96],[462,265,.95],[438,318,.88],[400,345,.78]],25,0x17191c,.62);for(let i=2;i<26;i++){const t=i/28,p=hor.C.getPointAt(t),y=hor.C.getTangentAt(t);const m=new THREE.Mesh(new THREE.TorusGeometry(L(25.5),L(3.6),8,20),hor.material);m.position.copy(p);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),y);kok.add(m)}
 for(const t of [.04,.62]){const m=new THREE.Mesh(new THREE.TorusGeometry(L(30),L(4),8,24),MS({color:0xaeb6ba,metalness:.7,roughness:.3}));m.position.copy(hor.C.getPointAt(t));m.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),hor.C.getTangentAt(t));kok.add(m)}
 for(const m of [govde.m({roughness:.75}),pl.m({roughness:.48}),al.m({roughness:.33,metalness:.55})])kok.add(m);
 // MOTOR: gümüş üst kapak, dört bobin ve kabloları (çalışınca titrer)
 const motor=new THREE.Group(),kp=yap(),bs=yap(),O=new THREE.Vector3(X(275),.9,Z(182));
 const k2=(b,u,v,w,h,y,t,c,r,ry=0)=>b.k(L(w),t,L(h),X(u)-O.x,y-O.y,Z(v)-O.z,c,L(r),0,ry),s2=(b,u,v,r,y,t,c,r2)=>b.s(L(r),L(r2??r),t,X(u)-O.x,y-O.y,Z(v)-O.z,c);
 k2(kp,277,182,306,140,.875,.11,0xaab0b3,16);k2(kp,277,182,282,116,.938,.03,0xc5cacc,12);k2(kp,272,206,252,40,.958,.014,0xd3d7d8,9);
 for(let i=0;i<9;i++)for(const v of [120,246])s2(kp,136+i*35.4,v,6,.945,.03,0xe1e4e5);for(const u of [130,424])for(const v of [150,182,214])s2(kp,u,v,6,.945,.03,0x8d9599);
 k2(bs,284,128,252,12,.975,.03,0x1b1f22,4);
 [184,244,303,361].forEach((u,i)=>{s2(kp,u,170,23,.962,.02,0x8d9599);k2(bs,u,168,36,54,1.0,.06,0x17191c,9,-.55);s2(bs,u+10,152,13,1.01,.06,0x23282d);k2(bs,u+14,146,18,14,1.035,.028,[0x8a5ad0,0x2f9a58,0xc2342a,0x2f7fd0][i],3,-.55);s2(bs,u-6,178,7,1.035,.012,0x8b9497)});
 s2(kp,397,218,17,.975,.05,0xc99a2e);s2(kp,397,218,9,1.01,.025,0xf0c85a);
 const eski=[kp.m({roughness:.42,metalness:.45}),bs.m({roughness:.45})];motor.add(...eski);
 [184,244,303,361].forEach((u,i)=>{const C=new THREE.CatmullRomCurve3([[u+14,146,1.04],[u+22,126,1.02],[u+34,118,.99]].map(([a,b,y])=>new THREE.Vector3(X(a)-O.x,y-O.y,Z(b)-O.z)));const m=new THREE.Mesh(new THREE.TubeGeometry(C,16,L(4),7),MS({color:0x101214,roughness:.5}));motor.add(m)});
 motor.position.copy(O);kok.add(motor);
 // Sabit boruları tek parçada birleştir: telefon daha az yorulur
 const gr=new Map();for(const m of [...kok.children])if(!once.has(m)&&m.isMesh&&!m.material.map&&!m.material.vertexColors&&m!==kub&&m!==km){const a=m.material,k=a.color.getHex()+'/'+a.roughness+'/'+a.metalness;if(!gr.has(k))gr.set(k,[]);gr.get(k).push(m)}
 for(const L2 of gr.values()){const g=mergeGeometries(L2.map(m=>{m.updateMatrix();return m.geometry.clone().applyMatrix4(m.matrix)})),m=new THREE.Mesh(g,L2[0].material);m.castShadow=m.receiveShadow=true;for(const x of L2){x.removeFromParent();x.geometry.dispose();if(x.material!==m.material)x.material.dispose()}kok.add(m)}
 const isik=new THREE.PointLight(0xfff4e4,1.5,3.6,1.3);isik.position.set(4.7,1.9,4.55);kok.add(isik);
 // Ayrıntılı modeller: yüklenince basit şekillerin yerini alır
 const sonra=[];const model=fn=>sonra.push(fn);
 new GLTFLoader().parse(Uint8Array.from(atob(MODEL),c=>c.charCodeAt(0)).buffer,'',g=>{const al=ad=>{const o=g.scene.getObjectByName(ad);o.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true}});return o};
  const at=m=>{m.removeFromParent();m.geometry.dispose();m.material.dispose()};
  const mt=al('motor');mt.position.set(0,0,0);motor.add(mt);eski.forEach(at);
  const sk=al('sigorta');sk.position.set(X(543),.9,Z(54));kok.add(sk);at(sigK);
  const ak=al('aku');ak.position.set(0,0,0);sonra.forEach(f=>f(ak));golge()},e=>console.warn('model',e));
 // Yandan gelen lamba: parçalar gölge yapınca derinlik ortaya çıkar
 const golge=()=>{const r=window.K?.rn;if(r)r.shadowMap.needsUpdate=true};
 const sp=new THREE.SpotLight(0xfff2de,7,5,.62,.55,1.1);sp.position.set(3.9,2.35,3.55);sp.target.position.set(5.1,.85,4.45);sp.castShadow=true;sp.shadow.mapSize.set(1024,1024);sp.shadow.camera.near=.6;sp.shadow.camera.far=4;sp.shadow.bias=-.0008;sp.shadow.normalBias=.012;kok.add(sp,sp.target);golge();
 return{motor,yazi,boru,kut,sil,model,golge}}
