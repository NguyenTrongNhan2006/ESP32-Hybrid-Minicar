// Lõi 3D dùng chung. World unit: 1 = 1 mét. Trục: x = đầu xe, y = lên, z = bên phải xe.
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {THREE};
export const $=id=>document.getElementById(id), PI=Math.PI, V=(x,y,z)=>new THREE.Vector3(x,y,z);
export {clamp,lerp,wrap,smooth,nf} from './m.js';
export const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* màu theo chức năng, giữ gần với sơ đồ đấu dây trong repo */
export const C={gas:'#ff6a1a',ele:'#1f8fff',pwr:'#e5352b',ign:'#d63fb0',sig:'#e0a400',gnd:'#3a4047',mech:'#8b949c',ok:'#2ea35a'};

export const renderer=new THREE.WebGLRenderer({canvas:$('cv'),antialias:true,powerPreference:'high-performance'});
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.shadowMap.autoUpdate=false;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1;renderer.autoClear=false;
export const scene=new THREE.Scene();
const pm=new THREE.PMREMGenerator(renderer);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.4;
export const camera=new THREE.PerspectiveCamera(38,1,.03,900);
export const orbit=new OrbitControls(camera,renderer.domElement);
orbit.enableDamping=true;orbit.dampingFactor=.1;orbit.minDistance=.06;orbit.maxDistance=40;orbit.maxPolarAngle=PI*.495;
export const sun=new THREE.DirectionalLight(0xfff1dc,2.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=2.5;sun.shadow.bias=-.0005;
export const hemi=new THREE.HemisphereLight(0xcfe3f5,0x75705f,.55);
scene.add(sun,sun.target,hemi);
export const SUN=V(-.36,.79,-.5).normalize();
/* vùng bóng đổ bám theo tâm nhìn; half = nửa cạnh (m), far = khoảng cách nguồn sáng, đủ cao hơn nhà cửa */
export function shadowAt(x,z,half,D){const c=sun.shadow.camera;if(c.right!=half||c.far!=D*2){c.left=c.bottom=-half;c.right=c.top=half;c.near=D*.01;c.far=D*2;sun.shadow.normalBias=half/900;sun.shadow.bias=-half*.0006/(D*2);c.updateProjectionMatrix()}const q=half/64;x=Math.round(x/q)*q;z=Math.round(z/q)*q;sun.target.position.set(x,0,z);sun.position.copy(SUN).multiplyScalar(D).add(sun.target.position)}
export function shadowSize(n){if(sun.shadow.mapSize.x==n)return;sun.shadow.mapSize.set(n,n);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
export const std=(color,roughness=.6,metalness=0,o={})=>new THREE.MeshStandardMaterial({color,roughness,metalness,...o});
export const M={black:std(0x141619,.45),blackR:std(0x1c1f22,.85),rubber:std(0x16181a,.94),steel:std(0xc3c8cd,.3,1),alu:std(0xaeb4ba,.42,.9),dark:std(0x3a4047,.55,.5),brass:std(0xc9a24b,.3,1),
  white:std(0xf1f0ea,.6),gray:std(0x858c93,.6),red:std(0xc92a22,.5),yellow:std(0xf2b90c,.5),blue:std(0x1f5fae,.5),green:std(0x2f9a4c,.55),pcbG:std(0x2c7a35,.55),pcbB:std(0x174f9c,.5),chrome:std(0xdfe3e6,.12,1),print:std(0xe9e7e0,.8)};
export const texCanvas=(w,h,draw,o={})=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(o.rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}return t};
export const add=(p,geo,mat,x=0,y=0,z=0,o={})=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=o.cast!==false;m.receiveShadow=o.recv!==false;if(o.rx)m.rotation.x=o.rx;if(o.ry)m.rotation.y=o.ry;if(o.rz)m.rotation.z=o.rz;p.add(m);return m};
export const box=(w,h,d,r=0)=>r?new RoundedBoxGeometry(w,h,d,2,r):new THREE.BoxGeometry(w,h,d);
export const cyl=(r,h,n=20,r2=r)=>new THREE.CylinderGeometry(r2,r,h,n);
export const grp=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
export const tube=(pts,r,mat,p,seg=0,o={})=>{const c=new THREE.CatmullRomCurve3(pts,false,'centripetal');return add(p,new THREE.TubeGeometry(c,seg||pts.length*8,r,8),mat,0,0,0,o)};
export const st={dirty:true};

/* gộp mesh tĩnh cùng vật liệu trong một cụm để giảm số lần vẽ; mesh có userData.dyn thì giữ nguyên */
export function bake(g){g.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(g.matrixWorld).invert(),B=new Map(),kill=[];
  (function walk(o){for(const c of o.children){if(c.userData.dyn)continue;if(c.isMesh&&!c.isInstancedMesh&&!Array.isArray(c.material)){const k=c.material.uuid+c.castShadow+c.receiveShadow;if(!B.has(k))B.set(k,[]);B.get(k).push(c)}walk(c)}})(g);
  for(const L of B.values()){if(L.length<2)continue;const G=L.map(m=>{let q=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();for(const a of Object.keys(q.attributes))if(!['position','normal','uv'].includes(a))q.deleteAttribute(a);q.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,m.matrixWorld));if(m.matrixWorld.determinant()<0)for(const a of['position','normal','uv']){const t=q.attributes[a],n=t.itemSize,A=t.array;for(let i=0;i<A.length;i+=3*n)for(let j=0;j<n;j++){const x=A[i+n+j];A[i+n+j]=A[i+2*n+j];A[i+2*n+j]=x}}return q}),M0=mergeGeometries(G);if(!M0)continue;
    const r=new THREE.Mesh(M0,L[0].material);r.castShadow=L[0].castShadow;r.receiveShadow=L[0].receiveShadow;g.add(r);kill.push(...L)}
  for(const m of kill)m.parent.remove(m);return g}
