// Model takımı: renkli parçaları tek ağda toplar; elde tutulan aletler, yazılar ve kablolar
import * as THREE from 'three';import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export const PI=Math.PI,MS=o=>new THREE.MeshStandardMaterial({roughness:.6,metalness:0,...o});
export const tuval=(w,h,f,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t};
export function yap(){const L=[],ek=(g,x,y,z,c,rx=0,ry=0,rz=0)=>{if(rx)g.rotateX(rx);if(ry)g.rotateY(ry);if(rz)g.rotateZ(rz);g.translate(x,y,z);const q=g.index?g.toNonIndexed():g;q.deleteAttribute('uv');const n=q.attributes.position.count,a=new Float32Array(n*3),r=new THREE.Color(c);for(let i=0;i<n*3;i+=3){a[i]=r.r;a[i+1]=r.g;a[i+2]=r.b}q.setAttribute('color',new THREE.BufferAttribute(a,3));L.push(q)};
 const b={k:(w,h,d,x,y,z,c,r=.02,...a)=>{ek(new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.1,h/2.1,d/2.1)),x,y,z,c,...a);return b},s:(r1,r2,h,x,y,z,c,...a)=>{ek(new THREE.CylinderGeometry(r1,r2,h,22),x,y,z,c,...a);return b},
 // z eksenine bakan disk
 d:(r,h,x,y,z,c)=>{ek(new THREE.CylinderGeometry(r,r,h,26),x,y,z,c,PI/2);return b},t:(r,q,x,y,z,c,...a)=>{ek(new THREE.TorusGeometry(r,q,8,28),x,y,z,c,...a);return b},g:(g,x,y,z,c,...a)=>{ek(g,x,y,z,c,...a);return b},
 m:(o={})=>{const m=new THREE.Mesh(mergeGeometries(L),MS({vertexColors:true,...o}));m.castShadow=m.receiveShadow=true;return m}};return b}
export const at=k=>{k.removeFromParent();k.traverse(o=>{if(o.geometry){o.geometry.dispose();for(const m of [].concat(o.material)){m.map?.dispose();m.dispose()}}else if(o.isSprite){o.material.map?.dispose();o.material.dispose()}})};
// Ucu orijinde, sapı +y yönünde aletler (birim: uzunluk 1)
export const tornavida=(c=0xf5b921)=>yap().s(.022,.014,.5,0,.25,0,0xc4cacc).s(.075,.06,.1,0,.52,0,0x20272b).s(.085,.08,.34,0,.74,0,c).s(.06,.085,.09,0,.95,0,0x20272b).m({roughness:.4});
export const kalemM=()=>{const g=new THREE.Group();g.add(yap().s(.018,.01,.34,0,.17,0,0xc4cacc).s(.055,.04,.12,0,.39,0,0xe0c21f).s(.06,.06,.4,0,.65,0,0xe0c21f).s(.045,.06,.08,0,.88,0,0x20272b).m({roughness:.35}));const n=new THREE.Mesh(new THREE.CylinderGeometry(.062,.062,.14,16),new THREE.MeshBasicMaterial({color:0x5b4a18}));n.position.y=.6;g.add(n);g.neon=n.material;return g};
export const havyaM=()=>yap().s(.03,.008,.2,0,.1,0,0xd9b04c).s(.045,.045,.24,0,.32,0,0xb4bbbd).s(.09,.06,.12,0,.5,0,0x20272b).s(.08,.09,.4,0,.76,0,0xd8641f).m({roughness:.4});
export const fisM=()=>yap().k(.05,.06,.045,0,.045,0,0x23282b,.015).s(.004,.004,.022,-.011,.084,0,0xc9d0d2).s(.004,.004,.022,.011,.084,0,0xc9d0d2).m();
export const kabloG=(P,r=.008,n=28)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(...p)),false,'catmullrom',.35),n,r,6);

// Kamyonet boyası; garajdan değiştirilir
export const KAM={ana:0x7fa694,koyu:0x64897a};export const KAMYON=[['Nane',0x7fa694,0x64897a],['Kırmızı',0xc2342a,0x992a22],['Lacivert',0x2f5590,0x254373],['Sarı',0xf0b622,0xc89416],['Antrasit',0x454e55,0x363d43]];
