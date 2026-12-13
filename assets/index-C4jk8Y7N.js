var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n,r,i,a,o,s,c,l,u,d=1e3,f=1001,p=1002,m=1003,h=1004,g=1005,_=1006,v=1007,y=1008,b=1009,x=1010,S=1011,C=1012,w=1013,T=1014,E=1015,D=1016,O=1017,ee=1018,te=1020,k=35902,ne=35899,A=1021,re=1022,ie=1023,ae=1026,oe=1027,se=1028,ce=1029,le=1030,ue=1031,de=1033,fe=33776,j=33777,pe=33778,me=33779,he=35840,ge=35841,_e=35842,ve=35843,ye=36196,be=37492,xe=37496,Se=37488,Ce=37489,we=37490,Te=37491,Ee=37808,De=37809,Oe=37810,ke=37811,Ae=37812,je=37813,Me=37814,Ne=37815,Pe=37816,Fe=37817,Ie=37818,Le=37819,M=37820,Re=37821,ze=36492,Be=36494,N=36495,Ve=36283,He=36284,Ue=36285,We=36286,Ge=2300,Ke=2301,qe=2302,Je=2303,Ye=2400,Xe=2401,Ze=2402,Qe=3200,$e=`srgb`,et=`srgb-linear`,tt=`linear`,nt=`srgb`,rt=7680,it=35044,at=2e3;function ot(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function st(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ct(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function lt(){let e=ct(`canvas`);return e.style.display=`block`,e}var ut={};function dt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ft(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function P(...e){e=ft(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function F(...e){e=ft(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function pt(...e){let t=e.join(` `);t in ut||(ut[t]=!0,P(...e))}function mt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ht={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},gt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},_t=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),vt=Math.PI/180,yt=180/Math.PI;function bt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(_t[e&255]+_t[e>>8&255]+_t[e>>16&255]+_t[e>>24&255]+`-`+_t[t&255]+_t[t>>8&255]+`-`+_t[t>>16&15|64]+_t[t>>24&255]+`-`+_t[n&63|128]+_t[n>>8&255]+`-`+_t[n>>16&255]+_t[n>>24&255]+_t[r&255]+_t[r>>8&255]+_t[r>>16&255]+_t[r>>24&255]).toLowerCase()}function xt(e,t,n){return Math.max(t,Math.min(n,e))}function St(e,t){return(e%t+t)%t}function Ct(e,t,n){return(1-n)*e+n*t}function wt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Tt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Et(e,t){if(t.constructor===Float32Array)return e;let n=Tt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Dt(e,t){if(t.constructor===Float32Array)return e;let n=Tt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}c=Symbol.iterator;var I=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[c](){yield this.x,yield this.y}};n=I,n.prototype.isVector2=!0;var Ot=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:P(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};l=Symbol.iterator;var L=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(At.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(At.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kt.copy(this).projectOnVector(e),this.sub(kt)}reflect(e){return this.sub(kt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[l](){yield this.x,yield this.y,yield this.z}};r=L,r.prototype.isVector3=!0;var kt=new L,At=new Ot,R=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return pt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(jt.makeScale(e,t)),this}rotate(e){return pt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(jt.makeRotation(-e)),this}translate(e,t){return pt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(jt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};i=R,i.prototype.isMatrix3=!0;var jt=new R,Mt=new R().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nt=new R().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pt(){let e={enabled:!0,workingColorSpace:et,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=It(e.r),e.g=It(e.g),e.b=It(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Lt(e.r),e.g=Lt(e.g),e.b=Lt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?tt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[et]:{primaries:t,whitePoint:r,transfer:tt,toXYZ:Mt,fromXYZ:Nt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:r,transfer:nt,toXYZ:Mt,fromXYZ:Nt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),e}var Ft=Pt();function It(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Lt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Rt,zt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rt===void 0&&(Rt=ct(`canvas`)),Rt.width=e.width,Rt.height=e.height;let t=Rt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Rt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ct(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=It(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(It(t[e]/255)*255):t[e]=It(t[e]);return{data:t,width:e.width,height:e.height}}return P(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Bt=0,Vt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bt++}),this.uuid=bt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ht(r[t].image)):e.push(Ht(r[t]))}else e=Ht(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ht(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?zt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(P(`Texture: Unable to serialize Texture.`),{})}var Ut=0,Wt=new L,Gt=class e extends gt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=f,i=f,a=_,o=y,s=ie,c=b,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ut++}),this.uuid=bt(),this.name=``,this.source=new Vt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new I(0,0),this.repeat=new I(1,1),this.center=new I(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new R,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wt).x}get height(){return this.source.getSize(Wt).y}get depth(){return this.source.getSize(Wt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){P(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?P(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case d:e.x-=Math.floor(e.x);break;case f:e.x=e.x<0?0:1;break;case p:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case d:e.y-=Math.floor(e.y);break;case f:e.y=e.y<0?0:1;break;case p:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null,Gt.DEFAULT_MAPPING=300,Gt.DEFAULT_ANISOTROPY=1,u=Symbol.iterator;var Kt=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[u](){yield this.x,yield this.y,yield this.z,yield this.w}};a=Kt,a.prototype.isVector4=!0;var qt=class extends gt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Gt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Vt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Jt=class extends qt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yt=class extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Xt=class extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Zt=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Qt.setFromMatrixColumn(e,0).length(),i=1/Qt.setFromMatrixColumn(e,1).length(),a=1/Qt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(en,e,tn)}lookAt(e,t,n){let r=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),nn.crossVectors(n,an),nn.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),nn.crossVectors(n,an)),nn.normalize(),rn.crossVectors(an,nn),r[0]=nn.x,r[4]=rn.x,r[8]=an.x,r[1]=nn.y,r[5]=rn.y,r[9]=an.y,r[2]=nn.z,r[6]=rn.z,r[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],te=r[6],k=r[10],ne=r[14],A=r[3],re=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*te+c*re,i[8]=a*C+o*D+s*k+c*ie,i[12]=a*w+o*O+s*ne+c*ae,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*te+f*re,i[9]=l*C+u*D+d*k+f*ie,i[13]=l*w+u*O+d*ne+f*ae,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*te+g*re,i[10]=p*C+m*D+h*k+g*ie,i[14]=p*w+m*O+h*ne+g*ae,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*te+b*re,i[11]=_*C+v*D+y*k+b*ie,i[15]=_*w+v*O+y*ne+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let te=1/ee;return e[0]=(o*O-s*D+c*E)*te,e[1]=(r*D-n*O-i*E)*te,e[2]=(m*S-h*x+g*b)*te,e[3]=(d*x-u*S-f*b)*te,e[4]=(s*T-a*O-c*w)*te,e[5]=(t*O-r*T+i*w)*te,e[6]=(h*y-p*S-g*v)*te,e[7]=(l*S-d*y+f*v)*te,e[8]=(a*D-o*T+c*C)*te,e[9]=(n*T-t*D-i*C)*te,e[10]=(p*x-m*y+g*_)*te,e[11]=(u*y-l*x-f*_)*te,e[12]=(o*w-a*E-s*C)*te,e[13]=(t*E-n*w+r*C)*te,e[14]=(m*v-p*b-h*_)*te,e[15]=(l*b-u*v+d*_)*te,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Qt.set(r[0],r[1],r[2]).length(),o=Qt.set(r[4],r[5],r[6]).length(),s=Qt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),$t.copy(this);let c=1/a,l=1/o,u=1/s;return $t.elements[0]*=c,$t.elements[1]*=c,$t.elements[2]*=c,$t.elements[4]*=l,$t.elements[5]*=l,$t.elements[6]*=l,$t.elements[8]*=u,$t.elements[9]*=u,$t.elements[10]*=u,t.setFromRotationMatrix($t),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=at,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=at,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};o=Zt,o.prototype.isMatrix4=!0;var Qt=new L,$t=new Zt,en=new L(0,0,0),tn=new L(1,1,1),nn=new L,rn=new L,an=new L,on=new Zt,sn=new Ot,cn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-xt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(xt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:P(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return on.makeRotationFromQuaternion(e),this.setFromRotationMatrix(on,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sn.setFromEuler(this),this.setFromQuaternion(sn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER=`XYZ`;var ln=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},un=0,dn=new L,fn=new Ot,pn=new Zt,mn=new L,hn=new L,gn=new L,_n=new Ot,vn=new L(1,0,0),yn=new L(0,1,0),bn=new L(0,0,1),xn={type:`added`},Sn={type:`removed`},Cn={type:`childadded`,child:null},wn={type:`childremoved`,child:null},Tn=class e extends gt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:un++}),this.uuid=bt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new L,n=new cn,r=new Ot,i=new L(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Zt},normalMatrix:{value:new R}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ln,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.multiply(fn),this}rotateOnWorldAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.premultiply(fn),this}rotateX(e){return this.rotateOnAxis(vn,e)}rotateY(e){return this.rotateOnAxis(yn,e)}rotateZ(e){return this.rotateOnAxis(bn,e)}translateOnAxis(e,t){return dn.copy(e).applyQuaternion(this.quaternion),this.position.add(dn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vn,e)}translateY(e){return this.translateOnAxis(yn,e)}translateZ(e){return this.translateOnAxis(bn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mn.copy(e):mn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(hn,mn,this.up):pn.lookAt(mn,hn,this.up),this.quaternion.setFromRotationMatrix(pn),r&&(pn.extractRotation(r.matrixWorld),fn.setFromRotationMatrix(pn),this.quaternion.premultiply(fn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(F(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null):F(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sn),wn.child=e,this.dispatchEvent(wn),wn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hn,e,gn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hn,_n,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Tn.DEFAULT_UP=new L(0,1,0),Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=class extends Tn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Dn={type:`move`},On=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},An={h:0,s:0,l:0},jn={h:0,s:0,l:0};function Mn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ft.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ft.workingColorSpace){if(e=St(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Mn(i,r,e+1/3),this.g=Mn(i,r,e),this.b=Mn(i,r,e-1/3)}return Ft.colorSpaceToWorking(this,r),this}setStyle(e,t=$e){function n(t){t!==void 0&&parseFloat(t)<1&&P(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:P(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);P(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$e){let n=kn[e.toLowerCase()];return n===void 0?P(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=It(e.r),this.g=It(e.g),this.b=It(e.b),this}copyLinearToSRGB(e){return this.r=Lt(e.r),this.g=Lt(e.g),this.b=Lt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$e){return Ft.workingToColorSpace(Nn.copy(this),e),Math.round(xt(Nn.r*255,0,255))*65536+Math.round(xt(Nn.g*255,0,255))*256+Math.round(xt(Nn.b*255,0,255))}getHexString(e=$e){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,r=Nn.g,i=Nn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=$e){Ft.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,r=Nn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(jn);let n=Ct(An.h,jn.h,t),r=Ct(An.s,jn.s,t),i=Ct(An.l,jn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new z;z.NAMES=kn;var Pn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new z(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Fn=class extends Tn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new L,Ln=new L,Rn=new L,zn=new L,Bn=new L,Vn=new L,Hn=new L,Un=new L,Wn=new L,Gn=new L,Kn=new Kt,qn=new Kt,Jn=new Kt,Yn=class e{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),In.subVectors(e,t),r.cross(In);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){In.subVectors(r,t),Ln.subVectors(n,t),Rn.subVectors(e,t);let a=In.dot(In),o=In.dot(Ln),s=In.dot(Rn),c=Ln.dot(Ln),l=Ln.dot(Rn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zn)!==null&&zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,zn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,zn.x),s.addScaledVector(a,zn.y),s.addScaledVector(o,zn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Kn.setScalar(0),qn.setScalar(0),Jn.setScalar(0),Kn.fromBufferAttribute(e,t),qn.fromBufferAttribute(e,n),Jn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Kn,i.x),a.addScaledVector(qn,i.y),a.addScaledVector(Jn,i.z),a}static isFrontFacing(e,t,n,r){return In.subVectors(n,t),Ln.subVectors(e,t),In.cross(Ln).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),In.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Bn.subVectors(r,n),Vn.subVectors(i,n),Un.subVectors(e,n);let s=Bn.dot(Un),c=Vn.dot(Un);if(s<=0&&c<=0)return t.copy(n);Wn.subVectors(e,r);let l=Bn.dot(Wn),u=Vn.dot(Wn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Bn,a);Gn.subVectors(e,i);let f=Bn.dot(Gn),p=Vn.dot(Gn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Vn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Hn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Hn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Bn,a).addScaledVector(Vn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Qn):Qn.fromBufferAttribute(r,t),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),$n.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),$n.copy(e.boundingBox)),$n.applyMatrix4(e.matrixWorld),this.union($n)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),sr.subVectors(this.max,or),er.subVectors(e.a,or),tr.subVectors(e.b,or),nr.subVectors(e.c,or),rr.subVectors(tr,er),ir.subVectors(nr,tr),ar.subVectors(er,nr);let t=[0,-rr.z,rr.y,0,-ir.z,ir.y,0,-ar.z,ar.y,rr.z,0,-rr.x,ir.z,0,-ir.x,ar.z,0,-ar.x,-rr.y,rr.x,0,-ir.y,ir.x,0,-ar.y,ar.x,0];return!ur(t,er,tr,nr,sr)||(t=[1,0,0,0,1,0,0,0,1],!ur(t,er,tr,nr,sr))?!1:(cr.crossVectors(rr,ir),t=[cr.x,cr.y,cr.z],ur(t,er,tr,nr,sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new L,new L,new L,new L,new L,new L,new L,new L],Qn=new L,$n=new Xn,er=new L,tr=new L,nr=new L,rr=new L,ir=new L,ar=new L,or=new L,sr=new L,cr=new L,lr=new L;function ur(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){lr.fromArray(e,a);let o=i.x*Math.abs(lr.x)+i.y*Math.abs(lr.y)+i.z*Math.abs(lr.z),s=t.dot(lr),c=n.dot(lr),l=r.dot(lr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var dr=new L,fr=new I,pr=0,mr=class extends gt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=it,this.updateRanges=[],this.gpuType=E,this.version=0,this._normalizationScale=e===void 0?void 0:Tt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix4(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyNormalMatrix(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.transformDirection(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.array):Math.round(e*t)}},hr=class extends mr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},gr=class extends mr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},_r=class extends mr{constructor(e,t,n){super(new Float32Array(e),t,n)}},vr=new Xn,yr=new L,br=new L,xr=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?vr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(yr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(br.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(br)),this.expandByPoint(yr.copy(e.center).sub(br))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sr=0,Cr=new Zt,wr=new Tn,Tr=new L,Er=new Xn,Dr=new Xn,Or=new L,kr=class e extends gt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=bt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ot(e)?gr:hr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new R().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cr.makeRotationFromQuaternion(e),this.applyMatrix4(Cr),this}rotateX(e){return Cr.makeRotationX(e),this.applyMatrix4(Cr),this}rotateY(e){return Cr.makeRotationY(e),this.applyMatrix4(Cr),this}rotateZ(e){return Cr.makeRotationZ(e),this.applyMatrix4(Cr),this}translate(e,t,n){return Cr.makeTranslation(e,t,n),this.applyMatrix4(Cr),this}scale(e,t,n){return Cr.makeScale(e,t,n),this.applyMatrix4(Cr),this}lookAt(e){return wr.lookAt(e),wr.updateMatrix(),this.applyMatrix4(wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new _r(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&P(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)F(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Er.setFromBufferAttribute(n),this.morphTargetsRelative?(Or.addVectors(this.boundingBox.min,Er.min),this.boundingBox.expandByPoint(Or),Or.addVectors(this.boundingBox.max,Er.max),this.boundingBox.expandByPoint(Or)):(this.boundingBox.expandByPoint(Er.min),this.boundingBox.expandByPoint(Er.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&F(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)F(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new L,1/0);else if(e){let n=this.boundingSphere.center;if(Er.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Dr.setFromBufferAttribute(n),this.morphTargetsRelative?(Or.addVectors(Er.min,Dr.min),Er.expandByPoint(Or),Or.addVectors(Er.max,Dr.max),Er.expandByPoint(Or)):(Er.expandByPoint(Dr.min),Er.expandByPoint(Dr.max))}Er.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Or.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Or));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Or.fromBufferAttribute(a,t),o&&(Tr.fromBufferAttribute(e,t),Or.add(Tr)),r=Math.max(r,n.distanceToSquared(Or))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&F(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){F(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new mr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new L,s[e]=new L;let l=new L,u=new L,d=new L,f=new I,p=new I,m=new I,h=new L,g=new L;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new L,b=new L,x=new L,S=new L;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new mr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new L,i=new L,a=new L,o=new L,s=new L,c=new L,l=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Or.fromBufferAttribute(e,t),Or.normalize(),e.setXYZ(t,Or.x,Or.y,Or.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new mr(a,r,i)}if(this.index===null)return P(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ar=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=it,this.updateRanges=[],this.version=0,this.uuid=bt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function jr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=bt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Mr=new L,Nr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Tt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix4(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyNormalMatrix(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.transformDirection(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){dt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new mr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){dt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.data.array):Math.round(e*t)}},Pr=new L,Fr=new L,Ir=new R,Lr=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Pr.subVectors(n,t).cross(Fr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Pr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ir.getNormalMatrix(e),r=this.coplanarPoint(Pr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rr=0,zr=class extends gt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rr++}),this.uuid=bt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rt,this.stencilZFail=rt,this.stencilZPass=rt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){P(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?P(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new z().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Lr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new I().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new I().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Br=class extends zr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new z(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vr,Hr=new L,Ur=new L,Wr=new L,Gr=new I,Kr=new I,qr=new Zt,Jr=new L,Yr=new L,Xr=new L,Zr=new I,Qr=new I,$r=new I,ei=class extends Tn{constructor(e=new Br){if(super(),this.isSprite=!0,this.type=`Sprite`,Vr===void 0){Vr=new kr;let e=new Ar(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Vr.setIndex([0,1,2,0,2,3]),Vr.setAttribute(`position`,new Nr(e,3,0,!1)),Vr.setAttribute(`uv`,new Nr(e,2,3,!1))}this.geometry=Vr,this.material=e,this.center=new I(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&F(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Ur.setFromMatrixScale(this.matrixWorld),qr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Wr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ti(Jr.set(-.5,-.5,0),Wr,a,Ur,r,i),ti(Yr.set(.5,-.5,0),Wr,a,Ur,r,i),ti(Xr.set(.5,.5,0),Wr,a,Ur,r,i),Zr.set(0,0),Qr.set(1,0),$r.set(1,1);let o=e.ray.intersectTriangle(Jr,Yr,Xr,!1,Hr);if(o===null&&(ti(Yr.set(-.5,.5,0),Wr,a,Ur,r,i),Qr.set(0,1),o=e.ray.intersectTriangle(Jr,Xr,Yr,!1,Hr),o===null))return;let s=e.ray.origin.distanceTo(Hr);s<e.near||s>e.far||t.push({distance:s,point:Hr.clone(),uv:Yn.getInterpolation(Hr,Jr,Yr,Xr,Zr,Qr,$r,new I),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ti(e,t,n,r,i,a){Gr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Kr.copy(Gr):(Kr.x=a*Gr.x-i*Gr.y,Kr.y=i*Gr.x+a*Gr.y),e.copy(t),e.x+=Kr.x,e.y+=Kr.y,e.applyMatrix4(qr)}var ni=new L,ri=new L,ii=new L,ai=new L,oi=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ri.copy(e).add(t).multiplyScalar(.5),ii.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(ri);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ii),o=ai.dot(this.direction),s=-ai.dot(ii),c=ai.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ri).addScaledVector(ii,d),f}intersectSphere(e,t){if(e.radius<0)return null;ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),r=ni.dot(ni)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,te,k,ne,A;if(y>=b&&y>=x?(w=s,D=u,te=p,A=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,k=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,k=v,ne=_)):b>=x?(w=c,D=d,te=m,A=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,k=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,k=g,ne=v)):(w=l,D=f,te=h,A=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,k=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,k=_,ne=g)),w===0)return null;let re=S/w,ie=C/w,ae=1/w,oe=T-re*D,se=E-ie*D,ce=O-re*te,le=ee-ie*te,ue=k-re*A,de=ne-ie*A,fe=ue*le-de*ce,j=oe*de-se*ue,pe=ce*se-le*oe;if(r){if(fe<0||j<0||pe<0)return null}else if((fe<0||j<0||pe<0)&&(fe>0||j>0||pe>0))return null;let me=fe+j+pe;if(me===0)return null;let he=ae*(fe*D+j*te+pe*A);return(me>0?he<0:he>0)?null:this.at(he/me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ci=new Zt,li=new oi,ui=new xr,di=new L,fi=new L,pi=new L,mi=new L,hi=new L,gi=new L,_i=new L,vi=new L,yi=class extends Tn{constructor(e=new kr,t=new si){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){gi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(hi.fromBufferAttribute(s,e),a?gi.addScaledVector(hi,r):gi.addScaledVector(hi.sub(t),r))}t.add(gi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ui.copy(n.boundingSphere),ui.applyMatrix4(i),li.copy(e.ray).recast(e.near),ui.containsPoint(li.origin)===!1&&(li.intersectSphere(ui,di)===null||li.origin.distanceToSquared(di)>(e.far-e.near)**2)||(ci.copy(i).invert(),li.copy(e.ray).applyMatrix4(ci),(n.boundingBox===null||li.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=xi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=xi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=xi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=xi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function bi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;vi.copy(s),vi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(vi);return l<n.near||l>n.far?null:{distance:l,point:vi.clone(),object:e}}function xi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,fi),e.getVertexPosition(c,pi),e.getVertexPosition(l,mi);let u=bi(e,t,n,r,fi,pi,mi,_i);if(u){let e=new L;Yn.getBarycoord(_i,fi,pi,mi,e),i&&(u.uv=Yn.getInterpolatedAttribute(i,s,c,l,e,new I)),a&&(u.uv1=Yn.getInterpolatedAttribute(a,s,c,l,e,new I)),o&&(u.normal=Yn.getInterpolatedAttribute(o,s,c,l,e,new L),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new L,materialIndex:0};Yn.getNormal(fi,pi,mi,t.normal),u.face=t,u.barycoord=e}return u}var Si=class extends Gt{constructor(e=null,t=1,n=1,r,i,a,o,s,c=m,l=m,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ci=class extends mr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wi=new Zt,Ti=new Zt,Ei=[],Di=new Xn,Oi=new Zt,ki=new yi,Ai=new xr,ji=class extends yi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Oi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wi),Di.copy(e.boundingBox).applyMatrix4(wi),this.boundingBox.union(Di)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wi),Ai.copy(e.boundingSphere).applyMatrix4(wi),this.boundingSphere.union(Ai)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ki.geometry=this.geometry,ki.material=this.material,ki.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ai.copy(this.boundingSphere),Ai.applyMatrix4(n),e.ray.intersectsSphere(Ai)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,wi),Ti.multiplyMatrices(n,wi),ki.matrixWorld=Ti,ki.raycast(e,Ei);for(let e=0,n=Ei.length;e<n;e++){let n=Ei[e];n.instanceId=i,n.object=this,t.push(n)}Ei.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Si(new Float32Array(r*this.count),r,this.count,se,E));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mi=new xr,Ni=new I(.5,.5),Pi=new L,Fi=class{constructor(e=new Lr,t=new Lr,n=new Lr,r=new Lr,i=new Lr,a=new Lr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=at,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476+Ni.distanceTo(e.center),Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Pi.x=r.normal.x>0?e.max.x:e.min.x,Pi.y=r.normal.y>0?e.max.y:e.min.y,Pi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Pi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ii=new Zt,Li=class e{constructor(){this.coordinateSystem=at,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ii.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Fi),n[e].setFromProjectionMatrix(Ii,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Fi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ri=class extends zr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new z(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},zi=new L,Bi=new L,Vi=new Zt,Hi=new oi,Ui=new xr,Wi=new L,Gi=new L,Ki=class extends Tn{constructor(e=new kr,t=new Ri){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)zi.fromBufferAttribute(t,e-1),Bi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=zi.distanceTo(Bi);e.setAttribute(`lineDistance`,new _r(n,1))}else P(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ui.copy(n.boundingSphere),Ui.applyMatrix4(r),Ui.radius+=i,e.ray.intersectsSphere(Ui)===!1)return;Vi.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(Vi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=qi(this,e,Hi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=qi(this,e,Hi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=qi(this,e,Hi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=qi(this,e,Hi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function qi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(zi.fromBufferAttribute(s,i),Bi.fromBufferAttribute(s,a),n.distanceSqToSegment(zi,Bi,Wi,Gi)>r)return;Wi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Wi);if(!(c<t.near||c>t.far))return{distance:c,point:Gi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ji=new L,Yi=new L,Xi=class extends Ki{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Ji.fromBufferAttribute(t,e),Yi.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Ji.distanceTo(Yi);e.setAttribute(`lineDistance`,new _r(n,1))}else P(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Zi=class extends zr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new z(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qi=new Zt,$i=new oi,ea=new xr,ta=new L,na=class extends Tn{constructor(e=new kr,t=new Zi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),ea.radius+=i,e.ray.intersectsSphere(ea)===!1)return;Qi.copy(r).invert(),$i.copy(e.ray).applyMatrix4(Qi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ta.fromBufferAttribute(l,n),ra(ta,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ta.fromBufferAttribute(l,a),ra(ta,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ra(e,t,n,r,i,a,o){let s=$i.distanceSqToPoint(e);if(s<n){let n=new L;$i.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ia=class extends Gt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},aa=class extends Gt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},oa=class extends Gt{constructor(e,t,n=T,r,i,a,o=m,s=m,c,l=ae,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sa=class extends oa{constructor(e,t=T,n=301,r,i,a=m,o=m,s,c=ae){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ca=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},la=class e extends kr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new _r(c,3)),this.setAttribute(`normal`,new _r(l,3)),this.setAttribute(`uv`,new _r(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new L;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ua=class e extends kr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new _r(u,3)),this.setAttribute(`normal`,new _r(d,3)),this.setAttribute(`uv`,new _r(f,2));function _(){let a=new L,_=new L,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new I,m=new L,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},da=class e extends ua{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fa=class e extends kr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new _r(i,3)),this.setAttribute(`normal`,new _r(i.slice(),3)),this.setAttribute(`uv`,new _r(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new L,r=new L,i=new L;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new L;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new L;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new L,t=new L,n=new L,r=new L,o=new I,s=new I,c=new I;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},pa=class e extends fa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ma=class e extends kr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new _r(p,3)),this.setAttribute(`normal`,new _r(m,3)),this.setAttribute(`uv`,new _r(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ha=class e extends kr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new L,p=new I;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new _r(s,3)),this.setAttribute(`normal`,new _r(c,3)),this.setAttribute(`uv`,new _r(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ga=class e extends kr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new L,d=new L,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new _r(p,3)),this.setAttribute(`normal`,new _r(m,3)),this.setAttribute(`uv`,new _r(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function _a(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ya(i))i.isRenderTargetTexture?(P(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ya(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function va(e){let t={};for(let n=0;n<e.length;n++){let r=_a(e[n]);for(let e in r)t[e]=r[e]}return t}function ya(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ba(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function xa(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ft.workingColorSpace}var Sa={clone:_a,merge:va},Ca=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wa=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ta=class extends zr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ca,this.fragmentShader=wa,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_a(e.uniforms),this.uniformsGroups=ba(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new z().setHex(r.value);break;case`v2`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Kt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Zt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ea=class extends Ta{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Da=class extends zr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new z(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oa=class extends zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Qe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ka=class extends zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Aa(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ja(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ma=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Na=class extends Ma{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ye,endingEnd:Ye}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xe:i=e,o=2*t-n;break;case Ze:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Xe:a=e,s=2*n-t;break;case Ze:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Pa=class extends Ma{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Fa=class extends Ma{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ia=class extends Ma{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=za(n,t,g,y,r);i[p]=La(x,o,_,b,m)}return i}};function La(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ra(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function za(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=La(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ra(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ba=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ja(e.settings)&&(n.settings={inTangents:Aa(e.settings.inTangents,Array),outTangents:Aa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ia(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ge:t=this.InterpolantFactoryMethodDiscrete;break;case Ke:t=this.InterpolantFactoryMethodLinear;break;case qe:t=this.InterpolantFactoryMethodSmooth;break;case Je:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return P(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ge;case this.InterpolantFactoryMethodLinear:return Ke;case this.InterpolantFactoryMethodSmooth:return qe;case this.InterpolantFactoryMethodBezier:return Je}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ja(this.settings)&&(Va(this.settings.inTangents,e),Va(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ja(this.settings)&&(Ha(this.settings.inTangents,e),Ha(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(F(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(F(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){F(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){F(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&st(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){F(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===qe,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ja(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Va(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ha(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ba.prototype.ValueTypeName=``,Ba.prototype.TimeBufferType=Float32Array,Ba.prototype.ValueBufferType=Float32Array,Ba.prototype.DefaultInterpolation=Ke;var Ua=class extends Ba{constructor(e,t,n){super(e,t,n)}};Ua.prototype.ValueTypeName=`bool`,Ua.prototype.ValueBufferType=Array,Ua.prototype.DefaultInterpolation=Ge,Ua.prototype.InterpolantFactoryMethodLinear=void 0,Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Ba{constructor(e,t,n,r){super(e,t,n,r)}};Wa.prototype.ValueTypeName=`color`;var Ga=class extends Ba{constructor(e,t,n,r){super(e,t,n,r)}};Ga.prototype.ValueTypeName=`number`;var Ka=class extends Ma{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ot.slerpFlat(i,0,a,c-o,a,c,s);return i}},qa=class extends Ba{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}};qa.prototype.ValueTypeName=`quaternion`,qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Ba{constructor(e,t,n){super(e,t,n)}};Ja.prototype.ValueTypeName=`string`,Ja.prototype.ValueBufferType=Array,Ja.prototype.DefaultInterpolation=Ge,Ja.prototype.InterpolantFactoryMethodLinear=void 0,Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Ba{constructor(e,t,n,r){super(e,t,n,r)}};Ya.prototype.ValueTypeName=`vector`;var Xa=class extends Tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new z(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Za=class extends Xa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new z(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qa=new Zt,$a=new L,eo=new L,to=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new I(512,512),this.mapType=b,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new I(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$a.setFromMatrixPosition(e.matrixWorld),t.position.copy($a),eo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Qa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qa,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Qa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},no=new L,ro=new Ot,io=new L,ao=class extends Tn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=at,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(no,ro,io),io.x===1&&io.y===1&&io.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,ro,io.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(no,ro,io),io.x===1&&io.y===1&&io.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,ro,io.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},oo=new L,so=new I,co=new I,lo=class extends ao{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yt*2*Math.atan(Math.tan(vt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){oo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oo.x,oo.y).multiplyScalar(-e/oo.z),oo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oo.x,oo.y).multiplyScalar(-e/oo.z)}getViewSize(e,t){return this.getViewBounds(e,so,co),t.subVectors(co,so)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},uo=class extends ao{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fo=class extends to{constructor(){super(new uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends Xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new fo}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},mo=-90,ho=1,go=class extends Tn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new lo(mo,ho,e,t);r.layers=this.layers,this.add(r);let i=new lo(mo,ho,e,t);i.layers=this.layers,this.add(i);let a=new lo(mo,ho,e,t);a.layers=this.layers,this.add(a);let o=new lo(mo,ho,e,t);o.layers=this.layers,this.add(o);let s=new lo(mo,ho,e,t);s.layers=this.layers,this.add(s);let c=new lo(mo,ho,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_o=class extends lo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vo=`\\[\\]\\.:\\/`,yo=RegExp(`[\\[\\]\\.:\\/]`,`g`),bo=`[^\\[\\]\\.:\\/]`,xo=`[^`+vo.replace(`\\.`,``)+`]`,So=`((?:WC+[\\/:])*)`.replace(`WC`,bo),Co=`(WCOD+)?`.replace(`WCOD`,xo),wo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,bo),To=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,bo),Eo=RegExp(`^`+So+Co+wo+To+`$`),Do=[`material`,`materials`,`bones`,`map`],Oo=class{constructor(e,t,n){let r=n||ko.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ko=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(yo,``)}static parseTrackName(e){let t=Eo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Do.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){P(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){F(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){F(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){F(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){F(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){F(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){F(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){F(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){F(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){F(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){F(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ko.Composite=Oo,ko.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ko.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ko.prototype.GetterByBindingType=[ko.prototype._getValue_direct,ko.prototype._getValue_array,ko.prototype._getValue_arrayElement,ko.prototype._getValue_toArray],ko.prototype.SetterByBindingTypeAndVersioning=[[ko.prototype._setValue_direct,ko.prototype._setValue_direct_setNeedsUpdate,ko.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ko.prototype._setValue_array,ko.prototype._setValue_array_setNeedsUpdate,ko.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ko.prototype._setValue_arrayElement,ko.prototype._setValue_arrayElement_setNeedsUpdate,ko.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ko.prototype._setValue_fromArray,ko.prototype._setValue_fromArray_setNeedsUpdate,ko.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],s=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},s.prototype.isMatrix2=!0;function Ao(e,t,n,r){let i=jo(r);switch(n){case A:return e*t;case se:case ce:return e*t/i.components*i.byteLength;case le:case ue:return e*t*2/i.components*i.byteLength;case re:return e*t*3/i.components*i.byteLength;case ie:case de:return e*t*4/i.components*i.byteLength;case fe:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:case ve:return Math.max(e,16)*Math.max(t,8)/4;case he:case _e:return Math.max(e,8)*Math.max(t,8)/2;case ye:case be:case Se:case Ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xe:case we:case Te:case Ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case De:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Oe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ke:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ae:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case je:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Me:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ne:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Pe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Fe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ie:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Le:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case M:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Re:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ze:case Be:case N:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ve:case He:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ue:case We:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function jo(e){switch(e){case b:case x:return{byteLength:1,components:1};case C:case S:case D:return{byteLength:2,components:1};case O:case ee:return{byteLength:2,components:4};case T:case w:case E:return{byteLength:4,components:1};case k:case ne:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?P(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Mo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function No(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Po={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},B={common:{diffuse:{value:new z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new R}},envmap:{envMap:{value:null},envMapRotation:{value:new R},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new R}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new R}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new R},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new R},normalScale:{value:new I(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new R},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new R}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new R}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new R}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new z(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0},uvTransform:{value:new R}},sprite:{diffuse:{value:new z(0xffffff)},opacity:{value:1},center:{value:new I(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new R},alphaMap:{value:null},alphaMapTransform:{value:new R},alphaTest:{value:0}}},Fo={basic:{uniforms:va([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:Po.meshbasic_vert,fragmentShader:Po.meshbasic_frag},lambert:{uniforms:va([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new z(0)},envMapIntensity:{value:1}}]),vertexShader:Po.meshlambert_vert,fragmentShader:Po.meshlambert_frag},phong:{uniforms:va([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new z(0)},specular:{value:new z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Po.meshphong_vert,fragmentShader:Po.meshphong_frag},standard:{uniforms:va([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Po.meshphysical_vert,fragmentShader:Po.meshphysical_frag},toon:{uniforms:va([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new z(0)}}]),vertexShader:Po.meshtoon_vert,fragmentShader:Po.meshtoon_frag},matcap:{uniforms:va([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:Po.meshmatcap_vert,fragmentShader:Po.meshmatcap_frag},points:{uniforms:va([B.points,B.fog]),vertexShader:Po.points_vert,fragmentShader:Po.points_frag},dashed:{uniforms:va([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Po.linedashed_vert,fragmentShader:Po.linedashed_frag},depth:{uniforms:va([B.common,B.displacementmap]),vertexShader:Po.depth_vert,fragmentShader:Po.depth_frag},normal:{uniforms:va([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:Po.meshnormal_vert,fragmentShader:Po.meshnormal_frag},sprite:{uniforms:va([B.sprite,B.fog]),vertexShader:Po.sprite_vert,fragmentShader:Po.sprite_frag},background:{uniforms:{uvTransform:{value:new R},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Po.background_vert,fragmentShader:Po.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new R}},vertexShader:Po.backgroundCube_vert,fragmentShader:Po.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Po.cube_vert,fragmentShader:Po.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Po.equirect_vert,fragmentShader:Po.equirect_frag},distance:{uniforms:va([B.common,B.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Po.distance_vert,fragmentShader:Po.distance_frag},shadow:{uniforms:va([B.lights,B.fog,{color:{value:new z(0)},opacity:{value:1}}]),vertexShader:Po.shadow_vert,fragmentShader:Po.shadow_frag}};Fo.physical={uniforms:va([Fo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new R},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new R},clearcoatNormalScale:{value:new I(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new R},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new R},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new R},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new R},sheen:{value:0},sheenColor:{value:new z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new R},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new R},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new R},transmissionSamplerSize:{value:new I},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new R},attenuationDistance:{value:0},attenuationColor:{value:new z(0)},specularColor:{value:new z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new R},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new R},anisotropyVector:{value:new I},anisotropyMap:{value:null},anisotropyMapTransform:{value:new R}}]),vertexShader:Po.meshphysical_vert,fragmentShader:Po.meshphysical_frag};var Io={r:0,b:0,g:0},Lo=new Zt,Ro=new R;Ro.set(-1,0,0,0,1,0,0,0,1);function zo(e,t,n,r,i,a){let o=new z(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new yi(new la(1,1,1),new Ta({name:`BackgroundCubeMaterial`,uniforms:_a(Fo.backgroundCube.uniforms),vertexShader:Fo.backgroundCube.vertexShader,fragmentShader:Fo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Lo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ro),l.material.toneMapped=Ft.getTransfer(i.colorSpace)!==nt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new yi(new ma(2,2),new Ta({name:`BackgroundMaterial`,uniforms:_a(Fo.background.uniforms),vertexShader:Fo.background.vertexShader,fragmentShader:Fo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(i.colorSpace)!==nt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Io,xa(e)),n.buffers.color.setClear(Io.r,Io.g,Io.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Bo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Vo(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ho(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(P(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&P(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&P(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Uo(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Lr,s=new R,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Wo=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ia(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new la(5,5,5),i=new Ta({name:`CubemapFromEquirect`,uniforms:_a(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new yi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_),new go(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Go=256,Ko=3,qo=20,Jo=256,Yo=16,Xo=3,Zo=new L,Qo=new z,$o=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new go(1,10,null),this._boxMesh=new yi(new la(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Zo}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Qo));let h=new go(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=os(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=as(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Go,wt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Go:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=es(e,!1,!1),n=Math.log2(e)-Ko;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=es(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=os()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=as()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ns(),this._integrationMaterial=rs());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Yo);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Xo)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Jo*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=is());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function es(e,t,n){return new Wo(e,{minFilter:y,generateMipmaps:t,type:D,colorSpace:et,depthBuffer:n})}function ts(e,t,n){return new Ta({name:e,uniforms:t,vertexShader:Po.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ns(){return ts(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jo}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rs(){return ts(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yo}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function is(){return ts(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qo}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function as(){return ts(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function os(){return ts(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ss(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Wo(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new $o(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new $o(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function cs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&pt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ls(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?gr:hr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function us(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ds(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:F(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function fs(e,t,n){let r=new WeakMap,i=new Kt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Yt(h,p,m,u);g.type=E,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new I(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function ps(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ms={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function hs(e,t,n,r,i,a){let o=new Jt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new kr;u.setAttribute(`position`,new _r([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new _r([0,2,0,0,2,0],2));let d=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new yi(u,d),p=new uo(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Jt(t,n,{type:D,depthBuffer:!1,stencilBuffer:!1}),c=new Jt(t,n,{type:D,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new oa(t,n),a===!0&&(l.format=oe,l.type=te)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Ft.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ms[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var gs=new Gt,_s=new oa(1,1),vs=new sa(1),ys=new Yt,bs=new Xt,xs=new ia,Ss=[],Cs=[],ws=new Float32Array(16),Ts=new Float32Array(9),Es=new Float32Array(4);function Ds(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ss[i];if(a===void 0&&(a=new Float32Array(i),Ss[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Os(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ks(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function As(e,t){let n=Cs[t];n===void 0&&(n=new Int32Array(t),Cs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function js(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ms(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Os(n,t))return;e.uniform2fv(this.addr,t),ks(n,t)}}function Ns(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Os(n,t))return;e.uniform3fv(this.addr,t),ks(n,t)}}function Ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Os(n,t))return;e.uniform4fv(this.addr,t),ks(n,t)}}function Fs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Os(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ks(n,t)}else{if(Os(n,r))return;Es.set(r),e.uniformMatrix2fv(this.addr,!1,Es),ks(n,r)}}function Is(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Os(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ks(n,t)}else{if(Os(n,r))return;Ts.set(r),e.uniformMatrix3fv(this.addr,!1,Ts),ks(n,r)}}function Ls(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Os(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ks(n,t)}else{if(Os(n,r))return;ws.set(r),e.uniformMatrix4fv(this.addr,!1,ws),ks(n,r)}}function Rs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function zs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Os(n,t))return;e.uniform2iv(this.addr,t),ks(n,t)}}function Bs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Os(n,t))return;e.uniform3iv(this.addr,t),ks(n,t)}}function Vs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Os(n,t))return;e.uniform4iv(this.addr,t),ks(n,t)}}function Hs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Us(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Os(n,t))return;e.uniform2uiv(this.addr,t),ks(n,t)}}function Ws(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Os(n,t))return;e.uniform3uiv(this.addr,t),ks(n,t)}}function Gs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Os(n,t))return;e.uniform4uiv(this.addr,t),ks(n,t)}}function Ks(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function qs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Ks(_s):gs,n.setTexture2D(t||a,i)}function Js(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||bs,i)}function Ys(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Ks(vs):xs,n.setTextureCube(t||a,i)}function Xs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ys,i)}function Zs(e){switch(e){case 5126:return js;case 35664:return Ms;case 35665:return Ns;case 35666:return Ps;case 35674:return Fs;case 35675:return Is;case 35676:return Ls;case 5124:case 35670:return Rs;case 35667:case 35671:return zs;case 35668:case 35672:return Bs;case 35669:case 35673:return Vs;case 5125:return Hs;case 36294:return Us;case 36295:return Ws;case 36296:return Gs;case 35678:case 36198:case 36298:case 36306:case 35682:return qs;case 35679:case 36299:case 36307:return Js;case 35680:case 36300:case 36308:case 36293:return Ys;case 36289:case 36303:case 36311:case 36292:return Xs}}function Qs(e,t){e.uniform1fv(this.addr,t)}function $s(e,t){let n=Ds(t,this.size,2);e.uniform2fv(this.addr,n)}function ec(e,t){let n=Ds(t,this.size,3);e.uniform3fv(this.addr,n)}function tc(e,t){let n=Ds(t,this.size,4);e.uniform4fv(this.addr,n)}function nc(e,t){let n=Ds(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function rc(e,t){let n=Ds(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ic(e,t){let n=Ds(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ac(e,t){e.uniform1iv(this.addr,t)}function oc(e,t){e.uniform2iv(this.addr,t)}function sc(e,t){e.uniform3iv(this.addr,t)}function cc(e,t){e.uniform4iv(this.addr,t)}function lc(e,t){e.uniform1uiv(this.addr,t)}function uc(e,t){e.uniform2uiv(this.addr,t)}function dc(e,t){e.uniform3uiv(this.addr,t)}function fc(e,t){e.uniform4uiv(this.addr,t)}function pc(e,t,n){let r=this.cache,i=t.length,a=As(n,i);Os(r,a)||(e.uniform1iv(this.addr,a),ks(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Ks(_s):gs;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function mc(e,t,n){let r=this.cache,i=t.length,a=As(n,i);Os(r,a)||(e.uniform1iv(this.addr,a),ks(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||bs,a[e])}function hc(e,t,n){let r=this.cache,i=t.length,a=As(n,i);Os(r,a)||(e.uniform1iv(this.addr,a),ks(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Ks(vs):xs;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function gc(e,t,n){let r=this.cache,i=t.length,a=As(n,i);Os(r,a)||(e.uniform1iv(this.addr,a),ks(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ys,a[e])}function _c(e){switch(e){case 5126:return Qs;case 35664:return $s;case 35665:return ec;case 35666:return tc;case 35674:return nc;case 35675:return rc;case 35676:return ic;case 5124:case 35670:return ac;case 35667:case 35671:return oc;case 35668:case 35672:return sc;case 35669:case 35673:return cc;case 5125:return lc;case 36294:return uc;case 36295:return dc;case 36296:return fc;case 35678:case 36198:case 36298:case 36306:case 35682:return pc;case 35679:case 36299:case 36307:return mc;case 35680:case 36300:case 36308:case 36293:return hc;case 36289:case 36303:case 36311:case 36292:return gc}}var vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zs(t.type)}},yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_c(t.type)}},bc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},xc=/(\w+)(\])?(\[|\.)?/g;function Sc(e,t){e.seq.push(t),e.map[t.id]=t}function Cc(e,t,n){let r=e.name,i=r.length;for(xc.lastIndex=0;;){let a=xc.exec(r),o=xc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Sc(n,l===void 0?new vc(s,e,t):new yc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new bc(s),Sc(n,e)),n=e}}}var wc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Cc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Tc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ec=37297,Dc=0;function Oc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var kc=new R;function Ac(e){Ft._getMatrix(kc,Ft.workingColorSpace,e);let t=`mat3( ${kc.elements.map(e=>e.toFixed(4))} )`;switch(Ft.getTransfer(e)){case tt:return[t,`LinearTransferOETF`];case nt:return[t,`sRGBTransferOETF`];default:return P(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function jc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Oc(e.getShaderSource(t),r)}return i}function Mc(e,t){let n=Ac(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Nc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Pc(e,t){let n=Nc[t];return n===void 0?(P(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Fc=new L;function Ic(){return Ft.getLuminanceCoefficients(Fc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Fc.x.toFixed(4)}, ${Fc.y.toFixed(4)}, ${Fc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Lc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Bc).join(`
`)}function Rc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function zc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Bc(e){return e!==``}function Vc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Uc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(e){return e.replace(Uc,Gc)}function Gc(e,t){let n=Po[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Wc(n)}var Kc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qc(e){return e.replace(Kc,Jc)}function Jc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Yc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Xc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Zc(e){return Xc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Qc={302:`ENVMAP_MODE_REFRACTION`};function $c(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Qc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var el={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function tl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:el[e.combine]||`ENVMAP_BLENDING_NONE`}function nl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Zc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=$c(n),d=tl(n),f=Lc(n),p=Rc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Bc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Bc).join(`
`),g.length>0&&(g+=`
`)):(h=[Yc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Bc).join(`
`),g=[Yc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Po.tonemapping_pars_fragment,n.toneMapping===0?``:Pc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Po.colorspace_pars_fragment,Mc(`linearToOutputTexel`,n.outputColorSpace),Ic(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Bc).join(`
`)),o=Wc(o),o=Vc(o,n),o=Hc(o,n),s=Wc(s),s=Vc(s,n),s=Hc(s,n),o=qc(o),s=qc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Tc(i,i.VERTEX_SHADER,v),x=Tc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=jc(i,b,`vertex`),n=jc(i,x,`fragment`);F(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):P(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new wc(i,m),w=zc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Ec)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Dc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var rl=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new al(e),t.set(e,n)),n}},al=class{constructor(e){this.id=rl++,this.code=e,this.usedTimes=0}};function ol(e){return e===1030||e===37490||e===36285}function sl(e,t,n,r,i,a){let o=new ln,s=new il,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&P(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,ee;if(x){let e=Fo[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,ee=t.id}let te=e.getRenderTarget(),k=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,A=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!b,oe=ae&&b.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,j=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,De=ye&&!!i.iridescenceMap,Oe=ye&&!!i.iridescenceThicknessMap,ke=be&&!!i.sheenColorMap,Ae=be&&!!i.sheenRoughnessMap,je=!!i.specularMap,Me=!!i.specularColorMap,Ne=!!i.specularIntensityMap,Pe=xe&&!!i.transmissionMap,Fe=xe&&!!i.thicknessMap,Ie=!!i.gradientMap,Le=!!i.alphaMap,M=i.alphaTest>0,Re=!!i.alphaHash,ze=!!i.extensions,Be=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Be=e.toneMapping);let N=oe?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ve={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:A,batchingColor:A&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&b.mapping,envMapPMREM:oe,envMapMaxLod:oe?N.length-1:null,envMapSize:oe?N[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&ol(i.normalMap.format),metalnessMap:j,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:De,iridescenceThicknessMap:Oe,sheen:be,sheenColorMap:ke,sheenRoughnessMap:Ae,specularMap:je,specularColorMap:Me,specularIntensityMap:Ne,transmission:xe,transmissionMap:Pe,thicknessMap:Fe,gradientMap:Ie,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Le,alphaTest:M,alphaHash:Re,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:j&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:De&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&p(i.sheenRoughnessMap.channel),specularMapUv:je&&p(i.specularMap.channel),specularColorMapUv:Me&&p(i.specularColorMap.channel),specularIntensityMapUv:Ne&&p(i.specularIntensityMap.channel),transmissionMapUv:Pe&&p(i.transmissionMap.channel),thicknessMapUv:Fe&&p(i.thicknessMap.channel),alphaMapUv:Le&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ue||me),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(re||Le),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:k,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Be,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&Ft.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ze&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ze&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Fo[t];n=Sa.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new nl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function cl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function ll(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ul(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||ll),r.length>1&&r.sort(t||ul),i.length>1&&i.sort(t||ul)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function fl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new dl,e.set(t,[i])):n>=r.length?(i=new dl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function pl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new L,color:new z};break;case`SpotLight`:n={position:new L,direction:new L,color:new z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new z,groundColor:new z};break;case`RectAreaLight`:n={color:new z,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}function ml(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var hl=0;function gl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _l(e){let t=new pl,n=ml(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new L);let i=new L,a=new Zt,o=new Zt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(gl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=B.LTC_FLOAT_1,r.rectAreaLTC2=B.LTC_FLOAT_2):(r.rectAreaLTC1=B.LTC_HALF_1,r.rectAreaLTC2=B.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=hl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function vl(e){let t=new _l(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function yl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new vl(e),t.set(n,[a])):r>=i.length?(a=new vl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var bl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xl=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Sl=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Cl=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],wl=new Zt,Tl=new L,El=new L;function Dl(e,t,n){let r=new Fi,i=new I,a=new I,o=new Kt,s=new Oa,c=new ka,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Ta({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new I},radius:{value:4}},vertexShader:bl,fragmentShader:xl}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let h=new kr;h.setAttribute(`position`,new mr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new yi(h,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(P(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){P(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){P(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Jt(i.x,i.y,{format:le,type:D,minFilter:_,magFilter:_,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new oa(i.x,i.y,E),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ae,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m}else l.isPointLight?(d.map=new Wo(i.x),d.map.depthTexture=new sa(i.x,T)):(d.map=new Jt(i.x,i.y),d.map.depthTexture=new oa(i.x,i.y,T)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ae,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=_,d.map.depthTexture.magFilter=_):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Tl.setFromMatrixPosition(l.matrixWorld),e.position.copy(Tl),El.copy(e.position),El.add(Sl[t]),e.up.copy(Cl[t]),e.lookAt(El),e.updateMatrixWorld(),n.makeTranslation(-Tl.x,-Tl.y,-Tl.z),wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(wl,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Jt(i.x,i.y,{format:le,type:D}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ol(e,t){function n(){let t=!1,n=new Kt,r=null,i=new Kt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?j(e.DEPTH_TEST):pe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ht[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?j(e.STENCIL_TEST):pe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new z(0,0,0),T=0,E=!1,D=null,O=null,ee=null,te=null,k=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,re=0,ie=e.getParameter(e.VERSION);ie.indexOf(`WebGL`)===-1?ie.indexOf(`OpenGL ES`)!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),A=re>=2):(re=parseFloat(/^WebGL (\d)/.exec(ie)[1]),A=re>=1);let ae=null,oe={},se=e.getParameter(e.SCISSOR_BOX),ce=e.getParameter(e.VIEWPORT),le=new Kt().fromArray(se),ue=new Kt().fromArray(ce);function de(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let fe={};fe[e.TEXTURE_2D]=de(e.TEXTURE_2D,e.TEXTURE_2D,1),fe[e.TEXTURE_CUBE_MAP]=de(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[e.TEXTURE_2D_ARRAY]=de(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),fe[e.TEXTURE_3D]=de(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),j(e.DEPTH_TEST),o.setFunc(3),xe(!1),Se(1),j(e.CULL_FACE),ye(0);function j(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function pe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function me(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function he(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ge(t){return h!==t&&(e.useProgram(t),h=t,!0)}let _e={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};_e[103]=e.MIN,_e[104]=e.MAX;let ve={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ye(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(pe(e.BLEND),g=!1);else if(g===!1&&(j(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:F(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:F(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:F(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:F(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(_e[n],_e[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ve[r],ve[i],ve[o],ve[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function be(t,n){t.side===2?pe(e.CULL_FACE):j(e.CULL_FACE);let r=t.side===1;n&&(r=!r),xe(r),t.blending===1&&t.transparent===!1?ye(0):ye(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),we(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?j(e.SAMPLE_ALPHA_TO_COVERAGE):pe(e.SAMPLE_ALPHA_TO_COVERAGE)}function xe(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function Se(t){t===0?pe(e.CULL_FACE):(j(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function Ce(t){t!==ee&&(A&&e.lineWidth(t),ee=t)}function we(t,n,r){t?(j(e.POLYGON_OFFSET_FILL),(te!==n||k!==r)&&(te=n,k=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):pe(e.POLYGON_OFFSET_FILL)}function Te(t){t?j(e.SCISSOR_TEST):pe(e.SCISSOR_TEST)}function Ee(t){t===void 0&&(t=e.TEXTURE0+ne-1),ae!==t&&(e.activeTexture(t),ae=t)}function De(t,n,r){r===void 0&&(r=ae===null?e.TEXTURE0+ne-1:ae);let i=oe[r];i===void 0&&(i={type:void 0,texture:void 0},oe[r]=i),(i.type!==t||i.texture!==n)&&(ae!==r&&(e.activeTexture(r),ae=r),e.bindTexture(t,n||fe[t]),i.type=t,i.texture=n)}function Oe(){let t=oe[ae];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ke(){try{e.compressedTexImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}}function Ae(){try{e.compressedTexImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}}function je(){try{e.texSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}}function Me(){try{e.texSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}}function Ne(){try{e.compressedTexSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}}function Pe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}}function Fe(){try{e.texStorage2D(...arguments)}catch(e){F(`WebGLState:`,e)}}function Ie(){try{e.texStorage3D(...arguments)}catch(e){F(`WebGLState:`,e)}}function Le(){try{e.texImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}}function M(){try{e.texImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}}function Re(t){return d[t]===void 0?e.getParameter(t):d[t]}function ze(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Be(t){le.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),le.copy(t))}function N(t){ue.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ue.copy(t))}function Ve(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function He(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ue(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ae=null,oe={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new z(0,0,0),T=0,E=!1,D=null,O=null,ee=null,te=null,k=null,le.set(0,0,e.canvas.width,e.canvas.height),ue.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:j,disable:pe,bindFramebuffer:me,drawBuffers:he,useProgram:ge,setBlending:ye,setMaterial:be,setFlipSided:xe,setCullFace:Se,setLineWidth:Ce,setPolygonOffset:we,setScissorTest:Te,activeTexture:Ee,bindTexture:De,unbindTexture:Oe,compressedTexImage2D:ke,compressedTexImage3D:Ae,texImage2D:Le,texImage3D:M,pixelStorei:ze,getParameter:Re,updateUBOMapping:Ve,uniformBlockBinding:He,texStorage2D:Fe,texStorage3D:Ie,texSubImage2D:je,texSubImage3D:Me,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Pe,scissor:Be,viewport:N,reset:Ue}}function kl(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new I,u=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):ct(`canvas`)}function D(e,t,n){let r=1,i=Pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),P(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&P(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function ee(t){e.generateMipmap(t)}function te(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];P(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||P(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?tt:Ft.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ne(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,P(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function ie(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ae(e){ce(e.target)}function se(e){le(e.target)}function ce(e){e.removeEventListener(`dispose`,ae),ie(e),ue(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&b.delete(e)}function le(e){e.removeEventListener(`dispose`,se),ie(e),fe(e)}function ue(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&de(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function de(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function fe(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ce(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let j=0;function pe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function me(t,i){let a=r.get(t);if(t.isVideoTexture&&Me(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)P(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)P(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function he(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?we(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ge={[d]:e.REPEAT,[f]:e.CLAMP_TO_EDGE,[p]:e.MIRRORED_REPEAT},_e={[m]:e.NEAREST,[h]:e.NEAREST_MIPMAP_NEAREST,[g]:e.NEAREST_MIPMAP_LINEAR,[_]:e.LINEAR,[v]:e.LINEAR_MIPMAP_NEAREST,[y]:e.LINEAR_MIPMAP_LINEAR},ve={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ye(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&P(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ge[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ge[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ge[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,_e[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,_e[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ve[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function be(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ae),re(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=pe(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&de(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function xe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Se(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=xe(n.start,r.width,4),c=xe(t.start,r.width,4);n.start<=i+1&&a===c&&xe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=be(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Ft.getPrimaries(Ft.workingColorSpace),r=o.colorSpace===``?null:Ft.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=Ne(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=k(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);ye(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=A(o,t);if(o.isDepthTexture)p=ne(o.format===oe,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&Se(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=Ao(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=Ao(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Pe(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=Pe(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&ee(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function we(t,o,s){if(o.image.length!==6)return;let c=be(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Ft.getPrimaries(Ft.workingColorSpace),r=o.colorSpace===``?null:Ft.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ne(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=k(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=A(o,h);ye(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=ne(o.format===oe,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Pe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&ee(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Te(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=k(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),je(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ae(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ee(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ne(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;je(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ae(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=k(o.internalFormat,c,l,o.normalized,o.colorSpace);je(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ae(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ae(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function De(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?he(i.depthTexture,0):me(i.depthTexture,0);let u=c.__webglTexture,d=Ae(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)je(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)je(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Oe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)De(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?De(i.__webglFramebuffer[0],t,0):De(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Ee(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Ee(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ke=[];function Ae(e){return Math.min(i.maxSamples,e.samples)}function je(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Me(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Ne(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ft.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&P(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):F(`WebGLTextures: Unsupported texture color space:`,n)),t}function Pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=j;return e>=i.maxTextures&&P(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),j+=1,e},this.resetTextureUnits=function(){j=0},this.getTextureUnits=function(){return j},this.setTextureUnits=function(e){j=e},this.setTexture2D=me,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=he,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Te(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Oe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,se),re(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&je(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ae(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Ee(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ye(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Te(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Te(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?ee(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ye(c,a),Te(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&ee(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ye(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Te(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Te(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?ee(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Oe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=te(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),ee(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(je(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ke.length=0,ke.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ke.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ke))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=je,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?le(t):ce(t))}C.clear(),b.clear()}}function Al(e,t){function n(n,r=``){let i,a=Ft.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var jl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ml=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ta({vertexShader:jl,fragmentShader:Ml,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yi(new ma(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pl=class extends gt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Nl,g={},_=t.getContextAttributes(),v=null,y=null,x=[],S=[],C=new I,w=null,E=null,D=new lo;D.viewport=new Kt;let O=new lo;O.viewport=new Kt;let ee=[D,O],k=new _o,ne=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new On,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new On,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new On,x[e]=t),t.getHandSpace()};function re(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function se(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,se),r.removeEventListener(`inputsourceschange`,ce);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}ne=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,se),r.addEventListener(`inputsourceschange`,ce),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?oe:ae,a=_.stencil?te:T);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Jt(d.textureWidth,d.textureHeight,{format:ie,type:b,depthTexture:new oa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Jt(f.framebufferWidth,f.framebufferHeight,{format:ie,type:b,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),j.setContext(r),j.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ce(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function le(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=O.near=D.near=t,k.far=O.far=D.far=n,(ne!==k.near||A!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),ne=k.near,A=k.far),k.layers.mask=e.layers.mask|6,D.layers.mask=k.layers.mask&-5,O.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;le(k,i);for(let e=0;e<a.length;e++)le(a[e],i);k.projectionMatrix.copy(D.projectionMatrix),k.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),ue(e,k,i)};function ue(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=yt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let de=null;function fe(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=ee[n];o===void 0&&(o=new lo,o.layers.enable(n),o.viewport=new Kt,ee[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ca,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}de&&de(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let j=new Mo;j.setAnimationLoop(fe),this.setAnimationLoop=function(e){de=e},this.dispose=function(){}}},Fl=new Zt,Il=new R;Il.set(-1,0,0,0,1,0,0,0,1);function Ll(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,xa(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Fl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Il),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Rl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?P(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):P(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var zl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bl=null;function Vl(){return Bl===null&&(Bl=new Si(zl,16,16,le,D),Bl.name=`DFG_LUT`,Bl.minFilter=_,Bl.magFilter=_,Bl.wrapS=f,Bl.wrapT=f,Bl.generateMipmaps=!1,Bl.needsUpdate=!0),Bl}var Hl=class{constructor(e={}){let{canvas:t=lt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=b}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([de,ue,ce]),g=new Set([b,T,C,te,O,ee]),_=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,w=null,E=[],k=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=$e;let le=0,fe=0,j=null,pe=-1,me=null,he=new Kt,ge=new Kt,_e=null,ve=new z(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new Kt(0,0,be,xe),Ee=new Kt(0,0,be,xe),De=!1,Oe=new Fi,ke=new Li,Ae=!1,je=!1,Me=new Zt,Ne=new L,Pe=new Kt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Le(){return j===null?Se:1}let M=n;function Re(e,n){return t.getContext(e,n)}let ze,Be,N,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,et,tt,nt,rt,it,ot,st,ct;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,pt,!1),t.addEventListener(`webglcontextrestored`,ht,!1),t.addEventListener(`webglcontextcreationerror`,gt,!1),M===null){let t=`webgl2`;if(M=Re(t,e),M===null)throw Re(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ut()}catch(e){throw t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),F(`WebGLRenderer: `+e.message),e}function ut(){ze=new cs(M),ze.init(),ot=new Al(M,ze),Be=new Ho(M,ze,e,ot),N=new Ol(M,ze),Be.reversedDepthBuffer&&d&&N.buffers.depth.setReversed(!0),ae=M.createFramebuffer(),oe=M.createFramebuffer(),se=M.createFramebuffer(),Ve=new ds(M),He=new cl,Ue=new kl(M,ze,N,He,Be,ot,Ve),We=new ss(A),Ge=new No(M),st=new Bo(M,Ge),Ke=new ls(M,Ge,Ve,st),qe=new ps(M,Ke,Ge,st,Ve),nt=new fs(M,Be,Ue),Qe=new Uo(He),Je=new sl(A,We,ze,Be,st,Qe),Ye=new Ll(A,He),Xe=new fl,Ze=new yl(ze),tt=new zo(A,We,N,qe,p,s),et=new Dl(A,qe,Be),ct=new Rl(M,Ve,Be,N),rt=new Vo(M,ze,Ve),it=new us(M,ze,Ve),Ve.programs=Je.programs,A.capabilities=Be,A.extensions=ze,A.properties=He,A.renderLists=Xe,A.shadowMap=et,A.state=N,A.info=Ve}m!==1009&&(ne=new hs(m,t.width,t.height,o,r,i));let ft=new Pl(A,M);this.xr=ft,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=ze.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ze.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){ft.isPresenting?P(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)F(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){P(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),N.viewport(he.copy(Te).multiplyScalar(Le()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),N.scissor(ge.copy(Ee).multiplyScalar(Le()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(e){N.setScissorTest(De=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(j!==null){let t=j.texture.format;e=h.has(t)}if(e){let e=j.texture.type,t=g.has(e),n=tt.getClearColor(),r=tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,M.clearBufferuiv(M.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,M.clearBufferiv(M.COLOR,0,v))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),tt.dispose(),Xe.dispose(),Ze.dispose(),Ue.dispose(),He.dispose(),We.dispose(),qe.dispose(),Ke.dispose(),st.dispose(),ct.dispose(),Je.dispose(),ft.dispose(),ft.removeEventListener(`sessionstart`,Ct),ft.removeEventListener(`sessionend`,wt),Tt.stop()};function pt(e){e.preventDefault(),dt(`WebGLRenderer: Context Lost.`),re=!0}function ht(){dt(`WebGLRenderer: Context Restored.`),re=!1;let e=Ve.autoReset,t=et.enabled,n=et.autoUpdate,r=et.needsUpdate,i=et.type;ut(),Ve.autoReset=e,et.enabled=t,et.autoUpdate=n,et.needsUpdate=r,et.type=i}function gt(e){F(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _t(e){let t=e.target;t.removeEventListener(`dispose`,_t),vt(t)}function vt(e){yt(e),He.remove(e)}function yt(e){let t=He.get(e).programs;t!==void 0&&(t.forEach(function(e){Je.releaseProgram(e)}),e.isShaderMaterial&&Je.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Fe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Pt(e,t,n,r,i);N.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ke.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;st.setup(i,r,s,n,c);let h,g=rt;if(c!==null&&(h=Ge.get(c),g=it,g.setIndex(h)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*Le()),g.setMode(M.LINES)):g.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*Le()),i.isLineSegments?g.setMode(M.LINES):i.isLineLoop?g.setMode(M.LINE_LOOP):g.setMode(M.LINE_STRIP)}else i.isPoints?g.setMode(M.POINTS):i.isSprite&&g.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(ze.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ge.get(c).bytesPerElement:1,o=He.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function bt(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),Ae===!0&&Qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,R(e,t,r),e.side=0,e.needsUpdate=!0,R(e,t,r),e.side=2):R(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),w=Ze.get(n),w.init(t),k.push(w),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),w.setupLights(),ie!==null&&ie.updateLights(w.state.lightsArray),je=this.localClippingEnabled,Ae=Qe.init(this.clippingPlanes,je),Ae===!0&&Qe.setGlobalState(this.clippingPlanes,t),ie!==null&&et.render(w.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];bt(o,n,t,e),r.add(o)}else bt(i,n,t,e),r.add(i)}}),w=k.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=He.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ze.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let xt=null;function St(e){xt&&xt(e)}function Ct(){Tt.stop()}function wt(){Tt.start()}let Tt=new Mo;Tt.setAnimationLoop(St),typeof self<`u`&&Tt.setContext(self),this.setAnimationLoop=function(e){xt=e,ft.setAnimationLoop(e),e===null?Tt.stop():Tt.start()},ft.addEventListener(`sessionstart`,Ct),ft.addEventListener(`sessionend`,wt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){F(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=ft.enabled===!0&&ft.isPresenting===!0,r=ne!==null&&(j===null||n)&&ne.begin(A,j);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(t),t=ft.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,j),w=Ze.get(e,k.length),w.init(t),w.state.textureUnits=Ue.getTextureUnits(),k.push(w),Me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ke.setFromArrayCamera(t):Oe.setFromProjectionMatrix(Me,at,t.reversedDepth),je=this.localClippingEnabled,Ae=Qe.init(this.clippingPlanes,je),S=Xe.get(e,E.length),S.init(),E.push(S),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&Et(e,t,-1/0,A.sortObjects)}Et(e,t,0,A.sortObjects),S.finish(),ie!==null&&ie.updateLights(w.state.lightsArray),A.sortObjects===!0&&S.sort(Ce,we),Ie=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Ie&&tt.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&Qe.beginShadows();let i=w.state.shadowsArray;if(et.render(i,e,t),Ae===!0&&Qe.endShadows(),(r&&ne.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(w.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)I(n,r,e,i[t]);Ie&&tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Dt(S,e,n,n.viewport)}}else r.length>0&&I(n,r,e,t),Ie&&tt.render(e),Dt(S,e,t)}j!==null&&fe===0&&(Ue.updateMultisampleRenderTarget(j),Ue.updateRenderTargetMipmap(j)),r&&ne.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),st.resetDefaultState(),pe=-1,me=null,k.pop(),k.length>0?(w=k[k.length-1],Ue.setTextureUnits(w.state.textureUnits),Ae===!0&&Qe.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,E.pop(),S=E.length>0?E[E.length-1]:null,ie!==null&&ie.renderEnd()};function Et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)w.pushLight(e),e.castShadow&&w.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ke:Oe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Pe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Me);let i=qe.update(e),a=e.material;a.visible&&S.push(e,i,a,n,Pe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ke:Oe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=qe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Pe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Pe.copy(e.boundingSphere.center)),Pe.applyMatrix4(e.matrixWorld).applyMatrix4(Me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,Pe.z,s,t)}}else a.visible&&S.push(e,i,a,n,Pe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Et(i[e],t,n,r)}function Dt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;w.setupLightsView(n),Ae===!0&&Qe.setGlobalState(A.clippingPlanes,n),r&&N.viewport(he.copy(r)),i.length>0&&Ot(i,t,n),a.length>0&&Ot(a,t,n),o.length>0&&Ot(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function I(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[r.id]===void 0){let e=ze.has(`EXT_color_buffer_half_float`)||ze.has(`EXT_color_buffer_float`);w.state.transmissionRenderTarget[r.id]=new Jt(1,1,{generateMipmaps:!0,type:e?D:b,minFilter:y,samples:Math.max(4,Be.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}let a=w.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(ve),ye=A.getClearAlpha(),ye<1&&A.setClearColor(0xffffff,.5),A.clear(),Ie&&tt.render(n);let u=A.toneMapping;A.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),w.setupLightsView(r),Ae===!0&&Qe.setGlobalState(A.clippingPlanes,r),Ot(e,n,r),Ue.updateMultisampleRenderTarget(a),Ue.updateRenderTargetMipmap(a),ze.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,kt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ue.updateMultisampleRenderTarget(a),Ue.updateRenderTargetMipmap(a))}A.setRenderTarget(s,c,l),A.setClearColor(ve,ye),d!==void 0&&(r.viewport=d),A.toneMapping=u}function Ot(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&kt(o,t,n,s,l,c)}}function kt(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function At(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function R(e,t,n){t.isScene!==!0&&(t=Fe);let r=He.get(e),i=w.state.lights,a=w.state.shadowsArray,o=i.state.version,s=Je.getParameters(e,i.state,a,t,n,w.state.lightProbeGridArray),c=Je.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=We.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_t),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Nt(e,s),d}else s.uniforms=Je.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,A),d=Je.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Qe.uniform),Nt(e,s),r.needsLights=Lt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=At(w.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function jt(e,t,n,r,i){let a=He.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=R(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=wc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Nt(e,t){let n=He.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Pt(e,t,n,r,i){t.isScene!==!0&&(t=Fe),Ue.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ft.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=We.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=He.get(r),y=w.state.lights;if(Ae===!0&&(je===!0||e!==me)){let t=e===me&&r.id===pe;Qe.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Qe.numPlanes||v.numIntersection!==Qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===At(w.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||S===!0)&&(C=S===!0?jt(r,t,i,s,h):R(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,C,v));let T=!1,E=!1,D=!1,O=C.getUniforms(),ee=v.uniforms;if(N.useProgram(C.program)&&(T=!0,E=!0,D=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(M,`projectionMatrix`,e.projectionMatrix),O.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(M,Ne.setFromMatrixPosition(e.matrixWorld)),Be.logarithmicDepthBuffer&&O.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(M,`sunShadowMap`,y.state.sunShadowMap,Ue),y.state.directionalShadowMap.length>0&&O.setValue(M,`directionalShadowMap`,y.state.directionalShadowMap,Ue),y.state.spotShadowMap.length>0&&O.setValue(M,`spotShadowMap`,y.state.spotShadowMap,Ue),y.state.pointShadowMap.length>0&&O.setValue(M,`pointShadowMap`,y.state.pointShadowMap,Ue)),i.isSkinnedMesh){O.setOptional(M,i,`bindMatrix`),O.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(M,`boneTexture`,e.boneTexture,Ue))}i.isBatchedMesh&&(O.setOptional(M,i,`batchingTexture`),O.setValue(M,`batchingTexture`,i._matricesTexture,Ue),O.setOptional(M,i,`batchingIdTexture`),O.setValue(M,`batchingIdTexture`,i._indirectTexture,Ue),O.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(M,`batchingColorTexture`,i._colorsTexture,Ue));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&nt.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=Vl()),E){if(O.setValue(M,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&It(ee,D),a&&r.fog===!0&&Ye.refreshFogUniforms(ee,a),Ye.refreshMaterialUniforms(ee,r,Se,xe,w.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of w.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;ee.probesSH.value=e.textures,ee.probesMin.value=e.min,ee.probesMax.value=e.max,ee.probesResolution.value=e.resolution}wc.upload(M,Mt(v),ee,Ue)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(wc.upload(M,Mt(v),ee,Ue),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(M,`center`,i.center),O.setValue(M,`modelViewMatrix`,i.modelViewMatrix),O.setValue(M,`normalMatrix`,i.normalMatrix),O.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ct.update(n,C),ct.bind(n,C)}}return C}function It(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Lt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(e,t,n){let r=He.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),He.get(e.texture).__webglTexture=t,He.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=He.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){j=e,le=t,fe=n;let r=null,i=!1,a=!1;if(e){let o=He.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,N.viewport(he),N.scissor(ge),N.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)Ue.setupRenderTarget(e);else if(o.__hasExternalTextures)Ue.rebindTextures(e,He.get(e.texture).__webglTexture,He.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&He.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ue.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=He.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ue.useMultisampledRTT(e)===!1?He.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).floor(),ge.copy(Ee).multiplyScalar(Se).floor(),_e=De;if(n!==0&&(r=ae),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(he),N.scissor(ge),N.setScissorTest(_e),i){let r=He.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=He.get(e.textures[t]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=He.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}pe=-1};function Rt(e){let t=He.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Be.textureFormatReadable(e.format),t.__typeReadable=Be.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=He.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){N.bindFramebuffer(M.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=Rt(o);if(u.__formatReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,ot.convert(c),ot.convert(l),a)}finally{let e=j===null?null:He.get(j).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=He.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){N.bindFramebuffer(M.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let d=Rt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,f),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,ot.convert(l),ot.convert(u),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null);let p=j===null?null:He.get(j).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,p);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await mt(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,f),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(f),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ue.setTexture2D(e,0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ot.convert(t.format),_=ot.convert(t.type),v;t.isData3DTexture?(Ue.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ue.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(Ue.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=He.get(e),r=He.get(t),h=He.get(n.__renderTarget),g=He.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,He.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,He.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||He.has(e)){let n=He.get(e),r=He.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,oe),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){He.get(e).__webglFramebuffer===void 0&&Ue.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ue.setTextureCube(e,0):e.isData3DTexture?Ue.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ue.setTexture2DArray(e,0):Ue.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){le=0,fe=0,j=null,N.reset(),st.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return at}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}},Ul={size:2e4,half:1e4},Wl=1800,Gl=1800,Kl=3500,ql={ultra:{maxPR:2,far:4200,rings:170,segs:200,nearStep:4,label:`Ultra`},high:{maxPR:1.5,far:3900,rings:140,segs:170,nearStep:5,label:`High`},medium:{maxPR:1.25,far:3500,rings:120,segs:140,nearStep:6,label:`Medium`},low:{maxPR:1,far:3e3,rings:96,segs:110,nearStep:8,label:`Low`}},Jl=[{id:`timber`,name:`Timber`,base:18,icon:`🪵`},{id:`stone`,name:`Stone`,base:22,icon:`🪨`},{id:`iron`,name:`Iron`,base:44,icon:`⚙️`},{id:`sailcloth`,name:`Sailcloth`,base:36,icon:`🧵`},{id:`provisions`,name:`Provisions`,base:14,icon:`🍞`},{id:`spice`,name:`Spice & Rum`,base:64,icon:`🍶`}],Yl=Jl.map(e=>e.id),Xl={sloop:{name:`Coastal Sloop`,len:18,beam:5.4,masts:1,rig:`gaff`,guns:6,cargo:40,hp:460,full:34,travel:46,turn:.62,accel:3.4,price:1500,tier:1,dmg:24,officerSlots:2},schooner:{name:`Swift Schooner`,len:24,beam:6.2,masts:2,rig:`gaff`,guns:10,cargo:70,hp:640,full:35,travel:47,turn:.52,accel:3,price:2600,tier:1,dmg:25,officerSlots:3},brig:{name:`War Brig`,len:29,beam:8,masts:2,rig:`square`,guns:16,cargo:95,hp:980,full:32,travel:42,turn:.43,accel:2.5,price:4800,tier:2,dmg:27,officerSlots:4},merchant:{name:`Heavy Merchantman`,len:35,beam:10,masts:3,rig:`square2`,guns:14,cargo:180,hp:1150,full:30,travel:38,turn:.31,accel:1.9,price:6400,tier:3,dmg:26,officerSlots:4},frigate:{name:`Naval Frigate`,len:41,beam:10.6,masts:3,rig:`square`,guns:24,cargo:120,hp:1550,full:33,travel:42,turn:.34,accel:2.2,price:11500,tier:4,dmg:30,officerSlots:5},galleon:{name:`First-Rate Galleon`,len:52,beam:14,masts:3,rig:`galleon`,guns:36,cargo:220,hp:2400,full:30,travel:37,turn:.25,accel:1.6,price:21e3,tier:5,dmg:32,officerSlots:6},victoria:{name:`Victoria Class`,len:63,beam:16,masts:3,rig:`victoria`,guns:120,decks:3,cargo:250,hp:4500,full:26,travel:32,turn:.19,accel:1.1,price:6e4,tier:6,dmg:48,officerSlots:8,draft:6,minPort:4,waveResist:.4,farGuns:90}},Zl=Object.keys(Xl),Ql={cap:2,start:{navy:2,company:1,pirate:1,indie:0,player:0},minShipyard:5,minPort:4,rebuildT:420,indieFirstT:600,indieRebuildT:900,cost:{gold:6e4,timber:600,iron:450,sailcloth:400},names:{navy:[`HMS Victoria`,`HMS Britannia Regina`],company:[`Meridian Sovereign`],pirate:[`The Blackreef Leviathan`],indie:[`Free Port Majesty`,`Saltmere Grandeur`],player:[`Fuma Victoria`,`Laurel Victoria`]}},$l=[`STOP`,`HALF`,`FULL`,`TRAVEL`],eu={navy:{name:`Imperial Navy`,short:`Imperial Navy`,sail:[1982342,0xd9b24c],css:`#4f7ee0`,flag:[1717880,0xe4c060]},company:{name:`East Meridian Trading Co.`,short:`Trading Company`,sail:[0x9a2020,0xdcb44e],css:`#de5050`,flag:[9312023,15782e3]},pirate:{name:`Blackreef Pirate Clans`,short:`Pirates`,sail:[1579036,0xe8e0cc],css:`#bdbdbd`,flag:[855311,0xf2efe6]},indie:{name:`Independents`,short:`Independent`,sail:[0xece2c9,9069368],css:`#48c08a`,flag:[2914901,0xf2e6c4]},player:{name:`Your Fleet`,short:`Your Fleet`,sail:[0xf6f0dd,0xcf9f32],css:`#f2c84b`,flag:[1318958,0xe8b842]}},tu={navy:[`pirate`],company:[`pirate`],pirate:[`navy`,`company`,`indie`],indie:[`pirate`],player:[]},nu=[{id:`suncoast`,name:`Suncoast Independent Isles`,x:0,z:900,r:3700,col:`#3fae86`},{id:`crown`,name:`Imperial Crown Waters`,x:-6e3,z:-5700,r:4700,col:`#3f67c4`},{id:`meridian`,name:`East Meridian Trade Belt`,x:6100,z:-5600,r:4700,col:`#c44848`},{id:`blackreef`,name:`Blackreef Pirate Expanse`,x:5900,z:5900,r:4500,col:`#8a8a8a`},{id:`frontier`,name:`Outer Frontier Atolls`,x:-6200,z:5300,r:4900,col:`#b9924a`}],ru=[[`kingsharbor`,`Kingsharbor`,`navy`,5,-6200,-6100,[`iron`,`sailcloth`],[`provisions`,`spice`]],[`fort_regent`,`Fort Regent`,`navy`,4,-2600,-2150,[`provisions`],[`iron`,`timber`]],[`admiralty_rock`,`Admiralty Rock`,`navy`,4,-8300,-3100,[`stone`],[`spice`,`sailcloth`]],[`st_aldric`,`St. Aldric`,`navy`,3,-4100,-8300,[`timber`],[`iron`,`spice`]],[`crownhaven`,`Crownhaven`,`navy`,3,-8200,-8100,[`sailcloth`],[`stone`,`provisions`]],[`meridian_exchange`,`Meridian Exchange`,`company`,5,6300,-6200,[`spice`,`sailcloth`],[`timber`,`stone`]],[`meridian_landing`,`Meridian Landing`,`company`,3,2900,-1900,[`sailcloth`],[`spice`,`provisions`]],[`saffron_quay`,`Saffron Quay`,`company`,4,8400,-3200,[`spice`],[`iron`,`timber`]],[`goldwater`,`Goldwater`,`company`,4,4300,-8500,[`iron`],[`provisions`,`sailcloth`]],[`indigo_point`,`Indigo Point`,`company`,3,8700,-8500,[`spice`,`provisions`],[`stone`]],[`blackreef`,`Blackreef`,`pirate`,5,6500,6300,[`spice`],[`iron`,`sailcloth`,`provisions`]],[`skull_hollow`,`Skull Hollow`,`pirate`,4,8700,3700,[`spice`],[`timber`,`iron`]],[`gallows_cay`,`Gallows Cay`,`pirate`,3,3700,8600,[`provisions`],[`sailcloth`,`iron`]],[`rumrunners_rest`,`Rumrunner's Rest`,`pirate`,3,3400,3600,[`spice`],[`provisions`,`timber`]],[`saltmere`,`Port Saltmere`,`indie`,4,0,0,[`provisions`,`sailcloth`],[`spice`,`iron`]],[`timberwick`,`Timberwick`,`indie`,2,-1800,1e3,[`timber`],[`provisions`,`iron`]],[`greystone`,`Greystone Quarry`,`indie`,2,1700,1250,[`stone`],[`provisions`,`timber`]],[`coral_bay`,`Coral Bay`,`indie`,1,-500,2300,[`provisions`],[`timber`,`sailcloth`]],[`sundown`,`Sundown Spice Isle`,`indie`,2,1100,-3700,[`spice`],[`provisions`,`stone`]],[`driftwood`,`Driftwood Atoll`,`indie`,1,-4400,3900,[`timber`],[`spice`,`iron`]],[`ironcliff`,`Ironcliff`,`indie`,3,-7700,2600,[`iron`,`stone`],[`provisions`,`spice`]],[`westwind`,`Westwind Free Port`,`indie`,4,-5900,7700,[`sailcloth`,`provisions`],[`iron`,`stone`]],[`hollow_reef`,`Hollow Reef`,`indie`,1,-8900,8800,[`provisions`],[`timber`]],[`shipwrights`,`Shipwright's Cove`,`indie`,2,-2900,6700,[`sailcloth`,`timber`],[`iron`]],[`tern_island`,`Tern Island`,`indie`,1,-3700,-5400,[`provisions`],[`sailcloth`]],[`ambergris`,`Ambergris`,`indie`,2,9100,700,[`spice`],[`timber`,`stone`]],[`northwatch`,`Northwatch`,`indie`,2,200,-6700,[`iron`],[`provisions`,`spice`]],[`southmere`,`Southmere`,`indie`,2,300,7500,[`provisions`,`timber`],[`iron`,`spice`]],[`cinder_isle`,`Cinder Isle`,`indie`,1,-9e3,-600,[`stone`],[`provisions`]],[`gull_cove`,`Gull Cove`,`cove`,2,-1e3,-1550,[],[]],[`emerald_cove`,`Emerald Cove`,`cove`,2,4800,900,[],[]],[`mistral_cove`,`Mistral Cove`,`cove`,2,-4700,1500,[],[]],[`siren_cove`,`Siren Cove`,`cove`,2,-1600,-8900,[],[]],[`pelican_cove`,`Pelican Cove`,`cove`,2,-2200,4300,[],[]],[`lantern_cove`,`Lantern Cove`,`cove`,2,7200,9100,[],[]],[`whitecap`,`Whitecap Rocks`,`scenic`,1,-5200,-1900,[],[]],[`twin_sisters`,`Twin Sisters`,`scenic`,2,5400,-2600,[],[]],[`wreckers_spine`,`Wreckers' Spine`,`scenic`,2,6600,2400,[],[]],[`far_atoll`,`Far Atoll`,`scenic`,1,-1200,9e3,[],[]],[`old_ash`,`Old Ash Isle`,`scenic`,3,-8200,5600,[],[]],[`mangrove_key`,`Mangrove Key`,`scenic`,2,2200,5600,[],[]]],iu={port:`saltmere`,cove:`gull_cove`},au={shipyard:{name:`Shipyard`,icon:`⚓`,desc:`Fleet capacity, ship classes & free repairs`,cost:e=>({gold:Math.round(600*e**1.7),timber:25*e,stone:8*e,iron:6*(e-1),sailcloth:8*(e-1)})},harbor:{name:`Harbor & Warehouses`,icon:`🏗️`,desc:`Piers, cranes & warehouses: storage, exports & trade income`,cost:e=>({gold:Math.round(500*e**1.6),timber:22*e,stone:14*e,iron:3*(e-1),sailcloth:0})},town:{name:`Town & Markets`,icon:`🏘️`,desc:`Houses, tavern, windmill, lighthouse & markets: daily income & crew`,cost:e=>({gold:Math.round(450*e**1.6),timber:18*e,stone:18*e,iron:0,sailcloth:4*(e-1)})},fort:{name:`Fort & Batteries`,icon:`🏰`,desc:`Stone star-fort walls & cannon towers that fire on raiders`,cost:e=>({gold:Math.round(700*e**1.6),timber:6*e,stone:30*e,iron:10*e,sailcloth:0})}};au.den={name:`Gambling Den`,icon:`🎲`,desc:`Dice hall: Liar's Dice & Street Craps, Popularity & Visitors pay passive gold`,cost:e=>({gold:[0,400,1100,2600,5200,9800][e],timber:[0,15,30,45,60,80][e],stone:[0,10,22,36,50,70][e],iron:0,sailcloth:[0,0,6,12,20,30][e],spice:[0,0,8,16,26,40][e]})};var ou=[`Closed`,`Dockside Dice Room`,`Lantern Parlor`,`Captain's Den`,`Gilded Saloon`,`Grand Admiralty Casino`],su={navy:{name:`The Admiralty Club`,games:[`bj`]},company:{name:`The Gilded Exchange`,games:[`roulette`]},pirate:{name:`The Blackreef Dice Pit`,games:[`scc`,`ou7`]},indie:{name:`The Saltmere Parlor`,games:[`hilo`]}},cu={liars:`Liar's Dice`,craps:`Street Craps`,bj:`Twenty-One`,roulette:`Grand Roulette`,scc:`Ship, Captain & Crew`,ou7:`Over/Under 7`,hilo:`High-Low`},lu={liars:`🎲`,craps:`🎯`,bj:`🃏`,roulette:`🎡`,scc:`☠️`,ou7:`⚀`,hilo:`🂠`},uu=[0,2,4,6,8,12],du=1e3,fu={hull:{name:`Hull Plating`,desc:`+20% hull strength per level`,cost:[900,2e3,4200]},cannon:{name:`Long Guns`,desc:`+15% damage, faster reload per level`,cost:[1e3,2300,4600]},sail:{name:`Fine Sailcloth`,desc:`+5% speed & sail toughness per level`,cost:[800,1800,3800]},ram:{name:`Iron Ram & Bracing`,desc:`+35% ram damage, stronger brace per level`,cost:[700,1600,3400]}},pu={sloop:`Sloop`,schooner:`Schooner`,brig:`Brig`,merchant:`Merchantman`,frigate:`Frigate`,galleon:`Ship of the Line`,victoria:`First-Rate Three-Decker`},mu={navigator:{name:`Navigator`,icon:`🧭`,desc:`+sail speed, +turn rate, storm & rogue-wave resilience`},gunner:{name:`Master Gunner`,icon:`💥`,desc:`Faster broadside & mortar reload, +cannon damage`},quartermaster:{name:`Quartermaster`,icon:`⚖️`,desc:`Better trade margins, +auto-trade profit, +cargo hold`},boatswain:{name:`Boatswain`,icon:`🔨`,desc:`Patches hull & sails at sea, faster brace`},sailingmaster:{name:`Sailing Master`,icon:`⛵`,desc:`Stronger upwind sailing, faster travel speed & acceleration`},surgeon:{name:`Surgeon`,icon:`⚕️`,desc:`Crew resilience: less storm & combat damage, cheaper port repairs`}},hu=Object.keys(mu),gu=[0,120,300,560,900],_u=`Beatrice Hale.Old Barnaby Rook.Mateo Cruz.Eleanor Vance.Silas Thorne.Margery Quill.Tobias Wren.Isabel Marlowe.Ezra Holloway.Constance Fairweather.Jonah Blackwood.Lucía Salazar.Ambrose Pike.Winifred Gale.Caspian Reed.Nell Harrow.Dorian Ashby.Rosalind Crane.Gideon Fletcher.Agnes Kettle.Rafael Montoya.Hester Lark.Cornelius Bligh.Mercy Tolliver.Elias Stormont.Clementine Rhys.Bartholomew Finch.Odette Laurent.Fergus McCready.Imogen Swift.Thaddeus Grey.Pilar Ortega.Augustin Brandt.Philippa Dunmore.Ned "Hardtack" Coyle.Sabine Moreau.Horatio Penhallow.Tamsin Locke.Josiah Whitlock.Delphine Corbeau.Malachi Stone.Greta Nyholm`.split(`.`),vu={low:{name:`Low`,pct:5,mult:.65,pop:12,vis:.2},normal:{name:`Normal`,pct:10,mult:1,pop:0,vis:0},high:{name:`High`,pct:18,mult:1.4,pop:-10,vis:-.15},heavy:{name:`Heavy`,pct:28,mult:1.85,pop:-24,vis:-.3}},yu=Object.keys(vu),bu={clear:{name:`Clear`,icon:`☀`,long:`Clear Trade Winds`},squall:{name:`Squall`,icon:`🌧`,long:`Passing Squall`},storm:{name:`Storm`,icon:`⛈`,long:`Tropical Storm`},fog:{name:`Fog`,icon:`🌫️`,long:`Fog Bank`}},xu=[`navy`,`company`,`pirate`,`indie`],Su=[`iron`,`timber`,`provisions`,`sailcloth`],Cu=1.3,wu=1.35,Tu={allied:{name:`Allied`,icon:`🤝`,css:`#4fc38a`},neutral:{name:`Neutral`,icon:`⚖️`,css:`#c9b27a`},war:{name:`At War`,icon:`⚔`,css:`#e05a4a`}},Eu=class e extends yi{constructor(){let t=e.SkyShader,n=new Ta({name:t.name,uniforms:Sa.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new la(1,1,1),n),this.isSky=!0}};Eu.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new L},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Du=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},V={renderer:null,scene:null,camera:null,q:ql.ultra,qName:`ultra`,calls:0,tris:0,maxCalls:0,hour:10.5,hourRate:1/60,day:1,dusk:0,night:0,t:0,sunDir:new L(0,1,0),lightDir:new L(0,1,0),sunCol:new z(1,1,1),skyCol:new z,horizonCol:new z,fogCol:new z(0xa9c6dc),fogDen:32e-5,wind:{ang:.9,str:1},rain:0,rainTarget:0,squallT:260,sea:1,shake:0,timeLock:!1,wxDriven:!1,wxWind:0,wxSea:0,fogMul:1,fogMix:0,wxDark:0,flash:0,storm:0};function Ou(e,t){let n=new Hl({canvas:e,antialias:!0,powerPreference:`high-performance`,stencil:!1});n.outputColorSpace=$e,n.toneMapping=4,n.toneMappingExposure=.92,n.info.autoReset=!1,V.renderer=n;let r=new Fn;V.scene=r,V.camera=new lo(58,1,.5,4200);let i=new Eu;i.scale.setScalar(3e3),i.frustumCulled=!1;let a=i.material.uniforms;a.turbidity.value=3.2,a.rayleigh.value=1.25,a.mieCoefficient.value=.004,a.mieDirectionalG.value=.86,i.material.fragmentShader=i.material.fragmentShader.replace(`gl_FragColor = vec4( texColor, 1.0 );`,`gl_FragColor = vec4( min( texColor * 0.82, vec3( 3.0 ) ), 1.0 );`),V.sky=i,r.add(i);let o=new $o(n),s=new Fn,c=i.clone();c.material=i.material.clone(),c.material.uniforms.sunPosition.value=new L(.4,.6,.3).normalize(),s.add(c),V.envMap=o.fromScene(s,.02).texture,o.dispose(),r.environment=V.envMap,r.environmentIntensity=.55;let l=[];for(let e=0;e<1500;e++){let e=Math.random()*Math.PI*2,t=Math.random()*.95+.04,n=Math.sqrt(1-t*t);l.push(Math.cos(e)*n*2200,t*2200,Math.sin(e)*n*2200)}let u=new kr;u.setAttribute(`position`,new _r(l,3)),V.stars=new na(u,new Zi({color:0xffffff,size:1.7,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),V.stars.frustumCulled=!1,V.stars.renderOrder=-2,r.add(V.stars);let d=document.createElement(`canvas`);d.width=d.height=128;let f=d.getContext(`2d`),p=f.createRadialGradient(64,64,10,64,64,64);p.addColorStop(0,`rgba(255,250,235,1)`),p.addColorStop(.42,`rgba(240,238,225,1)`),p.addColorStop(.5,`rgba(200,210,255,0.35)`),p.addColorStop(1,`rgba(160,180,255,0)`),f.fillStyle=p,f.fillRect(0,0,128,128),V.moon=new ei(new Br({map:new aa(d),transparent:!0,depthWrite:!1,fog:!1})),V.moon.scale.setScalar(160),V.moon.renderOrder=-1,r.add(V.moon),r.fog=new Pn(V.fogCol,V.fogDen),V.hemi=new Za(0xbcd8ff,2771546,.6),r.add(V.hemi);let m=new po(0xfff0d8,2.6);r.add(m),r.add(m.target),V.sun=m;let h=1400,g=new Float32Array(h*6);V.rainPos=g,V.rainN=h;for(let e=0;e<h;e++){let t=(Math.random()-.5)*160,n=Math.random()*70,r=(Math.random()-.5)*160;g.set([t,n,r,t+.25,n-2.2,r],e*6)}let _=new kr;return _.setAttribute(`position`,new mr(g,3)),V.rainMesh=new Xi(_,new Ri({color:0xc8d4df,transparent:!0,opacity:0,depthWrite:!1})),V.rainMesh.frustumCulled=!1,V.rainMesh.visible=!1,r.add(V.rainMesh),V.mist=new yi(new ga(2400,24,12),new Ta({side:1,transparent:!0,depthWrite:!1,fog:!1,uniforms:{uCol:{value:new z},uA:{value:0}},vertexShader:`varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uCol; uniform float uA; varying vec3 vD; void main(){ float a = uA * mix(1.0, 0.62, smoothstep(0.02, 0.7, vD.y)); gl_FragColor = vec4(uCol, a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),V.mist.frustumCulled=!1,V.mist.renderOrder=-1,V.mist.visible=!1,r.add(V.mist),ku(t||`ultra`),window.addEventListener(`resize`,Au),V}function ku(e){V.qName=ql[e]?e:`ultra`,V.q=ql[V.qName],V.camera.far=V.q.far,V.camera.updateProjectionMatrix(),Au(),V.onQuality&&V.onQuality()}function Au(){let e=window.innerWidth,t=window.innerHeight;V.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,V.q.maxPR)),V.renderer.setSize(e,t,!1),V.camera.aspect=e/t,V.camera.fov=e/t<1.6?64:56,V.camera.updateProjectionMatrix()}var ju=e=>new z(e),Mu={day:ju(0xb3cde0),dusk:ju(0xe2a982),night:ju(726566),rain:ju(7307148)},Nu={day:ju(5083094),dusk:ju(6975400),night:ju(661552),rain:ju(6517374)},Pu={day:ju(0xcfe4f2),dusk:ju(0xf0b183),night:ju(1254202),rain:ju(9083043)},Fu=ju(0xc3ccd3),Iu=ju(4082261),Lu=ju(0xe8eeff),Ru=new z;function zu(e,t,n,r,i){return e.copy(t.night).lerp(t.day,n),e.lerp(t.dusk,r),e.lerp(t.rain,i*.75),e}function Bu(e){V.hour=(e%24+24)%24,Vu(0)}function Vu(e){V.t+=e,V.timeLock||(V.hour=(V.hour+e*V.hourRate)%24),V.wxDriven||(V.squallT-=e,V.squallT<=0&&(V.rainTarget>0?(V.rainTarget=0,V.squallT=300+Math.random()*260):(V.rainTarget=1,V.squallT=70+Math.random()*60)),V.rain+=(V.rainTarget-V.rain)*Math.min(1,e*.08)),V.wind.ang+=Math.sin(V.t*.011)*e*.004,V.wind.str=.92+.1*Math.sin(V.t*.017)+V.rain*.15+V.wxWind,V.sea=1+V.rain*.45+V.wxSea;let t=(V.hour-6)/12*Math.PI,n=Math.sin(t),r=Math.cos(t);V.sunDir.set(-r*.82,n,.5).normalize();let i=Du(-.1,.22,n),a=(1-Du(.04,.42,Math.abs(n+.03)))*Du(-.25,0,n);V.day=i,V.dusk=a,V.night=1-Du(-.18,.05,n);let o=V.sky.material.uniforms;o.sunPosition.value.copy(V.sunDir),o.rayleigh.value=1.25+a*1.2-V.rain*.8,o.turbidity.value=3.2+V.rain*8+a*2+V.fogMix*6;let s=V.lightDir.set(r*.6,Math.max(.25,-n),-.4).normalize(),c=n<-.05,l=c?s:V.sunDir;if(V.sun.position.copy(l).multiplyScalar(500),V.sun.target.position.set(0,0,0),V.sun.intensity=(c?.32*V.night:2.3*i*(1-.55*V.rain))*(1-.4*V.wxDark)*(1-.35*V.fogMix),V.sun.color.copy(c?ju(0x9fb6ff):Ru.set(0xffe6c4).lerp(ju(0xff9a5a),a)),V.sunCol.copy(V.sun.color).multiplyScalar(c?.25:(.4+.6*i)*(1-.8*V.rain)),V.hemi.intensity=(.2+.4*i)*(1-.25*V.rain)*(1-.2*V.wxDark)+V.flash*2.2,V.hemi.color.set(0xbcd8ff).lerp(ju(3820672),V.night),V.renderer.toneMappingExposure=.92+V.night*.25,zu(V.fogCol,Mu,i,a,V.rain),zu(V.skyCol,Nu,i,a,V.rain),zu(V.horizonCol,Pu,i,a,V.rain),V.fogMix>.001&&V.fogCol.lerp(Ru.copy(Fu).multiplyScalar(.25+.75*i),Math.min(1,V.fogMix*.9)),V.wxDark>.001){let e=V.wxDark*.45;V.fogCol.lerp(Ru.copy(Iu).multiplyScalar(.3+.7*i),e),V.skyCol.lerp(Iu,e),V.horizonCol.lerp(Iu,e*.8)}V.flash>.001&&V.fogCol.lerp(Lu,Math.min(.7,V.flash*.6)),V.scene.fog.color.copy(V.fogCol),V.fogDen=34e-5*(1+2.8*V.rain)*(1+.5*V.night)*V.fogMul,V.scene.fog.density=V.fogDen;let u=Math.min(.94,V.fogMix*.92+V.wxDark*.62);V.mist.visible=u>.01,V.mist.material.uniforms.uA.value=u,V.mist.material.uniforms.uCol.value.copy(V.fogCol),V.scene.environmentIntensity=.1+.3*i,V.stars.material.opacity=V.night*(1-V.rain),V.moon.material.opacity=V.night*(1-V.rain*.8),V.sky.visible=!0,V.lanterns=Du(.25,.9,V.night+a*.5)}function Hu(e,t){let n=V.rain>.04;if(V.rainMesh.visible=n,!n)return;V.rainMesh.material.opacity=Math.min(.8,V.rain*(.45+.3*V.storm)),V.rainMesh.position.set(t.x,Math.max(0,t.y-30),t.z);let r=V.rainPos,i=(38+34*V.storm)*e;for(let e=0;e<V.rainN;e++){let t=e*6;if(r[t+1]-=i,r[t+4]-=i,r[t+4]<0){let e=60+Math.random()*10;r[t+1]=e,r[t+4]=e-2.2}}V.rainMesh.geometry.attributes.position.needsUpdate=!0}function Uu(e){V.sky.position.copy(V.camera.position),V.stars.position.copy(V.camera.position),V.mist.position.copy(V.camera.position);let t=V.lightDir;V.moon.position.copy(V.camera.position).addScaledVector(t,2e3),V.renderer.info.reset(),V.renderer.render(V.scene,V.camera),V.calls=V.renderer.info.render.calls,V.tris=V.renderer.info.render.triangles,V.calls>V.maxCalls&&(V.maxCalls=V.calls)}var Wu=[[.55,.72,96],[1.25,.46,57],[-.35,.3,33],[2.1,.17,19]].map(([e,t,n])=>{let r=2*Math.PI/n;return{dx:Math.cos(e),dz:Math.sin(e),A:t,k:r,w:Math.sqrt(9.81*r)}}),Gu={mesh:null,mat:null,depth:null,depthRes:0,wakes:[],rogue:{active:!1,dx:0,dz:1,s:0,lat:0,amp:0,halfWidth:220,crestLen:50,steep:.55}},Ku={front:13,troughAt:28,troughW:16,troughD:.35};function qu(e){let t=Gu.rogue;!e||!e.active?(t.active=!1,t.amp=0):(t.active=!0,t.dx=e.dx,t.dz=e.dz,t.s=e.s,t.lat=e.lat||0,t.amp=e.amp||0,t.halfWidth=e.halfWidth||220,t.crestLen=e.crestLen||50,t.steep=e.steep==null?.55:e.steep)}function Ju(e,t){let n=e/(e>0?Ku.front:t),r=(e-Ku.troughAt)/Ku.troughW;return Math.exp(-n*n)-Ku.troughD*Math.exp(-r*r)}function Yu(e,t,n){let r=Gu.rogue;if(!r.active||r.amp<.02)return 0;let i=e*r.dx+t*r.dz-r.s;if(i<-220||i>150)return 0;let a=-e*r.dz+t*r.dx-r.lat,o=a/r.halfWidth,s=o*o,c=Math.exp(-s*s);if(c<.002)return 0;let l=r.amp*(1-.9*Qu(.4,.9,n))*c*(1+.12*Math.sin(a*.031+1.3)+.06*Math.sin(a*.083+4)),u=i;for(let e=0;e<3;e++)u=i-r.steep*l*Ju(u,r.crestLen);return l*Ju(u,r.crestLen)}function Xu(e,t){let n=Gu.depth;if(!n)return 0;let r=Gu.depthRes,i=(e+Ul.half)/Ul.size*r-.5,a=(t+Ul.half)/Ul.size*r-.5,o=Math.max(0,Math.min(r-2,Math.floor(i))),s=Math.max(0,Math.min(r-2,Math.floor(a))),c=Math.min(1,Math.max(0,i-o)),l=Math.min(1,Math.max(0,a-s)),u=n[s*r+o],d=n[s*r+o+1],f=n[(s+1)*r+o],p=n[(s+1)*r+o+1];return((u*(1-c)+d*c)*(1-l)+(f*(1-c)+p*c)*l)/255}function Zu(e,t,n=V.t){let r=Xu(e,t),i=V.sea*(1-.75*Qu(.5,.95,r)),a=0;for(let r=0;r<Wu.length;r++){let i=Wu[r];a+=i.A*Math.sin(i.k*(i.dx*e+i.dz*t)-i.w*n+r*1.7)}return a*i+Yu(e,t,r)}function Qu(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function $u(e,t,n){let r=V.q.nearStep||4,i=r*.4,a=[],o=i;for(;o<240;)a.push(o),o+=i+(r-i)*Math.min(1,o/60);let s=a.length,c=Math.max(20,e-s),l=a[s-1];for(let e=1;e<=c;e++)a.push(l+(n-l)*(e/c)**2);let u=[0,0,0],d=[],f=a.length;for(let e=0;e<f;e++){let n=a[e];for(let e=0;e<t;e++){let r=e/t*Math.PI*2;u.push(Math.cos(r)*n,0,Math.sin(r)*n)}}for(let e=0;e<t;e++)d.push(0,1+(e+1)%t,1+e);for(let e=1;e<f;e++){let n=1+(e-1)*t,r=1+e*t;for(let e=0;e<t;e++){let i=(e+1)%t;d.push(n+e,n+i,r+e,n+i,r+i,r+e)}}let p=new kr;return p.setAttribute(`position`,new _r(u,3)),p.setIndex(d),p}var ed=String.raw`
uniform float uTime, uSea; uniform sampler2D uDepth; uniform vec4 uW[4]; uniform vec4 uRogue; uniform vec4 uRogueB;
varying vec3 vW; varying vec3 vN; varying float vSh; varying float vCrest; varying float vRogue; varying float vRogueFoam;
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec2 uvD = (wp.xz + 10000.0) / 20000.0;
  float sh = texture2D(uDepth, uvD).r;
  float att = uSea * (1.0 - 0.75 * smoothstep(0.5, 0.95, sh));
  float dist = length(wp.xz - cameraPosition.xz);
  float fade = 1.0 - smoothstep(1400.0, 3800.0, dist);
  vec3 P = wp.xyz; vec3 N = vec3(0.0, 1.0, 0.0); float crest = 0.0;
  for (int i = 0; i < 4; i++) {
    vec2 d = uW[i].xy; float A = uW[i].z * att * mix(1.0, fade, float(i) / 3.0); float k = uW[i].w; float w = sqrt(9.81 * k);
    float f = k * dot(d, wp.xz) - w * uTime + float(i) * 1.7;
    float s = sin(f), c = cos(f);
    P.y += A * s; P.xz += d * (0.13 * min(att, 1.2) / k) * c * mix(1.0, fade, 0.5);
    N.xz -= d * A * k * c; crest += A * s;
  }
  float rg = 0.0, rf = 0.0;
  if (uRogue.w > 0.02) { // rogue swell: uRogue = (dir.xy, crest distance s, amp), uRogueB = (lateral centre, half width, back-slope length, steepness)
    vec2 rd = uRogue.xy; vec2 rp = vec2(-rd.y, rd.x);
    float u = dot(wp.xz, rd) - uRogue.z; float v = dot(wp.xz, rp) - uRogueB.x;
    float q = v / uRogueB.y; float q2 = q * q; float latE = exp(-q2 * q2);
    if (latE > 0.002 && u > -220.0 && u < 150.0) {
      float w = u > 0.0 ? 13.0 : uRogueB.z; float g = u / w; float e = exp(-g * g);
      float tg = (u - 28.0) / 16.0; float te = exp(-tg * tg);
      float h = e - 0.35 * te; float dh = -2.0 * g / w * e + 0.35 * te * 2.0 * tg / 16.0;
      float md = 1.0 + 0.12 * sin(v * 0.031 + 1.3) + 0.06 * sin(v * 0.083 + 4.0);
      float ra = uRogue.w * (1.0 - 0.9 * smoothstep(0.4, 0.9, sh));
      float A = ra * latE * md;
      float H = A * h; float st = uRogueB.w;
      P.y += H; P.xz += rd * (st * H);
      float sl = A * dh / max(0.25, 1.0 + st * A * dh); // slope seen through the forward pinch
      float dv = ra * h * md * latE * (-4.0 * q2 * q / uRogueB.y);
      N.xz -= rd * sl + rp * dv;
      float gr = clamp(uRogue.w / 8.0, 0.0, 1.0);
      rg = h * latE * gr * (1.0 - 0.9 * smoothstep(0.4, 0.9, sh));
      rf = latE * gr * (smoothstep(0.5, 0.9, h) + (u < 0.0 ? 0.5 * exp(-pow((u + 24.0) / 28.0, 2.0)) : 0.0));
    }
  }
  vN = normalize(N); vW = P; vSh = sh; vCrest = crest / (uSea * 1.65) + rg * 1.1; vRogue = rg; vRogueFoam = rf;
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
}`,td=String.raw`
uniform vec3 uSunDir, uSunCol, uSkyCol, uHorizon, uDeep, uMid, uShallow, uFogCol; uniform float uFogDen, uTime, uDay;
uniform vec4 uWake[10]; uniform vec2 uWakeB[10];
varying vec3 vW; varying vec3 vN; varying float vSh; varying float vCrest; varying float vRogue; varying float vRogueFoam;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y); }
void main(){
  vec3 V = normalize(cameraPosition - vW);
  vec2 q = vW.xz; float t = uTime; float dist = length(cameraPosition - vW);
  vec3 n = vN;
  vec2 dn = vec2(0.07 * sin(q.x * 0.9 + t * 1.7 + sin(q.y * 0.6)) + 0.045 * sin(q.y * 1.7 - t * 2.1 + q.x * 0.3) + 0.03 * sin(q.x * 3.1 - t * 3.0 + q.y * 1.3),
                 0.07 * sin(q.y * 0.8 - t * 1.5 + sin(q.x * 0.7)) + 0.045 * sin(q.x * 1.9 + t * 2.3 - q.y * 0.4) + 0.03 * sin(q.y * 2.9 + t * 2.7 - q.x * 1.1));
  n.xz += dn * 0.75 * (1.0 - smoothstep(60.0, 700.0, dist));
  n = normalize(n);
  float ndv = max(dot(n, V), 0.0);
  float fres = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);
  float sh = vSh;
  vec3 col = mix(uDeep, uMid, clamp(vCrest * 0.45 + 0.35, 0.0, 1.0) * 0.7);
  col = mix(col, uShallow, smoothstep(0.32, 0.88, sh));
  col *= (max(dot(n, uSunDir), 0.0) * 0.45 + 0.55) * (0.22 + 0.78 * uDay);
  col += uShallow * 0.22 * max(vCrest, 0.0) * (dot(V, -uSunDir) * 0.5 + 0.5) * uDay;
  if (vRogue != 0.0) { // rogue swell: backlit translucent turquoise face, dark hole in the sea ahead of it
    col += uShallow * 0.6 * smoothstep(0.2, 0.9, vRogue) * (0.35 + 0.65 * (dot(V, -uSunDir) * 0.5 + 0.5)) * (0.3 + 0.7 * uDay);
    col *= 1.0 + 1.15 * min(vRogue, 0.0);
  }
  vec3 R = reflect(-V, n); R.y = abs(R.y);
  vec3 sky = mix(uHorizon, uSkyCol, clamp(R.y * 1.8, 0.0, 1.0));
  col = mix(col, sky, fres * 0.62);
  float rs = max(dot(R, uSunDir), 0.0);
  col += uSunCol * (pow(rs, 900.0) * 3.2 + pow(rs, 90.0) * 0.22);
  float fn = noise(q * 0.32 + vec2(t * 0.3, -t * 0.2)) * 0.6 + noise(q * 1.15 - t * 0.5) * 0.4;
  float foam = smoothstep(0.86, 0.975, sh) * smoothstep(0.3, 0.68, fn + 0.25 * sin(sh * 70.0 - t * 1.6));
  foam += smoothstep(0.9, 1.25, vCrest) * smoothstep(0.55, 0.9, fn) * 0.35;
  if (vRogueFoam > 0.01) { // broken, frothy whitecaps on the curling crest, upper face and the trailing streaks
    float fr = noise(q * 0.85 + vec2(t * 0.7, t * 0.35)) * 0.5 + noise(q * 2.4 - vec2(t * 1.3, 0.0)) * 0.3 + noise(q * 6.5 + t * 0.9) * 0.2;
    foam += smoothstep(0.28, 0.72, fr + vRogueFoam * 0.75 - 0.32) * clamp(vRogueFoam * 1.25, 0.0, 1.0) * 0.95;
  }
  for (int i = 0; i < 10; i++) {
    vec4 w = uWake[i]; if (w.w < 0.5) continue;
    vec2 rel = q - w.xy; float s = sin(w.z), c = cos(w.z);
    float fw = rel.x * s + rel.y * c; float lat = rel.x * c - rel.y * s;
    float hb = uWakeB[i].x, L = uWakeB[i].y; float behind = -fw - L * 0.5;
    if (fw > L * 0.62 || behind > 280.0) continue;
    float spd = clamp(w.w / 26.0, 0.0, 1.2); float b = max(behind, 0.0);
    float spread = hb * 0.8 + b * 0.3;
    float edge = 1.0 - smoothstep(0.0, 2.5 + b * 0.05, abs(abs(lat) - spread));
    float center = (1.0 - smoothstep(0.0, hb * 0.9 + b * 0.05, abs(lat))) * (1.0 - smoothstep(0.0, 110.0, b));
    float hull = (abs(fw) < L * 0.55) ? (1.0 - smoothstep(hb * 0.85, hb * 1.5 + 1.2, abs(lat))) * (0.45 + 0.55 * smoothstep(0.0, L * 0.5, fw)) : 0.0;
    float fade = 1.0 - smoothstep(20.0, 280.0, b);
    foam += spd * (edge * fade * 0.42 + center * 0.4 + hull * 0.7) * smoothstep(0.3, 0.75, fn + 0.12);
  }
  foam = clamp(foam, 0.0, 1.0);
  col = mix(col, vec3(0.93, 0.96, 0.98) * (0.25 + 0.75 * uDay), foam * 0.88);
  float f = 1.0 - exp(-pow(uFogDen * dist, 2.0));
  col = mix(col, uFogCol, f);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function nd(e,t,n){Gu.depth=t,Gu.depthRes=n;let r=new Si(t,n,n,se,b);r.magFilter=_,r.minFilter=_,r.wrapS=r.wrapT=f,r.needsUpdate=!0;let i=[],a=[];for(let e=0;e<10;e++)i.push(new Kt),a.push(new I);Gu.mat=new Ta({vertexShader:ed,fragmentShader:td,uniforms:{uTime:{value:0},uSea:{value:1},uDepth:{value:r},uW:{value:Wu.map(e=>new Kt(e.dx,e.dz,e.A,e.k))},uSunDir:{value:V.sunDir},uSunCol:{value:V.sunCol},uSkyCol:{value:V.skyCol},uHorizon:{value:V.horizonCol},uFogCol:{value:V.fogCol},uFogDen:{value:V.fogDen},uDay:{value:1},uDeep:{value:new z(275550)},uMid:{value:new z(681096)},uShallow:{value:new z(3130560)},uWake:{value:i},uWakeB:{value:a},uRogue:{value:new Kt(0,1,0,0)},uRogueB:{value:new Kt(0,220,50,.55)}}}),Gu.wakes=i,Gu.wakeB=a,rd(e),V.onQuality=()=>rd(e)}function rd(e){Gu.mesh&&(e.remove(Gu.mesh),Gu.mesh.geometry.dispose()),Gu.mesh=new yi($u(V.q.rings,V.q.segs,V.q.far*1.02),Gu.mat),Gu.mesh.frustumCulled=!1,Gu.mesh.renderOrder=-1,e.add(Gu.mesh)}function id(e){Gu.mesh.position.set(e.position.x,0,e.position.z);let t=Gu.mat.uniforms;t.uTime.value=V.t,t.uSea.value=V.sea,t.uFogDen.value=V.fogDen,t.uDay.value=.12+.88*V.day;let n=Gu.rogue;t.uRogue.value.set(n.dx,n.dz,n.s,n.active?n.amp:0),t.uRogueB.value.set(n.lat,n.halfWidth,n.crestLen,n.steep)}var ad=new Zt,od=new Ot,sd=new cn,cd=new L,ld=new L,ud=class{constructor(e=[]){this.pos=[],this.nor=[],this.col=[],this.uv=[],this.extra={};for(let t of e)this.extra[t]=[]}add(e,t,n={}){let r=e.index?e.toNonIndexed():e;sd.set(n.rx||0,n.ry||0,n.rz||0,n.order||`XYZ`),od.setFromEuler(sd),ld.set(n.sx??n.s??1,n.sy??n.s??1,n.sz??n.s??1),cd.set(n.x||0,n.y||0,n.z||0),ad.compose(cd,od,ld),n.m&&ad.premultiply(n.m),r.applyMatrix4(ad);let i=r.attributes.position.array,a=r.attributes.normal?r.attributes.normal.array:null,o=r.attributes.uv?r.attributes.uv.array:null,s=new z(t),c=i.length/3,l=n.vc&&r.attributes.color?r.attributes.color.array:null;for(let e=0;e<c;e++){this.pos.push(i[e*3],i[e*3+1],i[e*3+2]),a?this.nor.push(a[e*3],a[e*3+1],a[e*3+2]):this.nor.push(0,1,0);let t=n.jitter?1+(Math.random()-.5)*n.jitter:1;l?this.col.push(l[e*3],l[e*3+1],l[e*3+2]):this.col.push(s.r*t,s.g*t,s.b*t),o?this.uv.push(o[e*2],o[e*2+1]):this.uv.push(0,0);for(let t in this.extra){let r=n.attrs&&n.attrs[t];this.extra[t].push(typeof r==`function`?r(i[e*3],i[e*3+1],i[e*3+2],o?o[e*2]:0,o?o[e*2+1]:0):r||0)}}return r.dispose(),this}tris(e,t,n={}){let r=new kr;return r.setAttribute(`position`,new _r(e.flat(),3)),r.computeVertexNormals(),n.uvs&&r.setAttribute(`uv`,new _r(n.uvs.flat(),2)),this.add(r,t,n)}build(){let e=new kr;e.setAttribute(`position`,new _r(this.pos,3)),e.setAttribute(`normal`,new _r(this.nor,3)),e.setAttribute(`color`,new _r(this.col,3)),e.setAttribute(`uv`,new _r(this.uv,2));for(let t in this.extra)e.setAttribute(t,new _r(this.extra[t],1));return e.computeBoundingSphere(),e}},H=(e,t,n)=>new la(e,t,n),dd=(e,t,n,r=10,i=!1)=>new ua(e,t,n,r,1,i),fd=(e,t,n=8)=>new da(e,t,n),pd=(e,t=8,n=6)=>new ga(e,t,n),md=(e,t=0)=>new pa(e,t),hd={value:0};function gd(e){let t=new Da(e);return t.onBeforeCompile=e=>{e.uniforms.uGlow=hd,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aGlow; varying float vGlow;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGlow = aGlow;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uGlow; varying float vGlow;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1.0, 0.68, 0.32) * vGlow * uGlow * 2.6;`)},t}var _d={aGlow:1};function vd(e,t,n,r,i,a,o=0,s=0){let c=[-t/2+o,i,-r/2+s],l=[t/2+o,i,-r/2+s],u=[t/2+o,i,r/2+s],d=[-t/2+o,i,r/2+s],f=[-t/2+o,i+n,s],p=[t/2+o,i+n,s];e.tris([c,p,l,c,f,p,d,u,p,d,p,f,c,d,f,l,p,u],a)}function yd(e,t,n,r,i,a=1.1){for(let o=0;o<i;o++){let s=-t/2+(o+.5)*t/i;e.add(H(.9,a,.12),2759696,{x:s,y:r,z:n/2+.03,attrs:_d}),e.add(H(.9,a,.12),2759696,{x:s,y:r,z:-n/2-.03,attrs:_d})}}var bd=9406070,xd=(e,t,n,r=0,i=0,a=4.6)=>e.add(H(t,a,n),bd,{x:r,y:.14-a/2,z:i}),Sd=(e,t,n,r=5)=>e.add(dd(t,n,r,14),bd,{y:.1-r/2}),Cd={};Cd.house=()=>{let e=new ud([`aGlow`]);return xd(e,7.9,6.9),e.add(H(7,4.6,6),0xf1e6d0,{y:2.3}),vd(e,7.6,2.6,6.6,4.6,0xb4532f),e.add(H(1.2,2.1,.1),4861466,{y:1.05,z:3.03}),yd(e,7,6,2.9,2),e.add(H(.8,1.6,.8),0x9a8a78,{x:2.2,y:6.6}),e},Cd.house2=()=>{let e=new ud([`aGlow`]);return xd(e,8.6,7.6),e.add(H(8,8,7),0xe9cf9f,{y:4}),e.add(H(8.2,.3,7.2),9071176,{y:4.1}),vd(e,8.8,3.2,7.8,8,9321257),yd(e,8,7,2.6,3),yd(e,8,7,6,3),e.add(H(1.4,2.3,.1),4861466,{y:1.15,z:3.53}),e},Cd.hut=()=>{let e=new ud([`aGlow`]);xd(e,4.8,4.4,0,0,3.6),e.add(H(4.4,2.8,4),0xb08a5c,{y:1.4}),e.add(fd(3.8,2.6,4),0xcfb06e,{y:4.1,ry:Math.PI/4}),e.add(H(.9,1.6,.1),3810324,{y:.8,z:2.03,attrs:_d});for(let[t,n]of[[-2.2,-2],[2.2,-2],[-2.2,2],[2.2,2]])e.add(dd(.15,.15,3,5),5914664,{x:t,y:1.2,z:n});return e},Cd.warehouse=()=>{let e=new ud([`aGlow`]);xd(e,17.4,15.4,0,1.6),e.add(H(16,7.5,10),0xa88d68,{y:3.75}),vd(e,16.8,3.2,10.8,7.5,6245179),e.add(H(4,5,.12),4928288,{y:2.5,z:5.03}),e.add(H(4,5,.12),4928288,{x:-5.5,y:2.5,z:5.03}),yd(e,16,10,6,4,.8);for(let t=0;t<6;t++)e.add(H(1.1,1.1,1.1),9071168,{x:5+t%3*1.2,y:.55+Math.floor(t/3)*1.1,z:6.2});return e},Cd.tavern=()=>{let e=new ud([`aGlow`]);return xd(e,13.4,10.4),e.add(H(12,7,9),0xe0b986,{y:3.5}),vd(e,12.8,3.6,9.8,7,8007202),e.add(H(1.2,4,1.2),9075306,{x:-4,y:9.5}),yd(e,12,9,2.4,4,1.4),yd(e,12,9,5.4,4),e.add(H(.2,1.4,2),6961688,{x:6.3,y:4.6,z:3.5}),e.add(H(2,2.4,.1),3810324,{y:1.2,z:4.53,attrs:_d}),e},Cd.hall=()=>{let e=new ud([`aGlow`]);xd(e,19.4,15.4,0,.9),e.add(H(18,10,12),0xeee5d2,{y:5}),vd(e,18.8,4,12.8,10,5925498),e.add(H(5,22,5),0xeee5d2,{y:11,z:3}),e.add(fd(4,8,4),4872810,{y:26,z:3,ry:Math.PI/4});for(let t=0;t<5;t++)e.add(dd(.5,.5,8,8),0xf4efe4,{x:-6+t*3,y:4,z:6.6});return yd(e,18,12,6,5,2.2),e.add(H(1.6,1.6,.1),2759696,{y:17,z:5.6,attrs:_d}),e},Cd.palm=()=>{let e=new ud([`aGlow`]),t=0,n=0;for(let r=0;r<6;r++){let i=t+.28*r*.5;e.add(dd(.26-r*.02,.32-r*.02,1.9,6),r%2?8019002:7032624,{x:(t+i)/2,y:n+.95,rz:-.12*r*.6}),t=i,n+=1.85}for(let r=0;r<8;r++){let i=r/8*Math.PI*2+.2,a=Math.cos(i),o=Math.sin(i),s=r%2?4164142:5939770;e.add(H(.95,.08,3.6),s,{x:t+a*1.6,y:n+.25,z:o*1.6,ry:-i+Math.PI/2,rx:0,rz:0,order:`YXZ`,m:null}),e.add(H(.75,.08,3),s,{x:t+a*4.2,y:n-.9,z:o*4.2,ry:-i+Math.PI/2})}return e.add(pd(.55,6,4),4864544,{x:t,y:n-.3}),e},Cd.tree=()=>{let e=new ud([`aGlow`]);return e.add(dd(.35,.55,6,6),5914664,{y:3}),e.add(md(3.4,1),3894058,{y:7.2,jitter:.15}),e.add(md(2.6,1),4881970,{x:1.8,y:8.6,z:.6,jitter:.15}),e.add(md(2.4,1),3499048,{x:-1.6,y:8.2,z:-.9,jitter:.15}),e},Cd.rock=()=>{let e=new ud([`aGlow`]);return e.add(md(3,0),9077624,{y:.8,sy:.7}),e.add(md(1.8,0),8025194,{x:2.4,y:.4,z:1,sy:.7}),e},Cd.pier=()=>{let e=new ud([`aGlow`]);e.add(H(5,.5,40),9399882,{y:1.8,z:20});for(let t=0;t<8;t++)for(let n of[-2.3,2.3])e.add(dd(.24,.3,18,6),4863526,{x:n,y:-7.2,z:1.5+t*5.2});e.add(H(5.4,.3,.3),7164470,{y:2.15,z:40});for(let t=0;t<3;t++)e.add(H(1,1,1),9071168,{x:1.5,y:2.55,z:9+t*10});return e.add(dd(.1,.1,3,4),2763306,{x:-2.2,y:3.5,z:39}),e.add(H(.5,.6,.5),0xffd080,{x:-2.2,y:5.1,z:39,attrs:_d}),e.add(H(5.4,.3,.3),7164470,{y:2.15,z:.3}),e},Cd.crane=()=>{let e=new ud([`aGlow`]);return xd(e,3.8,3.8,0,0,4),e.add(H(3,1,3),8024166,{y:.5}),e.add(H(.8,12,.8),6965804,{y:6.5}),e.add(H(.6,.6,12),6965804,{y:12,z:4.5,rx:-.25}),e.add(dd(.05,.05,6,3),2236962,{y:10,z:9.8}),e.add(H(1.5,1.2,1.5),9071168,{y:6.8,z:9.8}),e},Cd.slipway=()=>{let e=new ud([`aGlow`]);e.add(H(12,.6,34),8019004,{y:.2,z:10,rx:.06});for(let t=0;t<9;t++){let n=2+t*3,r=3.8*Math.sin(Math.PI*(.15+.7*t/8))+.8;e.add(H(.4,.4,.4),5914664,{y:1.5,z:n});for(let t of[-1,1])e.add(H(.35,5.5,.35),0xa07a50,{x:t*r,y:3.2,z:n,rz:t*.25})}e.add(H(.5,.5,26),0xa07a50,{y:1.4,z:13});for(let t of[-4,4,12,20,27]){let n=.2-(t-10)*.06-.3;for(let r of[-1,1])e.add(dd(.34,.4,n- -13,6),4863526,{x:r*5.6,y:(n+-13)/2,z:t})}for(let t of[-1,1])for(let n=0;n<4;n++)e.add(H(.3,9,.3),5914664,{x:t*6.5,y:4.5,z:2+n*8});for(let t of[-1,1])e.add(H(.3,.3,26),5914664,{x:t*6.5,y:8.6,z:13});return e},Cd.tower=()=>{let e=new ud([`aGlow`]);Sd(e,7.2,7.5,6),e.add(dd(6.2,7,12,14),0xa29a88,{y:6}),e.add(dd(6.8,6.8,1,14),9406070,{y:12.4});for(let t=0;t<10;t++){let n=t/10*Math.PI*2;e.add(H(1.6,1.6,1),0x9b9282,{x:Math.cos(n)*6.3,y:13.6,z:Math.sin(n)*6.3,ry:-n})}for(let t=0;t<3;t++){let n=(t-1)*.7;e.add(dd(.38,.48,4.2,8),1907999,{x:Math.sin(n)*6.4,y:13.4,z:Math.cos(n)*6.4,rx:Math.PI/2,ry:n,order:`YXZ`})}return e.add(H(1.4,1.8,.2),1708552,{y:7,z:6.85,attrs:_d}),e},Cd.rubble=()=>{let e=new ud([`aGlow`]);Sd(e,7.2,7.5,6),e.add(dd(5.4,7,4,10),7169627,{y:2});for(let t=0;t<9;t++){let n=t*.7;e.add(H(2+t%3,1.4,1.6),5985612,{x:Math.cos(n)*(5+t%4),y:.6+t%2,z:Math.sin(n)*(5+t%4),ry:n*2,rx:.3})}return e.add(H(6,4,2),7169627,{x:2,y:5,z:-3,rz:.4}),e},Cd.wall=()=>{let e=new ud([`aGlow`]);xd(e,26.4,5,0,0,4.4),e.add(H(26,7,4),0xa69e8b,{y:3.5}),e.add(H(26,1.2,4.6),9669240,{y:.6});for(let t=0;t<9;t++)e.add(H(1.6,1.4,1.2),0x9b9282,{x:-12+t*3,y:7.7,z:1.4});return e},Cd.windmill=()=>{let e=new ud([`aGlow`]);Sd(e,3.7,3.9),e.add(dd(2.4,3.4,10,10),0xf1ead8,{y:5}),e.add(fd(3,3.2,10),6965804,{y:11.6});for(let t=0;t<4;t++){let n=t*Math.PI/2+.4;e.add(H(1.6,7.2,.15),0xd9cdb0,{x:Math.sin(n)*3.8,y:10.5+Math.cos(n)*3.8,z:3.2,rz:-n})}return e.add(H(1,1.4,.1),2759696,{y:3,z:3.05,attrs:_d}),e},Cd.stall=()=>{let e=new ud([`aGlow`]);e.add(H(3.4,1,2.2),9071168,{y:.5});for(let[t,n]of[[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])e.add(dd(.08,.08,5.3,4),5914664,{x:t,y:.15,z:n});for(let t=0;t<4;t++)e.add(H(.9,.12,2.8),t%2?0xf1ead8:0xc0392b,{x:-1.35+t*.9,y:2.85,z:0,rx:.15});return e.add(pd(.35,6,4),0xe0a030,{x:-.6,y:1.2}),e.add(pd(.35,6,4),0x9ac040,{x:.5,y:1.2}),e},Cd.lighthouse=()=>{let e=new ud([`aGlow`]);Sd(e,3.7,3.9,5);for(let t=0;t<6;t++)e.add(dd(2.6-t*.18,2.8-t*.18,4,12),t%2?0xc23b2b:0xf4efe4,{y:2+t*4});return e.add(dd(2,2,2.4,10),0xffe9a8,{y:25.2,attrs:_d}),e.add(fd(2.4,2.4,10),2763306,{y:27.6}),e.add(dd(3.6,3.8,1.5,10),0xd8d0c0,{y:.6}),e},Cd.pole=()=>{let e=new ud([`aGlow`]);return e.add(dd(.18,.22,16,6),0xe8e0cc,{y:8}),e.add(pd(.4,6,4),0xd9b24c,{y:16.2}),e},Cd.banner=()=>{let e=new ud([`aGlow`]);return e.add(H(.12,3.4,5.6),0xffffff,{y:14,z:2.9}),e.add(H(.14,1,5.6),0xdddddd,{y:14,z:2.9}),e},Cd.boat=()=>{let e=new ud([`aGlow`]);return e.add(H(1.6,.8,5),7162410,{y:.4}),e.add(fd(.8,1.6,4),7162410,{y:.4,z:3.2,rx:Math.PI/2,ry:Math.PI/4,order:`XYZ`}),e.add(dd(.06,.06,4,4),4861984,{y:2.6}),e};var wd=0xffb347;function Td(e,t,n,r,i,a=1.5){for(let o=0;o<i;o++){let s=-t/2+(o+.5)*t/i;e.add(H(1.1,a,.14),wd,{x:s,y:r,z:n/2+.04,attrs:_d}),e.add(H(1.1,a,.14),wd,{x:s,y:r,z:-n/2-.04,attrs:_d})}}Cd.den=()=>{let e=new ud([`aGlow`]);xd(e,14.2,11.2,0,0,4.8),xd(e,13.2,3.4,0,6.8,3.6),e.add(H(13,7.4,10),9058852,{y:3.7}),e.add(H(13.4,.5,10.4),4859924,{y:7.5}),vd(e,13.8,3.4,10.8,7.6,3087634),Td(e,13,10,2.4,4),Td(e,13,10,5.5,4,1.2),e.add(H(2.4,3,.12),wd,{y:1.5,z:5.05,attrs:_d}),e.add(H(5.4,1.2,.2),2758154,{y:6.4,z:5.2}),e.add(H(4.8,.7,.12),0xffd27a,{y:6.4,z:5.32,attrs:_d}),e.add(H(13,.3,2.6),5913120,{y:3.6,z:6.3});for(let t of[-6,-2,2,6])e.add(dd(.18,.18,7,5),3810324,{x:t,y:.1,z:7.4});for(let t of[-4.5,4.5])e.add(dd(.06,.06,.8,4),2236962,{x:t,y:3.1,z:7.4}),e.add(pd(.45,6,4),wd,{x:t,y:2.6,z:7.4,attrs:_d});return e},Cd.den2=()=>{let e=new ud([`aGlow`]);xd(e,19,16,0,1.2,4.8),e.add(H(18,9,12),0xe8d6b0,{y:4.5}),e.add(H(18.6,.8,12.6),0xc9a24a,{y:9.2}),Td(e,18,12,2.6,6,2),Td(e,18,12,6.6,6,1.6),e.add(dd(4.2,4.6,3,12),0xe8d6b0,{y:11}),e.add(pd(4.2,12,6),0xd9b24c,{y:12.4,sy:.75}),e.add(dd(.2,.2,2.4,5),0xd9b24c,{y:16.6}),e.add(pd(.5,6,4),wd,{y:18,attrs:_d});for(let t=0;t<6;t++)e.add(dd(.45,.45,12.6,8),0xf4efe4,{x:-7.5+t*3,y:2.3,z:6.8});e.add(H(18.6,.8,2.4),0xc9a24a,{y:8.9,z:7.2}),e.add(H(3,4,.14),wd,{y:2,z:6.05,attrs:_d}),e.add(H(7,1.4,.2),2758154,{y:10.4,z:6.4}),e.add(H(6.4,.9,.12),0xffd27a,{y:10.4,z:6.52,attrs:_d});for(let t of[-9.5,9.5])e.add(dd(.1,.1,4,4),2236962,{x:t,y:2,z:8.6}),e.add(pd(.55,6,4),wd,{x:t,y:4.3,z:8.6,attrs:_d});return e};var Ed=Object.keys(Cd),Dd={house:1400,house2:700,hut:400,warehouse:260,tavern:60,hall:30,palm:3200,tree:4200,rock:900,pier:260,crane:120,slipway:50,tower:200,rubble:120,wall:220,windmill:60,stall:400,lighthouse:60,pole:80,banner:80,boat:400,den:40,den2:40};function Od(){let e={};for(let t of Ed)e[t]=Cd[t]().build();return e}var U={islands:[],ports:[],portById:{},grid:new Map,cell:2e3,props:{},near:``,dirty:!0,lampPts:null,nearIslands:[]};function kd(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Ad=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},jd=e=>{for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e},Md=jd,Nd={1:210,2:290,3:380,4:470,5:580};function Pd(e,t){return e.r*(1+.15*Math.sin(t*3+e.s[0])+.08*Math.sin(t*5+e.s[1])+.045*Math.sin(t*9+e.s[2]))}function Fd(e,t,n){let r=t-e.x,i=n-e.z,a=Math.hypot(r,i);if(a>e.r*1.75)return-55;let o=Math.atan2(i,r),s=1-a/Pd(e,o);if(s<0)return-55*(1-Math.exp(s*5.5));let c=Math.abs(jd(o-e.ha)),l=e.kind===`scenic`?1:1-.78*(1-Ad(.3,1.05,c))*(1-Ad(.35,.7,s)),u=Math.min(1,s/.06)*2,d=e.h*Ad(.04,.92,s)**1.15*(.78+.22*Math.sin(o*2+e.s[3]))*l,f=(5*Math.sin(t*.031+e.s[4])*Math.sin(n*.027+e.s[5])+2.5*Math.sin(t*.083+n*.06))*Ad(.08,.4,s)*(.4+.6*l);return u+d+f}function Id(e,t){return e*100+t}function Ld(e,t){let n=U.grid.get(Id(Math.floor(e/U.cell),Math.floor(t/U.cell)));if(!n)return-55;let r=-55;for(let i of n){let n=Fd(i,e,t);n>r&&(r=n)}return r}function Rd(e,t){let n=U.grid.get(Id(Math.floor(e/U.cell),Math.floor(t/U.cell)));if(!n)return null;let r=null,i=1e9;for(let a of n){let n=Math.hypot(e-a.x,t-a.z)-a.r;n<i&&(i=n,r=a)}return r}function zd(e,t){let n=null,r=1e9;for(let i of nu){let a=Math.hypot(e-i.x,t-i.z)/i.r;a<r&&(r=a,n=i)}return r<1.05?n:null}function Bd(){let e=kd(20261212);for(let t of ru){let[n,r,i,a,o,s,c,l]=t,u=i===`cove`?`cove`:i===`scenic`?`scenic`:`port`,d=(u===`cove`?300:Nd[a])*(.92+e()*.16),f=u===`scenic`?70+e()*90:u===`cove`?60+e()*35:45+a*17+e()*40,p=n===`saltmere`?-2.2:Math.atan2(-s,-o)+(e()-.5)*.9;Math.hypot(o,s)<1&&n!==`saltmere`&&(p=0);let m={id:n,name:r,x:o,z:s,r:d,h:f,ha:p,kind:u,size:a,s:[0,0,0,0,0,0].map(()=>e()*6.283),fac:i,pal:i===`pirate`?`dark`:i===`navy`?`cool`:`trop`,props:[],slots:null};U.islands.push(m);let h=Math.floor((o-d*1.8)/U.cell),g=Math.floor((o+d*1.8)/U.cell),_=Math.floor((s-d*1.8)/U.cell),v=Math.floor((s+d*1.8)/U.cell);for(let e=h;e<=g;e++)for(let t=_;t<=v;t++){let n=Id(e,t);U.grid.has(n)||U.grid.set(n,[]),U.grid.get(n).push(m)}}for(let e of U.islands){let t=Pd(e,e.ha);for(;Fd(e,e.x+Math.cos(e.ha)*t,e.z+Math.sin(e.ha)*t)>-14&&t<e.r*2;)t+=5;if(e.dock={x:e.x+Math.cos(e.ha)*(t+70),z:e.z+Math.sin(e.ha)*(t+70)},e.region=zd(e.x,e.z),e.kind===`scenic`){e.port=null;continue}let n=e.fac===`cove`?`cove`:e.fac,r=e.size,i=n===`cove`?{shipyard:0,harbor:0,town:0,fort:0}:n===`navy`?{shipyard:Math.max(1,r-1),harbor:r,town:r,fort:Math.min(5,r+1)}:n===`company`?{shipyard:Math.max(1,r-2),harbor:r,town:r,fort:Math.max(1,r-1)}:n===`pirate`?{shipyard:Math.max(1,r-2),harbor:Math.max(1,r-1),town:Math.max(1,r-1),fort:r}:{shipyard:+(r>=3),harbor:r,town:r,fort:r>=4?2:1},[,,,,,,a,o]=ru.find(t=>t[0]===e.id),s={id:e.id,name:e.name,fac:n,home:n,size:r,island:e,dock:e.dock,prod:a,dem:o,levels:i,stock:{},towers:[],stockpile:null,capital:r===5,x:e.x,z:e.z};for(let e of Yl)s.stock[e]=Hd(s,e);e.port=s,U.ports.push(s),U.portById[s.id]=s}for(let e of U.islands)cf(e);for(let e of U.islands){if(!e.port)continue;let t=e.slots.pier[0],n=Math.sin(t.ry),r=Math.cos(t.ry),i=t.len+26;for(;Ld(t.x+n*i,t.z+r*i)>-16&&i<t.len+200;)i+=4;e.dock={x:t.x+n*i,z:t.z+r*i},e.port.dock=e.dock}for(let e of U.ports)ff(e);Vd()}function Vd(){U.casinos={};for(let e in su){let t=null;for(let n of U.ports)n.fac===e&&(!t||n.size>t.size)&&(t=n);t&&(t.casino={fac:e,name:su[e].name,games:su[e].games.slice()},U.casinos[e]=t.id)}}function Hd(e,t){if(e.fac===`cove`)return 0;let n=50+e.size*25;return e.prod.includes(t)?n*3:e.dem.includes(t)?Math.round(n*.25):n}var Ud=1.5,Wd=2.15,Gd={house:[4.5,-4,4,1.45],hut:[2.4,-2.1,2.1,1.4],warehouse:[8.5,-5.5,7,1.3],tavern:[6.5,-5,5,1.4],hall:[9.5,-6.5,7.2,1.3],windmill:[3.9,-3.9,3.9,1.5],stall:[1.8,-1.3,1.3,1.4],den:[9.5,-6.5,10,1.5],tower:[7.4,-7.4,7.4,1],crane:[2.2,-2.2,2.2,1],lighthouse:[4,-4,4,1],slipland:[6.5,-3,6,1]},Kd=e=>e[3]*Math.hypot(e[0],Math.max(-e[1],e[2]));function qd(e,t,n,r,i=5){let[a,o,s,c]=r,l=Math.cos(n),u=Math.sin(n),d=[];for(let n=0;n<i;n++)for(let r=0;r<i;r++){let f=(-a+2*a*n/(i-1))*c,p=(o+(s-o)*r/(i-1))*c;d.push([e+f*l+p*u,t-f*u+p*l])}return d}function Jd(e,t,n,r,i=1){let[a,o,s,c]=r,l=Math.cos(n),u=Math.sin(n);return[[-a*c-i,o*c-i],[a*c+i,o*c-i],[a*c+i,s*c+i],[-a*c-i,s*c+i]].map(([n,r])=>[e+n*l+r*u,t-n*u+r*l])}function Yd(e,t,n){return[[e-n,t-n],[e+n,t-n],[e+n,t+n],[e-n,t+n]]}function Xd(e,t){for(let n of[e,t])for(let r=0;r<4;r++){let i=n[r],a=n[(r+1)%4],o=a[1]-i[1],s=i[0]-a[0],c=1e9,l=-1e9,u=1e9,d=-1e9;for(let t of e){let e=t[0]*o+t[1]*s;e<c&&(c=e),e>l&&(l=e)}for(let e of t){let t=e[0]*o+e[1]*s;t<u&&(u=t),t>d&&(d=t)}if(l<u||d<c)return!1}return!0}function Zd(e){return e.poly||(e.poly=Yd(e.x,e.z,e.r||4)),e}function Qd(e,t){Zd(t);let n=t.r||4;for(let r of e)if(!(Math.hypot(r.x-t.x,r.z-t.z)>n+(r.r||4)+2)&&(Zd(r),Xd(t.poly,r.poly)))return!1;return!0}function $d(e,t,n,r,i,a=Wd,o=3.2){let s=1e9,c=-1e9;for(let[o,l]of qd(t,n,r,i)){let t=Fd(e,o,l);if(t<s&&(s=t),t>c&&(c=t),s<a)return null}return c-s<=o?{lo:s,hi:c}:null}function ef(e,t,n,r,i=3,a=r-.6){if(Fd(e,t,n)<r)return!1;for(let[r,o]of[[i,0],[-i,0],[0,i],[0,-i]])if(Fd(e,t+r,n+o)<a)return!1;return!0}function tf(e,t,n,r,i,a){let o=Gd[i];return{x:e,z:t,y:n,ry:r,r:Kd(o)+1,s:o[3],poly:Jd(e,t,r,o,1),...a}}function nf(e,t,n,r,i,a,o,s=Wd,c=0,l=3.2){let u=Gd[o];for(let d=0;d<40;d++){let d=n+(t()*2-1)*r,f=i+t()*(a-i),p=Pd(e,d)*(1-f),m=e.x+Math.cos(d)*p,h=e.z+Math.sin(d)*p,g=Math.atan2(Math.cos(d),Math.sin(d))+(c?(t()-.5)*c:0);if(u){let t=$d(e,m,h,g,u,s,l);if(!t)continue;return tf(m,h,t.lo-.25,g,o,{a:d,t:f})}if(ef(e,m,h,s)&&!(Math.abs(Fd(e,m+3,h)-Fd(e,m-3,h))+Math.abs(Fd(e,m,h+3)-Fd(e,m,h-3))>4.5))return{x:m,z:h,y:Fd(e,m,h)-.3,a:d,t:f,ry:g,r:3}}return null}function rf(e,t,n=0){let r=Pd(e,t)*(1-n);return{x:e.x+Math.cos(t)*r,z:e.z+Math.sin(t)*r,a:t}}function af(e,t){let n=0,r=0;for(let i of[-1,-.5,0,.5,1]){let a=rf(e,t+i*18/e.r,0);n+=Fd(e,a.x+14,a.z)-Fd(e,a.x-14,a.z),r+=Fd(e,a.x,a.z+14)-Fd(e,a.x,a.z-14)}let i=Math.hypot(n,r);return i<.05?{x:Math.cos(t),z:Math.sin(t)}:{x:-n/i,z:-r/i}}function of(e,t,n,r,i=Wd,a=120){let o=Gd[n],s=af(e,t),c=Math.atan2(s.x,s.z),l=rf(e,t,0);for(let u=0;u<=a;u+=1.5){let a=l.x-s.x*u,d=l.z-s.z*u,f=$d(e,a,d,c,o,i,3.6);if(!f)continue;let p=tf(a,d,f.lo-.25,c,n,{a:t});if(!r||Qd(r,p))return p}return null}function sf(e,t,n,r,i,a=Wd,o=120){for(let s=0;s<9;s++){let c=of(e,t+(s===0?0:(s%2?1:-1)*Math.ceil(s/2)*n),r,i,a,o);if(c)return c}return null}function cf(e){let t=kd(Math.floor(e.x*13+e.z*7)>>>0),n=[],r={house:[],warehouse:[],pier:[],crane:[],slipway:[],slipcrane:[],tower:[],wall:[],stall:[],windmill:[],tavern:[],lighthouse:[],hall:[],den:null,nature:[]},i=e.ha,a=(e,t)=>{e.push(t),n.push(t)},o=300/e.r;if(e.kind!==`scenic`){[0,-.13,.13,-.26,.26,-.39].forEach(t=>{let a=i+t*o,s=af(e,a);for(let n=0;n<8;n++){let c=n===0?0:(n%2?1:-1)*Math.ceil(n/2)*.02*o;a=i+t*o+c,s=af(e,a);let l=rf(e,a,0),u=!1;for(let e of r.pier)if(Xd({x:l.x-s.x*10,z:l.z-s.z*10,r:3,poly:Jd(l.x-s.x*10,l.z-s.z*10,Math.atan2(s.x,s.z),[2.7,0,86,1],1.5)}.poly,e.poly)){u=!0;break}if(!u)break}let c=rf(e,a,0),l=0;for(;l<70;l+=.5){let t=c.x-s.x*l,n=c.z-s.z*l,r=-s.z*2.5,i=s.x*2.5;if(Fd(e,t,n)>=1.5&&Fd(e,t+r,n+i)>=1.2&&Fd(e,t-r,n-i)>=1.2)break}let u=c.x-s.x*l,d=c.z-s.z*l,f=1;for(let t of[1,1.2,1.4,1.6,1.85])if(f=t,Fd(e,u+s.x*40*t,d+s.z*40*t)<=-6)break;let p={x:u,z:d,y:0,ry:Math.atan2(s.x,s.z),s:f,len:40*f,r:40*f/2+3};p.poly=Jd(u,d,p.ry,[2.7,0,40,f],1.5),r.pier.push(p),n.push({x:u+s.x*p.len/2,z:d+s.z*p.len/2,r:p.r,poly:p.poly})}),[.42,-.42,.9,-.9,1.45,-1.45,2.3,-2.3].map(t=>i+t*Math.min(1,380/e.r)).forEach(t=>{let i=sf(e,t,.03,`tower`,n,Wd,60);i&&a(r.tower,i)}),[[0,2],[1,3],[2,4],[3,5],[0,1],[4,6],[5,7],[6,7]].forEach(([t,i])=>{let a=r.tower[t],o=r.tower[i];if(!a||!o)return;let s=(a.x+o.x)/2,c=(a.z+o.z)/2,l=Math.hypot(a.x-o.x,a.z-o.z);if(l>200||t+1===i&&t===0)return;let u=Math.atan2(o.z-a.z,-(o.x-a.x)),d=Math.min(3,(l-12)/26);if(!(d>.1))return;let f=1e9;for(let t=0;t<=8;t++){let n=t/8;for(let t of[-2.4,2.4]){let r=a.x+(o.x-a.x)*n+(o.z-a.z)/l*t,i=a.z+(o.z-a.z)*n-(o.x-a.x)/l*t;f=Math.min(f,Fd(e,r,i))}}if(!(f<1.7)){r.wall.push({x:s,z:c,y:f-.4,ry:u,s:d});for(let e=1;e<4;e++)n.push({x:a.x+(o.x-a.x)*e/4,z:a.z+(o.z-a.z)*e/4,r:5})}});for(let o=0;o<120&&r.warehouse.length<9;o++){let o=nf(e,t,i,190/e.r+.15,.04,.16,`warehouse`,Wd,0);o&&Qd(n,o)&&a(r.warehouse,o)}for(let o=0;o<160&&r.warehouse.length<6;o++){let o=nf(e,t,i,1.3,.04,.32,`warehouse`,Wd,0,3.6);o&&Qd(n,o)&&a(r.warehouse,o)}for(let o=0;o<60&&r.crane.length<6;o++){let o=of(e,i+(t()*2-1)*.4*380/e.r,`crane`,n,Wd,50);o&&a(r.crane,o)}for(let t=0;t<4;t++){let s=null;for(let r of[0,.05,-.05,.1,-.1,.16,-.16,.24,-.24,.35,-.35]){if(s)break;let a=i-(.62+t*.13)*Math.min(1.3,380/e.r)+r*o,c=af(e,a),l=rf(e,a,0),u=Math.atan2(c.x,c.z);for(let t=4;t<60;t+=1){let r=l.x-c.x*t,i=l.z-c.z*t;if(Fd(e,r+c.x*26,i+c.z*26)>.4)continue;let a=$d(e,r,i,u,Gd.slipland,1.9,3);if(!a)continue;let o=Math.cos(u),d=-Math.sin(u),f={x:r,z:i,y:a.lo-.45,ry:u,r:20,poly:Jd(r,i,u,[6.5,-7,27,1],1)};if(!Qd(n,f))continue;let p=null;for(let t of[11.5,-11.5]){let a=r+o*t,s=i+d*t,c=$d(e,a,s,u,Gd.crane,Wd,3);if(c){let e=tf(a,s,c.lo-.25,u,`crane`,{});if(Qd(n,e)&&!Xd(e.poly,f.poly)){p=e;break}}}s={p:f,crane:p};break}}s&&(a(r.slipway,s.p),r.slipcrane.push(s.crane),s.crane&&n.push(s.crane))}let s=e.kind===`port`?i+.12:i,c=.62*Math.min(1.4,420/e.r)+.1,l;for(let r=0;r<80&&!l;r++){let r=nf(e,t,s,c,.1,.32,`den`,Wd,.3,5.2);r&&Qd(n,r)&&(l=r)}for(let r=0;r<200&&!l;r++){let r=nf(e,t,s,2.4,.08,.7,`den`,Wd,.3,5.2);r&&Qd(n,r)&&(l=r)}l&&(r.den=l,n.push(l));for(let i=0;i<120&&!r.tavern.length;i++){let i=nf(e,t,s,c,.08,.4,`tavern`,Wd,.3);i&&Qd(n,i)&&a(r.tavern,i)}for(let i=0;i<120&&!r.hall.length;i++){let i=nf(e,t,s,c,.1,.5,`hall`,Wd,.3);i&&Qd(n,i)&&a(r.hall,i)}for(let i=0;i<200&&!r.hall.length;i++){let i=nf(e,t,0,Math.PI,.1,.8,`hall`,Wd,.3,3.6);i&&Qd(n,i)&&a(r.hall,i)}let u=[],d=e=>{u.push(e),n.push(e)};for(let r=0;r<2200&&u.length<70;r++){let r=nf(e,t,s,c,.1,.55,`house`,Wd,.5);r&&Qd(n,r)&&d(r)}for(let r=0;r<2200&&u.length<50;r++){let r=nf(e,t,0,Math.PI,.1,.8,`house`,Wd,.5);r&&Qd(n,r)&&d(r)}for(let e of u)n.splice(n.indexOf(e),1);let f=rf(e,i,.1);u.sort((e,t)=>Math.hypot(e.x-f.x,e.z-f.z)-Math.hypot(t.x-f.x,t.z-f.z));let p=(e,t)=>{for(let n=0;n<t&&u.length;n++){let t=u.splice(Math.min(u.length-1,2+n*3),1)[0];e.push(t)}};p(r.stall,12),p(r.windmill,2);for(let e of u)r.house.push(e);for(let e of[r.stall,r.windmill,r.house])for(let t of e)n.push(t);let m=sf(e,i+1*Math.min(1.2,400/e.r),.04,`lighthouse`,n,Wd,80)||sf(e,i-1,.05,`lighthouse`,n,Wd,80);r.lighthouse=m?[{...m,y:m.y-.4}]:[],m&&n.push(m)}let s=Math.round(e.r*.45),c=Math.round(e.r*(e.kind===`scenic`?1:.85)),l=8+Math.round(e.r*.03);for(let i=0;i<s*3&&r.nature.filter(e=>e.type===`palm`).length<s;i++){let i=nf(e,t,0,Math.PI,.03,.22,null,Ud,0,0);i&&(i.r=3.5,Qd(n,i)&&(r.nature.push({type:`palm`,x:i.x,z:i.z,y:i.y,a:i.a,t:i.t,ry:t()*6.28,s:1.2+t()*.6}),n.push(i)))}for(let i=0;i<c*3&&r.nature.filter(e=>e.type===`tree`).length<c;i++){let i=nf(e,t,0,Math.PI,.16,.9,null,3,0,0);i&&(i.r=4.5,Qd(n,i)&&(r.nature.push({type:e.kind===`scenic`&&t()<.3?`rock`:`tree`,x:i.x,z:i.z,y:i.y,a:i.a,t:i.t,ry:t()*6.28,s:1.4+t()*1.1}),n.push(i)))}for(let n=0;n<l;n++){let n=rf(e,t()*6.283,-.01-t()*.03);r.nature.push({type:`rock`,x:n.x,z:n.z,y:-.8,ry:t()*6.28,s:.7+t()*1.3})}for(let n=0;n<6&&e.kind===`port`;n++){let n=e.ha+(t()-.5)*.8,i=rf(e,n,.01);r.nature.push({type:`boat`,x:i.x,z:i.z,y:.3,ry:n+Math.PI/2,s:1})}if(e.kind!==`scenic`){let t=r.pier[0];for(let i of[1/3,.4,.28,.5,.6,.2]){let a=t.x*(1-i)+e.x*i,o=t.z*(1-i)+e.z*i,s=Fd(e,a,o);if(s>=2.3&&Qd(n,{x:a,z:o,r:3})){r.flag={x:a,z:o,y:s};break}}if(!r.flag){let n=t.x*.7+e.x*.3,i=t.z*.7+e.z*.3;r.flag={x:n,z:i,y:Math.max(2,Fd(e,n,i))}}}e.slots=r}var lf={town:{house:[0,6,12,20,30,44],stall:[0,2,4,6,9,12],tavern:[0,0,1,1,1,1],windmill:[0,0,1,1,2,2],lighthouse:[0,0,0,1,1,1],hall:[0,0,0,0,0,1]},harbor:{pier:[0,1,2,3,4,6],warehouse:[0,1,2,4,6,8],crane:[0,0,1,2,3,4]},shipyard:{slipway:[0,1,1,2,3,4]},fort:{tower:[0,1,2,4,6,8],wall:[0,0,2,4,6,8]}},uf={house:1.45,house2:1.4,hut:1.4,warehouse:1.3,tavern:1.4,hall:1.3,stall:1.4,windmill:1.5};function df(e){return lf.fort.tower[Math.min(5,e)]}function ff(e){let t=df(e.levels.fort),n=e.island.slots.tower,r=e.towers;e.towers=[];for(let i=0;i<t&&i<n.length;i++){let t=n[i],a=r[i],o=700+e.size*60;e.towers.push(a&&a.max?a:{i,x:t.x,y:t.y,z:t.z,hp:o,max:o,alive:!0,cd:1+i*.7})}U.dirty=!0}function pf(e){let t=[],n=e.slots,r=e.port;for(let e of n.nature)t.push(e);if(!r)return t;let i=r.levels,a=r.fac===`player`?i.den||0:r.casino?4:0;if(a>=1){let e=n.den||n.tavern[0]||n.hall[0];e&&t.push({type:a>=4?`den2`:`den`,x:e.x,y:e.y,z:e.z,ry:e.ry,s:1.15+.07*a})}for(let e in lf)for(let a in lf[e]){let o=lf[e][a][Math.min(5,i[e])],s=n[a]||[];for(let e=0;e<o&&e<s.length;e++){if(a===`tower`)continue;let n=a;a===`house`&&(n=e%5==3?`house2`:r.size<=1&&r.fac!==`player`?`hut`:`house`),t.push({type:n,...s[e],s:uf[n]||s[e].s})}}if(i.shipyard>0)for(let e=0;e<Math.min(2,i.shipyard);e++){let r=n.slipcrane[e];r&&n.slipway[e]&&t.push({type:`crane`,x:r.x,y:r.y,z:r.z,ry:r.ry})}for(let e of r.towers)t.push({type:e.alive?`tower`:`rubble`,x:e.x,y:e.y,z:e.z,ry:n.tower[e.i].ry});if(r.fac!==`cove`){let e=n.flag,i=n.flag.y;t.push({type:`pole`,x:e.x,y:i,z:e.z,ry:0}),t.push({type:`banner`,x:e.x,y:i,z:e.z,ry:V.wind.ang,flag:r.fac})}return t}var mf={trop:{sand:0xe6d09a,wet:0xb8a57c,g1:5216810,g2:2911778,rock:8023132},cool:{sand:0xdccca0,wet:0xa99d80,g1:4885038,g2:2843172,rock:7696230},dark:{sand:0xa89a7c,wet:7235160,g1:4156976,g2:2641442,rock:4867652}};function hf(e){let t=new ud([`aGlow`]),n=[0,.14,.27,.38,.48,.56,.63,.69,.75,.8,.84,.88,.91,.935,.955,.972,.986,.996,1.006,1.02,1.045,1.08,1.13,1.2,1.32,1.5],r=new z,i=new z,a=new z;for(let e of U.islands){let o=e.r>420?84:68,s=mf[e.pal],c=[],l=[],u=[];for(let t=0;t<n.length;t++)for(let r=0;r<o;r++){let i=r/o*Math.PI*2,a=Pd(e,i)*n[t],s=e.x+Math.cos(i)*a,l=e.z+Math.sin(i)*a,u=Fd(e,s,l);c.push(s,u,l)}for(let e=0;e<n.length-1;e++)for(let t=0;t<o;t++){let n=(t+1)%o,r=e*o+t,i=e*o+n,a=(e+1)*o+t,s=(e+1)*o+n;u.push(r,i,a,i,s,a)}let d=new kr;d.setAttribute(`position`,new _r(c,3)),d.setIndex(u),d.computeVertexNormals();let f=d.attributes.normal.array;for(let t=0;t<c.length/3;t++){let n=c[t*3],o=c[t*3+1],u=c[t*3+2],d=f[t*3+1],p=.5+.5*Math.sin(n*.05+u*.043)*Math.sin(u*.031-n*.02);if(o<-.5)r.set(s.wet).multiplyScalar(.75+.25*Math.max(0,1+o/20));else if(o<1)r.set(s.sand).multiplyScalar(.94+.08*p);else{i.set(s.g1),a.set(s.g2),r.copy(i).lerp(a,p),o<2.2&&r.lerp(i.set(s.sand),(2.2-o)/1.2*.7);let t=(1-Ad(.42,.66,d))*.8+Ad(e.h*.85,e.h*1.15,o)*.45;r.lerp(a.set(s.rock),Math.min(1,t))}l.push(r.r,r.g,r.b)}if(d.setAttribute(`color`,new _r(l,3)),t.add(d,0xffffff,{vc:!0}),e.port&&e.size>=3){let n=e.slots.lighthouse[0];e.lh=n;for(let e=0;e<6;e++)t.add(dd(2.6-e*.18,2.8-e*.18,4,10),e%2?0xc23b2b:0xf4efe4,{x:n.x,y:n.y+2+e*4,z:n.z});t.add(dd(2,2,2.4,10),0xffe9a8,{x:n.x,y:n.y+25.2,z:n.z,attrs:{aGlow:1}}),t.add(fd(2.4,2.4,10),2763306,{x:n.x,y:n.y+27.6,z:n.z})}}U.terrain=new yi(t.build(),gd({vertexColors:!0,roughness:.93,metalness:0})),U.terrain.frustumCulled=!1,e.add(U.terrain);let o=Od();U.propMat=gd({vertexColors:!0,roughness:.82,metalness:0,side:2});for(let t of Ed){let n=new ji(o[t],U.propMat,Dd[t]);n.count=0,n.frustumCulled=!1,n.instanceColor=new Ci(new Float32Array(Dd[t]*3).fill(1),3),U.props[t]=n,e.add(n)}let s=[];for(let e of U.islands)if(e.lh&&s.push(e.lh.x,e.lh.y+25.5,e.lh.z),e.port&&e.port.fac!==`cove`){let t=e.slots.pier[0];s.push(t.x+Math.sin(t.ry)*(t.len-1),5.2+(t.s-1)*2,t.z+Math.cos(t.ry)*(t.len-1))}let c=new kr;c.setAttribute(`position`,new _r(s,3)),U.lamps=new na(c,new Zi({color:0xffd27a,size:26,sizeAttenuation:!0,transparent:!0,opacity:0,depthWrite:!1,blending:2,map:gf()})),U.lamps.frustumCulled=!1,e.add(U.lamps)}function gf(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.25,`rgba(255,220,150,0.8)`),n.addColorStop(1,`rgba(255,180,80,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new aa(e)}function _f(e=1024){let t=new Uint8Array(e*e),n=Ul.size/e;for(let r of U.islands){let i=r.r*1.75,a=Math.max(0,Math.floor((r.x-i+Ul.half)/n)),o=Math.min(e-1,Math.ceil((r.x+i+Ul.half)/n)),s=Math.max(0,Math.floor((r.z-i+Ul.half)/n)),c=Math.min(e-1,Math.ceil((r.z+i+Ul.half)/n));for(let i=s;i<=c;i++)for(let s=a;s<=o;s++){let a=Fd(r,(s+.5)*n-Ul.half,(i+.5)*n-Ul.half),o=Math.round(255*Math.min(1,Math.max(0,1+a/45)));o>t[i*e+s]&&(t[i*e+s]=o)}}return t}var vf=new Zt,yf=new Ot,bf=new L,xf=new L,Sf=new L(0,1,0),Cf=new z,wf={house:[[1,1,1],[1,.93,.8],[.88,.94,1],[1,.86,.84],[.95,1,.9]],house2:[[1,1,1],[1,.9,.78],[.9,.95,1]]};function Tf(e,t,n){hd.value=V.lanterns||0,U.lamps.material.opacity=Math.min(1,(V.lanterns||0)*1.2);let r=U.islands.filter(n=>Math.hypot(n.x-e,n.z-t)<Gl+n.r),i=r.map(e=>e.id).join(`,`);if(i===U.near&&!U.dirty&&!n)return;U.near=i,U.dirty=!1,U.nearIslands=r;let a={};for(let e in U.props)a[e]=0;let o={navy:2775760,company:0xc02a2a,pirate:1710618,indie:2984538,player:0xe0b040,cove:0xffffff};for(let e of r){let t=pf(e),n=0;for(let e of t){let t=U.props[e.type];if(!t||a[e.type]>=Dd[e.type])continue;let r=a[e.type]++;if(yf.setFromAxisAngle(Sf,e.ry||0),xf.setScalar(e.s||1),e.type===`wall`&&xf.set(e.s||1,1,1),bf.set(e.x,e.y||0,e.z),vf.compose(bf,yf,xf),t.setMatrixAt(r,vf),e.flag)Cf.set(o[e.flag]||0xffffff);else{let t=wf[e.type];if(t){let r=t[Math.abs(n++*7+(e.x|0))%t.length];Cf.setRGB(r[0],r[1],r[2])}else Cf.setRGB(1,1,1)}t.instanceColor.setXYZ(r,Cf.r,Cf.g,Cf.b)}}for(let e in U.props){let t=U.props[e];t.count=a[e],t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0,t.visible=a[e]>0}}function Ef(e,t,n){let r=null,i=1e12;for(let a of U.ports){if(n&&!n(a))continue;let o=Math.hypot(a.dock.x-e,a.dock.z-t);o<i&&(i=o,r=a)}return r?{port:r,d:i}:null}var Df=3600,Of={pts:null,n:0,balls:null,crates:null,arc:null,ring:null},kf={pos:new Float32Array(Df*3),col:new Float32Array(Df*3),size:new Float32Array(Df),alpha:new Float32Array(Df),vel:new Float32Array(Df*3),life:new Float32Array(Df),max:new Float32Array(Df),grow:new Float32Array(Df),grav:new Float32Array(Df),drag:new Float32Array(Df),a0:new Float32Array(Df),s0:new Float32Array(Df)},Af=0;function jf(e){let t=new kr;t.setAttribute(`position`,new mr(kf.pos,3)),t.setAttribute(`color`,new mr(kf.col,3)),t.setAttribute(`aSize`,new mr(kf.size,1)),t.setAttribute(`aAlpha`,new mr(kf.alpha,1)),Of.pts=new na(t,new Ta({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:400},uFogCol:{value:V.fogCol},uFogDen:{value:3e-4},uDay:{value:1}},vertexShader:`attribute float aSize; attribute float aAlpha; attribute vec3 color; varying vec3 vC; varying float vA; varying float vD; uniform float uScale; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = aSize * uScale / max(1.0, -mv.z); vC = color; vA = aAlpha; vD = -mv.z; }`,fragmentShader:`varying vec3 vC; varying float vA; varying float vD; uniform vec3 uFogCol; uniform float uFogDen; uniform float uDay; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.12, d) * vA; if (a < 0.01) discard; vec3 c = vC; if (c.r < 1.0) c *= (0.3 + 0.7 * uDay); float f = 1.0 - exp(-pow(uFogDen * vD, 2.0)); gl_FragColor = vec4(mix(c, uFogCol, f), a); }`})),Of.pts.frustumCulled=!1,Of.pts.renderOrder=5,e.add(Of.pts),Of.balls=new ji(new ga(.42,8,6),new Da({color:1315860,roughness:.4,metalness:.6}),700),Of.balls.count=0,Of.balls.frustumCulled=!1,e.add(Of.balls),Of.crates=new ji(new la(1.5,1.1,1.5),new Da({color:0x9a7040,roughness:.85,emissive:3810304,emissiveIntensity:.4}),160),Of.crates.count=0,Of.crates.frustumCulled=!1,e.add(Of.crates);let n=new kr,r=new Float32Array(627),i=new Float32Array(418),a=[];for(let e=0;e<=10;e++)for(let t=0;t<=18;t++){let n=e*19+t;i[n*2]=t/18,i[n*2+1]=e/10}for(let e=0;e<10;e++)for(let t=0;t<18;t++){let n=e*19+t,r=n+1,i=n+18+1,o=i+1;a.push(n,i,r,r,i,o)}n.setAttribute(`position`,new mr(r,3)),n.setAttribute(`uv`,new mr(i,2)),n.setIndex(a),Of.arcN=[18,10],Of.arc=new yi(n,new Ta({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{uT:{value:0},uCol:{value:new z(1,.78,.32)},uLand:{value:.8}},vertexShader:`varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vU; uniform float uT; uniform vec3 uCol; uniform float uLand; void main(){ float e = smoothstep(0.1, 0.0, vU.x) + smoothstep(0.9, 1.0, vU.x); float far = smoothstep(0.92, 1.0, vU.y) * 1.4; float land = exp(-pow((vU.y - uLand) * 14.0, 2.0)) * 1.2; float st = 0.35 * smoothstep(0.55, 1.0, sin((vU.y * 9.0 - uT * 3.0) * 3.14159)); float a = (0.16 + e * 0.75 + far + land + st) * smoothstep(0.0, 0.12, vU.y); gl_FragColor = vec4(uCol * a, a); }`})),Of.arc.frustumCulled=!1,Of.arc.visible=!1,Of.arc.renderOrder=6,e.add(Of.arc),Of.ring=new yi(new ha(9,12,40),new si({color:0xff6040,transparent:!0,opacity:.8,depthWrite:!1,blending:2,side:2})),Of.ring.rotation.x=-Math.PI/2,Of.ring.visible=!1,Of.ring.renderOrder=6,e.add(Of.ring)}function Mf(e,t,n,r,i,a,o){let s=Af;Af=(Af+1)%Df,kf.pos[s*3]=e,kf.pos[s*3+1]=t,kf.pos[s*3+2]=n,kf.vel[s*3]=r,kf.vel[s*3+1]=i,kf.vel[s*3+2]=a,kf.col[s*3]=o.c[0],kf.col[s*3+1]=o.c[1],kf.col[s*3+2]=o.c[2],kf.life[s]=o.life,kf.max[s]=o.life,kf.s0[s]=o.size,kf.size[s]=o.size,kf.grow[s]=o.grow||0,kf.grav[s]=o.grav||0,kf.drag[s]=o.drag||0,kf.a0[s]=o.alpha??1,kf.alpha[s]=kf.a0[s]}var Nf=Math.random;function Pf(e,t,n,r=0,i=0,a=1,o=0){let s=o?.16:.82+Nf()*.1;Mf(e,t,n,r+(Nf()-.5)*2,1.2+Nf(),i+(Nf()-.5)*2,{c:[s,s,s*1.02],life:2.6+Nf()*1.6,size:3.2*a,grow:3.4*a,drag:1.4,alpha:o?.7:.55})}function Ff(e,t,n){Mf(e,t,n,0,0,0,{c:[2.4,1.4,.5],life:.13,size:5.5,grow:8,alpha:1})}function If(e,t,n=1){let r=Zu(e,t);for(let i=0;i<10*n;i++)Mf(e+(Nf()-.5)*1.5,r,t+(Nf()-.5)*1.5,(Nf()-.5)*4,7+Nf()*9*n,(Nf()-.5)*4,{c:[.95,.98,1],life:1+Nf()*.5,size:1.3+Nf(),grav:16,alpha:.9});Mf(e,r+1.5,t,0,2,0,{c:[.9,.95,1],life:1.1,size:4*n,grow:5,alpha:.6,drag:1})}function Lf(e,t,n,r=10){for(let i=0;i<r;i++)Mf(e,t,n,(Nf()-.5)*14,3+Nf()*8,(Nf()-.5)*14,{c:[.5,.34,.18],life:1.1+Nf()*.6,size:.55+Nf()*.5,grav:14,alpha:1});Mf(e,t,n,0,1,0,{c:[.6,.52,.42],life:1.2,size:3,grow:4,alpha:.5,drag:1})}function Rf(e,t,n){Mf(e+(Nf()-.5)*2,t,n+(Nf()-.5)*2,Nf()-.5,3+Nf()*2,Nf()-.5,{c:[2,.9+Nf()*.4,.25],life:.6+Nf()*.4,size:2.2,grow:-1.5,alpha:.95})}function zf(e,t,n){for(let r=0;r<16;r++)Mf(e,t,n,(Nf()-.5)*18,4+Nf()*10,(Nf()-.5)*18,{c:[.55,.52,.47],life:1.4,size:1.1,grav:15});for(let r=0;r<4;r++)Pf(e,t,n,0,0,2)}function Bf(e,t){let n=Df,r=kf.pos,i=kf.vel;for(let t=0;t<n;t++){if(kf.life[t]<=0){kf.alpha[t]!==0&&(kf.alpha[t]=0);continue}kf.life[t]-=e;let n=1-kf.life[t]/kf.max[t],a=t*3,o=Math.max(0,1-kf.drag[t]*e);i[a]*=o,i[a+2]*=o,i[a+1]=i[a+1]*o-kf.grav[t]*e,r[a]+=i[a]*e,r[a+1]+=i[a+1]*e,r[a+2]+=i[a+2]*e,kf.size[t]=Math.max(.05,kf.s0[t]+kf.grow[t]*n*kf.max[t]),kf.alpha[t]=kf.life[t]<=0?0:kf.a0[t]*(n<.1?n/.1:1-(n-.1)/.9)}let a=Of.pts.geometry;a.attributes.position.needsUpdate=!0,a.attributes.color.needsUpdate=!0,a.attributes.aSize.needsUpdate=!0,a.attributes.aAlpha.needsUpdate=!0;let o=V.renderer.domElement.height;Of.pts.material.uniforms.uScale.value=o/(2*Math.tan(V.camera.fov*Math.PI/360)),Of.pts.material.uniforms.uFogDen.value=V.fogDen,Of.pts.material.uniforms.uDay.value=.15+.85*V.day,Of.arc.material.uniforms.uT.value=V.t}var Vf=new Zt,Hf=new Ot,Uf=new L,Wf=new L(1,1,1),Gf=new cn;function Kf(e){let t=0;for(let n of e)if(n.alive){if(t>=700)break;Uf.set(n.x,n.y,n.z),Wf.setScalar(n.kind===`mortar`?1.8:n.kind===`chain`?1.2:1),Hf.identity(),Vf.compose(Uf,Hf,Wf),Of.balls.setMatrixAt(t++,Vf)}Of.balls.count=t,Of.balls.instanceMatrix.needsUpdate=!0}function qf(e,t,n){let r=0;Wf.set(1,1,1);for(let i of e){if(Math.hypot(i.x-t,i.z-n)>1600||r>=160)continue;let e=Zu(i.x,i.z)+.1;Gf.set(Math.sin(V.t+i.ph)*.2,i.ph,Math.cos(V.t*.8+i.ph)*.2),Hf.setFromEuler(Gf),Uf.set(i.x,e,i.z),Vf.compose(Uf,Hf,Wf),Of.crates.setMatrixAt(r++,Vf)}Of.crates.count=r,Of.crates.instanceMatrix.needsUpdate=!0}function Jf(e,t,n,r,i){let a=Of.arc;a.visible=!0;let[o,s]=Of.arcN,c=a.geometry.attributes.position.array,l=e.len,u=e.beam/2+2,d=Math.cos(e.h),f=Math.sin(e.h);for(let r=0;r<=s;r++)for(let i=0;i<=o;i++){let a=i/o-.5,p=r/s,m=u+p*(n*1.08-u),h=a*(l*.95+p*n*.42),g=t*m,_=h,v=e.x+g*d+_*f,y=e.z-g*f+_*d,b=(r*(o+1)+i)*3;c[b]=v,c[b+2]=y,c[b+1]=Zu(v,y)+.45}a.geometry.attributes.position.needsUpdate=!0,a.geometry.computeBoundingSphere(),a.material.uniforms.uLand.value=r,a.material.uniforms.uCol.value.setRGB(1,i?.35:.78,i?.22:.32)}var Yf={navy:[1907224,0xc99a3e,7223842],company:[3809814,0xa82a22,8014378],pirate:[1709588,7038040,3811874],indie:[5913122,4160085,9067062],player:[2365458,0xd4a640,8010786]},Xf=(e,t,n)=>e+(t-e)*n;function Zf(e){let t=Xl[e],n=t.len,r=t.beam,i=r*.4,a=(r*.36+n*.025)*(e===`victoria`?1.2:1),o=e=>Math.max(.02,r/2*(e<.45?.7+.3*Math.sin(e/.45*Math.PI/2):Math.cos((e-.45)/.55*Math.PI/2)**.72)),s=e=>a+r*.07*(2*e-1)**2+(e>.85?(e-.85)*r*.9:0);return{L:n,B:r,D:i,F:a,w:o,rail:s,keel:e=>-i*(e<.05?.75+e/.05*.25:e>.8?Math.max(-.35,1-((e-.8)/.2)**1.4*1.35):1),deck:e=>s(e)-.95}}var Qf=[[0,0],[.42,.04],[.72,.13],[.89,.27],[.975,.45],[1,.62],[.985,.8],[.95,1]];function $f(e){let t=Xl[e],n=t.len,r=t.rig;return r===`gaff`&&t.masts===1?[{u:.6,h:n*1.08,sq:0,gaff:n*.52}]:r===`gaff`?[{u:.68,h:n*.98,sq:0,gaff:n*.28},{u:.38,h:n*1.04,sq:0,gaff:n*.36}]:e===`brig`?[{u:.68,h:+n,sq:3},{u:.38,h:n*1.06,sq:3,gaff:n*.3,gaffLow:!0}]:e===`merchant`?[{u:.73,h:n*.86,sq:2},{u:.5,h:n*.94,sq:2},{u:.25,h:n*.74,sq:0,gaff:n*.22}]:e===`frigate`?[{u:.72,h:n*.9,sq:3},{u:.5,h:n*.98,sq:3},{u:.26,h:n*.76,sq:2,gaff:n*.2,gaffLow:!0}]:e===`victoria`?[{u:.76,h:n*.84,sq:4},{u:.52,h:n*.96,sq:4},{u:.27,h:n*.76,sq:3,gaff:n*.2,gaffLow:!0}]:[{u:.73,h:n*.82,sq:3},{u:.5,h:n*.9,sq:3},{u:.24,h:n*.7,sq:0,lateen:n*.32}]}var ep=e=>e.sq===4?[.36,.56,.74,.89]:e.sq===3?[.42,.67,.87]:[.5,.82],tp=(e,t)=>(e.sq===4?[1.05,.88,.7,.52]:[1.05,.8,.58])[t];function np(e,t,n){let r=[],i=[],a=[];for(let a=0;a<=t;a++)for(let o=0;o<=e;o++){let s=o/e,c=a/t,l=n(s,c);r.push(l[0],l[1],l[2]),i.push(s,c)}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let r=n*(e+1)+t,i=r+1,o=r+e+1,s=o+1;a.push(r,o,i,i,o,s)}let o=new kr;return o.setAttribute(`position`,new _r(r,3)),o.setAttribute(`uv`,new _r(i,2)),o.setIndex(a),o.computeVertexNormals(),o}var rp={hull:{},sail:{},rig:{},info:{}};function ip(e){if(rp.info[e])return rp.info[e];let t=Zf(e),n=Xl[e],r=n.guns/2,i=[],a=null;if(n.decks===3){let e=r/3,n=[.2,.49,.78];a=[];for(let r=0;r<3;r++)for(let a=0;a<e;a++){let o=Xf(.2,.83,a/(e-1));i.push({u:o,z:(o-.5)*t.L,y:t.F*n[r],x:t.w(o)*.99,deck:r})}for(let t=0;t<3;t++)for(let n=0;n<e/2;n++){let r=i[t*e+n*2],o=i[t*e+n*2+1];a.push({x:(r.x+o.x)/2,y:r.y,z:(r.z+o.z)/2,deck:t,idx:n,w:2})}}else{let e=r>12?2:1,n=Math.ceil(r/e);for(let a=0;a<e;a++)for(let o=0;o<n&&i.length<r;o++){let r=Xf(.22,.8,n===1?.5:o/(n-1)),s=e===2?a===0?t.F*.66:t.F*.3:t.F*.55;i.push({u:r,z:(r-.5)*t.L,y:s,x:t.w(r)*.99})}}a||(a=i.map((e,t)=>({x:e.x,y:e.y,z:e.z,deck:0,idx:t,w:1})));let o=$f(e),s=t.L*.36,c=.27,l={z:t.L/2-1,y:t.rail(.98)},u={z:l.z+Math.cos(c)*s,y:l.y+Math.sin(c)*s},d={S:t,guns:i,fire:a,masts:o,bow:l,tip:u,top:Math.max(...o.map(e=>t.deck(e.u)+e.h))};return rp.info[e]=d,d}function ap(e,t){let{S:n,guns:r,masts:i,bow:a,tip:o}=ip(e),s=Xl[e],[c,l,u]=Yf[t]||Yf.indie,d=new ud([`aGlow`]),f=n.L,p=(e,t)=>Qf.map(([r,i])=>{let a=n.keel(e),o=n.rail(e);return[t*r*n.w(e),a+i*(o-a),(e-.5)*f]}),m=e=>e<-.25?u:e>n.F*.4&&e<n.F*.52||s.guns>24&&e>n.F*.12&&e<n.F*.2?l:c;for(let e of[1,-1])for(let t=0;t<22;t++){let n=t/22,r=(t+1)/22,i=p(n,e),a=p(r,e);for(let t=0;t<Qf.length-1;t++){let n=[i[t],a[t],a[t+1],i[t+1]],r=m((n[0][1]+n[3][1])/2),o=e>0?[n[0],n[1],n[2],n[0],n[2],n[3]]:[n[0],n[2],n[1],n[0],n[3],n[2]];d.tris(o,r)}}for(let e=0;e<22;e++){let t=e/22,r=(e+1)/22,i=(t-.5)*f,a=(r-.5)*f,o=n.w(t)*.93,s=n.w(r)*.93,c=n.deck(t),l=n.deck(r);d.tris([[-o,c,i],[o,c,i],[s,l,a],[-o,c,i],[s,l,a],[-s,l,a]],0xa58358)}let h=p(0,1),g=p(0,-1),_=(n.keel(0)+n.rail(0))/2;for(let e=0;e<Qf.length-1;e++)d.tris([[0,_,-f/2],h[e],h[e+1]],c),d.tris([[0,_,-f/2],g[e+1],g[e]],c);let v=h[h.length-1],y=g[g.length-1];d.tris([[0,_,-f/2],v,y],c),d.tris([[0,_,-f/2],y,v],c);for(let e of[1,-1])for(let t=0;t<22;t++){let r=t/22,i=(t+1)/22,a=(r-.5)*f,o=(i-.5)*f,s=(a+o)/2,c=(r+i)/2;d.add(H(.28,.16,o-a+.05),l===7038040?3811874:6965804,{x:e*n.w(c)*.95,y:n.rail(c)+.05,z:s,ry:-e*(n.w(i)-n.w(r))/(o-a)*.9})}let b=n.w(.14)*1.84,x=s.len>30?1.7:1.2,S=-.37*f,C=n.deck(.13);d.add(H(b,x,.26*f),c,{y:C+x/2,z:S}),d.add(H(b*1.02,.12,.26*f),0xa58358,{y:C+x,z:S});for(let e of[1,-1])d.add(H(.12,.7,.26*f),6965804,{x:e*b/2,y:C+x+.35,z:S});if(e===`galleon`||e===`frigate`||e===`merchant`||e===`victoria`){let t=e===`victoria`?3.6:e===`galleon`?2.6:1.6,n=b*.92;d.add(H(n,t,.12*f),c,{y:C+x+t/2,z:-.44*f}),d.add(H(n*1.03,.14,.12*f),0xa58358,{y:C+x+t,z:-.44*f});for(let e=0;e<5;e++)d.add(H(.7,.9,.1),2759696,{x:(e-2)*n/5.5,y:C+x+t*.5,z:-f/2+.02+0,attrs:{aGlow:1}})}let w=n.w(.85)*1.7,T=.36*f,E=n.deck(.86);d.add(H(w,1,.13*f),c,{y:E+.5,z:T}),d.add(H(w*1.02,.1,.13*f),0xa58358,{y:E+1,z:T});for(let e=0;e<4;e++)d.add(H(.8,.8,.12),2759696,{x:(e-1.5)*n.w(0)*.42,y:n.rail(0)-1.3,z:-f/2-.04,attrs:{aGlow:1}});d.add(H(n.w(0)*1.7,.18,.2),l,{y:n.rail(0)-.6,z:-f/2-.08});for(let t of[-1,0,1])d.add(H(.45,.7,.45),0xffd27a,{x:t*n.w(0)*.8,y:C+x+(e===`victoria`?6.4:e===`galleon`?3.6:e===`frigate`||e===`merchant`?2.6:1.1),z:-f/2+.3,attrs:{aGlow:1}});if(e===`victoria`){let e=b*.74;d.add(H(e,2,.07*f),c,{y:C+x+3.6+1,z:-.455*f}),d.add(H(e*1.03,.12,.07*f),0xa58358,{y:C+x+3.6+2,z:-.455*f});for(let t=0;t<7;t++)d.add(H(.75,.8,.1),2759696,{x:(t-3)*e/7.6,y:C+x+3.6+1.1,z:-f/2+.04,attrs:{aGlow:1}});for(let e of[n.F*.35,n.F*.64])for(let t=0;t<22;t++)for(let r of[1,-1]){let i=t/22,a=(t+1)/22,o=(i+a)/2;d.add(H(.2,.2,(a-i)*f+.05),6965804,{x:r*n.w(o)*.99,y:e,z:(o-.5)*f,ry:-r*(n.w(a)-n.w(i))/((a-i)*f)*.9})}d.add(H(n.w(.85)*1.5,1.4,.07*f),c,{y:n.deck(.86)+1.6,z:.4*f}),d.add(H(n.w(.85)*1.55,.12,.07*f),0xa58358,{y:n.deck(.86)+2.3,z:.4*f})}for(let e of r)for(let t of[1,-1])d.add(H(.14,.72,.85),1118481,{x:t*(e.x+.03),y:e.y,z:e.z}),d.add(dd(.13,.16,1.1,6),1710620,{x:t*(e.x+.45),y:e.y-.05,z:e.z,rz:Math.PI/2});for(let e of i){let t=(e.u-.5)*f,r=n.deck(e.u),i=.13+f*.0085;if(d.add(dd(i*.55,i,e.h,8),7031340,{y:r+e.h/2,z:t}),e.sq){let i=ep(e);i.forEach((a,o)=>{let s=n.B*tp(e,o)*(e.u<.3?.8:1);d.add(dd(.1,.14,s*2,6),5913634,{y:r+e.h*a,z:t+.35,rz:Math.PI/2}),o<i.length-1&&d.add(H(n.B*.42,.22,n.B*.32),5913634,{y:r+e.h*a+.5,z:t})})}e.gaff&&d.add(dd(.09,.12,e.gaff,6),5913634,{y:r+2+(e.gaffLow,0),z:t-e.gaff/2,rx:Math.PI/2}),e.lateen&&d.add(dd(.08,.12,e.lateen*1.25,6),5913634,{y:r+e.h*.55,z:t-e.lateen*.2,rx:Math.PI/2-.65})}let D=Math.hypot(o.z-a.z,o.y-a.y);return d.add(dd(.1,.2,D,6),5913634,{y:(a.y+o.y)/2,z:(a.z+o.z)/2,rx:Math.PI/2-.27}),d.add(H(.5,1,1.3),l,{y:n.rail(.99)-.9,z:f/2+.2,rx:.4}),d.build()}function op(e){let{S:t,masts:n,bow:r,tip:i,top:a}=ip(e),o=t.L,s=new ud([`aTop`,`aBill`,`aKind`]),c=(e,t)=>({aTop:e,aBill:(e,n,r,i,a)=>Math.sin(Math.PI*i)*Math.sin(Math.PI*(.12+.88*a))*t,aKind:1}),l=null,u=null,d=0;n.forEach((e,n)=>{let r=(e.u-.5)*o,i=t.deck(e.u),a=i+e.h;if(n===0&&(l=a,d=r),(!u||a>u.y)&&(u={y:a,z:r}),e.sq){let n=ep(e),a=n.map((n,r)=>t.B*tp(e,r)*(e.u<.3?.8:1));n.forEach((t,o)=>{let l=i+e.h*t-.15,u=o===0?i+e.h*.13:i+e.h*n[o-1]+.35,d=a[o]*1.9,f=o===0?d*1.05:a[o-1]*1.9,p=(d+f)*.07;s.add(np(6,5,(e,t)=>[Xf(-d/2,d/2,e)*(1-t)+Xf(-f/2,f/2,e)*t,Xf(l,u,t),r+.6]),0xffffff,{attrs:c(l,p)})})}if(e.gaff){let t=[i+(e.gaffLow,2.2),r-.4],n=[i+e.h*(e.gaffLow?.48:.7),r-.4],a=[i+e.h*(e.gaffLow?.62:.86),r-e.gaff*.95],o=[i+2.1,r-e.gaff];s.add(np(6,6,(e,r)=>{let i=Xf(n[0],a[0],e),s=Xf(n[1],a[1],e),c=Xf(t[0],o[0],e),l=Xf(t[1],o[1],e);return[0,Xf(i,c,r),Xf(s,l,r)]}),0xffffff,{attrs:{aTop:(e,t,r,i)=>Xf(n[0],a[0],i),aBill:(t,n,r,i,a)=>Math.sin(Math.PI*i)*Math.sin(Math.PI*a)*e.gaff*.11,aKind:2}})}if(e.lateen){let t=[i+e.h*.92,r+e.lateen*.18],n=[i+2.3,r+.5],a=[i+2.6,r-e.lateen*.9];s.add(np(5,6,(e,r)=>{let i=Xf(t[0],n[0],r),o=Xf(t[1],n[1],r),s=Xf(t[0],a[0],r),c=Xf(t[1],a[1],r);return[0,Xf(i,s,e),Xf(o,c,e)]}),0xffffff,{attrs:{aTop:t[0],aBill:(t,n,r,i,a)=>Math.sin(Math.PI*i)*Math.sin(Math.PI*a)*e.lateen*.1,aKind:2}})}});let f=Xl[e].len>30||n.length===1?2:1;for(let e=0;e<f;e++){let a=[l-n[0].h*(.08+e*.22),d+.3],c=[Xf(r.y,i.y,1-e*.45),Xf(r.z,i.z,1-e*.45)],u=[t.rail(.86)+1.6+e*.5,d+(c[1]-d)*.32];s.add(np(5,6,(e,t)=>{let n=Xf(a[0],c[0],t),r=Xf(a[1],c[1],t),i=Xf(a[0],u[0],t),o=Xf(a[1],u[1],t);return[0,Xf(n,i,e),Xf(r,o,e)]}),0xffffff,{attrs:{aTop:a[0],aBill:(e,t,n,r,i)=>Math.sin(Math.PI*r)*Math.sin(Math.PI*Math.min(1,i*1.2))*o*.035,aKind:2}})}let p=Math.max(1,o/26);s.add(np(6,3,(e,t)=>[0,u.y-.1-t*1.8*p,u.z-e*2.8*p]),0xffffff,{attrs:{aTop:0,aBill:(e,t,n,r)=>r,aKind:3}}),s.add(np(6,1,(e,t)=>[0,l-.1-(t-.5)*.6*p*(1-e)-.3*p,d-e*4.5*p]),0xffffff,{attrs:{aTop:0,aBill:(e,t,n,r)=>r,aKind:3}});let m=t.rail(0)+(e===`victoria`?10.4:Xl[e].len>30?6.2:3.2);return s.add(dd(.06,.08,4,4),3811866,{y:m-1.2,z:-o/2-.2}),s.add(np(6,3,(e,t)=>[0,m+.8-t*1.6*p,-o/2-.25-e*2.4*p]),0xffffff,{attrs:{aTop:0,aBill:(e,t,n,r)=>r,aKind:3}}),s.build()}function sp(e){let{S:t,masts:n,bow:r,tip:i}=ip(e),a=t.L,o=[],s=(e,t)=>o.push(...e,...t);n.forEach((e,o)=>{let c=(e.u-.5)*a,l=t.deck(e.u),u=l+e.h;for(let n of[1,-1])for(let r=-1;r<=1;r++){let i=e.u+r*.025;s([0,u-e.h*.08,c],[n*t.w(i)*.97,t.rail(i),(i-.5)*a]),s([0,l+e.h*.55,c],[n*t.w(i)*.97,t.rail(i),(i-.5)*a])}if(o===0)s([0,u-.3,c],[0,i.y,i.z]),s([0,u-e.h*.3,c],[0,Xf(r.y,i.y,.5),Xf(r.z,i.z,.5)]);else{let e=n[o-1];s([0,u-.3,c],[0,t.deck(e.u)+e.h*.55,(e.u-.5)*a])}s([0,u-.5,c],[0,t.rail(0)+.3,-a/2+.6]),e.gaff&&s([0,u-.2,c],[0,l+2.1,c-e.gaff])}),s([0,r.y-.6,r.z],[0,i.y,i.z]);let c=new kr;return c.setAttribute(`position`,new _r(o,3)),c}var cp=null,lp=null,up={value:0};function dp(e){up.value=e}function fp(e){let t=eu[e]||eu.indie,n={navy:0,company:1,pirate:2,indie:3,player:4}[e]??3,r={uFurl:{value:1},uBill:{value:1},uSide:{value:1},uTime:up,uColA:{value:new z(t.sail[0])},uColB:{value:new z(t.sail[1])},uFlagA:{value:new z(t.flag[0])},uFlagB:{value:new z(t.flag[1])},uTatter:{value:0},uFlagPat:{value:n}},i=new Da({vertexColors:!0,side:2,roughness:.92,metalness:0});return i.onBeforeCompile=e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aTop; attribute float aBill; attribute float aKind; uniform float uFurl, uBill, uSide, uTime; varying vec2 vSUv; varying float vKind;`).replace(`#include <begin_vertex>`,`vec3 transformed = vec3(position); vKind = aKind; vSUv = uv;
if (aKind > 0.5 && aKind < 2.5) transformed.y = aTop - (aTop - transformed.y) * uFurl;
if (aKind > 0.5 && aKind < 1.5) transformed.z += aBill * uFurl * uBill;
if (aKind > 1.5 && aKind < 2.5) transformed.x += aBill * uFurl * uBill * uSide;
if (aKind > 2.5) transformed.x += sin(uTime * 7.0 + uv.x * 6.0) * 0.22 * aBill;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uColA, uColB, uFlagA, uFlagB; uniform float uTatter, uFlagPat; varying vec2 vSUv; varying float vKind;`).replace(`#include <color_fragment>`,String.raw`#include <color_fragment>
if (vKind > 0.5 && vKind < 2.5) {
  float band = step(0.38, vSUv.y) * step(vSUv.y, 0.5);
  float seam = 0.92 + 0.08 * smoothstep(0.0, 0.15, abs(fract(vSUv.x * 7.0) - 0.5) * 2.0);
  diffuseColor.rgb = mix(uColA, uColB, band) * seam * (0.9 + 0.1 * vSUv.y);
  if (uTatter > 0.01) { float h = fract(sin(dot(floor(vSUv * vec2(13.0, 9.0)), vec2(12.9898, 78.233))) * 43758.5453); if (h < uTatter * 0.5 && vSUv.y > 0.12) discard; }
} else if (vKind > 2.5) {
  vec2 p = vSUv; vec3 fc = uFlagA;
  if (uFlagPat < 0.5) { if (abs(p.x - 0.33) < 0.08 || abs(p.y - 0.5) < 0.1) fc = uFlagB; }
  else if (uFlagPat < 1.5) { if (fract(p.y * 2.5) < 0.3) fc = uFlagB; }
  else if (uFlagPat < 2.5) { vec2 q = p - vec2(0.5, 0.42); q.x *= 0.6; if (length(q) < 0.16) fc = uFlagB; vec2 r = p - vec2(0.5, 0.72); r.x *= 0.6; if (abs(abs(r.x) * 1.0 - abs(r.y) * 1.0) < 0.05 && length(r) < 0.22) fc = uFlagB; }
  else if (uFlagPat < 3.5) { if (abs(p.y - 0.5) < 0.15) fc = uFlagB; }
  else { vec2 q = p - vec2(0.5, 0.5); q.x *= 0.6; float d = length(q); if (d > 0.27 && d < 0.34 && q.y < 0.22) fc = uFlagB;
    if ((abs(p.x - 0.43) < 0.05 && abs(p.y - 0.5) < 0.2) || (abs(p.y - 0.32) < 0.05 && p.x > 0.43 && p.x < 0.62) || (abs(p.y - 0.49) < 0.045 && p.x > 0.43 && p.x < 0.57)) fc = uFlagB; }
  diffuseColor.rgb = fc;
}`)},i.userData.U=r,i}function pp(e,t){let n=e+`:`+t;rp.hull[n]||(rp.hull[n]=ap(e,t)),rp.sail[e]||(rp.sail[e]=op(e)),rp.rig[e]||(rp.rig[e]=sp(e)),cp||(cp=gd({vertexColors:!0,roughness:.78,metalness:.02,side:2}),lp=new Ri({color:2760727}));let r=new En,i=fp(t),a=new yi(rp.hull[n],cp),o=new yi(rp.sail[e],i),s=new Xi(rp.rig[e],lp);return a.frustumCulled=o.frustumCulled=s.frustumCulled=!0,r.add(a,o,s),r.rotation.order=`YXZ`,{group:r,hull:a,sails:o,rig:s,U:i.userData.U,cls:e,fac:t,key:n}}var W={gold:1500,cargo:Object.fromEntries(Yl.map(e=>[e,0])),rep:{navy:10,company:10,pirate:-40,indie:20},up:{hull:0,cannon:0,sail:0,ram:0},ammo:`round`,fleet:[],docked:null,stats:{sunk:0,captured:0,trades:0,income:0,tradeIncome:0},routes:[],nextRid:1,dip:null,dipCd:{},fwars:[],officers:[],nextOid:1,pools:{},clock:0,t:0,nextFid:1,raidT:420,incomeT:60,lastIncome:0,qa:!1,sound:!0,quality:`ultra`,started:!1,toasts:[],log:[]};function mp(e,t){if(!e||!t||e===t)return!1;let n=e.fac,r=t.fac;if(n===r)return!1;if(n===`player`||r===`player`){let r=n===`player`?t:e;if(r.fac===`cove`)return!1;if((W.dip?W.dip[r.fac]:null)===`war`){if((W.rep[r.fac]??0)<=-25)return!0;W.dip[r.fac]=`neutral`}return(r.aggro||0)>0||(W.rep[r.fac]??0)<=-25}if((tu[n]||[]).includes(r)||e.aggroFac===r||t.aggroFac===n)return!0;let i=W.fwars;if(i&&i.length){for(let e of i)if(e.a===n&&e.b===r||e.a===r&&e.b===n)return!0}return!!(W.dip&&(W.dip[n]===`allied`&&t.ai&&t.ai.target&&t.ai.target.isPlayer||W.dip[r]===`allied`&&e.ai&&e.ai.target&&e.ai.target.isPlayer))}function hp(e,t){if(!e||!t||!W.dip)return!1;let n=e.fac,r=t.fac;return!n||!r||n===r?!1:n===`player`?W.dip[r]===`allied`:r===`player`&&W.dip[n]===`allied`}function gp(e){return e>=50?`Allied`:e>=15?`Friendly`:e>-25?`Neutral`:e>-60?`Hostile`:`At War`}function _p(e,t){e in W.rep&&(W.rep[e]=Math.max(-100,Math.min(100,W.rep[e]+t)))}function vp(){let e=0;for(let t of Yl)e+=W.cargo[t];return e}var yp=[];function bp(e){yp.push(e)}function G(e,t=``){W.log.unshift(e),W.log.length>40&&(W.log.length=40);for(let n of yp)n(e,t)}var xp=`highwater.save`,K={ctx:null,on:!0,master:null,noise:null,last:{}};function Sp(e){let t=e.sampleRate*2,n=e.createBuffer(1,t,e.sampleRate),r=n.getChannelData(0),i=0;for(let e=0;e<t;e++){let t=Math.random()*2-1;i=(i+.02*t)/1.02,r[e]=i*3.5+t*.15}return n}function Cp(){if(K.ctx){K.ctx.state===`suspended`&&K.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;K.ctx=t,K.master=t.createGain(),K.master.gain.value=K.on?.8:0,K.master.connect(t.destination),K.noise=Sp(t);let n=t.createBufferSource();n.buffer=K.noise,n.loop=!0;let r=t.createBiquadFilter();r.type=`lowpass`,r.frequency.value=520;let i=t.createGain();i.gain.value=.22;let a=t.createOscillator();a.frequency.value=.11;let o=t.createGain();o.gain.value=.12,a.connect(o),o.connect(i.gain),a.start(),n.connect(r),r.connect(i),i.connect(K.master),n.start();let s=t.createBufferSource();s.buffer=K.noise,s.loop=!0,s.playbackRate.value=1.7;let c=t.createBiquadFilter();c.type=`bandpass`,c.frequency.value=900,c.Q.value=.6;let l=t.createGain();l.gain.value=.05,s.connect(c),c.connect(l),l.connect(K.master),s.start(),K.wind=l,K.windF=c}function wp(e){K.on=e,K.master&&(K.master.gain.value=e?.8:0)}function Tp(e,t){K.ctx&&(K.wind.gain.value=.04+Math.min(.12,e*.0025)+t*.08,K.windF.frequency.value=700+e*14)}function Ep(e,t){let n=performance.now();return K.last[e]&&n-K.last[e]<t?!1:(K.last[e]=n,!0)}function Dp(e=0,t=1){let n=K.ctx;if(!n||!K.on||!Ep(`boom`,45))return;let r=n.currentTime,i=Math.max(.05,1-e/1500)*.9*t,a=n.createBufferSource();a.buffer=K.noise,a.playbackRate.value=.6;let o=n.createBiquadFilter();o.type=`lowpass`,o.frequency.setValueAtTime(1600,r),o.frequency.exponentialRampToValueAtTime(120,r+.6);let s=n.createGain();s.gain.setValueAtTime(i,r),s.gain.exponentialRampToValueAtTime(.001,r+1.1),a.connect(o),o.connect(s),s.connect(K.master),a.start(r,Math.random()),a.stop(r+1.2);let c=n.createOscillator();c.type=`sine`,c.frequency.setValueAtTime(90,r),c.frequency.exponentialRampToValueAtTime(32,r+.5);let l=n.createGain();l.gain.setValueAtTime(i*.9,r),l.gain.exponentialRampToValueAtTime(.001,r+.6),c.connect(l),l.connect(K.master),c.start(r),c.stop(r+.65)}function Op(e=0){let t=K.ctx;if(!t||!K.on||!Ep(`crack`,60))return;let n=t.currentTime,r=Math.max(.04,1-e/900)*.5,i=t.createBufferSource();i.buffer=K.noise,i.playbackRate.value=2.5;let a=t.createBiquadFilter();a.type=`highpass`,a.frequency.value=1200;let o=t.createGain();o.gain.setValueAtTime(r,n),o.gain.exponentialRampToValueAtTime(.001,n+.25),i.connect(a),a.connect(o),o.connect(K.master),i.start(n,Math.random()),i.stop(n+.3)}function kp(e=0){let t=K.ctx;if(!t||!K.on||!Ep(`plop`,70))return;let n=t.currentTime,r=Math.max(.03,1-e/800)*.25,i=t.createBufferSource();i.buffer=K.noise;let a=t.createBiquadFilter();a.type=`bandpass`,a.frequency.value=700;let o=t.createGain();o.gain.setValueAtTime(r,n),o.gain.exponentialRampToValueAtTime(.001,n+.5),i.connect(a),a.connect(o),o.connect(K.master),i.start(n,Math.random()),i.stop(n+.55)}function Ap(){let e=K.ctx;if(!e||!K.on)return;let t=e.currentTime;for(let[n,r]of[[880,.25],[1760,.08],[2640,.05],[1320,.06]])for(let i of[0,.45]){let a=e.createOscillator();a.frequency.value=n;let o=e.createGain();o.gain.setValueAtTime(r,t+i),o.gain.exponentialRampToValueAtTime(5e-4,t+i+1.6),a.connect(o),o.connect(K.master),a.start(t+i),a.stop(t+i+1.7)}}function jp(){let e=K.ctx;if(!e||!K.on||!Ep(`coin`,80))return;let t=e.currentTime;for(let[n,r]of[[1320,0],[1980,.07]]){let i=e.createOscillator();i.type=`triangle`,i.frequency.value=n;let a=e.createGain();a.gain.setValueAtTime(.12,t+r),a.gain.exponentialRampToValueAtTime(.001,t+r+.25),i.connect(a),a.connect(K.master),i.start(t+r),i.stop(t+r+.3)}}function Mp(e=.6,t=1){let n=K.ctx;if(!n||!K.on||!Ep(`thunder`,900))return;let r=n.currentTime+e,i=Math.min(1,.55*t),a=n.createBufferSource();a.buffer=K.noise,a.playbackRate.value=.35;let o=n.createBiquadFilter();o.type=`lowpass`,o.frequency.setValueAtTime(900,r),o.frequency.exponentialRampToValueAtTime(90,r+3.2);let s=n.createGain();s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(i,r+.08),s.gain.exponentialRampToValueAtTime(i*.5,r+.9),s.gain.exponentialRampToValueAtTime(.001,r+3.6),a.connect(o),o.connect(s),s.connect(K.master),a.start(r,Math.random()),a.stop(r+3.8);let c=n.createOscillator();c.type=`sine`,c.frequency.setValueAtTime(55,r),c.frequency.exponentialRampToValueAtTime(28,r+2.5);let l=n.createGain();l.gain.setValueAtTime(i*.6,r),l.gain.exponentialRampToValueAtTime(.001,r+2.6),c.connect(l),l.connect(K.master),c.start(r),c.stop(r+2.7)}function Np(e=1){let t=K.ctx;if(!t||!K.on||!Ep(`wave`,500))return;let n=t.currentTime,r=t.createBufferSource();r.buffer=K.noise,r.playbackRate.value=.8;let i=t.createBiquadFilter();i.type=`lowpass`,i.frequency.setValueAtTime(2400,n),i.frequency.exponentialRampToValueAtTime(260,n+2);let a=t.createGain();a.gain.setValueAtTime(.75*e,n),a.gain.exponentialRampToValueAtTime(.001,n+2.4),r.connect(i),i.connect(a),a.connect(K.master),r.start(n,Math.random()),r.stop(n+2.5)}var Pp=t({OF:()=>Fp,REROLL_COST:()=>150,ZERO:()=>zp,addXp:()=>sm,assign:()=>im,bench:()=>Gp,bonusFor:()=>Kp,bonusText:()=>Zp,bump:()=>Hp,clsOf:()=>Jp,crewOf:()=>Wp,crewXp:()=>lm,dismiss:()=>om,epochNow:()=>dm,hire:()=>_m,hireCost:()=>$p,initOfficers:()=>nm,lvlFor:()=>em,normOfficers:()=>tm,officersTick:()=>xm,poolFor:()=>mm,power:()=>Bp,reroll:()=>gm,rotLeft:()=>fm,shipBonus:()=>qp,shipLabel:()=>Xp,slotsFor:()=>Yp,stars:()=>Qp,unassign:()=>am,validate:()=>rm}),Fp={player:()=>null,onChange:null},Ip={navigator:{speed:.03,turn:.05,wave:.06},gunner:{reload:.05,dmg:.045},quartermaster:{trade:.01,cargo:.07,profit:.07},boatswain:{repair:6e-4,sailRepair:.0012,brace:.07,wave:.04},sailingmaster:{upwind:.07,travel:.04,accel:.1},surgeon:{taken:.03,repairCost:.09,wave:.04}},Lp={speed:.3,turn:.45,wave:.5,reload:.4,dmg:.4,trade:.03,cargo:.6,profit:.6,repair:.006,sailRepair:.012,brace:.5,upwind:.5,travel:.35,accel:.9,taken:.3,repairCost:.6},Rp=()=>Object.fromEntries(Object.keys(Lp).map(e=>[e,0])),zp=Object.freeze(Rp()),Bp=e=>.5+.5*e.rank+.25*(e.lvl-1),Vp=new Map;function Hp(){Vp=new Map,Fp.onChange&&Fp.onChange()}var Up=e=>e===`flag`?`flag`:e==null?null:+e,Wp=e=>{let t=Up(e);return(W.officers||[]).filter(e=>e.ship===t)},Gp=()=>(W.officers||[]).filter(e=>e.ship==null);function Kp(e){let t=Up(e);if(Vp.has(t))return Vp.get(t);let n=Rp();for(let e of W.officers||[])if(e.ship===t){let t=Bp(e);for(let r in Ip[e.role])n[r]+=Ip[e.role][r]*t}for(let e in n)n[e]=Math.min(Lp[e],n[e]);return Vp.set(t,n),n}function qp(e){return!e||!W.officers||!W.officers.length?zp:e.isPlayer?Kp(`flag`):e.fac===`player`&&e.fid!=null?Kp(e.fid):zp}function Jp(e){let t=Up(e);if(t===`flag`){let e=Fp.player();return e?e.cls:`sloop`}let n=(W.fleet||[]).find(e=>e.fid===t);return n?n.cls:null}function Yp(e){let t=Jp(e);return t&&Xl[t]?Xl[t].officerSlots:0}function Xp(e){let t=Up(e);if(t===`flag`){let e=Fp.player();return(e?e.name:`Flagship`)+` (flagship)`}let n=(W.fleet||[]).find(e=>e.fid===t);return n?n.name:`?`}function Zp(e){let t=Bp(e),n=Ip[e.role],r=e=>`+`+Math.round(e*t*100)+`%`,i=e=>`−`+Math.round(e*t*100)+`%`;switch(e.role){case`navigator`:return r(n.speed)+` speed · `+r(n.turn)+` turn · `+i(n.wave)+` wave dmg`;case`gunner`:return i(n.reload)+` reload · `+r(n.dmg)+` cannon dmg`;case`quartermaster`:return r(n.trade)+` trade margin · `+r(n.cargo)+` cargo · `+r(n.profit)+` route profit`;case`boatswain`:return`+`+(n.repair*t*6e3).toFixed(1)+`% hull/min at sea · `+i(n.brace)+` brace cd`;case`sailingmaster`:return r(n.upwind)+` upwind · `+r(n.travel)+` travel · `+r(n.accel)+` accel`;case`surgeon`:return i(n.taken)+` dmg taken · `+i(n.repairCost)+` repair cost · `+i(n.wave)+` wave dmg`}return``}var Qp=e=>`★`.repeat(e)+`☆`.repeat(3-e),$p=(e,t)=>[0,450,1e3,2e3][e]+(t-1)*180;function em(e){let t=1;for(;t<5&&e>=gu[t];)t++;return t}function tm(e){let t=[],n=new Set;for(let r of Array.isArray(e)?e:[]){if(!r||r.id==null||n.has(+r.id)||!mu[r.role])continue;n.add(+r.id);let e=Math.max(1,Math.min(3,r.rank|0||1)),i=Math.max(0,+r.xp||0),a=Math.max(1,Math.min(5,r.lvl|0||em(i)));t.push({id:+r.id,name:String(r.name||`Officer`).slice(0,32),role:r.role,rank:e,lvl:a,xp:Math.max(i,gu[a-1]),ship:r.ship===`flag`?`flag`:r.ship==null?null:+r.ship,hired:+r.hired||0})}return t}function nm(){W.officers=tm(W.officers),W.nextOid=Math.max(+W.nextOid||1,...W.officers.map(e=>e.id+1),1),W.pools=W.pools&&typeof W.pools==`object`?W.pools:{},W.clock=+W.clock||0,rm(!1),Hp()}function rm(e=!0){let t=0,n=new Set((W.fleet||[]).map(e=>e.fid));for(let e of W.officers||[])e.ship!=null&&e.ship!==`flag`&&!n.has(e.ship)&&(e.ship=null,t++);for(let e of[`flag`,...n]){let n=Wp(e),r=Yp(e);for(let e=r;e<n.length;e++)n[e].ship=null,t++}return t&&(Hp(),e&&G(`👤 `+t+` officer`+(t>1?`s`:``)+` returned to Crew Quarters`,``)),t}function im(e,t){let n=(W.officers||[]).find(t=>t.id===+e);if(!n)return{ok:!1,msg:`Officer not found`};let r=Up(t);if(r==null)return n.ship=null,Hp(),{ok:!0,msg:n.name+` → Crew Quarters`};if(r!==`flag`&&!(W.fleet||[]).some(e=>e.fid===r))return{ok:!1,msg:`Ship not found`};if(n.ship===r)return{ok:!0,msg:n.name+` already serves there`};let i=Yp(r),a=Wp(r).length;return a>=i?{ok:!1,msg:Xp(r)+` has no free officer slot (`+a+`/`+i+`)`}:(n.ship=r,Hp(),{ok:!0,msg:n.name+` assigned to `+Xp(r)})}var am=e=>im(e,null);function om(e){let t=(W.officers||[]).findIndex(t=>t.id===+e);if(t<0)return{ok:!1,msg:`Officer not found`};let n=W.officers.splice(t,1)[0];return Hp(),{ok:!0,msg:n.name+` was paid off and left your service`}}function sm(e,t,n){if(!e||!(t>0))return 0;let r=e.lvl;return e.xp=Math.round((e.xp+t)*10)/10,e.lvl=Math.max(e.lvl,em(e.xp)),e.lvl>r&&(Hp(),n||G(`⭐ `+e.name+` (`+mu[e.role].name+`) reached Level `+e.lvl+`!`,`good`)),e.lvl-r}var cm={sail:[`navigator`,`sailingmaster`],combat:[`gunner`,`boatswain`,`surgeon`],trade:[`quartermaster`],storm:[`navigator`,`boatswain`,`surgeon`]};function lm(e,t,n){for(let r of Wp(e))sm(r,n*(cm[t]&&cm[t].includes(r.role)?2:1))}var um=900,dm=()=>Math.floor((W.clock||0)/um),fm=()=>um-(W.clock||0)%um,pm=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0};function mm(e){if(!e||e.fac===`cove`)return[];let t=dm(),n=W.pools[e.id];if(!n||n.epoch!==t||!Array.isArray(n.list)){let r=n&&n.epoch===t&&n.salt||0;n=W.pools[e.id]={epoch:t,salt:r,list:hm(e,t,r)}}return n.list}function hm(e,t,n){let r=kd(pm(e.id)^t*7919^n*104729),i=3+ +(r()<.5+(e.size||1)*.08),a=new Set((W.officers||[]).map(e=>e.name)),o=[],s=hu.slice();for(let c=0;c<i;c++){let i=s.splice(Math.floor(r()*s.length),1)[0],l=r(),u=(e.size||1)/5,d=l<.55-u*.25?1:l<.88-u*.12?2:3,f=1+Math.floor(r()*(d+1)),p=_u[Math.floor(r()*_u.length)];for(let e=0;e<12&&a.has(p);e++)p=_u[Math.floor(r()*_u.length)];a.add(p),o.push({key:e.id+`:`+t+`:`+n+`:`+c,name:p,role:i,rank:d,lvl:Math.min(5,f),cost:$p(d,Math.min(5,f))})}return o}function gm(e){if(!e||e.fac===`cove`)return{ok:!1,msg:`No tavern here`};if(W.gold<150)return{ok:!1,msg:`Need 150 gold`};W.gold-=150,mm(e);let t=W.pools[e.id];return t.salt=(t.salt||0)+1,t.list=hm(e,t.epoch,t.salt),{ok:!0,msg:`New faces at the `+e.name+` tavern`}}function _m(e,t,n=!0){let r=mm(e),i=r.findIndex(e=>e.key===t);if(i<0)return{ok:!1,msg:`That officer is no longer available`};let a=r[i];if(W.gold<a.cost)return{ok:!1,msg:`Need `+a.cost+` gold to hire `+a.name};W.gold-=a.cost,r.splice(i,1);let o={id:W.nextOid++,name:a.name,role:a.role,rank:a.rank,lvl:a.lvl,xp:gu[a.lvl-1],ship:null,hired:Math.round(W.clock||0)};W.officers.push(o);let s=`Crew Quarters`;return n&&Wp(`flag`).length<Yp(`flag`)&&(o.ship=`flag`,s=Xp(`flag`)),Hp(),G(`👤 Hired `+mu[o.role].icon+` `+o.name+` (`+mu[o.role].name+` `+Qp(o.rank)+`) → `+s,`good`),{ok:!0,officer:o,msg:`Hired `+o.name}}var vm=0,ym=null,bm=null;function xm(e,t,n,r){if(W.clock=(W.clock||0)+e,!t)return;if(ym!=null&&t.alive){let e=Math.hypot(t.x-ym,t.z-bm);e<200&&(vm+=e)}if(ym=t.x,bm=t.z,vm>=500&&(vm-=500,lm(`flag`,`sail`,2)),!W.officers||!W.officers.length)return;let i=(t,n)=>{!t.alive||n.repair<=0&&n.sailRepair<=0||(t.hp=Math.min(t.maxHp,t.hp+t.maxHp*n.repair*e),t.sails=Math.min(1,t.sails+n.sailRepair*e))};n||i(t,Kp(`flag`));for(let e of r||[])i(e,Kp(e.fid))}var Sm=t({BOW_ON:()=>Tm,STERN:()=>Em,WX:()=>q,clearAround:()=>Rm,fogAt:()=>Pm,initWeather:()=>Am,kindOf:()=>Fm,rogueInfo:()=>Gm,saveWeather:()=>jm,setCellAt:()=>Lm,spawnRogueWave:()=>Um,updateWeather:()=>Bm,weatherAt:()=>Nm,weatherLabel:()=>Im}),Cm=Math.random,wm=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Tm=40*Math.PI/180,Em=135*Math.PI/180,q={cells:[],nextId:1,local:{squall:0,storm:0,fog:0},kind:`clear`,force:null,detect:1,rogue:null,rogueT:32,lightT:5,flash:0,strainT:0,lastImpact:null,stats:{spawned:0,rode:0,hits:0},bolt:null,scene:null,player:()=>null,onSink:null,onRode:null,autoRogue:!0},Dm={storm:2,squall:2,fog:2};function Om(e,t,n,r=Cm){let i=e===`storm`?1500+r()*800:e===`squall`?1050+r()*750:1150+r()*850;return{id:q.nextId++,kind:e,x:t,z:n,r:i,sp:e===`fog`?1.4+r()*1.2:2.8+r()*3.2,cross:(r()-.5)*.8,life:1100+r()*1e3,age:0,str:e===`storm`?.92+r()*.08:.78+r()*.22}}function km(e,t,n){for(let r=0;r<40;r++){let r=(e()-.5)*(Ul.size-2400),i=(e()-.5)*(Ul.size-2400);if(t.every(e=>Math.hypot(e.x-r,e.z-i)>n))return{x:r,z:i}}return{x:(e()-.5)*Ul.size*.8,z:(e()-.5)*Ul.size*.8}}function Am(e,t){if(q.scene=e,q.cells=[],Array.isArray(t)&&t.length){for(let e of t)if(e&&bu[e.kind]&&e.kind!==`clear`&&isFinite(e.x)&&isFinite(e.z)){let t=Om(e.kind,+e.x,+e.z);t.r=+e.r||t.r,t.age=Math.min(+e.age||90,t.life-120),t.life=Math.max(t.age+120,+e.life||t.life),q.cells.push(t)}}if(!q.cells.length){let e=kd(2026),t=[{x:0,z:0}];for(let n in Dm)for(let r=0;r<Dm[n];r++){let r=km(e,t,4200),i=Om(n,r.x,r.z,e);i.age=120+e()*300,q.cells.push(i),t.push(r)}}V.wxDriven=!0,qu(null),Jm(e)}var jm=()=>q.cells.map(e=>({kind:e.kind,x:Math.round(e.x),z:Math.round(e.z),r:Math.round(e.r),age:Math.round(e.age),life:Math.round(e.life)})),Mm=e=>wm(0,90,e.age)*wm(0,90,e.life-e.age);function Nm(e,t){let n={squall:0,storm:0,fog:0};for(let r of q.cells){let i=Math.hypot(r.x-e,r.z-t);if(i>r.r)continue;let a=Mm(r)*r.str*wm(r.r,r.r*.5,i);a>n[r.kind]&&(n[r.kind]=a)}return n}function Pm(e,t){let n=0;for(let r of q.cells){if(r.kind!==`fog`)continue;let i=Math.hypot(r.x-e,r.z-t);i>r.r||(n=Math.max(n,Mm(r)*r.str*wm(r.r,r.r*.5,i)))}return n}function Fm(e){return e.storm>.45?`storm`:e.squall>.4||e.storm>.22?`squall`:e.fog>.42?`fog`:`clear`}var Im=()=>bu[q.kind];function Lm(e,t,n,r){let i=q.cells.filter(t=>t.kind===e).sort((e,r)=>Math.hypot(e.x-t,e.z-n)-Math.hypot(r.x-t,r.z-n))[0];return i||(i=Om(e,t,n),q.cells.push(i)),i.x=t,i.z=n,r&&(i.r=r),i.age=Math.max(i.age,100),i.life=Math.max(i.life,i.age+900),i}function Rm(e,t,n=6e3){for(let r of q.cells)if(Math.hypot(r.x-e,r.z-t)<n+r.r){let i=km(Cm,[{x:e,z:t}],n+r.r+400);r.x=i.x,r.z=i.z}}function zm(e,t){let n=km(Cm,t?[{x:t.x,z:t.z}]:[],4500+e.r),r=Om(e.kind,n.x,n.z);Object.assign(e,r,{id:e.id})}function Bm(e,t,n){for(let n of q.cells){n.age+=e;let r=V.wind.ang+n.cross;n.x+=Math.sin(r)*n.sp*e,n.z+=Math.cos(r)*n.sp*e,(n.age>n.life||Math.abs(n.x)>Ul.half+n.r*.6||Math.abs(n.z)>Ul.half+n.r*.6)&&zm(n,t)}let r=q.force?{squall:+q.force.squall||0,storm:+q.force.storm||0,fog:+q.force.fog||0}:t?Nm(t.x,t.z):{squall:0,storm:0,fog:0},i=q.local,a=Math.min(1,e*(q.force&&q.force.snap?60:.55));for(let e of[`squall`,`storm`,`fog`])i[e]+=(r[e]-i[e])*a;q.kind=Fm(i),V.rain=Math.min(1,Math.max(i.squall*.7,i.storm)),V.rainTarget=V.rain,V.storm=i.storm,V.wxWind=i.squall*.17+i.storm*.38,V.wxSea=i.squall*.55+i.storm*1.75,V.fogMul=1+i.fog*8+i.storm*.9+i.squall*.3,V.fogMix=i.fog,V.wxDark=Math.min(1,i.storm+i.squall*.35),q.detect=1-.65*i.fog,q.flash=Math.max(0,q.flash-e*6),i.storm>.5&&(q.lightT-=e,q.lightT<=0&&(q.lightT=3+Cm()*7,Hm())),V.flash=q.flash,q.bolt&&(q.bolt.visible=q.flash>.05,q.bolt.material.opacity=Math.min(1,q.flash*1.4)),!q.rogue&&Gu.rogue.active&&qu(null),t&&t.alive&&(q.strainT-=e,!n&&i.storm>.5&&t.sail>=2&&Math.cos(t.h-V.wind.ang)<-.35&&(t.sails=Math.max(.2,t.sails-.006*i.storm*e),q.strainT<=0&&(q.strainT=30,G(`⛈ Sails straining into the storm headwind — shorten sail!`,`bad`))),q.rogue?Km(e,t):q.autoRogue&&!n&&(i.storm>.55||i.squall>.85)&&(q.rogueT-=e*(i.storm>.55?1:.3),q.rogueT<=0&&(q.rogueT=25+Cm()*20,Vm(t)||Um())))}var Vm=e=>U.ports.some(t=>Math.abs(t.dock.x-e.x)<700&&Math.abs(t.dock.z-e.z)<700&&Math.hypot(t.dock.x-e.x,t.dock.z-e.z)<700);function Hm(){q.flash=1;let e=V.camera.position,t=Cm()*Math.PI*2,n=500+Cm()*700;Ym(e.x+Math.sin(t)*n,e.z+Math.cos(t)*n),Mp(.4+n/900,q.local.storm)}q.spawnRogueWave=e=>Um(e),q.info=()=>Gm(),q.setCellAt=(...e)=>Lm(...e),q.at=(e,t)=>Nm(e,t);function Um(e={}){let t=q.player();if(!t||!t.alive)return null;let n=e.fromRel==null?(Cm()-.5)*2*Math.PI:+e.fromRel,r=e.fromAbs==null?Md(t.h+n):+e.fromAbs,i=Md(r+Math.PI),a=e.speed||30,o=Math.max(5,e.eta==null?6.2:+e.eta),s=Math.sin(i),c=Math.cos(i),l=Math.max(a,a-(t.v||0)*Math.cos(t.h-i)),u=t.x*s+t.z*c,d=-t.x*c+t.z*s;return q.rogue={dir:i,fromAng:r,eta:o,speed:a,t:0,s:u-o*l,lat:d,done:!1,after:0,H:e.height||11,result:null,outran:!1,grow:0},q.stats.spawned++,Wm(q.rogue),q.rogue}function Wm(e){qu({active:!0,dx:Math.sin(e.dir),dz:Math.cos(e.dir),s:e.s,lat:e.lat,amp:e.H*e.grow,halfWidth:220,crestLen:50,steep:.55})}function Gm(){let e=q.rogue,t=q.player();if(!e||e.done||!t)return null;let n=Md(e.fromAng-t.h),r=Math.abs(n),i=Math.sin(e.dir),a=Math.cos(e.dir),o=t.x*i+t.z*a-e.s,s=e.speed-t.v*Math.cos(t.h-e.dir),c=r<=Tm?`bow`:r>=Em?`astern`:n>0?`port`:`starboard`;return{rel:n,deg:Math.round(n*180/Math.PI),zone:c,eta:Math.max(0,s>1?o/s:o/e.speed),dist:Math.max(0,o)}}function Km(e,t){let n=q.rogue;n.t+=e,n.s+=n.speed*e;let r=Math.sin(n.dir),i=Math.cos(n.dir),a=t.x*r+t.z*i,o=-t.x*i+t.z*r;if(n.done||(n.lat=o),!n.done&&a-n.s<=0&&qm(n,t),!n.done&&n.t>n.eta+14&&(n.done=!0,n.outran=!0,n.result={kind:`outran`,dmg:0},q.lastImpact=n.result,G(`🌊 You outran the rogue wave!`,`good`)),n.done&&(n.after+=e,n.after>4.5)){q.rogue=null,qu(null);return}n.grow=wm(0,2,n.t)*(n.done?1-wm(.3,4.5,n.after):1),Wm(n);let s=V.camera.position,c=Math.hypot(r*n.s-i*n.lat-s.x,i*n.s+r*n.lat-s.z);if(n.grow>.25&&c<1e3)for(let e=0;e<14;e++){let e=(Cm()-.5)*340,t=1-(Math.abs(e)/190)**4;if(t<.25)continue;let a=n.s+.55*n.H*n.grow*t,o=r*a-i*(n.lat+e),s=i*a+r*(n.lat+e),c=Zu(o,s);c<2.5||Mf(o,c+.3,s,r*(5+Cm()*7)+(Cm()-.5)*3,2+Cm()*4.5,i*(5+Cm()*7)+(Cm()-.5)*3,{c:[.92,.96,1],life:.9+Cm()*.8,size:1.8+Cm()*2.2,grow:3,grav:6,drag:.6,alpha:.5})}}function qm(e,t){e.done=!0;let n=Md(e.fromAng-t.h),r=Math.abs(n),i=n>0?`port`:`starboard`,a=r<=Tm?`bow`:r>=Em?`stern`:`broadside`;V.shake=1,Np(a===`bow`?.7:1);for(let e=0;e<4;e++)If(t.x+(Cm()-.5)*t.len,t.z+(Cm()-.5)*t.len,2);if(a===`bow`){t.pitch+=.42,t.y+=3,t.v*=.82,q.stats.rode++;let r=t.x+Math.sin(t.h)*t.len*.5,i=t.z+Math.cos(t.h)*t.len*.5;for(let e=0;e<40;e++)Mf(r,t.y+3,i,(Cm()-.5)*12,6+Cm()*10,(Cm()-.5)*12,{c:[.95,.97,1],life:1.2+Cm(),size:2.4+Cm()*2,grow:3,grav:9,drag:.4,alpha:.7});e.result={kind:a,side:`bow`,dmg:0,sails:0,rel:n},q.lastImpact=e.result,G(`🌊 Rode the rogue wave! Bow-on — no damage`,`good`),q.onRode&&q.onRode();return}let o=q.bonus?q.bonus(t):{wave:0},s=Math.min(.35,o.wave||0)+(t.braceT>0?.12:0),c=(a===`broadside`?.17:.14)*(1-s)*(t.C.waveResist??1),l=Math.round(t.maxHp*c),u=(a===`broadside`?.1:.07)*(1-s)*(t.C.waveResist??1);W.qaGod||(t.hp-=l,t.sails=Math.max(0,t.sails-u));let d=n>0?1:-1;a===`broadside`?(t.h=Md(t.h-d*.42),t.roll+=-d*.55,t.v*=.6):(t.pitch-=.32,t.v=Math.max(t.v,0)+5,t.h=Md(t.h+(Cm()-.5)*.5)),q.stats.hits++,e.result={kind:a,side:a===`stern`?`stern`:i,dmg:l,sails:u,rel:n},q.lastImpact=e.result,G(`🌊 Rogue wave slammed your `+(a===`stern`?`stern`:i+` broadside`)+`! -`+l+` hull`,`bad`),t.hp<=0&&q.onSink&&q.onSink(t)}function Jm(e){let t=new kr;t.setAttribute(`position`,new _r(new Float32Array(78),3)),q.bolt=new Ki(t,new Ri({color:0xe8f0ff,transparent:!0,opacity:0,fog:!1,depthWrite:!1})),q.bolt.frustumCulled=!1,q.bolt.visible=!1,e.add(q.bolt)}function Ym(e,t){let n=q.bolt.geometry.attributes.position,r=e,i=t;for(let e=0;e<26;e++){let t=520-e*20.8;n.setXYZ(e,r,Math.max(0,t),i),r+=(Cm()-.5)*40,i+=(Cm()-.5)*40}n.needsUpdate=!0}var J={list:[],player:null,nextId:1,balls:[],pending:[],crates:[],pool:{},respawn:[],vicT:{indie:Ql.indieFirstT},scene:null,farT:0,nearPorts:[],visCount:0,counts:{}},Y=Math.random,Xm=9.81,Zm=120,Qm={navy:[`HMS Resolute`,`HMS Valiant`,`HMS Sovereign`,`HMS Dauntless`,`HMS Thunderer`,`HMS Vanguard`,`HMS Albion`,`HMS Swiftsure`,`HMS Lion`,`HMS Indomitable`,`HMS Crown's Grace`,`HMS Defiance`,`HMS Implacable`,`HMS Steadfast`,`HMS Orion`,`HMS Gallant`,`HMS Tempest`,`HMS Warspite`,`HMS Unicorn`,`HMS Endeavour`],company:[`Golden Ledger`,`Saffron Star`,`Meridian Pride`,`Spice Maiden`,`Fortune of Indigo`,`Silk Countess`,`Ivory Crown`,`Pepper Royal`,`Lady Dividend`,`Merchant Prince`,`Gilded Gull`,`Cinnamon Queen`,`East Wind`,`Charter Royal`,`Goldwater Belle`],pirate:[`Black Gull`,`Widow's Wail`,`Red Tide`,`Sea Hag`,`Bonecutter`,`Salt Devil`,`Cutthroat Kate`,`Kraken's Due`,`Grinning Jack`,`Night Shark`,`Rusty Hook`,`Davy's Bride`,`Scarlet Vane`,`Blackreef Fury`,`Gallows Wind`,`Rum Runner`,`Mad Molly`,`Iron Maw`],indie:[`Lucky Herring`,`Morning Tern`,`Saltmere Lass`,`Patience`,`Driftwood Dan`,`Coral Queen`,`Old Faithful`,`Pelican`,`Sea Sparrow`,`Bonny Wave`,`Westwind`,`Tidewalker`,`Marigold`,`Grey Heron`,`Sweet Providence`,`Kingfisher`,`Hearth & Home`,`Second Chance`,`Sandpiper`,`Starling`],player:[`Fuma`,`Laurel`,`Golden Hope`,`Abide`,`Highwater`,`Redwood`,`Faithful`,`Sovereign Grace`,`Morning Star`,`Steadfast Heart`,`Ember`,`Harbinger`]},$m={};function eh(e){let t=Qm[e]||Qm.indie;$m[e]=($m[e]||0)+1;let n=$m[e]-1;return t[n%t.length]+(n>=t.length?` `+[`II`,`III`,`IV`,`V`][Math.floor(n/t.length-1)%4]:``)}function th(e,t,n){let r=Math.cos(e.h),i=Math.sin(e.h);return[e.x+t*r+n*i,e.z-t*i+n*r]}function nh(e,t,n){let r=t-e.x,i=n-e.z,a=Math.cos(e.h),o=Math.sin(e.h);return[r*a-i*o,r*o+i*a]}var rh=(e,t)=>Math.atan2(t.x-e.x,t.z-e.z),ih=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function ah(e){let t=Xl[e.cls],n=ip(e.cls),r=e.fac,i=e.isPlayer?1+.2*W.up.hull:r===`navy`?1.1:r===`pirate`?.95:1,a=e.role===`trade`||e.role===`fish`,o={id:J.nextId++,cls:e.cls,C:t,info:n,fac:r,x:e.x,z:e.z,y:0,h:e.h||0,v:e.v||0,vCmd:null,sail:e.isPlayer?0:2,rudder:0,hp:t.hp*i,maxHp:t.hp*i,sails:1,alive:!0,sinkT:0,reload:[0,0],mortarCd:0,braceT:0,braceCd:0,role:e.role||`trade`,home:e.home||null,name:e.name||eh(r),isPlayer:!!e.isPlayer,fid:e.fid||null,leader:e.leader||null,slot:0,ai:{scanT:Y(),navT:0,navH:e.h||0,target:null,dest:e.dest||null,wait:0,wp:null,wps:null,wpi:0,stuckT:0,lx:e.x,lz:e.z,phase:`out`},aggro:0,aggroFac:null,gold:Math.round((a?140+Y()*260:50+Y()*120)*t.tier*(r===`company`?1.5:1)),cargo:{},cargoCost:{},vis:null,furl:1,pitch:0,roll:0,heel:0,len:t.len,beam:t.beam,ramCd:0,burnT:0,grounded:0,lastBy:null};if(!e.isPlayer&&r!==`player`){let e=Math.round(t.cargo*(a?.4+Y()*.4:.1+Y()*.2));for(let t=0;t<e;t++){let e=Yl[Y()*Yl.length|0];o.cargo[e]=(o.cargo[e]||0)+1}}return e.hpFrac&&(o.hp=o.maxHp*e.hpFrac),J.list.push(o),o}function oh(e){return(.8+.28*(.5+.5*Math.cos(e-V.wind.ang)))*V.wind.str}function sh(e){let t=e.C,n=e.sail===0?0:e.sail===1?t.full*.5:e.sail===2?t.full:t.travel;if(e.fac===`player`){n*=1+.05*W.up.sail;let t=qp(e);(t.speed||t.travel||t.upwind)&&(n*=1+t.speed+(e.sail===3?t.travel:0)+t.upwind*(.5-.5*Math.cos(e.h-V.wind.ang)))}return n*oh(e.h)*(.45+.55*e.sails)*(.72+.28*Math.max(0,e.hp)/e.maxHp)}function ch(e,t){let n=e.vCmd==null?sh(e):e.vCmd;(!e.alive||e.frozen)&&(n=0);let r=e.fac===`player`?qp(e):null,i=n-e.v;e.v+=Math.max(-5*t,Math.min(e.C.accel*(r?1+r.accel:1)*t*(e.vCmd==null?1:1.6),i));let a=e.C.turn*(r?1+r.turn:1)*(.3+.7*Math.min(1,Math.abs(e.v)/12))*(e.sail===3?.65:1);if(e.h=Md(e.h-e.rudder*a*t),e.x+=Math.sin(e.h)*e.v*t,e.z+=Math.cos(e.h)*e.v*t,Ld(e.x+Math.sin(e.h)*e.len*.45,e.z+Math.cos(e.h)*e.len*.45)>-(e.C.draft||2.5)?(e.isPlayer&&e.v>7&&e.alive&&(Kh(e,(e.v-7)*4,null,`ground`),e.grounded||G(`⚠️ Ran aground!`,`bad`)),e.v=Math.min(e.v,1.2),e.x-=Math.sin(e.h)*1.2,e.z-=Math.cos(e.h)*1.2,e.grounded=1.5):e.grounded>0&&(e.grounded-=t),Ld(e.x,e.z)>-2){let t=Rd(e.x,e.z);if(t){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r)||1;e.x+=n/i*4,e.z+=r/i*4}}let o=Ul.half-150;Math.abs(e.x)>o&&(e.x=Math.sign(e.x)*o,e.isPlayer?e.v*=.9:e.h=Md(e.h+Math.PI)),Math.abs(e.z)>o&&(e.z=Math.sign(e.z)*o,e.isPlayer?e.v*=.9:e.h=Md(e.h+Math.PI)),e.heel+=(-e.rudder*Math.min(1,e.v/18)*.085-e.heel)*Math.min(1,t*2);for(let n=0;n<2;n++)e.reload[n]>0&&(e.reload[n]-=t);e.mortarCd>0&&(e.mortarCd-=t),e.braceT>0&&(e.braceT-=t),e.braceCd>0&&(e.braceCd-=t),e.ramCd>0&&(e.ramCd-=t),e.aggro>0&&(e.aggro-=t)}function lh(e,t){let n=e.len*.42,r=e.beam*.5,i=Math.sin(e.h),a=Math.cos(e.h),o=Zu(e.x,e.z),s=Zu(e.x+i*n,e.z+a*n),c=Zu(e.x-i*n,e.z-a*n),l=Zu(e.x+a*r,e.z-i*r),u=Zu(e.x-a*r,e.z+i*r),d=(o*2+s+c+l+u)/6,f=Math.min(1,t*4);e.y+=(d-e.y)*f,e.pitch+=(Math.atan2(s-c,n*2)*.8-e.pitch)*f,e.roll+=(Math.atan2(l-u,r*2)*.6+e.heel-e.roll)*f}function uh(e){let t=e.cls+`:`+e.fac,n=J.pool[t];e.vis=n&&n.length?n.pop():pp(e.cls,e.fac),J.scene.add(e.vis.group)}function dh(e){e.vis&&(J.scene.remove(e.vis.group),(J.pool[e.vis.key]=J.pool[e.vis.key]||[]).push(e.vis),e.vis=null)}function fh(e){dh(e)}function ph(e,t){let n=e.vis,r=n.group,i=e.alive?0:e.sinkT;r.position.set(e.x,e.y*.85-i*i*.12-i*.4,e.z),r.rotation.set(-e.pitch+(e.alive?0:-i*.04),e.h,e.roll+(e.alive?0:i*.07));let a=e.alive?[.06,.55,1,1][e.sail]:.4,o=e.vCmd!=null&&e.alive?Math.max(.35,Math.min(1,e.v/(e.C.full*.85))):a;e.furl+=(o-e.furl)*Math.min(1,t*1.5),n.U.uFurl.value=e.furl,n.U.uBill.value=(.55+.45*V.wind.str)*(.6+.4*oh(e.h)),n.U.uSide.value=Math.cos(e.h)*Math.sin(V.wind.ang)-Math.sin(e.h)*Math.cos(V.wind.ang)>0?1:-1,n.U.uTatter.value=1-e.sails}var mh=e=>U.ports.filter(t=>t.fac===e);function hh(e,t=160){let n=Y()*Math.PI*2;for(let r=0;r<12;r++){let i=e.dock.x+Math.cos(n+r)*t*(.5+Y()),a=e.dock.z+Math.sin(n+r)*t*(.5+Y());if(Ld(i,a)<-12)return{x:i,z:a}}return{x:e.dock.x,z:e.dock.z}}function gh(e,t,n,r,i={}){let a=hh(e,220);return ah({cls:t,fac:n,x:a.x,z:a.z,h:e.island.ha+(Y()-.5),role:r,home:e.id,...i})}function _h(){let e=kd(77);for(let t of mh(`navy`)){let n=t.capital?2:1;for(let r=0;r<n;r++){let n=gh(t,r===1?`galleon`:`frigate`,`navy`,`patrol`);n.ai.wps=yh(t,2800+e()*1500);for(let e=0;e<2;e++)gh(t,`brig`,`navy`,`escort`,{leader:n}).slot=e}}for(let e=0;e<3;e++){let t=gh(mh(`navy`)[e%5],e===0?`frigate`:`brig`,`navy`,`patrol`);t.ai.wps=bh()}for(let t of mh(`company`)){let n=t.capital?2:1;for(let r=0;r<n;r++){let n=gh(t,r===1||t.size>=4&&e()<.4?`galleon`:`merchant`,`company`,`trade`),i=t.size>=4?2:1;for(let e=0;e<i;e++)gh(t,e===0&&t.size>=4?`frigate`:`brig`,`company`,`escort`,{leader:n}).slot=e}gh(t,`schooner`,`company`,`trade`)}for(let e of mh(`pirate`)){let t=e.size+1;for(let n=0;n<t;n++){let t=gh(e,e.capital&&n===0?`frigate`:[`schooner`,`brig`,`sloop`,`schooner`,`brig`][n%5],`pirate`,`hunt`);t.ai.wps=xh(e)}}for(let e=0;e<3;e++){let t=ah({cls:e===2?`brig`:e?`schooner`:`sloop`,fac:`pirate`,x:[2400,-2600,600][e],z:[1600,2600,-2900][e],h:Y()*6,role:`hunt`,home:`rumrunners_rest`});t.ai.wps=Ch()}for(let e of mh(`indie`)){let t=e.size,n=t>=3?3:2;for(let t=0;t<n;t++)gh(e,`sloop`,`indie`,`fish`);let r=t>=4?4:+(t>=2);for(let t=0;t<r;t++)gh(e,t===3?`galleon`:t===2?`merchant`:`schooner`,`indie`,`trade`);t>=3&&gh(e,`merchant`,`indie`,`trade`)}sg(),J.target={};for(let e of J.list)J.target[e.fac+`:`+e.role]=(J.target[e.fac+`:`+e.role]||0)+1}function vh(e,t){for(let n=0;n<20;n++){let r=e+(Y()-.5)*n*200,i=t+(Y()-.5)*n*200;if(Ld(r,i)<-15&&Math.abs(r)<9600&&Math.abs(i)<9600)return{x:r,z:i}}return{x:e,z:t}}function yh(e,t){let n=[],r=U.ports.filter(t=>t.fac!==`pirate`&&t.fac!==`cove`&&Math.hypot(t.x-e.x,t.z-e.z)<5500);for(let i=0;i<5;i++){let i=r[Y()*r.length|0]||e;n.push(vh((i.dock.x+e.dock.x)/2+(Y()-.5)*t,(i.dock.z+e.dock.z)/2+(Y()-.5)*t))}return n}function bh(){return[vh(-1500,-1200),vh(1500,-2500),vh(2600,1800),vh(-1200,3200),vh(-3e3,600)].sort(()=>Y()-.5)}function xh(e){let t=[];for(let n=0;n<5;n++){let n=Y()*Math.PI*2,r=1500+Y()*4e3;t.push(vh(e.x+Math.cos(n)*r,e.z+Math.sin(n)*r))}return t}function Sh(e){let t=[];for(let n=0;n<6;n++){let r=n/6*Math.PI*2;t.push(vh(e.x+Math.cos(r)*(e.island.r+520),e.z+Math.sin(r)*(e.island.r+520)))}return t}function Ch(){return[vh(1800,2e3),vh(-2e3,2200),vh(-600,-2600),vh(2400,-600),vh(300,3800)].sort(()=>Y()-.5)}function wh(e){let t=U.portById[e.home],n=U.ports.filter(t=>!e.C.minPort||t.size>=e.C.minPort).filter(t=>t.fac!==`cove`&&t.id!==(e.ai.dest&&e.ai.dest.id)&&(t.fac!==`pirate`||e.fac===`pirate`)&&(t.fac===e.fac||e.fac!==`company`||t.fac===`indie`)&&t.fac!==`player`||t.fac===`player`&&e.fac===`indie`&&Y()<.3),r=n.filter(t=>Math.hypot(t.x-e.x,t.z-e.z)<7500&&Math.hypot(t.x-e.x,t.z-e.z)>900),i=r.length?r:n;return i[Y()*i.length|0]||t}function Th(e,t,n){for(let r of[.4,.75,1])if(Ld(e.x+Math.sin(t)*n*r,e.z+Math.cos(t)*n*r)>-7)return!0;return!1}function Eh(e,t,n){let r=e.ai;if(r.navT-=n,r.navT>0)return r.navH;r.navT=.45+Y()*.2;let i=Math.max(160,e.v*7+e.len*2),a=t;if(Th(e,t,i)){a=t+Math.PI*.6;for(let n of[.35,-.35,.7,-.7,1.05,-1.05,1.45,-1.45,2,-2])if(!Th(e,t+n,i)){a=t+n;break}}return r.navH=a,a}function Dh(e,t,n){let r=Md(Eh(e,t,n)-e.h);e.rudder=Math.max(-1,Math.min(1,-r*2.4))}function Oh(e){let t=e.role===`fish`?500:e.fac===`player`&&e.role===`escort`?750:950,n=null,r=t,i=e.fac===`player`&&e.role===`escort`&&J.player?J.player:e,a=t*(q.detect??1);for(let t of J.list){if(!t.alive||t===e)continue;let o=Math.hypot(t.x-i.x,t.z-i.z);if(!(t.fac===`player`&&e.fac!==`player`&&o>a)&&o<r&&mp(e,t)){if(e.role===`hunt`&&t.fac!==`player`&&t.C.tier>e.C.tier+1)continue;r=o,n=t}}return n}function kh(e){return .5*Math.asin(Math.min(1,Math.max(0,e)*Xm/14400))}function Ah(e,t,n,r){let i=ih(e,t),a=rh(e,t),o=Md(a-e.h),s=Md(a-Math.PI/2),c=Md(a+Math.PI/2),l=Math.abs(Md(s-e.h))<Math.abs(Md(c-e.h))?s:c,u=l,d=Math.max(0,Math.min(.85,(i-230)/380));if(u=Md(l+Md(a-l)*d),i<95&&(u=Md(l+Md(a+Math.PI-l)*.45)),Dh(e,u,n),e.vCmd=null,e.sail=i>700||e.C.tier<=2?2:1,r&&e.cls===`victoria`&&e.mortarCd<=0&&i>300&&i<800&&Y()<.05&&Rh(e,t.x+Math.sin(t.h)*t.v*3,t.z+Math.cos(t.h)*t.v*3),!(!r||i>440)){for(let n of[1,-1]){let r=Md(o-n*Math.PI/2);if(Math.abs(r)<.32&&e.reload[n>0?0:1]<=0){let r=i/Zm,a=t.x+Math.sin(t.h)*t.v*r*.85,o=t.z+Math.cos(t.h)*t.v*r*.85;Ih(e,n,Math.hypot(a-e.x,o-e.z)*(.94+Y()*.1),`round`,Md(Math.atan2(a-e.x,o-e.z)-(e.h+n*Math.PI/2)))}}t.fac===`player`&&e.C.tier>=4&&e.mortarCd<=0&&i>300&&i<800&&Y()<.02&&Rh(e,t.x+Math.sin(t.h)*t.v*3,t.z+Math.cos(t.h)*t.v*3)}}function jh(e,t,n){let r=e.ai;J.player,r.scanT-=t,r.scanT<=0&&(r.scanT=.9+Y()*.4,r.target=Oh(e));let i=r.target;i&&(!i.alive||ih(e,i)>1400)&&(i=r.target=null);let a=[`patrol`,`hunt`,`escort`,`raid`,`sortie`].includes(e.role)||e.fac===`navy`;if(e.fac===`player`)return Nh(e,t,n,i);if(i){if(a||e.C.guns>=14&&i.C.tier<=e.C.tier)return Ah(e,i,t,n);if(Dh(e,Md(rh(i,e)),t),e.vCmd=null,e.sail=3,n&&ih(e,i)<380){let t=Md(rh(e,i)-e.h);for(let n of[1,-1])Math.abs(Md(t-n*Math.PI/2))<.4&&e.reload[n>0?0:1]<=0&&Ih(e,n,ih(e,i),`round`)}return}if(e.vCmd=null,e.role===`escort`){let n=e.leader;if(!n||!n.alive){e.role=e.fac===`company`?`trade`:`patrol`,e.role===`patrol`&&(e.ai.wps=bh());return}let r=[[-45,-60],[45,-60],[0,-110]][e.slot%3],[i,a]=th(n,r[0],r[1]),o=Math.hypot(i-e.x,a-e.z);Dh(e,o>25?Math.atan2(i-e.x,a-e.z):n.h,t),e.vCmd=Math.max(0,n.v+Math.max(-6,Math.min(12,(o-10)*.12)))*(Math.abs(Md(Math.atan2(i-e.x,a-e.z)-e.h))>1.6&&o<80?.6:1);return}if(e.role===`trade`){r.dest||(r.dest=wh(e));let i=r.dest.dock,a=Math.hypot(i.x-e.x,i.z-e.z);if(r.wait>0){r.wait-=t,e.sail=0,e.rudder=0,r.wait<=0&&(r.dest=wh(e));return}if(a<200){r.wait=n?20+Y()*25:6,e.home=r.dest.id;return}e.sail=a<600?1:2,Dh(e,Math.atan2(i.x-e.x,i.z-e.z),t);return}if(e.role===`fish`){let n=U.portById[e.home];if((!r.wp||Math.hypot(r.wp.x-e.x,r.wp.z-e.z)<60)&&(r.wp&&Y()<.5&&(r.wait=10+Y()*20),r.wp=vh(n.dock.x+(Y()-.5)*2200,n.dock.z+(Y()-.5)*2200)),r.wait>0){r.wait-=t,e.sail=0;return}e.sail=1,Dh(e,Math.atan2(r.wp.x-e.x,r.wp.z-e.z),t);return}if(e.role===`raid`){let r=U.portById[e.ai.raidPort];if(!r){e.role=`hunt`;return}let i=r.towers.find(e=>e.alive),a=Math.hypot(r.dock.x-e.x,r.dock.z-e.z);if(i&&a<700){Math.hypot(i.x-e.x,i.z-e.z),Ah(e,{x:i.x,z:i.z,h:0,v:0,fac:`player`,C:{tier:1}},t,n);return}if(!i&&a<400){if(r.stockpile)for(let e of Yl)r.stockpile[e]=Math.floor(r.stockpile[e]*.7);G(`☠️ Raiders plundered `+r.name+`!`,`bad`),e.role=`hunt`,e.ai.wps=xh(U.portById.blackreef);return}e.sail=2,Dh(e,Math.atan2(r.dock.x-e.x,r.dock.z-e.z),t);return}if(e.role===`sortie`){let n=U.portById[e.ai.sortie];if(!n){e.role=`patrol`,e.ai.wps=null;return}let r=Math.hypot(n.dock.x-e.x,n.dock.z-e.z);if(r<750){e.role=`patrol`,e.ai.wps=Sh(n),e.ai.wpi=0;return}e.sail=2,Dh(e,Math.atan2(n.dock.x-e.x,n.dock.z-e.z),t);let i=e.leader;i&&i.alive&&i!==e&&i.role===`sortie`&&e.C.full>i.C.full&&r<Math.hypot(n.dock.x-i.x,n.dock.z-i.z)-120&&(e.vCmd=Math.max(4,i.v));return}r.wps||(r.wps=e.fac===`pirate`?xh(U.portById[e.home]||U.ports[0]):bh());let o=r.wps[r.wpi%r.wps.length];Math.hypot(o.x-e.x,o.z-e.z)<150&&r.wpi++,e.sail=e.fac===`navy`?1+r.wpi%2:2,Dh(e,Math.atan2(o.x-e.x,o.z-e.z),t)}var Mh=[[-55,-55],[55,-55],[-95,-125],[95,-125],[0,-150],[-140,-190],[140,-190],[-60,-230],[60,-230],[0,-280],[-180,-260],[180,-260]];function Nh(e,t,n,r){let i=e.ai,a=J.player,o=W.fleet.find(t=>t.fid===e.fid);if(!o)return;let s=o.role;e.role=s;let c=U.portById[o.home];if(s===`escort`&&a&&a.alive){if(r&&ih(r,a)<900&&ih(e,a)<1100)return Ah(e,r,t,n);let i=W.fleet.filter(e=>e.role===`escort`),s=Mh[Math.max(0,i.indexOf(o))%Mh.length],[c,l]=th(a,s[0],s[1]),u=Math.hypot(c-e.x,l-e.z),d=Math.atan2(c-e.x,l-e.z),f=-((c-e.x)*Math.sin(e.h)+(l-e.z)*Math.cos(e.h));u>2500&&(e.x=c-Math.sin(a.h)*40,e.z=l-Math.cos(a.h)*40,e.h=a.h,e.v=a.v),Dh(e,u>30?d:a.h,t),e.sail=2,e.vCmd=Math.max(0,Math.min(e.C.travel*1.15,a.v+Math.max(-8,Math.min(16,-f*.15+(u>30&&Math.abs(Md(d-e.h))<1?u*.06:0)))))}else{if(r&&s===`patrol`&&ih(e,c.dock)<1800)return Ah(e,r,t,n);if(r&&s!==`docked`)Dh(e,Md(rh(r,e)),t),e.vCmd=null,e.sail=3;else if(e.vCmd=null,s===`docked`||!c){let n=W.fleet.indexOf(o),r=c.island.ha+(n-2)*.12,i=c.dock.x+Math.cos(r)*150,a=c.dock.z+Math.sin(r)*150,s=Math.hypot(i-e.x,a-e.z);s>40?(e.sail=s>400?2:1,Dh(e,Math.atan2(i-e.x,a-e.z),t)):(e.sail=0,e.rudder=0)}else if(s===`patrol`){if(!i.wps||i.wpsFor!==c.id){i.wps=[];for(let e=0;e<8;e++){let t=e/8*Math.PI*2;i.wps.push(vh(c.x+Math.cos(t)*(c.island.r+650),c.z+Math.sin(t)*(c.island.r+650)))}i.wpsFor=c.id}let n=i.wps[i.wpi%8];Math.hypot(n.x-e.x,n.z-e.z)<140&&i.wpi++,e.sail=1,Dh(e,Math.atan2(n.x-e.x,n.z-e.z),t)}else if(s===`trade`){let r=o.routeId==null?null:W.routes.find(e=>e.id===o.routeId);if(r&&r.stops.length>=2)return Ph(e,o,r,t,n);o.routeId!=null&&(o.routeId=null);let a=U.portById[o.dest]||U.portById.saltmere,s=i.phase===`out`?a:c,l=s.dock,u=Math.hypot(l.x-e.x,l.z-e.z);if(i.wait>0){i.wait-=t,e.sail=0,e.rudder=0,i.wait<=0&&(i.phase=i.phase===`out`?`back`:`out`);return}if(u<200){i.wait=n?10:4,Fh(e,o,s,c,a);return}e.sail=u<500?1:2,Dh(e,Math.atan2(l.x-e.x,l.z-e.z),t)}}}function Ph(e,t,n,r,i){let a=e.ai,o=n.stops.length;a.routeId!==n.id&&(a.routeId=n.id,a.stopIdx=0,a.wait=0,a.rtStarted=!1,a.wps=null),a.stopIdx=((a.stopIdx|0)%o+o)%o;let s=U.portById[n.stops[a.stopIdx].portId];if(!s){a.stopIdx=(a.stopIdx+1)%o;return}let c=s.dock,l=Math.hypot(c.x-e.x,c.z-e.z);a.wait>0?(a.wait-=r,e.sail=0,e.rudder=0):l<200?(a.wait=i?10:4,J.routeArrive&&J.routeArrive(e,t,n,a.stopIdx,i),a.stopIdx=(a.stopIdx+1)%o):(e.sail=l<500?1:2,Dh(e,Math.atan2(c.x-e.x,c.z-e.z),r))}function Fh(e,t,n,r,i){if(n===i){let n=Math.hypot(i.x-r.x,i.z-r.z)/1e3,a=r.levels.harbor,o=Math.round((e.C.cargo*(2+a*.35)+n*22)*(1+qp(e).profit));W.gold+=o,W.stats.tradeIncome+=o,t.trips=(t.trips||0)+1,t.profit=(t.profit||0)+o;let s=i.prod[0]||`timber`,c=Math.min(Math.round(e.C.cargo*.6),Math.max(0,Math.floor(i.stock[s]*.5)));i.stock[s]-=c,e.cargo={[s]:c},jp(),G(`⚖️ `+e.name+` sold exports at `+i.name+` (+`+o+` gold), loading `+c+` `+s)}else{if(r.stockpile)for(let t in e.cargo)r.stockpile[t]=(r.stockpile[t]||0)+e.cargo[t];let t=Object.values(e.cargo).reduce((e,t)=>e+t,0);t&&G(`📦 `+e.name+` unloaded `+t+` `+Object.keys(e.cargo)[0]+` at `+r.name),e.cargo={}}}function Ih(e,t,n,r=`round`,i=0){let a=t>0?0:1;if(!e.alive||e.reload[a]>0)return!1;let o=e.fac===`player`?qp(e):null,s=e.C,c=kh(n),l=(e.isPlayer?1+.15*W.up.cannon:e.fac===`player`?1.05:1)*(o?1+o.dmg:1);return e.reload[a]=(e.isPlayer?5.2*(1-.1*W.up.cannon):6.5+Y()*1.5)*(r===`chain`?1.15:1)*(o?1-o.reload:1),e.info.fire.forEach((n,a)=>J.pending.push({t:s.decks===3?n.deck*.6+n.idx*.05+Y()*.04:a*.075+Y()*.05,s:e,g:n,side:t,th:c,kind:r,yawAdj:Math.max(-.25,Math.min(.25,i)),dmg:s.dmg*l*(r===`chain`?.45:1)})),!0}function Lh(e){let t=e.s;if(!t.alive)return;let[n,r]=th(t,e.side*(e.g.x+1.1),e.g.z),i=t.y+e.g.y,a=t.h+e.side*Math.PI/2+e.yawAdj+(Y()-.5)*.06,o=e.th+(Y()-.5)*.018,s=Zm*(.985+Y()*.03),c=Math.sin(a)*Math.cos(o)*s+Math.sin(t.h)*t.v,l=Math.cos(a)*Math.cos(o)*s+Math.cos(t.h)*t.v,u=Math.sin(o)*s;J.balls.push({x:n,y:i,z:r,vx:c,vy:u,vz:l,owner:t,fac:t.fac,kind:e.kind,dmg:e.dmg,alive:!0,life:9});let d=Wh(n,r);if(d<2e3){Ff(n+Math.sin(a)*1.5,i,r+Math.cos(a)*1.5);for(let e=0;e<2;e++)Pf(n+Math.sin(a)*(2+e*2),i+.3,r+Math.cos(a)*(2+e*2),Math.sin(a)*5+Math.sin(t.h)*t.v*.7,Math.cos(a)*5+Math.cos(t.h)*t.v*.7,1.1);Dp(d,t.isPlayer?1:.8)}}function Rh(e,t,n){if(!e.alive||e.mortarCd>0)return!1;e.mortarCd=(e.isPlayer?11:16)*(e.fac===`player`?1-qp(e).reload:1);for(let r=0,i=e.cls===`victoria`?6:3;r<i;r++)J.pending.push({t:r*.35,mortar:!0,s:e,tx:t+(Y()-.5)*22,tz:n+(Y()-.5)*22});return!0}function zh(e){let t=e.s;if(!t.alive)return;let n=3.4,r=t.y+4,i=(e.tx-t.x)/n,a=(e.tz-t.z)/n,o=(0-r)/n+.5*Xm*n;J.balls.push({x:t.x,y:r,z:t.z,vx:i,vy:o,vz:a,owner:t,fac:t.fac,kind:`mortar`,dmg:85*(t.isPlayer?1+.15*W.up.cannon:1),alive:!0,life:6});let s=Wh(t.x,t.z);s<2e3&&(Ff(t.x,r+1,t.z),Pf(t.x,r+1,t.z,0,0,1.6),Dp(s,1.3))}function Bh(e,t,n){let r=Math.hypot(n.x-t.x,n.z-t.z)/Zm,i=n.x+Math.sin(n.h)*n.v*r,a=n.z+Math.cos(n.h)*n.v*r,o=kh(Math.hypot(i-t.x,a-t.z))+(Y()-.5)*.02,s=Math.atan2(i-t.x,a-t.z)+(Y()-.5)*.05,c=t.y+13.5;J.balls.push({x:t.x+Math.sin(s)*7,y:c,z:t.z+Math.cos(s)*7,vx:Math.sin(s)*Math.cos(o)*Zm,vy:Math.sin(o)*Zm-.6,vz:Math.cos(s)*Math.cos(o)*Zm,owner:{fac:e.fac,tower:!0,port:e,isPlayer:!1},fac:e.fac,kind:`round`,dmg:34+e.levels.fort*3,alive:!0,life:8});let l=Wh(t.x,t.z);l<2200&&(Ff(t.x+Math.sin(s)*7,c,t.z+Math.cos(s)*7),Pf(t.x+Math.sin(s)*9,c,t.z+Math.cos(s)*9,Math.sin(s)*4,Math.cos(s)*4,1.5),Dp(l,1.1))}var Vh=0,Hh=0;function Uh(e,t){Vh=e,Hh=t}var Wh=(e,t)=>Math.hypot(e-Vh,t-Hh);function Gh(e,t){let[n,r]=nh(t,e.x,e.z);if(Math.abs(r)>t.len*.55||Math.abs(n)>t.beam*1.2)return 0;let i=r/t.len+.5,a=t.info.S,o=a.w(Math.max(0,Math.min(1,i)))+.5,s=e.y-t.y;return Math.abs(r)<t.len*.5&&Math.abs(n)<o&&s<a.rail(i)+1.4&&s>-1.5?1:Math.abs(n)<t.beam*1.1&&Math.abs(r)<t.len*.42&&s>a.F&&s<t.info.top?2:0}function Kh(e,t,n,r=`round`,i,a,o){if(e.alive&&!(n&&!e.boarded&&hp(e,n))){if(e.braceT>0&&(t*=e.isPlayer?Math.max(.22,.4-.05*W.up.ram):.5),e.fac===`player`){let n=qp(e).taken;n&&(t*=1-n)}if(e.isPlayer&&W.qaGod&&(t=0),r===`chain`&&(e.sails=Math.max(0,e.sails-t*.0045),t*=.35),r===`sail`&&(e.sails=Math.max(0,e.sails-t*.0012),t*=.25),e.hp-=t,e.isPlayer&&(V.shake=Math.min(1,V.shake+t/120)),n){e.lastBy=n;let t=n.fac===`player`||n.isPlayer,r=e.fac;if(t&&r!==`player`&&W.dip&&W.dip[r]===`allied`&&(W.dip[r]=`neutral`,G(`💔 You fired on your allies — the alliance with the `+eu[r].short+` is broken!`,`bad`)),t&&r!==`player`){(W.rep[r]??0)>-25&&e.aggro<=0?(_p(r,-9),G(`⚔️ You fired on the `+eu[r].short+` — they turn hostile!`,`bad`)):_p(r,-.25),r===`pirate`&&(_p(`navy`,.12),_p(`company`,.12),_p(`indie`,.08)),e.aggro=160;for(let t of J.list)t.fac===r&&t.alive&&Math.hypot(t.x-e.x,t.z-e.z)<1500&&(t.aggro=Math.max(t.aggro,140))}else!t&&n.fac&&n.fac!==r&&!mp(e,n)&&!n.tower&&(e.aggroFac=n.fac)}e.hp<=0&&qh(e,n)}}function qh(e,t){e.alive=!1,e.sinkT=0,e.hp=0,e.vCmd=0,e.sail=0;let n=2+Math.floor(e.C.tier/2),r=Object.keys(e.cargo);for(let t=0;t<n;t++){let t={};for(let i of r){let r=Math.floor(e.cargo[i]/n);r>0&&(t[i]=r)}J.crates.push({x:e.x+(Y()-.5)*e.len,z:e.z+(Y()-.5)*e.len,gold:Math.round(e.gold/n),cargo:t,ph:Y()*6,life:300})}let i=t&&(t.fac===`player`||t.isPlayer);if(i&&!e.isPlayer&&e.fac!==`player`){W.stats.sunk++;let t=e.fac;if(t===`pirate`){let t=120*e.C.tier;W.gold+=t,_p(`navy`,3),_p(`company`,3),_p(`indie`,3),G(`☠️ Sank pirate `+e.name+` — bounty +`+t+` gold`,`good`)}else _p(t,-10),t!==`indie`&&_p(`pirate`,4),G(`💥 Sank `+e.name+` (`+eu[t].short+`)`,``)}if(e.fid!=null||e.fac===`player`&&!e.isPlayer){let t=W.fleet.findIndex(t=>e.fid==null?t.name===e.name&&t.cls===e.cls:t.fid===e.fid);t>=0&&(G(`⚓ Fleet ship `+W.fleet[t].name+` was destroyed and is gone from your fleet.`,`bad`),W.fleet.splice(t,1)),J.onFleetLost&&J.onFleetLost(e)}if(e.fid=null,Wh(e.x,e.z)<1800){for(let t=0;t<6;t++)Pf(e.x,e.y+3,e.z,0,0,2,1);Op(Wh(e.x,e.z))}i&&!e.isPlayer&&J.onKill&&J.onKill(e,t),!e.fid&&!e.isPlayer&&e.fac!==`player`&&J.respawn.push({fac:e.fac,role:e.role===`escort`||e.role===`sortie`?`patrol`:e.role,cls:e.cls,t:e.cls===`victoria`?Ql.rebuildT:50}),e.isPlayer&&J.onPlayerSunk&&J.onPlayerSunk()}function Jh(e){for(let t of J.list){if(!t.alive||t===e.owner||t.fac===e.fac||hp(t,e.owner||{fac:e.fac}))continue;let n=Math.hypot(t.x-e.x,t.z-e.z);n<16+t.len*.4&&(Kh(t,e.dmg*(1-n/(30+t.len*.4)),e.owner,`round`),Wh(t.x,t.z)<1500&&Lf(e.x,t.y+3,e.z,14))}for(let t of J.nearPorts)for(let n of t.towers)n.alive&&Math.hypot(n.x-e.x,n.z-e.z)<18&&t.fac!==e.fac&&!hp(t,e.owner||{fac:e.fac})&&Yh(t,n,e.dmg*1.4,e.owner);let t=Wh(e.x,e.z);if(t<2e3){Ff(e.x,Math.max(1,e.y),e.z);for(let t=0;t<4;t++)Pf(e.x,e.y+1,e.z,0,0,2.2);Dp(t,.9)}}function Yh(e,t,n,r){if(!(r&&hp(e,r))&&(t.hp-=n,e.aggro=200,r&&(r.fac===`player`||r.isPlayer)&&W.dip&&W.dip[e.fac]===`allied`&&(W.dip[e.fac]=`neutral`,G(`💔 You bombarded an allied port — the alliance with the `+eu[e.fac].short+` is broken!`,`bad`)),r&&(r.fac===`player`||r.isPlayer)&&e.fac!==`player`&&e.fac in W.rep&&((W.rep[e.fac]??0)>-25&&!e.warned?(e.warned=!0,_p(e.fac,-10),G(`🏰 You are bombarding `+e.name+`!`,`bad`)):_p(e.fac,-.2)),Wh(t.x,t.z)<2e3&&zf(t.x+(Y()-.5)*6,t.y+6+Y()*6,t.z+(Y()-.5)*6),t.hp<=0&&t.alive)){t.alive=!1,t.deadT=0,U.dirty=!0,Op(Wh(t.x,t.z));for(let e=0;e<8;e++)Pf(t.x,t.y+8,t.z,0,0,2.5,1);let n=e.towers.filter(e=>e.alive).length;G(n?`🏰 Fort tower destroyed — `+n+` left at `+e.name:`🏳️ `+e.name+`'s fort is silenced! Sail in and CAPTURE the port.`,n?``:`good`)}}function Xh(e){let t=J.nearShips,n=e/2;for(let r of J.balls)if(r.alive){for(let e=0;e<2&&r.alive;e++){if(r.vy-=Xm*n,r.x+=r.vx*n,r.y+=r.vy*n,r.z+=r.vz*n,r.kind!==`mortar`||r.vy<0)for(let e of t){if(!e.alive||e===r.owner||e.fac===r.fac||hp(e,r.owner||{fac:r.fac}))continue;let t=Gh(r,e);if(!t)continue;if(r.kind===`mortar`){Jh(r),r.alive=!1;break}Kh(e,r.dmg,r.owner,t===1?r.kind===`chain`?`chain`:`round`:r.kind===`chain`?`chain`:`sail`,r.x,r.y,r.z);let n=Wh(r.x,r.z);n<1600&&(Lf(r.x,r.y,r.z,t===1?12:5),Op(n)),r.alive=!1;break}if(!r.alive)break;for(let e of J.nearPorts)if(!(e.fac===r.fac||hp(e,r.owner||{fac:r.fac}))){for(let t of e.towers)if(t.alive&&Math.abs(r.x-t.x)<8&&Math.abs(r.z-t.z)<8&&r.y<t.y+15&&Math.hypot(r.x-t.x,r.z-t.z)<7.5){r.kind===`mortar`?Jh(r):Yh(e,t,r.dmg,r.owner),r.alive=!1;break}if(!r.alive)break}if(!r.alive)break;r.y<.3&&(Ld(r.x,r.z)>.5?Wh(r.x,r.z)<1500&&zf(r.x,r.y,r.z):Wh(r.x,r.z)<1600&&(If(r.x,r.z,r.kind===`mortar`?2:1),kp(Wh(r.x,r.z))),r.kind===`mortar`&&Jh(r),r.alive=!1)}r.life-=e,r.life<=0&&(r.alive=!1)}J.balls=J.balls.filter(e=>e.alive);for(let t=J.pending.length-1;t>=0;t--){let n=J.pending[t];n.t-=e,n.t<=0&&(J.pending.splice(t,1),n.mortar?zh(n):Lh(n))}}function Zh(e){for(let t of J.nearPorts){if(!t.towers.length)continue;t.aggro>0&&(t.aggro-=e);let n={fac:t.fac,aggro:t.aggro||0};for(let r of t.towers){if(!r.alive||(r.cd-=e,r.cd>0))continue;r.cd=2.8+Y()*1.6;let i=null,a=560;for(let e of J.nearShips){if(!e.alive)continue;let o=Math.hypot(e.x-r.x,e.z-r.z);o<a&&!hp(n,e)&&(e.fac===`player`?mp(n,e):mp(n,e)||e.ai&&e.ai.raidPort===t.id)&&(a=o,i=e)}i&&Bh(t,r,i)}}for(let t of U.ports)for(let n of t.towers)!n.alive&&t.fac!==`player`&&(n.deadT=(n.deadT||0)+e,n.deadT>360&&Wh(t.x,t.z)>3e3&&(n.alive=!0,n.hp=n.max,U.dirty=!0))}function Qh(){let e=J.list.filter(e=>e.alive&&!e.isPlayer&&Wh(e.x,e.z)>2300);for(let t=0;t<e.length;t++){let n=e[t];for(let r=t+1;r<e.length;r++){let t=e[r];Math.abs(n.x-t.x)>420||Math.abs(n.z-t.z)>420||mp(n,t)&&(ih(n,t)>420||(Kh(t,(n.C.farGuns||n.C.guns)*2.1*(.6+Y()*.6),n,`round`),n.alive&&t.alive&&Kh(n,(t.C.farGuns||t.C.guns)*2.1*(.6+Y()*.6),t,`round`)))}}}function $h(){let e=J.nearShips;for(let t=0;t<e.length;t++){let n=e[t];if(n.alive)for(let r=t+1;r<e.length;r++){let t=e[r];if(!t.alive)continue;let i=t.x-n.x,a=t.z-n.z,o=(n.len+t.len)*.36;if(Math.abs(i)>o||Math.abs(a)>o)continue;let s=Math.hypot(i,a)||.01;if(s>o)continue;let c=(o-s)*.5;n.x-=i/s*c,n.z-=a/s*c,t.x+=i/s*c,t.z+=a/s*c;for(let[e,r]of[[n,t],[t,n]]){if(!e.isPlayer||e.ramCd>0)continue;let[i,a]=nh(e,r.x,r.z);if(a<e.len*.2)continue;let o=e.v-r.v*Math.cos(r.h-e.h);if(o<7||e.v*Math.cos(Math.atan2(r.x-e.x,r.z-e.z)-e.h)<7)continue;let s=(o-5)*e.len*.9*(1+.35*W.up.ram);if(hp(r,e)){e.ramCd=1.5;continue}Kh(r,s,e,`round`),Kh(e,s*.12,null,`round`),e.ramCd=1.5,e.v*=.55,r.v*=.5,G(`💥 RAMMED `+r.name+` for `+Math.round(s)+`!`,`good`);let c=Wh(r.x,r.z);Lf((n.x+t.x)/2,3,(n.z+t.z)/2,30),Op(c),Dp(c,.6)}}}}function eg(e){let t=J.player;for(let n of J.crates)n.life-=e,n.x+=Math.sin(V.wind.ang)*.3*e,n.z+=Math.cos(V.wind.ang)*.3*e,t&&t.alive&&Math.hypot(n.x-t.x,n.z-t.z)<26+t.len*.3&&(n.life=0,tg(n));J.crates=J.crates.filter(e=>e.life>0)}function tg(e){let t=[];W.gold+=e.gold,e.gold&&t.push(`+`+e.gold+` gold`);let n=Math.round(Xl[J.player.cls].cargo*(1+qp(J.player).cargo));for(let r in e.cargo){let i=Math.min(e.cargo[r],n-vp());i>0&&(W.cargo[r]+=i,t.push(`+`+i+` `+r))}jp(),G(`📦 Salvaged crate: `+(t.join(`, `)||`empty`),`good`)}function ng(e,t,n){Uh(t,n),J.nearShips=J.list.filter(e=>Math.abs(e.x-t)<2600&&Math.abs(e.z-n)<2600),J.nearPorts=U.ports.filter(e=>e.towers.length&&Math.hypot(e.x-t,e.z-n)<2800);for(let r of J.list){let i=Math.abs(r.x-t)<2300&&Math.abs(r.z-n)<2300;if(r.alive&&!r.isPlayer&&!r.frozen&&jh(r,e,i),ch(r,e),!r.alive)r.sinkT+=e,r.vis&&Math.random()<.3&&Rf(r.x,r.y+2,r.z);else if(r.hp<r.maxHp*.35&&r.vis&&Math.random()<.15){let[e,t]=th(r,(Math.random()-.5)*r.beam*.6,(Math.random()-.5)*r.len*.6);Rf(e,r.y+r.info.S.F+.5,t),Math.random()<.3&&Pf(e,r.y+4,t,0,0,1,1)}Math.hypot(r.x-t,r.z-n)<1800&&(r.alive||r.sinkT<9)?(r.vis||uh(r),lh(r,e),ph(r,e)):r.vis&&dh(r)}for(let e=J.list.length-1;e>=0;e--){let t=J.list[e];!t.alive&&t.sinkT>9&&!t.isPlayer&&(dh(t),J.list.splice(e,1))}$h(),Xh(e),Zh(e),eg(e),J.farT-=e,J.farT<=0&&(J.farT=1,Qh(),lg(1)),J.visCount=J.list.filter(e=>e.vis).length}var rg=e=>J.list.filter(t=>t.alive&&t.cls===`victoria`&&t.fac===e).length,ig=e=>mh(e).filter(e=>e.size>=Ql.minPort).sort((e,t)=>t.size-e.size),ag=e=>J.respawn.filter(t=>t.cls===`victoria`&&t.fac===e).length;function og(e,t,n=e===`pirate`?`hunt`:`patrol`,r=!0){if(rg(e)>=Ql.cap)return null;let i=new Set(J.list.filter(e=>e.alive).map(e=>e.name)),a=(Ql.names[e]||[]).find(e=>!i.has(e)),o=gh(t,`victoria`,e,n,a?{name:a}:{});if(o.ai.wps=e===`pirate`?xh(t):yh(t,2800+Y()*1500),r)for(let n=0;n<2;n++)gh(t,n===0?`frigate`:`brig`,e,`escort`,{leader:o}).slot=n;return o}function sg(){let e=0;for(let t of Object.keys(Ql.start)){if(t===`player`)continue;let n=ig(t);if(!n.length)continue;let r=0;for(;rg(t)<Ql.start[t]&&r<8;)og(t,n[r++%n.length])&&e++}return e}function cg(e){for(let e of[`navy`,`company`,`pirate`])rg(e)+ag(e)<Ql.start[e]&&J.respawn.push({fac:e,role:e===`pirate`?`hunt`:`patrol`,cls:`victoria`,t:Ql.rebuildT});J.vicT.indie-=e,J.vicT.indie<=0&&(J.vicT.indie=Ql.indieRebuildT,rg(`indie`)+ag(`indie`)<Ql.cap&&J.respawn.push({fac:`indie`,role:`patrol`,cls:`victoria`,t:0}))}function lg(e){cg(e);for(let t=J.respawn.length-1;t>=0;t--){let n=J.respawn[t];if(n.t-=e,n.t>0)continue;if(n.cls===`victoria`){if(rg(n.fac)>=Ql.cap){J.respawn.splice(t,1);continue}let e=ig(n.fac).filter(e=>Wh(e.x,e.z)>2600);if(!e.length){n.t=30;continue}og(n.fac,e[Y()*e.length|0],n.role===`hunt`?`hunt`:`patrol`),J.respawn.splice(t,1);continue}let r=U.ports.filter(e=>e.fac===n.fac&&Wh(e.x,e.z)>2600);if(!r.length){n.t=30;continue}let i=r[Y()*r.length|0],a=gh(i,n.cls,n.fac,n.role);n.role===`hunt`&&(a.ai.wps=xh(i)),J.respawn.splice(t,1)}}function ug(e){let t=J.player,n=J.list.filter(e=>e.vis&&e.v>1.5).sort((e,n)=>e===t?-1:n===t?1:Math.hypot(e.x-Vh,e.z-Hh)-Math.hypot(n.x-Vh,n.z-Hh));for(let t=0;t<10;t++){let r=n[t];r?(e.wakes[t].set(r.x,r.z,r.h,r.v),e.wakeB[t].set(r.beam/2,r.len)):e.wakes[t].set(0,0,0,0)}}function dg(e){let t=Math.random()*Math.PI*2,n=vh(e.x+Math.cos(t)*2200,e.z+Math.sin(t)*2200),r=[];for(let t=0;t<2;t++){let i=ah({cls:t?`brig`:`schooner`,fac:`pirate`,x:n.x+t*60,z:n.z+t*40,h:Math.atan2(e.x-n.x,e.z-n.z),role:`raid`,home:`blackreef`});i.ai.raidPort=e.id,r.push(i)}return G(`☠️ Pirate raiders sighted heading for `+e.name+`!`,`bad`),r}var fg=t({DIP:()=>mg,REFUSE_CD:()=>180,TRIBUTE_CD:()=>300,WAR_PAIRS:()=>Ng,allianceGift:()=>wg,brokerPeace:()=>Ag,canPropose:()=>Dg,contestedPort:()=>Lg,declareWar:()=>kg,demandTribute:()=>jg,dipTick:()=>Hg,endFactionWar:()=>zg,factionStrength:()=>xg,fmtT:()=>Mg,initDip:()=>_g,peaceCost:()=>Tg,playerStrength:()=>bg,proposeAlliance:()=>Og,stanceOf:()=>gg,startFactionWar:()=>Rg,surgeFor:()=>Ig,tributeAmount:()=>Cg,tributeOdds:()=>Sg,warBetween:()=>Pg,warsOfPort:()=>Fg}),pg=Math.random,mg={force:null,forceRefuseWar:null,warT:720,autoWars:!0,last:{}},hg=[`allied`,`neutral`,`war`],gg=e=>(W.dip&&W.dip[e]===`war`&&(W.rep[e]??0)>-25&&(W.dip[e]=`neutral`),W.dip&&W.dip[e]||`neutral`);function _g(){let e=W.dip&&typeof W.dip==`object`?W.dip:{};W.dip={};for(let t of xu){let n=W.rep[t]??0;W.dip[t]=hg.includes(e[t])?e[t]:n>=50?`allied`:n<=-25?`war`:`neutral`}let t=W.dipCd&&typeof W.dipCd==`object`?W.dipCd:{};W.dipCd={};for(let e of xu)W.dipCd[e]=Math.max(0,+t[e]||0);W.fwars=(Array.isArray(W.fwars)?W.fwars:[]).filter(e=>e&&eu[e.a]&&eu[e.b]&&e.a!==e.b&&U.portById[e.port]).map(e=>({a:e.a,b:e.b,port:e.port,t:Math.max(30,+e.t||300),dur:+e.dur||600,reinfT:60}))}var vg=e=>U.ports.filter(t=>t.fac===e),yg=e=>e.C.guns*10+e.maxHp/10;function bg(){let e=J.player,t=e&&e.alive?e.C.guns*12+e.maxHp/8:0;for(let e of J.list)e.alive&&e.fac===`player`&&!e.isPlayer&&(t+=yg(e));for(let e of vg(`player`))t+=150+60*(e.levels.fort||0)+30*(e.levels.shipyard||0);return Math.round(t)}function xg(e){let t=0;for(let n of J.list)n.alive&&n.fac===e&&(t+=yg(n)*.35);for(let n of vg(e))t+=120+n.size*40;return Math.round(Math.max(200,t))}function Sg(e){let t=bg()/xg(e);return{ratio:t,odds:Math.max(.05,Math.min(.95,t*.62))}}var Cg=(e,t)=>Math.round(Math.max(300,Math.min(3e3,250+vg(e).length*120+t*300))/10)*10,wg=e=>{let t=W.rep[e]??0;return t>=15?0:Math.round((400+(15-t)*45)/10)*10},Tg=e=>Math.round((600+25*Math.max(0,-(W.rep[e]??0))+90*vg(e).length)/10)*10;function Eg(e){for(let t of J.list)t.fac===e&&(t.aggro=0,t.ai&&t.ai.target&&(t.ai.target.isPlayer||t.ai.target.fac===`player`)&&(t.ai.target=null));for(let t of vg(e))t.aggro=0,t.warned=!1}function Dg(e){let t=gg(e);if(t!==`neutral`)return{ok:!1,msg:t===`allied`?`Already allied`:`Broker peace first`};if((W.rep[e]??0)<=-25)return{ok:!1,msg:`They distrust you too much`};let n=wg(e);return W.gold<n?{ok:!1,msg:`Treaty gift: `+n+` gold`,gift:n}:{ok:!0,gift:n}}function Og(e){let t=Dg(e);return t.ok?(W.gold-=t.gift,W.dip[e]=`allied`,W.rep[e]=Math.max(W.rep[e],35),Eg(e),Ap(),G(`🤝 Alliance sealed with the `+eu[e].short+(t.gift?` (treaty gift `+t.gift+` gold)`:``)+` — their ships defend you and their ports give discounts`,`good`),{ok:!0,gift:t.gift}):t}function kg(e){if(gg(e)===`war`)return{ok:!1,msg:`Already at war`};W.dip[e]=`war`,W.rep[e]=Math.min(W.rep[e],-30);for(let t of J.list)t.fac===e&&t.alive&&t.ai&&J.player&&Math.hypot(t.x-J.player.x,t.z-J.player.z)<1500&&(t.ai.scanT=0);return G(`⚔ You declared war on the `+eu[e].short+`! Their patrols and forts are now hostile — raid them freely.`,`bad`),{ok:!0}}function Ag(e){if(gg(e)!==`war`)return{ok:!1,msg:`Not at war`};let t=Tg(e);return W.gold<t?{ok:!1,msg:`Peace settlement: `+t+` gold`,cost:t}:(W.gold-=t,W.dip[e]=`neutral`,W.rep[e]=Math.max(W.rep[e],-15),Eg(e),jp(),G(`🕊 Peace with the `+eu[e].short+` — settlement of `+t+` gold paid`,`good`),{ok:!0,cost:t})}function jg(e){let t=gg(e);if(t===`allied`)return{ok:!1,msg:`Allies will not pay tribute`};if((W.dipCd[e]||0)>0)return{ok:!1,msg:`Envoys return in `+Mg(W.dipCd[e]),cooldown:!0};let{ratio:n,odds:r}=Sg(e),i=mg.force==null?pg():mg.force,a={ok:!0,odds:r,ratio:n,roll:i};if(i<r){let t=Cg(e,n);W.gold+=t,_p(e,-6),W.dipCd[e]=300,jp(),Ap(),a.paid=t,G(`💰 The `+eu[e].short+` paid `+t+` gold tribute (`+Math.round(r*100)+`% odds)`,`good`)}else _p(e,-10),W.dipCd[e]=180,a.refused=!0,t===`neutral`&&(mg.forceRefuseWar==null?W.rep[e]<=-25||pg()<.35:mg.forceRefuseWar)?(W.dip[e]=`war`,W.rep[e]=Math.min(W.rep[e],-30),a.war=!0,G(`⚔ The `+eu[e].short+` refused your demand and DECLARED WAR!`,`bad`)):G(`✋ The `+eu[e].short+` refused to pay tribute (`+Math.round(r*100)+`% odds)`,`bad`);return mg.last[e]=a,a}var Mg=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+`:`+String(e%60).padStart(2,`0`)),Ng=[[`navy`,`company`],[`navy`,`indie`],[`company`,`indie`]],Pg=(e,t)=>(W.fwars||[]).find(n=>n.a===e&&n.b===t||n.a===t&&n.b===e),Fg=e=>(W.fwars||[]).filter(t=>e&&(t.a===e.fac||t.b===e.fac||t.port===e.id));function Ig(e,t){if(!e||!Su.includes(t)||!W.fwars||!W.fwars.length)return 1;let n=1;for(let t of W.fwars)t.port===e.id?n=Math.max(n,wu):(t.a===e.fac||t.b===e.fac)&&(n=Math.max(n,Cu));return n}function Lg(e,t){let n=null,r=1e12;for(let i of vg(t))for(let t of vg(e)){let e=Math.hypot(i.x-t.x,i.z-t.z);e<r&&(r=e,n=i)}return n}function Rg(e,t,n,r){if(!eu[e]||!eu[t]||e===t||e===`player`||t===`player`)return null;if(Pg(e,t))return Pg(e,t);let i=n?U.portById[n]:Lg(e,t)||Lg(t,e);if(!i)return null;let a={a:e,b:t,port:i.id,t:r||420+pg()*300,dur:0,reinfT:90};return a.dur=a.t,W.fwars.push(a),Bg(a,3),G(`⚔ WAR! The `+eu[e].short+` and the `+eu[t].short+` are fighting over `+i.name+` — war supplies sell high!`,`bad`),Ap(),a}function zg(e){let t=W.fwars.indexOf(e);if(t<0)return!1;W.fwars.splice(t,1);for(let t of J.list)t.alive&&t.role===`sortie`&&(t.fac===e.a||t.fac===e.b)&&(t.role=`patrol`,t.ai.wps=null,t.ai.target=null);let n=U.portById[e.port];return G(`🕊 The `+eu[e.a].short+` and the `+eu[e.b].short+` signed a truce over `+(n?n.name:`the border`),``),!0}function Bg(e,t){let n=U.portById[e.port];if(!n)return 0;let r=n.fac===e.a?e.b:e.a,i=n.fac,a=0,o=e=>J.list.filter(t=>t.alive&&t.role===`sortie`&&t.fac===e&&t.ai.sortie===n.id).length;for(let[s,c]of[[r,t],[i,Math.max(1,t-1)]]){let t=vg(s).sort((e,t)=>Math.hypot(e.x-n.x,e.z-n.z)-Math.hypot(t.x-n.x,t.z-n.z))[s===i&&n.fac,0];if(!t)continue;let r=J.list.find(e=>e.alive&&e.cls===`victoria`&&e.fac===s&&e.role!==`sortie`&&!e.isPlayer&&!e.boarded);r&&(r.role=`sortie`,r.ai.sortie=n.id,r.ai.target=null,r.ai.wps=null,r.warId=e.port,a++);let l=r||J.list.find(e=>e.alive&&e.cls===`victoria`&&e.fac===s&&e.role===`sortie`&&e.ai.sortie===n.id),u=Math.min(c,4-o(s));for(let r=0;r<u;r++){let i=pg()*Math.PI*2,o=vh(t.dock.x+Math.cos(i)*260,t.dock.z+Math.sin(i)*260),c=ah({cls:s===`navy`||s===`company`?r===0?`frigate`:`brig`:s===`pirate`?[`brig`,`schooner`,`brig`][r%3]:[`schooner`,`brig`,`schooner`][r%3],fac:s,x:o.x,z:o.z,h:Math.atan2(n.dock.x-o.x,n.dock.z-o.z),role:`sortie`,home:t.id});c.ai.sortie=n.id,c.warId=e.port,l&&(c.leader=l),a++}}return a}var Vg=0;function Hg(e){if(W.dip){for(let t in W.dipCd)W.dipCd[t]>0&&(W.dipCd[t]=Math.max(0,W.dipCd[t]-e));if(Vg-=e,Vg<=0){Vg=1;for(let e of xu){let t=W.dip[e],n=W.rep[e]??0;t===`neutral`&&n<=-25?(W.dip[e]=`war`,G(`⚔ The `+eu[e].short+` have declared war on you!`,`bad`)):t===`war`&&n>-25?(W.dip[e]=`neutral`,G(`🕊 The `+eu[e].short+` have ended hostilities — your standing recovered`,`good`)):t===`allied`&&n<0&&(W.dip[e]=`neutral`,G(`💔 The `+eu[e].short+` have broken your alliance`,`bad`))}}for(let t of(W.fwars||[]).slice())t.t-=e,t.t<=0?zg(t):(t.reinfT-=e,t.reinfT<=0&&(t.reinfT=90,Bg(t,2)));if(mg.autoWars&&!W.qa&&(mg.warT-=e,mg.warT<=0&&(mg.warT=480+pg()*420,W.fwars.length<2))){let e=Ng.filter(([e,t])=>!Pg(e,t)),t=e[pg()*e.length|0];if(t){let[e,n]=pg()<.5?t:[t[1],t[0]];Rg(e,n)}}}}var Ug=t({CHARTER_MAX_SIZE:()=>2,MAX_STOPS:()=>12,ROUTE_COLORS:()=>U_,addFleet:()=>z_,applySave:()=>S1,assignRoute:()=>a1,bestLoad:()=>s1,blankStop:()=>J_,board:()=>p1,boardable:()=>f1,buy:()=>Zg,buyCharter:()=>f_,buyPrice:()=>qg,buyShip:()=>R_,buyUpgrade:()=>v1,canBuyCharter:()=>d_,canDock:()=>n_,canUpgrade:()=>m_,capturePort:()=>l_,captureShip:()=>m1,cargoCap:()=>Xg,charterPrice:()=>u_,cleanRouteName:()=>G_,cleanShipName:()=>l1,createRoute:()=>t1,deleteRoute:()=>i1,denEquilibrium:()=>k_,denIncomePerMin:()=>O_,denInit:()=>T_,denPlayed:()=>A_,denTraffic:()=>E_,denVisitors:()=>D_,dock:()=>r_,draftBlocked:()=>t_,draftOk:()=>e_,economyTick:()=>N_,fleetCap:()=>o_,fleetShip:()=>V_,found:()=>s_,incomePerMin:()=>v_,load:()=>__,loadSave:()=>x1,marketTick:()=>$g,normStop:()=>Y_,ownedPorts:()=>a_,portPopTarget:()=>S_,portVisitors:()=>C_,price:()=>Gg,pruneFleet:()=>H_,renameFlagship:()=>u1,renameFleetShip:()=>d1,renameRoute:()=>r1,repair:()=>_1,repairCost:()=>g1,routeArrive:()=>c1,routeById:()=>K_,routeKm:()=>$_,routeLegs:()=>Q_,routeShips:()=>e1,salvageShip:()=>h1,save:()=>b1,sell:()=>Qg,sellPrice:()=>Jg,setRole:()=>B_,setTax:()=>x_,shipCargoCap:()=>Yg,shipyardTier:()=>P_,stockpileNeed:()=>o1,switchFlagship:()=>y1,taxId:()=>y_,taxOf:()=>b_,totalIncome:()=>w_,tradeable:()=>q_,undock:()=>i_,unload:()=>g_,updateRoute:()=>n1,upgrade:()=>h_,upgradeCost:()=>p_,victoriaReq:()=>F_}),Wg=Object.fromEntries(Jl.map(e=>[e.id,e.base]));function Gg(e,t){let n=Math.max(1,Hd(e,t)),r=Math.min(n,60),i=1+(e.stock[t]-n)/r,a=Math.max(.5,Math.min(2.1,1.55-.6*i));return e.prod.includes(t)&&(a*=.75),e.dem.includes(t)&&(a*=1.35),Wg[t]*a*Ig(e,t)}function Kg(e,t,n){let r=1;if(W.dip&&W.dip[e.fac]===`allied`&&(r*=n<0?.97:1.02),t){let e=qp(t).trade;e&&(r*=1+n*e)}return r}var qg=(e,t,n)=>Math.ceil(Gg(e,t)*1.06*Kg(e,n,-1)),Jg=(e,t,n)=>Math.floor(Gg(e,t)*.94*Kg(e,n,1)),Yg=e=>Math.round(e.C.cargo*(1+qp(e).cargo)),Xg=()=>Yg(J.player);function Zg(e,t,n){let r=J.player,i=0,a=0;for(;i<n&&!(e.stock[t]<=0||vp()>=Xg());){let n=qg(e,t,r);if(W.gold<n)break;W.gold-=n,a+=n,e.stock[t]--,W.cargo[t]++,i++}return i&&(W.stats.trades++,jp(),lm(`flag`,`trade`,Math.max(1,Math.round(i/4)))),{ok:i>0,n:i,total:a,msg:i?`Bought `+i+` `+t+` for `+a+` gold`:vp()>=Xg()?`Hold is full`:W.gold<qg(e,t,r)?`Not enough gold`:`Sold out`}}function Qg(e,t,n){let r=J.player,i=0,a=0;for(;i<n&&W.cargo[t]>0;){let n=Jg(e,t,r);W.gold+=n,a+=n,e.stock[t]++,W.cargo[t]--,i++}return i&&(W.stats.trades++,jp(),lm(`flag`,`trade`,Math.max(1,Math.round(i/3)))),{ok:i>0,n:i,total:a,msg:i?`Sold `+i+` `+t+` for `+a+` gold`:`Nothing to sell`}}function $g(){for(let e of U.ports)if(e.fac!==`cove`)for(let t of Yl){let n=Hd(e,t);e.stock[t]+=(n-e.stock[t])*.05+(Math.random()-.5)*2,e.stock[t]=Math.max(0,Math.round(e.stock[t]))}}var e_=(e,t=J.player&&J.player.cls)=>{let n=Xl[t];return!n||!n.minPort||e.size>=n.minPort},t_=(e,t=J.player&&J.player.cls)=>e.fac!==`cove`&&!e_(e,t);function n_(e,t=J.player&&J.player.cls){return e_(e,t)&&(e.fac===`player`||e.fac!==`cove`&&!mp({fac:`player`},{fac:e.fac,aggro:e.aggro||0}))}function r_(e){let t=J.player;return t_(e)?{ok:!1,msg:`⚓ `+e.name+` is too shallow for a `+Xl[t.cls].name+` — she needs a large harbour (size `+Xl[t.cls].minPort+`+)`}:n_(e)?(W.docked=e.id,t.sail=0,t.v=0,t.rudder=0,Ap(),b1(),{ok:!0,msg:`Docked at `+e.name}):{ok:!1,msg:e.name+` refuses you entry`}}function i_(){W.docked=null}var a_=()=>U.ports.filter(e=>e.fac===`player`),o_=()=>a_().reduce((e,t)=>e+uu[t.levels.shipyard],0);function s_(e){return e.fac===`cove`?W.gold<1e3?{ok:!1,msg:`Founding a port costs `+du+` gold`}:(W.gold-=du,c_(e),e.founded=!0,G(`🏴 You founded `+e.name+`! Fleet unlocked.`,`good`),Ap(),b1(),{ok:!0,msg:`Founded `+e.name}):{ok:!1,msg:`Not an unclaimed cove`}}function c_(e){e.home=e.home||e.fac,e.fac=`player`,e.levels={shipyard:Math.max(1,e.levels.shipyard),harbor:Math.max(1,e.levels.harbor),town:Math.max(1,e.levels.town),fort:Math.max(1,e.levels.fort),den:Math.max(+!!e.casino,e.levels.den||0)},T_(e),e.casino&&e.den.pop<25&&(e.den.pop=25),e.stockpile=e.stockpile||Object.fromEntries(Yl.map(e=>[e,0])),e.aggro=0;for(let t of e.towers)t.alive=!0,t.hp=t.max;ff(e),U.dirty=!0,e.prod.length||(e.prod=[`provisions`]);for(let t of Yl)e.stock[t]<20&&(e.stock[t]=40)}function l_(e){if(e.fac===`player`||e.fac===`cove`)return{ok:!1,msg:`Cannot capture`};if(!e.towers.length||e.towers.some(e=>e.alive))return{ok:!1,msg:`Destroy every fort tower first`};let t=e.fac;_p(t,-30),c_(e),e.captured=!0,e.levels.fort=1,ff(e);for(let t of e.towers)t.alive=!0,t.hp=t.max;for(let n of J.list)n.home===e.id&&n.fac===t&&(n.home=null);return W.stats.captured++,G(`🏳️ `+e.name+` is yours! (`+eu[t].short+` furious)`,`good`),Ap(),b1(),{ok:!0,msg:`Captured `+e.name}}function u_(e){if(!e||!e.levels)return 0;let t=W.rep[e.fac]??0,n=Math.max(.9,Math.min(1.25,1.15-t/400))*(W.dip&&W.dip[e.fac]===`allied`?.9:1);return Math.round((16e3+e.size*9e3+1500*((e.levels.town||0)+(e.levels.harbor||0)))*n/500)*500}function d_(e){if(!e||e.fac===`player`||e.fac===`cove`||!eu[e.fac])return{ok:!1,msg:`Not for sale`};if(e.size>2||e.capital||e.casino)return{ok:!1,big:!0,msg:e.name+` is too important to sell — take it by force`};if((W.dip?W.dip[e.fac]:null)===`war`||mp({fac:`player`},{fac:e.fac,aggro:e.aggro||0}))return{ok:!1,war:!0,msg:`At war with the `+eu[e.fac].short+` — broker peace first, or take `+e.name+` by force`};let t=u_(e);return W.gold<t?{ok:!1,price:t,msg:`Charter costs `+t.toLocaleString()+` gold`}:{ok:!0,price:t}}function f_(e){let t=d_(e);if(!t.ok)return t;let n=e.fac;W.gold-=t.price,c_(e),e.bought=!0,_p(n,-3);for(let t of J.list)t.home===e.id&&t.fac===n&&(t.home=null);return G(`🏛 You bought the charter of `+e.name+` for `+t.price.toLocaleString()+` gold — it flies your flag now!`,`good`),Ap(),b1(),{ok:!0,price:t.price,msg:`Bought `+e.name}}function p_(e,t){let n=(e.levels[t]||0)+1;return n>5?null:au[t].cost(n)}function m_(e,t){let n=p_(e,t);if(!n)return{ok:!1,msg:`Max level`};if(W.gold<n.gold)return{ok:!1,msg:`Need `+n.gold+` gold`};for(let t of[`timber`,`stone`,`iron`,`sailcloth`,`spice`])if((e.stockpile[t]||0)<(n[t]||0))return{ok:!1,msg:`Need `+n[t]+` `+t+` in `+e.name+`'s stockpile`};return{ok:!0,c:n}}function h_(e,t){let n=m_(e,t);if(!n.ok)return n;let r=n.c;W.gold-=r.gold;for(let t of[`timber`,`stone`,`iron`,`sailcloth`,`spice`])e.stockpile[t]-=r[t]||0;return e.levels[t]=(e.levels[t]||0)+1,t===`den`&&(T_(e),e.den.pop=e.levels.den===1?Math.max(e.den.pop,25):Math.min(100,e.den.pop+8),E_(e)),t===`fort`&&ff(e),U.dirty=!0,G(`🏗️ `+au[t].name+` → Level `+e.levels[t]+` at `+e.name,`good`),Ap(),b1(),{ok:!0,msg:`Upgraded`}}function g_(e,t,n){let r=Math.min(n,W.cargo[t]);return W.cargo[t]-=r,e.stockpile[t]=(e.stockpile[t]||0)+r,r}function __(e,t,n){let r=Math.min(n,e.stockpile[t]||0,Xg()-vp());return e.stockpile[t]-=r,W.cargo[t]+=r,r}function v_(e){let t=W.fleet.filter(t=>t.role===`trade`&&t.home===e.id).length;return Math.round((35*e.levels.town+25*e.levels.harbor+10*e.levels.shipyard+8*e.levels.harbor*t)*b_(e).mult)}var y_=e=>vu[e&&e.tax]?e.tax:`normal`,b_=e=>vu[y_(e)];function x_(e,t){return!e||e.fac!==`player`?{ok:!1,msg:`Taxes are set at your own ports`}:vu[t]?(e.tax=t,e.den&&(e.den.visitors=D_(e)),b1(),{ok:!0,msg:e.name+` tax → `+vu[t].name+` (`+vu[t].pct+`%)`}):{ok:!1,msg:`Unknown tax rate`}}function S_(e){return(e.levels.den||0)>=1?k_(e):Math.max(0,Math.min(100,Math.round(50+e.levels.town*3+e.levels.harbor*2+b_(e).pop)))}function C_(e){return(e.levels.den||0)>=1?D_(e):Math.round((e.levels.town*20+e.levels.harbor*12)*(1+b_(e).vis))}var w_=()=>a_().reduce((e,t)=>e+v_(t)+O_(t),0);function T_(e){e.levels.den=e.levels.den||0;let t=e.den||{};return e.den={pop:+t.pop||0,visitors:+t.visitors||0,played:+t.played||0,houseEarned:+t.houseEarned||0,traffic:+t.traffic||0},e.den}function E_(e){e.den||T_(e);let t=0;for(let n of W.fleet)n.role===`trade`&&(n.home===e.id||n.dest===e.id||n.routeId!=null&&(K_(n.routeId)||{stops:[]}).stops.some(t=>t.portId===e.id))&&t++;let n=0;for(let t of J.list)!t.alive||t.isPlayer||t.fac===`player`||t.fac===`pirate`&&t.role!==`trade`||Math.abs(t.x-e.dock.x)>2500||Math.abs(t.z-e.dock.z)>2500||Math.hypot(t.x-e.dock.x,t.z-e.dock.z)<2500&&n++;return e.den.traffic=Math.min(12,t+Math.min(6,n*.5)),e.den.traffic}function D_(e){let t=e.levels.den||0;if(!t)return 0;let n=e.den||T_(e);return Math.round((t*18+n.pop*.9+e.levels.town*6+e.levels.harbor*5+(n.traffic||0)*6)*(1+b_(e).vis))}function O_(e){let t=e.levels.den||0;if(!t)return 0;let n=e.den||T_(e);return Math.round(D_(e)*(.35+.008*n.pop)*(1+.25*(t-1)))}function k_(e){let t=e.levels.den||0;return t?Math.max(0,Math.min(100,Math.round(15+t*10+e.levels.town*2+e.levels.harbor*2+(e.den.traffic||0)*2+b_(e).pop))):0}function A_(e,t=3){if(!e||e.fac!==`player`||!(e.levels.den>=1))return 0;T_(e);let n=Math.max(2,Math.min(5,Math.round(t)));e.den.played++;let r=e.den.pop;return e.den.pop=Math.min(100,e.den.pop+n),e.den.pop-r}var j_=0;function M_(e){j_-=e;let t=j_<=0;t&&(j_=5);for(let n of a_()){if(!(n.levels.den>=1))continue;n.den||T_(n),t&&E_(n);let r=k_(n);n.den.pop=Math.max(0,Math.min(100,n.den.pop+(r-n.den.pop)*Math.min(1,e/240))),n.den.visitors=D_(n)}}function N_(e){if(M_(e),xm(e,J.player,!!W.docked,J.list.filter(e=>e.fac===`player`&&!e.isPlayer&&e.fid!=null)),W.incomeT-=e,W.incomeT<=0){W.incomeT=60;let e=0;for(let t of a_()){let n=O_(t);n>0&&(t.den.houseEarned+=n,e+=n)}let t=w_();t>0&&(W.gold+=t,W.stats.income+=t,W.lastIncome=t,W.lastDenIncome=e,G(`💰 Port income +`+t+` gold`+(e?` (🎲 den +`+e+`)`:``),`good`));for(let e of a_())e.stockpile.provisions+=e.levels.harbor*3,e.stockpile.spice+=Math.max(0,e.levels.harbor-2)*2,e.stockpile.timber+=Math.max(0,e.levels.town-2)}if(a_().length&&!W.qa&&(W.raidT-=e,W.raidT<=0)){W.raidT=480+Math.random()*240;let e=a_();dg(e[Math.random()*e.length|0])}}function P_(e){return e.levels.shipyard}function F_(e){let t=rg(`player`),n=e&&e.stockpile||{},r=Ql.cost,i=(e,t,n,r,i)=>({k:e,label:t,ok:!!n,have:r,need:i}),a=[i(`port`,`Your own large port (size `+Ql.minPort+`+)`,e&&e.fac===`player`&&e.size>=Ql.minPort),i(`yard`,`Shipyard level `+Ql.minShipyard+` (max)`,e&&(e.levels.shipyard||0)>=Ql.minShipyard,e&&e.levels.shipyard||0,Ql.minShipyard),i(`cap`,`Victoria cap (`+t+`/`+Ql.cap+`)`,t<Ql.cap,t,Ql.cap),i(`fleet`,`Free fleet slot`,W.fleet.length<o_(),W.fleet.length,o_()),i(`gold`,`🪙 Gold`,W.gold>=r.gold,W.gold,r.gold)];for(let t of[`timber`,`iron`,`sailcloth`])a.push(i(t,{timber:`🪵 Timber`,iron:`⚙️ Iron`,sailcloth:`🧵 Sailcloth`}[t]+` in `+(e?e.name:`port`)+` stockpile`,(n[t]||0)>=r[t],Math.floor(n[t]||0),r[t]));return{req:a,ok:a.every(e=>e.ok),n:t,cap:Ql.cap}}function I_(e){let t=F_(e);if(e.fac!==`player`)return{ok:!1,msg:`Ships are built at your own shipyard`};let n=t.req.find(e=>!e.ok);if(n)return{ok:!1,msg:n.k===`cap`?`You already command `+Ql.cap+` Victorias — the Crown allows no more`:n.k===`port`?`The Victoria needs a large port shipyard (size `+Ql.minPort+`+)`:n.k===`yard`?`Shipyard level `+Ql.minShipyard+` required`:n.k===`fleet`?`Fleet full — upgrade your Shipyard`:`Need `+L_(n.need)+` `+n.label.replace(/ in .*/,``).replace(/^\S+ /,``).toLowerCase()};W.gold-=Ql.cost.gold;for(let t of[`timber`,`iron`,`sailcloth`])e.stockpile[t]-=Ql.cost[t];let r=z_(`victoria`,e,null,`docked`,Ql.names.player.find(e=>!W.fleet.some(t=>t.name===e)&&J.player.name!==e));return G(`⚓ `+Xl.victoria.name+` "`+r.name+`" delivered at `+e.name+` (`+rg(`player`)+`/`+Ql.cap+` Victorias)`,`good`),Ap(),b1(),{ok:!0,msg:`Delivered `+r.name,rec:r}}var L_=e=>Math.round(e).toLocaleString();function R_(e,t){if(t===`victoria`)return I_(e);if(e.fac!==`player`)return{ok:!1,msg:`Ships are built at your own shipyard`};let n=Xl[t];if(n.tier>e.levels.shipyard)return{ok:!1,msg:`Shipyard level `+n.tier+` required`};if(W.fleet.length>=o_())return{ok:!1,msg:`Fleet full — upgrade your Shipyard`};if(W.gold<n.price)return{ok:!1,msg:`Need `+n.price+` gold`};W.gold-=n.price;let r=z_(t,e,null,`docked`);return G(`⚓ `+n.name+` "`+r.name+`" launched at `+e.name,`good`),Ap(),b1(),{ok:!0,msg:`Launched `+r.name,rec:r}}function z_(e,t,n,r=`escort`,i){let a=W.nextFid++,o=n;if(o)fh(o),o.frozen=!1,o.fac=`player`,o.aggro=0,o.aggroFac=null,o.role=r,o.home=t.id,o.ai.target=null,o.ai.wps=null,o.cargo={},o.cargoCost={},o.sails=Math.max(.5,o.sails);else{let n=t.island.ha+(Math.random()-.5)*.6,a=vh(t.dock.x+Math.cos(n)*120,t.dock.z+Math.sin(n)*120);o=ah({cls:e,fac:`player`,x:a.x,z:a.z,h:t.island.ha,role:r,home:t.id,name:i})}o.fid=a;let s={fid:a,cls:e,name:o.name,role:r,home:t.id,dest:null,trips:0,profit:0};return W.fleet.push(s),s}function B_(e,t,n){let r=W.fleet.find(t=>t.fid===e);if(!r)return!1;if(t===`trade`&&r.cls===`victoria`)return G(`⚓ A Victoria draws too much water for small trade harbours — keep her as flagship, escort or patrol`,`bad`),!1;if(r.role=t,n&&(r.dest=n,t===`trade`&&(r.routeId=null)),t===`trade`&&!r.dest){let e=U.portById[r.home],t=U.ports.filter(e=>e.fac!==`cove`&&e.fac!==`player`&&n_(e)).sort((t,n)=>Math.hypot(t.x-e.x,t.z-e.z)-Math.hypot(n.x-e.x,n.z-e.z));r.dest=t[0]&&t[0].id}let i=V_(e);return i&&(i.ai.phase=`out`,i.ai.wait=0,i.ai.wps=null,i.ai.routeId=null,i.vCmd=null),b1(),!0}var V_=e=>e==null?void 0:J.list.find(t=>t.fid===e&&t.alive&&t.fac===`player`);function H_(e=!0){if(!W.fleet.length)return 0;let t=W.fleet.length,n=new Set;W.fleet=W.fleet.filter(e=>e.fid==null||n.has(e.fid)||!V_(e.fid)?!1:(n.add(e.fid),!0));let r=t-W.fleet.length;return r&&(rm(),e&&b1(),J.onFleetChanged&&J.onFleetChanged()),r}var U_=[`#ffd24a`,`#4fe0c0`,`#ff7a6b`,`#8fb4ff`,`#d79bff`,`#9be86b`,`#ff9f43`,`#5ad1ff`],W_=[`timber`,`stone`,`iron`,`sailcloth`],G_=e=>String(e??``).replace(/\s+/g,` `).trim().slice(0,28),K_=e=>e==null?void 0:W.routes.find(t=>t.id===+e),q_=e=>!!e&&e.fac!==`cove`&&!!e.stock&&e.dock!=null;function J_(e){return{portId:e,load:[`auto`],profitableOnly:!0,toStockpile:!1}}function Y_(e){let t=e&&U.portById[e.portId];if(!t||!q_(t))return null;let n=Array.isArray(e.load)?e.load.filter(e=>e===`auto`||Yl.includes(e)):[`auto`];return n=!n.length||n.includes(`auto`)?[`auto`]:[...new Set(n)],{portId:t.id,load:n,profitableOnly:e.profitableOnly!==!1,toStockpile:!!e.toStockpile}}function X_(e){let t=[];for(let n of Array.isArray(e)?e:[]){let e=Y_(n);e&&t.push(e)}return t.slice(0,12)}function Z_(e){if(e.length<2)return`A route needs at least 2 port stops`;for(let t=0;t<e.length;t++)if(e[t].portId===e[(t+1)%e.length].portId)return`A route cannot visit the same port twice in a row`;return null}function Q_(e){let t=e.stops||[],n=t.length,r=[];if(n<2)return r;for(let e=0;e<n;e++){let i=U.portById[t[e].portId],a=U.portById[t[(e+1)%n].portId];i&&a&&r.push({i:e,a:i,b:a,km:Math.hypot(i.dock.x-a.dock.x,i.dock.z-a.dock.z)/1e3})}return r}var $_=e=>Q_(e).reduce((e,t)=>e+t.km,0),e1=e=>W.fleet.filter(t=>t.routeId===e);function t1(e={}){let t=X_(e.stops),n=Z_(t);if(n)return{ok:!1,msg:n};let r=W.nextRid++,i={id:r,name:G_(e.name)||`Route `+r,color:e.color||U_[(r-1)%U_.length],stops:t,trips:0,profit:0,delivered:0};return W.routes.push(i),b1(),{ok:!0,route:i}}function n1(e,t={}){let n=K_(e);if(!n)return{ok:!1,msg:`Route not found`};if(t.stops!==void 0){let e=X_(t.stops),r=Z_(e);if(r)return{ok:!1,msg:r};n.stops=e}t.name!==void 0&&(n.name=G_(t.name)||n.name),t.color&&(n.color=t.color);for(let e of e1(n.id)){let t=V_(e.fid);t&&(t.ai.stopIdx=((t.ai.stopIdx|0)%n.stops.length+n.stops.length)%n.stops.length)}return b1(),{ok:!0,route:n}}function r1(e,t){let n=K_(e);if(!n)return{ok:!1,msg:`Route not found`};let r=G_(t);return r?(n.name=r,b1(),{ok:!0,name:r}):{ok:!1,msg:`Enter a name`}}function i1(e){let t=W.routes.findIndex(t=>t.id===+e);if(t<0)return{ok:!1,msg:`Route not found`};let n=W.routes[t],r=0;for(let e of W.fleet)if(e.routeId===n.id){e.routeId=null,e.role=`docked`,r++;let t=V_(e.fid);t&&(t.ai.routeId=null,t.ai.wait=0,t.ai.wps=null,t.vCmd=null)}return W.routes.splice(t,1),b1(),J.onFleetChanged&&J.onFleetChanged(),{ok:!0,unassigned:r,name:n.name}}function a1(e,t){let n=W.fleet.find(t=>t.fid===+e);if(!n)return{ok:!1,msg:`Ship not found`};if(t==null)return n.routeId=null,n.role===`trade`&&!n.dest&&B_(n.fid,`trade`),b1(),{ok:!0};let r=K_(t);if(!r)return{ok:!1,msg:`Route not found`};if(n.cls===`victoria`)return{ok:!1,msg:`A Victoria is too deep-drafted for trade routes`};n.routeId=r.id,n.role=`trade`;let i=V_(n.fid);return i&&(i.role=`trade`,i.ai.routeId=null,i.ai.stopIdx=0,i.ai.wait=0,i.ai.wps=null,i.vCmd=null),b1(),{ok:!0,route:r}}function o1(e){let t=Object.fromEntries(W_.map(e=>[e,0]));for(let n in au){let r=p_(e,n);if(r)for(let e of W_)t[e]+=r[e]}for(let n of W_)t[n]=Math.max(0,t[n]-(e.stockpile&&e.stockpile[n]||0));return t}function s1(e,t,n,r,i={}){let a=null,o=0;if(n&&t.fac===`player`){let n=o1(t);for(let t of W_){if(e.stock[t]<=0||qg(e,t)>r)continue;let s=n[t]-(i[t]||0);s>o&&(o=s,a=t)}return a}for(let n of Yl){if(e.stock[n]<=0||qg(e,n)>r)continue;let i=Jg(t,n)-qg(e,n);i>o&&(o=i,a=n)}return a}function c1(e,t,n,r,i){let a=e.ai,o=n.stops[r],s=o&&U.portById[o.portId];if(!s)return null;let c=!a.rtStarted;a.rtStarted=!0,e.cargo=e.cargo||{},e.cargoCost=e.cargoCost||{};let l={port:s.id,sold:{},held:{},delivered:{},loaded:{},revenue:0,margin:0,spent:0};if(!n_(s,e.cls))return G(`⚠️ `+e.name+` was refused entry at `+s.name,`bad`),l;let u=s.fac===`player`;for(let t of Yl){let n=e.cargo[t]||0;if(n<=0)continue;let r=e.cargoCost[t]||0;if(u&&o.toStockpile){s.stockpile=s.stockpile||{},s.stockpile[t]=(s.stockpile[t]||0)+n,e.cargo[t]=0,delete e.cargoCost[t],l.delivered[t]=n;continue}let i=0;for(;i<n;){let n=Jg(s,t,e);if(o.profitableOnly&&!(n>r))break;W.gold+=n,l.revenue+=n,l.margin+=n-r,s.stock[t]++,i++}i&&(l.sold[t]=i,e.cargo[t]=n-i),n-i>0?l.held[t]=n-i:delete e.cargoCost[t]}let d=Object.values(l.sold).reduce((e,t)=>e+t,0),f=Object.values(l.delivered).reduce((e,t)=>e+t,0);if(d&&l.margin>0){let n=qp(e).profit;if(n>0){let e=Math.round(l.margin*n);W.gold+=e,l.revenue+=e,l.margin+=e,l.qmBonus=e}lm(t.fid,`trade`,3+Math.round(l.margin/60))}d&&(W.stats.trades++,W.stats.tradeIncome+=l.margin,t.profit=(t.profit||0)+l.margin,n.profit=(n.profit||0)+l.margin),f&&(n.delivered=(n.delivered||0)+f,W.stats.trades++);let p=n.stops[(r+1)%n.stops.length],m=p&&U.portById[p.portId];if(m&&m.id!==s.id){let t=()=>Yl.reduce((t,n)=>t+(e.cargo[n]||0),0),n=!o.load||o.load.includes(`auto`),r=n?null:o.load.filter(e=>Yl.includes(e)),i={...e.cargo},a=0,c=0,u={},d=!!(p.toStockpile&&m.fac===`player`),f=Yg(e),h={};for(;t()<f&&c++<1e3;){let t=null;if(n){if(t=s1(s,m,d,W.gold,h),!t&&d){let e=W_.filter(e=>s.stock[e]>0&&qg(s,e)<=W.gold).sort((e,t)=>qg(s,e)-qg(s,t))[0];e&&Object.values(l.loaded).reduce((e,t)=>e+t,0)<f*.5&&(t=e)}}else for(let e=0;e<r.length;e++){let n=r[(a+e)%r.length];if(s.stock[n]>0&&qg(s,n)<=W.gold){t=n,a=(a+e+1)%r.length;break}}if(!t)break;let i=qg(s,t);W.gold-=i,s.stock[t]--,e.cargo[t]=(e.cargo[t]||0)+1,u[t]=(u[t]||0)+i,l.loaded[t]=(l.loaded[t]||0)+1,h[t]=(h[t]||0)+1,l.spent+=i}for(let t in l.loaded){let n=i[t]||0,r=e.cargoCost[t]||0;e.cargoCost[t]=(n*r+u[t])/(n+l.loaded[t])}l.spent&&(W.stats.trades++,jp())}c||(t.trips=(t.trips||0)+1,n.trips=(n.trips||0)+1);let h=e=>Object.entries(e).map(([e,t])=>t+` `+e).join(`, `),g=[];return d&&g.push(`sold `+h(l.sold)+` (`+(l.margin>=0?`+`:``)+Math.round(l.margin)+` profit)`),f&&g.push(`delivered `+h(l.delivered)+` to the stockpile`),Object.keys(l.held).length&&g.push(`held `+h(l.held)+` (price below cost)`),l.spent&&g.push(`loaded `+h(l.loaded)),l.msg=g.length?`⚖️ `+e.name+` at `+s.name+`: `+g.join(`, `):``,l.msg&&(i||f||d||l.spent)&&G(l.msg,f||l.margin>0?`good`:``),b1(),l}J.routeArrive=c1;var l1=e=>String(e??``).replace(/\s+/g,` `).trim().slice(0,28);function u1(e){let t=l1(e);return t?(J.player.name=t,b1(),{ok:!0,name:t}):{ok:!1,msg:`Enter a name`}}function d1(e,t){let n=l1(t);if(!n)return{ok:!1,msg:`Enter a name`};let r=W.fleet.find(t=>t.fid===+e);if(!r)return{ok:!1,msg:`Ship not found`};r.name=n;let i=V_(r.fid);return i&&(i.name=n),b1(),{ok:!0,name:n}}function f1(){let e=J.player,t=null,n=80+e.len*.5;for(let r of J.nearShips||[]){if(!r.alive||r.isPlayer||r.fac===`player`||r.hp/r.maxHp>.25)continue;let i=Math.hypot(r.x-e.x,r.z-e.z);i<n&&(n=i,t=r)}return e.v<16?t:null}function p1(e){J.player;let t=e.gold;W.gold+=t,e.gold=0;let n=[];for(let t in e.cargo){let r=Math.min(e.cargo[t],Xg()-vp());r>0&&(W.cargo[t]+=r,e.cargo[t]-=r,n.push(r+` `+t))}return e.v=0,e.vCmd=0,e.boarded=!0,e.aggro=999,e.fac!==`pirate`&&_p(e.fac,-6),Ap(),G(`🪝 Boarded `+e.name+`: +`+t+` gold`+(n.length?`, `+n.join(`, `):``),`good`),{gold:t,got:n}}function m1(e){if(!e||!e.alive||!J.list.includes(e)||e.fac===`player`)return{ok:!1,msg:(e?e.name:`That ship`)+` has already sunk — she is gone`};if(e.cls===`victoria`&&rg(`player`)>=Ql.cap)return{ok:!1,capped:!0,msg:`You already command `+Ql.cap+` Victorias — salvage or scuttle her`};let t=(e.cls===`victoria`?a_().find(e=>e.size>=Ql.minPort):null)||a_()[0];if(!t)return{ok:!1,msg:`You need a Port before you can own a fleet`};if(W.fleet.length>=o_())return{ok:!1,msg:`Fleet is full — upgrade your Shipyard`};let n=e.fac;e.hp=Math.max(e.hp,e.maxHp*.35);let r=z_(e.cls,t,e,`escort`);return W.stats.captured++,n!==`pirate`&&_p(n,-10),G(`🏴 Captured `+e.name+` into your fleet as an Escort!`,`good`),Ap(),b1(),{ok:!0,rec:r}}function h1(e){let t=J.player;t.hp=Math.min(t.maxHp,t.hp+t.maxHp*.3),t.sails=Math.min(1,t.sails+.3);let n=90*e.C.tier;return W.gold+=n,e.gold=0,e.cargo={},Kh(e,e.hp+10,null,`round`),G(`🔧 Salvaged `+e.name+`: hull repaired +30%, +`+n+` gold`,`good`),{ok:!0}}function g1(e){let t=J.player;if(e.fac===`player`)return 0;let n=(1-qp(t).repairCost)*(W.dip&&W.dip[e.fac]===`allied`?.6:1);return Math.ceil(((t.maxHp-t.hp)*.6+(1-t.sails)*300)*n)}function _1(e){let t=J.player,n=g1(e);if(W.gold<n)return{ok:!1,msg:`Need `+n+` gold`};W.gold-=n,t.hp=t.maxHp,t.sails=1;for(let t of W.fleet){let n=V_(t.fid);n&&e.fac===`player`&&Math.hypot(n.x-e.x,n.z-e.z)<2e3&&(n.hp=n.maxHp,n.sails=1)}return{ok:!0,msg:n?`Repaired for `+n+` gold`:`Repaired free at your shipyard`}}function v1(e){let t=W.up[e],n=fu[e];if(t>=3)return{ok:!1,msg:`Max level`};let r=n.cost[t];if(W.gold<r)return{ok:!1,msg:`Need `+r+` gold`};W.gold-=r,W.up[e]++;let i=J.player;if(e===`hull`){let e=i.hp/i.maxHp;i.maxHp=i.C.hp*(1+.2*W.up.hull),i.hp=i.maxHp*e}return G(`🔨 `+n.name+` → Level `+W.up[e],`good`),b1(),{ok:!0}}function y1(e){let t=J.player,n=U.portById[W.docked];if(!n||n.fac!==`player`)return{ok:!1,msg:`Dock at your own port to change flagship`};let r=V_(e);if(!r)return{ok:!1,msg:`Ship not found`};if(!e_(n,r.cls))return{ok:!1,msg:Xl[r.cls].name+` is too deep for `+n.name+` — take command at a large port`};let i=W.fleet.find(t=>t.fid===e),a=t.cls,o=t.name,s=t.hp/t.maxHp,c={x:t.x,z:t.z,h:t.h};fh(t),fh(r);for(let[e,n,c,l]of[[t,r.cls,i?i.name:r.name,r.hp/r.maxHp],[r,a,o,s]])e.cls=n,e.C=Xl[n],e.info=ip(n),e.len=e.C.len,e.beam=e.C.beam,e.name=c,e.maxHp=e.C.hp*(e.isPlayer?1+.2*W.up.hull:1),e.hp=e.maxHp*l;i.cls=a,i.name=o,t.x=c.x,t.z=c.z;for(let e of Yl)vp()>Xg()&&(W.cargo[e]=Math.max(0,W.cargo[e]-(vp()-Xg())));return rm(),Hp(),G(`⚓ `+t.name+` is now your flagship`,`good`),b1(),{ok:!0}}function b1(){if(!W.qa)try{let e=J.player;localStorage.setItem(xp,JSON.stringify({v:4,vic:1,gold:W.gold,dip:W.dip,dipCd:W.dipCd,fwars:W.fwars,officers:W.officers,nextOid:W.nextOid,pools:W.pools,clock:Math.round(W.clock||0),weather:jm(),cargo:W.cargo,rep:W.rep,up:W.up,ammo:W.ammo,stats:W.stats,nextFid:W.nextFid,routes:W.routes,nextRid:W.nextRid,fleet:W.fleet.map(e=>{let t=V_(e.fid);return t&&e.routeId!=null?{...e,cargo:t.cargo,cargoCost:t.cargoCost,stopIdx:t.ai.stopIdx|0}:e}),quality:W.quality,sound:W.sound,hour:W.hourRef?W.hourRef():10,ship:{cls:e.cls,name:e.name,x:e.x,z:e.z,h:e.h,hp:e.hp/e.maxHp,sails:e.sails},ports:U.ports.filter(e=>e.fac===`player`).map(e=>({id:e.id,levels:e.levels,stockpile:e.stockpile,home:e.home,founded:!!e.founded,bought:!!e.bought,tax:y_(e),den:e.den?{pop:Math.round(e.den.pop*10)/10,played:e.den.played,houseEarned:e.den.houseEarned}:void 0}))}))}catch{}}function x1(){try{let e=localStorage.getItem(xp);return e?JSON.parse(e):null}catch{return null}}function S1(e){Object.assign(W,{gold:e.gold,rep:e.rep,up:e.up,ammo:e.ammo||`round`,stats:e.stats||W.stats,nextFid:e.nextFid||1,quality:e.quality||`ultra`,sound:e.sound!==!1}),Object.assign(W.cargo,e.cargo),W.dip=e.dip||null,W.dipCd=e.dipCd||{},W.fwars=Array.isArray(e.fwars)?e.fwars:[],W.officers=Array.isArray(e.officers)?e.officers:[],W.nextOid=+e.nextOid||1,W.pools=e.pools&&typeof e.pools==`object`?e.pools:{},W.clock=+e.clock||0;for(let t of e.ports||[]){let e=U.portById[t.id];if(e){e.home=t.home,e.fac=`player`,e.levels={...t.levels||{}},e.levels.den=e.levels.den||0,e.den=t.den||e.den,T_(e),e.stockpile=t.stockpile||{};for(let t of Yl)e.stockpile[t]=e.stockpile[t]||0;e.founded=t.founded,e.bought=!!t.bought,e.tax=vu[t.tax]?t.tax:`normal`,ff(e)}}W.routes=[];for(let t of e.routes||[]){if(!t||t.id==null)continue;let e=X_(t.stops);Z_(e)||W.routes.push({id:+t.id,name:G_(t.name)||`Route `+t.id,color:t.color||U_[(t.id-1)%U_.length],stops:e,trips:t.trips||0,profit:t.profit||0,delivered:t.delivered||0})}W.nextRid=Math.max(+e.nextRid||1,...W.routes.map(e=>e.id+1),1);let t=new Set;for(let n of e.fleet||[]){let{cargo:r,cargoCost:i,stopIdx:a,...o}=n||{};if(!n||o.fid==null||t.has(o.fid))continue;o.routeId!=null&&!K_(o.routeId)&&(o.routeId=null),t.add(o.fid);let s=U.portById[o.home]||a_()[0];if(!s)continue;let c=s.island.ha+(Math.random()-.5),l=vh(s.dock.x+Math.cos(c)*150,s.dock.z+Math.sin(c)*150),u=ah({cls:o.cls,fac:`player`,x:l.x,z:l.z,h:s.island.ha,role:o.role,home:s.id,name:o.name});u.fid=o.fid,W.fleet.push(o),o.routeId!=null&&(u.cargo=r&&typeof r==`object`?r:{},u.cargoCost=i&&typeof i==`object`?i:{},u.ai.routeId=o.routeId,u.ai.stopIdx=a|0,u.ai.rtStarted=!0),o.role===`escort`&&e.ship&&(u.x=e.ship.x-80-Math.random()*80,u.z=e.ship.z-80)}H_(!1)}var C1=t({DS:()=>X,HL_LADDER:()=>J0,RED:()=>O0,bjDeal:()=>S0,bjDouble:()=>T0,bjHit:()=>C0,bjStand:()=>w0,bjValue:()=>y0,cardHtml:()=>G1,chipsHtml:()=>tv,crRoll:()=>_0,d6:()=>D1,denAction:()=>iv,denAvailable:()=>P1,die:()=>V1,force:()=>O1,forceCards:()=>k1,forceSpin:()=>A1,hlCash:()=>$0,hlDeal:()=>Z0,hlGuess:()=>Q0,ldAI:()=>d0,ldCall:()=>f0,ldLegal:()=>n0,ldMinBid:()=>t0,ouRoll:()=>K0,refreshChips:()=>rv,renderDen:()=>nv,rlSpin:()=>N0,rlWins:()=>A0,scKeep:()=>B0,scRollMe:()=>z0,scStart:()=>R0,sccRoll:()=>I0,stakes:()=>L1,venue:()=>N1}),X={game:null,venueId:null,fast:!1,forced:[],forcedCards:[],forcedSpin:[],rerender:null,anim:!1,net:0,shoe:[],ld:null,cr:null,bj:null,rl:null,sc:null,ou:null,hl:null,aiT:null},w1=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),T1=e=>Math.round(e).toLocaleString(),E1=()=>Math.random(),D1=()=>X.forced.length?X.forced.shift():1+Math.floor(E1()*6),O1=(...e)=>{X.forced.push(...e.flat())},k1=(...e)=>{X.forcedCards.push(...e.flat())},A1=(...e)=>{X.forcedSpin.push(...e.flat())},j1=()=>X.fast||W.qa,M1=()=>{X.rerender&&X.rerender()};function N1(){let e=W.docked&&U.portById[W.docked];if(!e)return null;if(e.casino){let t=e.fac===`player`,n=t&&e.levels.den||0;return t&&n<1?null:{P:e,own:t,signature:!0,L:n,name:e.casino.name+` · `+e.name+(t?` (L`+n+`)`:``),games:e.casino.games.slice()}}if(e.fac===`player`){let t=e.levels.den||0;return t>=1?{P:e,own:!0,signature:!1,L:t,name:e.name+` — `+ou[t]+` (L`+t+`)`,games:[`liars`,`craps`]}:null}return null}var P1=()=>!!N1();function F1(){clearTimeout(X.aiT),X.ld=X.cr=X.bj=X.rl=X.sc=X.ou=X.hl=null,X.net=0,X.game=null}function I1(e){X.venueId!==e.P.id&&(F1(),X.venueId=e.P.id),X.game&&e.games.includes(X.game)||(X.game=e.games[0])}function L1(e,t){if(t===`liars`)return[50,150,500,1500].slice(0,Math.max(1,Math.min(4,e.L)));let n=[25,100,250,500,1e3];return e.own?n.slice(0,Math.min(5,e.L+1)):n}function R1(e,t,n){X.net+=t,e.own&&A_(e.P,n),t>0&&(jp(),t>=500&&Ap()),b1()}function z1(e,t){return W.gold<t?(G(`Not enough gold for a `+T1(t)+` stake`,`bad`),!1):(W.gold-=t,!0)}var B1={1:[4],2:[2,6],3:[2,4,6],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};function V1(e,t=``){if(!e)return`<i class="die blank `+t+`"></i>`;let n=`<i class="die `+(e===1?`one `:``)+t+`" data-v="`+e+`">`;for(let t=0;t<9;t++)n+=B1[e].includes(t)?`<b></b>`:`<u></u>`;return n+`</i>`}var H1=(e=``)=>`<i class="die cup `+e+`"></i>`,U1=[`♠`,`♥`,`♦`,`♣`],W1=[``,`A`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`];function G1(e,t){return t?`<i class="pcard back"></i>`:`<i class="pcard `+(e.s===1||e.s===2?`red`:``)+`"><b>`+W1[e.r]+`</b><s>`+U1[e.s]+`</s><em>`+U1[e.s]+`</em></i>`}function K1(){if(X.forcedCards.length){let e=X.forcedCards.shift();return typeof e==`object`?e:{r:e,s:(X.shoe.length+e)%4}}if(X.shoe.length<15){X.shoe=[];for(let e=0;e<4;e++)for(let e=0;e<4;e++)for(let t=1;t<=13;t++)X.shoe.push({r:t,s:e});for(let e=X.shoe.length-1;e>0;e--){let t=Math.floor(E1()*(e+1));[X.shoe[e],X.shoe[t]]=[X.shoe[t],X.shoe[e]]}}return X.shoe.pop()}function q1(e,t,n,r){return`<div class="dchips">`+L1(t,e===`liars`?`liars`:`bet`).map(t=>`<button class="btn chipb `+(t===n?`on`:``)+`" data-a="dnBet" data-g="`+e+`" data-n="`+t+`"`+(r||W.gold<t?` disabled`:``)+`>`+T1(t)+`</button>`).join(``)+`</div>`}var J1=(e,t=``)=>`<div class="dmsg `+t+`">`+(e||`&nbsp;`)+`</div>`,Y1=[``,`ones`,`twos`,`threes`,`fours`,`fives`,`sixes`],X1=[``,`one`,`two`,`three`,`four`,`five`,`six`],Z1=(e,t)=>e+` `+(e===1?X1[t]:Y1[t]),Q1=e=>e===1?7:e,$1=[`One-Eyed Vance`,`Red-Sash Marta`,`Barnacle Bess`,`Silas Crowe`,`Mad Jack Ferro`,`Calico Nell`,`Dutch Hendrik`,`Grim Tobias`],e0=e=>e.players.reduce((e,t)=>e+t.n,0);function t0(e){let t=e.bid;return t?Q1(t.f)<7?{q:t.q,f:t.f===6?1:t.f+1}:{q:t.q+1,f:2}:{q:1,f:2}}function n0(e,t,n){if(!(t>=1)||t>e0(e)||n<1||n>6)return!1;let r=e.bid;return!r||t>r.q||t===r.q&&Q1(n)>Q1(r.f)}var r0=(e,t)=>e.bid?Q1(t)>Q1(e.bid.f)?e.bid.q:e.bid.q+1:1;function i0(e,t){if(!z1(e,t))return;let n=Math.floor(E1()*$1.length),r=Math.floor(E1()*($1.length-1));r>=n&&r++,X.ld={phase:`play`,stake:t,pot:t*3,players:[{name:`You`,me:!0,n:5,dice:[],last:``},{name:$1[n],n:5,dice:[],last:``},{name:$1[r],n:5,dice:[],last:``}],bid:null,turn:0,msg:`New hand! Pot `+T1(t*3)+` gold.`,rounds:0,sel:{q:1,f:2}},o0(e,0)}function a0(e,t){for(let n=1;n<=3;n++){let r=(t+n)%3;if(e.players[r].n>0)return r}return t}function o0(e,t){let n=X.ld;for(let e of n.players){e.dice=[];for(let t=0;t<e.n;t++)e.dice.push(D1());e.last=e.n?``:`Out`}n.bid=null,n.reveal=null,n.phase=`play`,n.turn=n.players[t].n>0?t:a0(n,t),n.sel=t0(n),X.anim=!0,n.turn===0?n.msg=`Your turn — open the bidding.`:(n.msg=n.players[n.turn].name+` opens the bidding…`,u0(e))}function s0(e,t,n){let r=e.players[t];return r.dice.filter(e=>e===n||n!==1&&e===1).length+(e0(e)-r.n)*(n===1?1/6:1/3)}function c0(e,t,n,r){let i=X.ld;i.bid={q:n,f:r,by:t},i.players[t].last=`Bids `+Z1(n,r),i.msg=(t===0?`You bid `:i.players[t].name+` bids `)+Z1(n,r)+`.`,l0(e)}function l0(e){let t=X.ld;if(t.turn=a0(t,t.turn),t.turn===0){let e=t0(t);t.sel={q:Math.min(e0(t),e.q),f:e.f}}else u0(e)}function u0(e){if(j1()){let t=0;for(;X.ld&&X.ld.phase===`play`&&X.ld.turn!==0&&t++<20;)d0(e,X.ld.turn)}else clearTimeout(X.aiT),X.aiT=setTimeout(()=>{X.ld&&X.ld.phase===`play`&&X.ld.turn!==0&&(d0(e,X.ld.turn),M1())},400)}function d0(e,t){let n=X.ld,r=e0(n);if(n.bid){let r=s0(n,t,n.bid.f);if(n.bid.q>r+.8+E1()*.9)return f0(e,t)}let i=null;for(let e of[2,3,4,5,6,1]){let a=s0(n,t,e),o=r0(n,e);if(n.bid||(o=Math.max(1,Math.floor(a*.75))),o>r)continue;let s=a-o+(E1()-.5)*.8;(!i||s>i.s)&&(i={q:o,f:e,s})}if(!i||n.bid&&i.s<-1.2){if(n.bid)return f0(e,t);i={q:1,f:2,s:0}}i.s>1.6&&n0(n,i.q+1,i.f)&&E1()<.5&&i.q++,c0(e,t,i.q,i.f)}function f0(e,t){let n=X.ld;if(!n||!n.bid||n.phase!==`play`)return;let r=n.bid,i=n.players.flatMap(e=>e.dice),a=i.filter(e=>e===r.f).length,o=r.f===1?0:i.filter(e=>e===1).length,s=a+o,c=s>=r.q,l=c?t:r.by;n.players[t].last=`LIAR!`,n.players[l].n--,n.rounds++;let u=n.players[l];n.reveal={count:s,wild:o,holds:c,loser:l,caller:t,bid:{...r}},n.msg=`<b>`+(t===0?`You call`:w1(n.players[t].name)+` calls`)+` LIAR!</b> `+s+` `+(s===1?X1[r.f]:Y1[r.f])+(o?` (including `+o+` wild`+(o>1?`s`:``)+`)`:``)+` vs bid of `+r.q+` — `+(c?`Bid holds! `:`Liar caught! `)+(l===0?`You lose a die!`:w1(u.name)+` loses a die!`),n.phase=`reveal`,e.own&&A_(e.P,2);let d=n.players.filter(e=>e.n>0);if(n.players[0].n===0){n.phase=`over`,n.win=!1;let t=d.length===1?d[0]:d.sort((e,t)=>t.n-e.n)[0];n.msg+=`<br>💀 You are out of dice — `+w1(t.name)+` takes the `+T1(n.pot)+` gold pot.`,R1(e,-n.stake,3)}else d.length===1&&(n.phase=`over`,n.win=!0,W.gold+=n.pot,n.msg+=`<br>🏆 Last captain standing! You win the `+T1(n.pot)+` gold pot!`,R1(e,n.pot-n.stake,5),G(`🎲 Won `+T1(n.pot)+` gold at Liar's Dice!`,`good`));n.nextStart=n.players[l].n>0?l:a0(n,l)}function p0(e,t,n){n!==e.sel.f&&(e.sel.f=n),e.sel.q=Math.max(r0(e,e.sel.f),Math.min(e0(e),t))}function m0(e,t,n){let r=e.phase!==`play`||t.me,i=e.reveal,a=e=>i&&(e===i.bid.f||i.bid.f!==1&&e===1);return t.n===0&&!(i&&t.dice.length)?`<span class="muted">out</span>`:(r?t.dice:t.dice.map(()=>0)).map(e=>r?V1(e,(t.me?`lg `:`sm `)+(i?a(e)?`hit`:`dim`:``)+(X.anim&&t.me?` roll`:``)):H1(`sm`)).join(``)}function h0(e){let t=X.ld;if(!t||t.phase===`idle`)return`<div class="dgrid g3"><div class="dcol">`+[`One-Eyed Vance`,`Red-Sash Marta`].map(e=>`<div class="opp"><div class="row"><b>🏴‍☠️ `+e+`</b><span class="muted">5 dice</span></div><div class="dice">`+H1(`sm`).repeat(5)+`</div></div>`).join(``)+`</div><div class="dcol c"><div class="dbig">Liar's Dice</div><div class="muted small">3 captains · 5 dice each · <b class="gold">1s are wild</b>. Raise the bid (more dice, or same count of a higher face — 1s rank highest) or call <b>LIAR!</b> The loser of each call drops a die; last captain with dice takes the pot.</div><div class="dice">`+[1,6,6,4,2].map(e=>V1(e,`lg`)).join(``)+`</div></div><div class="dcol"><div class="lbl">Stake (pot = stake × 3)</div>`+q1(`liars`,e,X.ldStake||L1(e,`liars`)[0])+`<button class="btn g big" data-a="dnLdStart"`+(W.gold<(X.ldStake||L1(e,`liars`)[0])?` disabled`:``)+`>🎲 Take a Seat (`+T1(X.ldStake||L1(e,`liars`)[0])+`)</button>`+(e.L<4?`<div class="muted small">Higher stakes unlock with Den level.</div>`:``)+`</div></div>`;t.reveal;let n=`<div class="dgrid g3"><div class="dcol">`;for(let e=1;e<3;e++){let r=t.players[e];n+=`<div class="opp `+(t.turn===e&&t.phase===`play`?`act`:``)+(r.n===0?` out`:``)+`"><div class="row"><b>🏴‍☠️ `+w1(r.name)+`</b><span class="muted">`+r.n+` dice</span></div><div class="dice">`+m0(t,r,e)+`</div>`+(r.last?`<div class="bub">`+w1(r.last)+`</div>`:``)+`</div>`}if(n+=`</div><div class="dcol c"><div class="row small"><span>Pot <b class="gold">`+T1(t.pot)+`</b></span><span>Dice on table <b>`+e0(t)+`</b></span></div>`,n+=`<div class="bidnow">`+(t.bid?`Bid: <b>`+Z1(t.bid.q,t.bid.f)+`</b> <span class="muted">by `+w1(t.players[t.bid.by].name)+`</span>`:`<span class="muted">No bid yet</span>`)+`</div>`,n+=J1(t.msg,t.phase===`over`?t.win?`win`:`lose`:``),n+=`<div class="mine"><div class="lbl">Your cup`+(t.players[0].last?` · <i>`+w1(t.players[0].last)+`</i>`:``)+`</div><div class="dice">`+m0(t,t.players[0],0)+`</div></div></div><div class="dcol">`,t.phase===`play`&&t.turn===0){let e=t0(t),r=n0(t,t.sel.q,t.sel.f);n+=`<div class="lbl">Quantity</div><div class="qty"><button class="btn" data-a="dnLdQ" data-n="-1">−</button><b id="ldQ">`+t.sel.q+`</b><button class="btn" data-a="dnLdQ" data-n="1">＋</button></div><div class="lbl">Face</div><div class="faces">`+[2,3,4,5,6,1].map(e=>`<button class="fbtn `+(t.sel.f===e?`on`:``)+`" data-a="dnLdF" data-n="`+e+`">`+V1(e,`xs`)+`</button>`).join(``)+`</div><div class="muted small">Minimum legal bid: <b>`+Z1(e.q,e.f)+`</b></div><div class="row"><button class="btn g big" data-a="dnLdRaise"`+(r?``:` disabled`)+`>Raise: `+Z1(t.sel.q,t.sel.f)+`</button><button class="btn r big" data-a="dnLdLiar"`+(t.bid?``:` disabled`)+`>LIAR!</button></div>`}else t.phase===`play`?n+=`<div class="muted">`+w1(t.players[t.turn].name)+` is thinking…</div>`:t.phase===`reveal`?n+=`<button class="btn g big" data-a="dnLdNext">Next Round ▶</button>`:n+=`<button class="btn g big" data-a="dnLdAgain">🎲 New Hand</button>`+q1(`liars`,e,X.ldStake||t.stake);return n+`</div></div>`}function g0(e){return X.cr||(X.cr={bet:L1(e,`bet`)[0],side:`pass`,point:null,dice:[0,0],msg:`Pick Pass Line or Don't Pass, then roll the come-out.`,staked:0,last:0}),X.cr}function _0(e){let t=g0(e),n=t.point==null;if(n){if(!z1(e,t.bet))return;t.staked=t.bet,t.last=t.bet}let r=D1(),i=D1();t.dice=[r,i];let a=r+i;X.anim=!0;let o=null,s=t.side===`pass`;if(n?(o=s?a===7||a===11?`win`:a===2||a===3||a===12?`lose`:null:a===2||a===3?`win`:a===12?`push`:a===7||a===11?`lose`:null,o||(t.point=a,t.msg=`Rolled `+a+` — <b>POINT is `+a+`</b>. `+(s?`Hit `+a+` again before a 7!`:`Need a 7 before `+a+`!`))):a===t.point?o=s?`win`:`lose`:a===7?o=s?`lose`:`win`:t.msg=`Rolled `+a+` — no decision. Point is `+t.point+`, roll again.`,o){let r=t.staked,i=n?a===7||a===11?s?`Natural `+a+`!`:a+` on the come-out`:a===12&&!s?`Bar 12`:`Craps `+a+`!`:a===7?`Seven-out!`:`Point `+a+` hit!`;o===`win`?(W.gold+=r*2,t.msg=i+` <b class="up">`+(s?`Pass`:`Don't Pass`)+` wins +`+T1(r)+`</b>`,R1(e,r,3)):o===`push`?(W.gold+=r,t.msg=i+` Push — your `+T1(r)+` is returned.`,R1(e,0,2)):(t.msg=i+` <b class="dn">`+(s?`Pass`:`Don't Pass`)+` loses −`+T1(r)+`</b>`,R1(e,-r,2)),t.point=null,t.staked=0,t.res=o}else t.res=null}function v0(e){let t=g0(e),n=t.point!=null,r=t.dice[0]?t.dice[0]+t.dice[1]:0;return`<div class="dgrid g2"><div class="dcol c felt"><div class="row"><div class="puck `+(n?`on`:``)+`">`+(n?`POINT: `+t.point:`OFF`)+`</div><span class="small">Session <b class="`+(X.net>=0?`up`:`dn`)+`">`+(X.net>=0?`+`:``)+T1(X.net)+`</b></span></div><div class="dice cr">`+t.dice.map(e=>V1(e,`xl`+(X.anim?` roll`:``))).join(``)+`<div class="tot">`+(r||`–`)+`</div></div>`+J1(t.msg,t.res===`win`?`win`:t.res===`lose`?`lose`:``)+`<div class="muted small">Pass: 7/11 win · 2/3/12 lose · else Point, then Point wins / 7 loses. Don't Pass: 2/3 win · 12 push · 7/11 lose · then 7 wins / Point loses. Pays 1:1.</div></div><div class="dcol"><div class="sides"><button class="btn big `+(t.side===`pass`?`on`:``)+`" data-a="dnCrSide" data-n="pass"`+(n?` disabled`:``)+`>Pass Line</button><button class="btn big `+(t.side===`dont`?`on`:``)+`" data-a="dnCrSide" data-n="dont"`+(n?` disabled`:``)+`>Don't Pass</button></div><div class="lbl">Bet `+(n?`(locked in: `+T1(t.staked)+`)`:``)+`</div>`+q1(`craps`,e,t.bet,n)+`<div class="row"><button class="btn" data-a="dnCrAdj" data-n="half"`+(n?` disabled`:``)+`>½</button><button class="btn" data-a="dnCrAdj" data-n="dbl"`+(n?` disabled`:``)+`>2×</button><button class="btn" data-a="dnCrAdj" data-n="re"`+(n||!t.last?` disabled`:``)+`>Rebet</button><b class="gold">`+T1(t.bet)+`</b></div><button class="btn g huge" data-a="dnCrRoll"`+(!n&&W.gold<t.bet?` disabled`:``)+`>🎲 `+(n?`Roll for `+t.point:`Come-Out Roll`)+`</button></div></div>`}function y0(e){let t=0,n=0;for(let r of e){let e=r.r===1?11:Math.min(10,r.r);t+=e,r.r===1&&n++}for(;t>21&&n;)t-=10,n--;return t}var b0=e=>e.length===2&&y0(e)===21;function x0(e){return X.bj||(X.bj={phase:`bet`,bet:L1(e,`bet`)[1]||25,p:[],d:[],msg:`Place your bet and deal. Dealer stands on 17 · Blackjack pays 3:2.`}),X.bj}function S0(e){let t=x0(e);t.phase!==`play`&&z1(e,t.bet)&&(t.staked=t.bet,t.p=[K1()],t.d=[K1()],t.p.push(K1()),t.d.push(K1()),t.phase=`play`,t.res=null,t.msg=`Hit, Stand or Double Down.`,(b0(t.p)||b0(t.d))&&E0(e))}function C0(e){let t=x0(e);t.phase===`play`&&(t.p.push(K1()),y0(t.p)>21?E0(e):y0(t.p)===21&&w0(e))}function w0(e){let t=x0(e);if(t.phase===`play`){for(;y0(t.d)<17;)t.d.push(K1());E0(e)}}function T0(e){let t=x0(e);t.phase===`play`&&t.p.length===2&&z1(e,t.staked)&&(t.staked*=2,t.p.push(K1()),y0(t.p)>21?E0(e):w0(e))}function E0(e){let t=x0(e),n=y0(t.p),r=y0(t.d),i=t.staked,a=0,o;b0(t.p)&&b0(t.d)?(a=i,o=`Both Blackjack — push.`):b0(t.p)?(a=Math.floor(i*2.5),o=`BLACKJACK! Pays 3:2.`):b0(t.d)?o=`Dealer Blackjack.`:n>21?o=`Bust with `+n+`.`:r>21?(a=i*2,o=`Dealer busts with `+r+`!`):n>r?(a=i*2,o=n+` beats `+r+`!`):n===r?(a=i,o=`Push at `+n+`.`):o=`Dealer `+r+` beats `+n+`.`,W.gold+=a;let s=a-i;t.res=s>0?`win`:s<0?`lose`:`push`,t.msg=o+` `+(s>0?`<b class="up">+`+T1(s)+`</b>`:s<0?`<b class="dn">−`+T1(-s)+`</b>`:``),t.phase=`done`,t.lastNet=s,R1(e,s,3)}function D0(e){let t=x0(e),n=t.phase===`play`;return`<div class="dgrid g2"><div class="dcol felt bj"><div class="lbl">Dealer `+(t.d.length?`· <b>`+(n?`?`:y0(t.d))+`</b>`:``)+`</div><div class="hand">`+(t.d.length?t.d.map((e,t)=>G1(e,n&&t===1)).join(``):G1(null,!0)+G1(null,!0))+`</div><div class="lbl">You `+(t.p.length?`· <b>`+y0(t.p)+`</b>`:``)+`</div><div class="hand">`+(t.p.length?t.p.map(e=>G1(e)).join(``):``)+`</div>`+J1(t.msg,t.res===`win`?`win`:t.res===`lose`?`lose`:``)+`</div><div class="dcol"><div class="lbl">Bet</div>`+q1(`bj`,e,t.bet,t.phase===`play`)+(t.phase===`play`?`<div class="row"><button class="btn g big" data-a="dnBjHit">Hit</button><button class="btn big" data-a="dnBjStand">Stand</button></div><button class="btn big" data-a="dnBjDouble"`+(t.p.length===2&&W.gold>=t.staked?``:` disabled`)+`>Double Down</button>`:`<button class="btn g huge" data-a="dnBjDeal"`+(W.gold<t.bet?` disabled`:``)+`>🃏 Deal (`+T1(t.bet)+`)</button>`)+`<div class="small">Session <b class="`+(X.net>=0?`up`:`dn`)+`">`+(X.net>=0?`+`:``)+T1(X.net)+`</b></div><div class="muted small">Dealer hits to 17 · natural 21 pays 3:2 · Double adds one card.</div></div></div>`}var O0=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]),k0=[[`red`,`Red`,2],[`black`,`Black`,2],[`odd`,`Odd`,2],[`even`,`Even`,2],[`d1`,`1st 12`,3],[`d2`,`2nd 12`,3],[`d3`,`3rd 12`,3],[`num`,`Number`,36]];function A0(e,t,n){if(t===0)return e===`num`&&n===0;switch(e){case`red`:return O0.has(t);case`black`:return!O0.has(t);case`odd`:return t%2==1;case`even`:return t%2==0;case`d1`:return t<=12;case`d2`:return t>12&&t<=24;case`d3`:return t>24;case`num`:return t===n}return!1}function j0(e){return X.rl||(X.rl={bet:L1(e,`bet`)[1]||25,type:`red`,num:17,result:null,hist:[],msg:`Choose a bet and spin the wheel.`}),X.rl}var M0=e=>e===0?`green`:O0.has(e)?`red`:`black`;function N0(e){let t=j0(e);if(!z1(e,t.bet))return;let n=X.forcedSpin.length?X.forcedSpin.shift():Math.floor(E1()*37);t.result=n,t.hist.unshift(n),t.hist.length=Math.min(t.hist.length,10),X.anim=!0;let r=k0.find(e=>e[0]===t.type),i=A0(t.type,n,t.num),a=i?t.bet*r[2]:0;W.gold+=a;let o=a-t.bet;t.res=i?`win`:`lose`,t.msg=`<b>`+n+` `+M0(n).toUpperCase()+`</b> — `+(t.type===`num`?`Straight `+t.num:r[1])+(i?` wins <b class="up">+`+T1(o)+`</b> (`+(r[2]-1)+`:1)`:` loses <b class="dn">−`+T1(t.bet)+`</b>`),R1(e,o,3)}function P0(e){let t=j0(e),n=t.result;return`<div class="dgrid g2"><div class="dcol c felt"><div class="wheel `+(n==null?``:M0(n))+(X.anim?` spin`:``)+`"><b>`+(n??`?`)+`</b></div><div class="hist">`+t.hist.map(e=>`<i class="`+M0(e)+`">`+e+`</i>`).join(``)+`</div>`+J1(t.msg,t.res===`win`?`win`:t.res===`lose`?`lose`:``)+`<div class="small">Session <b class="`+(X.net>=0?`up`:`dn`)+`">`+(X.net>=0?`+`:``)+T1(X.net)+`</b> · <span class="muted">Red/Black/Odd/Even 1:1 · Dozens 2:1 · Number 35:1 · 0 is the house</span></div></div><div class="dcol"><div class="rlgrid">`+k0.map(e=>`<button class="btn `+(t.type===e[0]?`on`:``)+` rl-`+e[0]+`" data-a="dnRlType" data-n="`+e[0]+`">`+e[1]+`</button>`).join(``)+`</div>`+(t.type===`num`?`<div class="qty"><button class="btn" data-a="dnRlNum" data-n="-1">−</button><b class="rlnum `+M0(t.num)+`">`+t.num+`</b><button class="btn" data-a="dnRlNum" data-n="1">＋</button></div>`:``)+`<div class="lbl">Bet</div>`+q1(`roulette`,e,t.bet)+`<button class="btn g huge" data-a="dnRlSpin"`+(W.gold<t.bet?` disabled`:``)+`>🎡 Spin (`+T1(t.bet)+`)</button></div></div>`}function F0(){return{keep:[],free:[],rolls:0,done:!1,cargo:0}}function I0(e){if(e.done||e.rolls>=3)return e;let t=5-e.keep.length;e.free=[];for(let n=0;n<t;n++)e.free.push(D1());e.rolls++;for(let t of[6,5,4])if(e.keep.length===[6,5,4].indexOf(t)){let n=e.free.indexOf(t);n>=0&&(e.free.splice(n,1),e.keep.push(t))}return e.cargo=e.keep.length===3?e.free.reduce((e,t)=>e+t,0):0,e.rolls>=3&&(e.done=!0),e}function L0(e){return X.sc||(X.sc={phase:`bet`,bet:L1(e,`bet`)[1]||25,me:null,rv:null,msg:`Roll up to 3 times: lock a 6 (Ship), 5 (Captain) and 4 (Crew) in order; the other two dice are your cargo.`}),X.sc}function R0(e){let t=L0(e);t.phase!==`play`&&z1(e,t.bet)&&(t.staked=t.bet,t.me=F0(),t.rv=F0(),t.phase=`play`,t.res=null,t.rival=$1[Math.floor(E1()*$1.length)],z0(e))}function z0(e){let t=L0(e);t.phase!==`play`||t.me.done||(I0(t.me),X.anim=!0,t.msg=t.me.keep.length===3?`Ship, Captain & Crew! Cargo <b>`+t.me.cargo+`</b>`+(t.me.done?`.`:` — keep it or roll the cargo again.`):`Roll `+t.me.rolls+`/3 — `+[`need a 6 for the Ship`,`need a 5 for the Captain`,`need a 4 for the Crew`][t.me.keep.length]+`.`,t.me.done&&V0(e))}function B0(e){let t=L0(e);t.phase!==`play`||t.me.keep.length<3||(t.me.done=!0,V0(e))}function V0(e){let t=L0(e),n=t.rv;for(;!n.done;)I0(n),n.keep.length===3&&(n.cargo>t.me.cargo||n.cargo>=9)&&n.cargo>=t.me.cargo&&(n.done=!0);let r=t.me.cargo,i=n.cargo,a=t.staked,o=0;r>i?o=a:r<i&&(o=-a),W.gold+=a+o,t.res=o>0?`win`:o<0?`lose`:`push`,t.msg=`Your cargo <b>`+(r||`none`)+`</b> vs `+w1(t.rival)+` <b>`+(i||`none`)+`</b> — `+(o>0?`<b class="up">you win +`+T1(o)+`</b>`:o<0?`<b class="dn">you lose −`+T1(a)+`</b>`:`push, stake returned.`),t.phase=`done`,R1(e,o,3)}var H0={6:`⛵`,5:`🧑‍✈️`,4:`👥`};function U0(e,t){return e?`<div class="dice">`+e.keep.map(e=>`<span class="lockd">`+V1(e,`md lock`)+`<small>`+H0[e]+`</small></span>`).join(``)+e.free.map(n=>V1(n,`md`+(e.keep.length===3?` hit`:``)+(t?` roll`:``))).join(``)+`</div>`:`<div class="dice">`+[0,0,0,0,0].map(()=>V1(0,`md`)).join(``)+`</div>`}function W0(e){let t=L0(e);return`<div class="dgrid g2"><div class="dcol felt"><div class="lbl">You `+(t.me?`· roll `+t.me.rolls+`/3`+(t.me.keep.length===3?` · cargo <b>`+t.me.cargo+`</b>`:``):``)+`</div>`+U0(t.me,X.anim)+`<div class="lbl">☠️ `+w1(t.rival||`Rival captain`)+(t.rv&&t.phase===`done`?` · cargo <b>`+(t.rv.cargo||`none`)+`</b>`:``)+`</div>`+(t.phase===`done`?U0(t.rv):`<div class="dice">`+H1(`md`).repeat(5)+`</div>`)+J1(t.msg,t.res===`win`?`win`:t.res===`lose`?`lose`:``)+`</div><div class="dcol"><div class="lbl">Bet</div>`+q1(`scc`,e,t.bet,t.phase===`play`)+(t.phase===`play`?`<button class="btn g huge" data-a="dnScRoll"`+(t.me.done?` disabled`:``)+`>🎲 Roll (`+(3-t.me.rolls)+` left)</button><button class="btn big" data-a="dnScKeep"`+(t.me.keep.length===3&&!t.me.done?``:` disabled`)+`>Keep cargo `+(t.me.cargo||``)+`</button>`:`<button class="btn g huge" data-a="dnScStart"`+(W.gold<t.bet?` disabled`:``)+`>☠️ Play (`+T1(t.bet)+`)</button>`)+`<div class="small">Session <b class="`+(X.net>=0?`up`:`dn`)+`">`+(X.net>=0?`+`:``)+T1(X.net)+`</b></div><div class="muted small">Higher cargo wins 1:1 · no crew = no cargo · tie pushes.</div></div></div>`}function G0(e){return X.ou||(X.ou={bet:L1(e,`bet`)[1]||25,pick:`under`,dice:[0,0],msg:`Under 7 or Over 7 pay 1:1 · Exact 7 pays 4:1.`}),X.ou}function K0(e){let t=G0(e);if(!z1(e,t.bet))return;let n=D1(),r=D1();t.dice=[n,r];let i=n+r;X.anim=!0;let a=t.pick===`under`?i<7:t.pick===`over`?i>7:i===7,o=a?t.bet*(t.pick===`exact`?5:2):0;W.gold+=o;let s=o-t.bet;t.res=a?`win`:`lose`,t.msg=`Rolled <b>`+i+`</b> — `+{under:`Under 7`,over:`Over 7`,exact:`Exact 7`}[t.pick]+(a?` wins <b class="up">+`+T1(s)+`</b>`:` loses <b class="dn">−`+T1(t.bet)+`</b>`),R1(e,s,3)}function q0(e){let t=G0(e),n=t.dice[0]?t.dice[0]+t.dice[1]:0;return`<div class="dgrid g2"><div class="dcol c felt"><div class="dice cr">`+t.dice.map(e=>V1(e,`xl`+(X.anim?` roll`:``))).join(``)+`<div class="tot">`+(n||`–`)+`</div></div>`+J1(t.msg,t.res===`win`?`win`:t.res===`lose`?`lose`:``)+`<div class="small">Session <b class="`+(X.net>=0?`up`:`dn`)+`">`+(X.net>=0?`+`:``)+T1(X.net)+`</b></div></div><div class="dcol"><div class="sides three">`+[[`under`,`Under 7`,`1:1`],[`exact`,`Exact 7`,`4:1`],[`over`,`Over 7`,`1:1`]].map(e=>`<button class="btn big `+(t.pick===e[0]?`on`:``)+`" data-a="dnOuPick" data-n="`+e[0]+`">`+e[1]+`<small> `+e[2]+`</small></button>`).join(``)+`</div><div class="lbl">Bet</div>`+q1(`ou7`,e,t.bet)+`<button class="btn g huge" data-a="dnOuRoll"`+(W.gold<t.bet?` disabled`:``)+`>⚀ Roll (`+T1(t.bet)+`)</button></div></div>`}var J0=[1,1.5,2.2,3.3,5,7.5,11,16,25],Y0=e=>e.r===1?14:e.r;function X0(e){return X.hl||(X.hl={phase:`bet`,bet:L1(e,`bet`)[1]||25,card:null,prev:null,step:0,msg:`Bet, then guess if the next card is Higher or Lower (Aces high). Cash out anytime.`}),X.hl}function Z0(e){let t=X0(e);t.phase!==`play`&&z1(e,t.bet)&&(t.staked=t.bet,t.card=K1(),t.prev=null,t.step=0,t.phase=`play`,t.res=null,t.msg=`Higher or Lower than `+W1[t.card.r]+`?`)}function Q0(e,t){let n=X0(e);if(n.phase!==`play`)return;let r=K1(),i=Y0(n.card),a=Y0(r);if(n.prev=n.card,n.card=r,i===a)n.msg=`Same rank (`+W1[r.r]+`) — no change, guess again.`;else if(t===`hi`==a>i){if(n.step++,n.step>=J0.length-1)return $0(e);n.msg=`Correct! `+W1[r.r]+` — now at <b>`+J0[n.step]+`×</b> (`+T1(Math.floor(n.staked*J0[n.step]))+`). Ride or cash out?`}else n.phase=`done`,n.res=`lose`,n.msg=W1[r.r]+` — wrong call! <b class="dn">−`+T1(n.staked)+`</b>`,R1(e,-n.staked,3)}function $0(e){let t=X0(e);if(t.phase!==`play`||t.step<1)return;let n=Math.floor(t.staked*J0[t.step]);W.gold+=n;let r=n-t.staked;t.phase=`done`,t.res=`win`,t.msg=`Cashed out at `+J0[t.step]+`× — <b class="up">+`+T1(r)+`</b>`,R1(e,r,3)}function ev(e){let t=X0(e);return`<div class="dgrid g2"><div class="dcol c felt"><div class="hand big">`+(t.prev?G1(t.prev):``)+(t.card?G1(t.card):G1(null,!0))+`</div><div class="ladder">`+J0.slice(1).map((e,n)=>`<i class="`+(t.step===n+1?`on`:t.step>n+1?`past`:``)+`">`+e+`×</i>`).join(``)+`</div>`+J1(t.msg,t.res===`win`?`win`:t.res===`lose`?`lose`:``)+`<div class="small">Session <b class="`+(X.net>=0?`up`:`dn`)+`">`+(X.net>=0?`+`:``)+T1(X.net)+`</b></div></div><div class="dcol"><div class="lbl">Bet</div>`+q1(`hilo`,e,t.bet,t.phase===`play`)+(t.phase===`play`?`<div class="row"><button class="btn g big" data-a="dnHlGuess" data-n="hi">▲ Higher</button><button class="btn g big" data-a="dnHlGuess" data-n="lo">▼ Lower</button></div><button class="btn big" data-a="dnHlCash"`+(t.step>=1?``:` disabled`)+`>💰 Cash Out `+(t.step>=1?T1(Math.floor(t.staked*J0[t.step])):``)+`</button>`:`<button class="btn g huge" data-a="dnHlDeal"`+(W.gold<t.bet?` disabled`:``)+`>🂠 Deal (`+T1(t.bet)+`)</button>`)+`</div></div>`}function tv(e){if(!e)return``;let t=e.P;return e.own?`<span class="dchip">⭐ Popularity <b>`+Math.round(t.den.pop)+`</b></span><span class="dchip">👥 Visitors <b>`+D_(t)+`</b></span><span class="dchip">🏦 House <b class="up">+`+O_(t)+`</b>/min</span><span class="dchip">🪙 <b class="gold">`+T1(W.gold)+`</b></span>`:`<span class="dchip" style="border-color:`+eu[t.fac].css+`">`+eu[t.fac].short+` casino</span><span class="dchip">Session <b class="`+(X.net>=0?`up`:`dn`)+`">`+(X.net>=0?`+`:``)+T1(X.net)+`</b></span><span class="dchip">🪙 <b class="gold">`+T1(W.gold)+`</b></span>`}function nv(e){let t=N1();if(!t){e.innerHTML=`<h3>🎲 No casino here</h3><div class="muted">Dock at your own port with a Gambling Den (build it in Port City), or at a faction casino (🎲 on the World Map).</div>`,X.anim=!1;return}I1(t);let n=X.game,r=``;r=n===`liars`?h0(t):n===`craps`?v0(t):n===`bj`?D0(t):n===`roulette`?P0(t):n===`scc`?W0(t):n===`ou7`?q0(t):ev(t),e.innerHTML=`<div class="den" data-venue="`+t.P.id+`" data-game="`+n+`"><div class="denTop"><div class="denTitle">🎲 `+w1(t.name)+`</div><div class="denChips" id="denChips">`+tv(t)+`</div></div><div class="denTabs">`+t.games.map(e=>`<button class="btn dtab `+(e===n?`on`:``)+`" data-a="dnGame" data-n="`+e+`">`+lu[e]+` `+cu[e]+`</button>`).join(``)+`<button class="btn dtab back" data-a="dnBack">◀ `+(t.own?`Port City`:`Trade`)+`</button></div><div class="denBody">`+r+`</div></div>`,X.anim=!1}function rv(){let e=document.getElementById(`denChips`);e&&(e.innerHTML=tv(N1()))}function iv(e,t){let n=N1();if(!n)return{tab:`trade`};I1(n);let r=t&&t.dataset?t.dataset.n:null,i=X.ld;switch(e){case`dnBack`:return{tab:n.own?`port`:`trade`};case`dnGame`:n.games.includes(r)&&(X.game=r);break;case`dnBet`:{let e=+r,i=t.dataset.g;i===`liars`?X.ldStake=e:i===`craps`?g0(n).point??(g0(n).bet=e):i===`bj`?x0(n).bet=e:i===`roulette`?j0(n).bet=e:i===`scc`?L0(n).bet=e:i===`ou7`?G0(n).bet=e:i===`hilo`&&(X0(n).bet=e);break}case`dnLdStart`:case`dnLdAgain`:i0(n,X.ldStake||i&&i.stake||L1(n,`liars`)[0]);break;case`dnLdQ`:i&&i.phase===`play`&&i.turn===0&&p0(i,i.sel.q+ +r,i.sel.f);break;case`dnLdF`:i&&i.phase===`play`&&i.turn===0&&p0(i,i.sel.q,+r);break;case`dnLdRaise`:i&&i.phase===`play`&&i.turn===0&&n0(i,i.sel.q,i.sel.f)&&c0(n,0,i.sel.q,i.sel.f);break;case`dnLdLiar`:i&&i.phase===`play`&&i.turn===0&&i.bid&&f0(n,0);break;case`dnLdNext`:i&&i.phase===`reveal`&&o0(n,i.nextStart);break;case`dnCrSide`:g0(n).point??(g0(n).side=r===`dont`?`dont`:`pass`);break;case`dnCrAdj`:{let e=g0(n);if(e.point!=null)break;let t=L1(n,`bet`),i=t[t.length-1];r===`half`?e.bet=Math.max(10,Math.floor(e.bet/2)):r===`dbl`?e.bet=Math.min(i*2,e.bet*2):e.last&&(e.bet=e.last);break}case`dnCrRoll`:_0(n);break;case`dnBjDeal`:S0(n);break;case`dnBjHit`:C0(n);break;case`dnBjStand`:w0(n);break;case`dnBjDouble`:T0(n);break;case`dnRlType`:j0(n).type=r;break;case`dnRlNum`:{let e=j0(n);e.num=(e.num+ +r+37)%37;break}case`dnRlSpin`:N0(n);break;case`dnScStart`:R0(n);break;case`dnScRoll`:z0(n);break;case`dnScKeep`:B0(n);break;case`dnOuPick`:G0(n).pick=r;break;case`dnOuRoll`:K0(n);break;case`dnHlDeal`:Z0(n);break;case`dnHlGuess`:Q0(n,r);break;case`dnHlCash`:$0(n)}return null}var Z={rudder:0,stick:{id:null,x:0,y:0,armed:!0},keys:{},aim:!1,aimT:0,fire:!1,mortar:!1,brace:!1,ctx:!1,sailDelta:0,camDX:0,camDY:0,lastCam:-99,drag:null,zoom:0},Q=e=>document.getElementById(e),av=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),$={drawer:!1,tab:`map`,map:{cx:0,cz:0,scale:.05,sel:null,follow:!0},lastRender:0,ctx:null,rt:{mode:null,editId:null,name:``,stops:[],color:null,hl:null,assignFid:null}},ov=$;function sv(){Q(`ui`).innerHTML=`
  <div id="stats" class="panel pe"><div class="nm" id="sName"></div><div class="cl" id="sClass"></div>
    <div class="row"><span>Hull</span><span id="sHullT"></span></div><div class="bar"><i id="sHull" style="background:linear-gradient(90deg,#c0392b,#e6704f)"></i></div>
    <div class="row"><span>Sails</span><span id="sSailT"></span></div><div class="bar"><i id="sSail" style="background:linear-gradient(90deg,#d8d0b8,#fffaf0)"></i></div>
    <div class="row"><span>🪙 <b id="sGold"></b></span><span>📦 <b id="sCargo"></b></span></div></div>
  <div id="compassWrap"><div id="compassBox" class="panel"><canvas id="compass" width="104" height="104"></canvas><div><div id="spd"></div><div id="sailTxt"></div></div></div><div class="zrow"><div id="wxB" class="panel"></div><div id="zone" class="panel"></div></div></div>
  <div id="rogue"><span class="rgT">⚠ ROGUE WAVE</span><span class="rgDial"><i class="rgShip">▲</i><i class="rgSrc" id="rgSrc"></i></span><b id="rgSide"></b><span id="rgEta"></span></div>
  <div id="topR"><canvas id="mini" width="208" height="208" class="pe"></canvas><div class="col"><div id="menuBtn" class="panel pe">☰</div><div id="denBtn" class="panel pe" style="display:none" title="Gambling Den">🎲</div></div></div>
  <div id="toasts"></div>
  <div id="stickBase" class="pe"><span class="stickLbl" style="top:6px;left:50%;transform:translateX(-50%)">SAIL ▲</span><span class="stickLbl" style="bottom:6px;left:50%;transform:translateX(-50%)">▼</span><span class="stickLbl" style="left:8px;top:50%;transform:translateY(-50%)">◀</span><span class="stickLbl" style="right:8px;top:50%;transform:translateY(-50%)">▶</span><div id="stickKnob">☸</div></div>
  <div id="sailPips" class="pe"><div data-s="3">TRAVEL</div><div data-s="2">FULL</div><div data-s="1">HALF</div><div data-s="0">STOP</div></div>
  <div id="btns" class="pe">
    <div id="bCtx" class="cb dis"><span class="ic" id="ctxIc">⚓</span><span class="lb" id="ctxLb">—</span></div>
    <div id="bBrace" class="cb"><div class="cd" id="cdBrace"></div><span class="ic">🛡️</span><span class="lb">BRACE</span></div>
    <div id="bMortar" class="cb"><div class="cd" id="cdMortar"></div><span class="ic">💣</span><span class="lb">MORTAR</span></div>
    <div id="bFire" class="cb"><span class="ic">💥</span><span class="lb">BROADSIDE</span></div>
    <div id="rl"><i><b id="rlP"></b></i><i><b id="rlS"></b></i></div>
  </div>
  <div id="ammo" class="panel pe">ROUND SHOT</div>
  <div id="drawer" class="pe"><div id="tabs"></div><div id="dbody"></div></div>
  <div id="modal" class="pe"><div class="panel" id="modalBox"></div></div>
  <div id="hint"></div>`;let e=[[`map`,`🗺️ World Map`],[`trade`,`⚖️ Trade & Cargo`],[`ship`,`⛵ Ship`],[`port`,`🏘️ Port City`],[`fleet`,`⚓ Fleet`],[`factions`,`🏳️ Factions`],[`settings`,`⚙️ Save`],[`den`,`🎲 Den`]];Q(`tabs`).innerHTML=e.map(([e,t])=>`<button data-tab="`+e+`">`+t+`</button>`).join(``)+`<button class="x" data-tab="close">✕</button>`,Q(`tabs`).addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&(t.dataset.tab===`close`?yv():vv(t.dataset.tab))}),Q(`menuBtn`).addEventListener(`click`,()=>$.drawer?yv():vv($.tab)),Q(`mini`).addEventListener(`click`,()=>vv(`map`)),Q(`denBtn`).addEventListener(`click`,()=>vv(`den`)),X.rerender=()=>{$.drawer&&$.tab===`den`&&wv()},Q(`dbody`).addEventListener(`click`,Zv),Q(`dbody`).addEventListener(`change`,Zv),Q(`modal`).addEventListener(`click`,Zv),Q(`ammo`).addEventListener(`click`,()=>{W.ammo=W.ammo===`round`?`chain`:`round`}),Q(`sailPips`).addEventListener(`pointerdown`,e=>{let t=e.target.closest(`[data-s]`);t&&J.player&&(J.player.sail=+t.dataset.s,W.docked&&J.player.sail>0&&i_())}),bp(cv),uv()}function cv(e,t){let n=document.createElement(`div`);n.className=`toast `+t,n.textContent=e;let r=Q(`toasts`);for(r.prepend(n);r.children.length>3;)r.lastChild.remove();setTimeout(()=>n.remove(),4200)}function lv(e,t,n){let r=Q(e);r.addEventListener(`pointerdown`,e=>{e.preventDefault(),Cp(),r.classList.add(`act`),t();try{r.setPointerCapture(e.pointerId)}catch{}});let i=()=>{r.classList.contains(`act`)&&(r.classList.remove(`act`),n&&n())};r.addEventListener(`pointerup`,i),r.addEventListener(`pointercancel`,i)}function uv(){lv(`bFire`,()=>{Z.aim=!0,Z.aimT=performance.now()},()=>{Z.aim=!1,Z.fire=!0}),lv(`bMortar`,()=>{Z.mortar=!0}),lv(`bBrace`,()=>{Z.brace=!0}),lv(`bCtx`,()=>{Z.ctx=!0});let e=Q(`stickBase`),t=Q(`stickKnob`),n=n=>{let r=e.getBoundingClientRect(),i=r.left+r.width/2,a=r.top+r.height/2,o=(n.clientX-i)/50,s=(n.clientY-a)/50,c=Math.hypot(o,s);c>1&&(o/=c,s/=c),Z.stick.x=o,Z.stick.y=s,t.style.transform=`translate(`+o*42+`px,`+s*42+`px)`,Z.stick.armed&&s<-.62&&Math.abs(o)<.75?(Z.sailDelta+=1,Z.stick.armed=!1):Z.stick.armed&&s>.62&&Math.abs(o)<.75?(--Z.sailDelta,Z.stick.armed=!1):Math.abs(s)<.32&&(Z.stick.armed=!0)};e.addEventListener(`pointerdown`,t=>{t.preventDefault(),Cp(),Z.stick.id=t.pointerId;try{e.setPointerCapture(t.pointerId)}catch{}n(t)}),e.addEventListener(`pointermove`,e=>{e.pointerId===Z.stick.id&&n(e)});let r=e=>{e.pointerId===Z.stick.id&&(Z.stick.id=null,Z.stick.x=Z.stick.y=0,Z.stick.armed=!0,t.style.transform=``)};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r);let i=Q(`c`);i.addEventListener(`pointerdown`,e=>{Cp(),Z.drag={id:e.pointerId,x:e.clientX,y:e.clientY,btn:e.button,moved:0};try{i.setPointerCapture(e.pointerId)}catch{}e.pointerType===`mouse`&&e.button===0&&(Z.aim=!0,Z.aimT=performance.now(),Z.mouseAim=!0)}),i.addEventListener(`pointermove`,e=>{let t=Z.drag;if(!t||t.id!==e.pointerId)return;let n=e.clientX-t.x,r=e.clientY-t.y;t.x=e.clientX,t.y=e.clientY,t.moved+=Math.abs(n)+Math.abs(r),Z.camDX+=n,Z.camDY+=r,Z.lastCam=performance.now()});let a=e=>{let t=Z.drag;t&&t.id===e.pointerId&&(Z.drag=null,Z.mouseAim&&(Z.mouseAim=!1,Z.aim=!1,Z.fire=!0))};i.addEventListener(`pointerup`,a),i.addEventListener(`pointercancel`,a),i.addEventListener(`wheel`,e=>{Z.zoom+=Math.sign(e.deltaY)},{passive:!0}),i.addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`keydown`,e=>{if(e.target&&(e.target.tagName===`INPUT`||e.target.tagName===`TEXTAREA`)||e.repeat)return;Cp();let t=e.code;Z.keys[t]=!0,(t===`KeyW`||t===`ArrowUp`)&&(Z.sailDelta+=1),(t===`KeyS`||t===`ArrowDown`)&&--Z.sailDelta,t===`Space`&&(Z.aim=!0,Z.aimT=performance.now(),e.preventDefault()),t===`KeyQ`&&(Z.mortar=!0),t===`KeyE`&&(Z.brace=!0),t===`KeyF`&&(Z.ctx=!0),t===`KeyR`&&(W.ammo=W.ammo===`round`?`chain`:`round`),(t===`KeyM`||t===`Escape`)&&($.drawer?yv():t===`KeyM`&&vv(`map`))}),addEventListener(`keyup`,e=>{e.target&&e.target.tagName===`INPUT`?Z.keys[e.code]=!1:e.code===`Space`&&(Z.aim=!1,Z.fire=!0)})}function dv(){let e=0;return(Z.keys.KeyA||Z.keys.ArrowLeft)&&--e,(Z.keys.KeyD||Z.keys.ArrowRight)&&(e+=1),Z.stick.id!==null&&Math.abs(Z.stick.x)>.12&&(e=Math.max(-1,Math.min(1,Z.stick.x*1.25))),e}var fv=0;function pv(e,t){let n=J.player;if(!n)return;$.ctx=t,fv-=e,Q(`sailPips`).querySelectorAll(`div`).forEach(e=>e.classList.toggle(`on`,+e.dataset.s===n.sail));let r=n.v;Q(`spd`).innerHTML=Math.round(r)+` <small>m/s</small>`,Q(`sailTxt`).textContent=(W.docked?`DOCKED`:$l[n.sail])+` · `+Math.round(r*1.944)+` kn`;let i=e=>Math.max(0,1-n.reload[e]/5.2)*100;Q(`rlP`).style.width=i(0)+`%`,Q(`rlS`).style.width=i(1)+`%`,Q(`cdMortar`).style.setProperty(`--p`,Math.max(0,n.mortarCd/11*100)+`%`),Q(`cdBrace`).style.setProperty(`--p`,Math.max(0,n.braceT>0?100:n.braceCd/9*100)+`%`),Q(`bBrace`).classList.toggle(`act`,n.braceT>0),Q(`ammo`).textContent=W.ammo===`round`?`● ROUND SHOT`:`⛓ CHAIN SHOT`;let a=t||{};if(Q(`bCtx`).classList.toggle(`dis`,!a.kind),Q(`ctxIc`).textContent=a.icon||`⚓`,Q(`ctxLb`).textContent=a.label||`—`,hv(n),sy(),fv>0)return;fv=.2,Q(`sName`).textContent=`⛵ `+n.name,Q(`sClass`).textContent=Xl[n.cls].name+` · `+Xl[n.cls].guns+` guns`,Q(`sHull`).style.width=Math.max(0,n.hp/n.maxHp*100)+`%`,Q(`sHullT`).textContent=Math.max(0,Math.round(n.hp))+`/`+Math.round(n.maxHp),Q(`sSail`).style.width=n.sails*100+`%`,Q(`sSailT`).textContent=Math.round(n.sails*100)+`%`,Q(`sGold`).textContent=W.gold.toLocaleString(),Q(`sCargo`).textContent=vp()+`/`+Xg();let o=q.kind,s=bu[o],c=Q(`wxB`);c.dataset.k!==o&&(c.dataset.k=o,c.className=`panel wx-`+o,c.textContent=s.icon+` `+s.name,c.title=s.long);let l=zd(n.x,n.z),u=Ef(n.x,n.z,e=>!0),d=u?u.port:null;Q(`zone`).innerHTML=(l?l.name:`Open Sea`)+(d?` · <b>`+d.name+`</b> `+(u.d<1e3?Math.round(u.d)+` m`:(u.d/1e3).toFixed(1)+` km`):``),_v(n);let f=P1();if(f!==$.denOk){$.denOk=f,Q(`denBtn`).style.display=f?`flex`:`none`;let e=document.querySelector(`#tabs [data-tab="den"]`);e&&(e.style.display=f?``:`none`),$.drawer&&$.tab===`den`&&wv()}$.drawer&&$.tab===`den`&&rv(),$.drawer&&performance.now()-$.lastRender>700&&$.tab!==`map`&&$.tab!==`den`&&!mv()&&wv(),$.drawer&&$.tab===`map`&&Av()}var mv=()=>{let e=document.activeElement;return!!e&&/^(SELECT|INPUT|TEXTAREA)$/.test(e.tagName)&&!!e.closest(`#dbody`)};function hv(e){let t=Q(`compass`),n=t.getContext(`2d`),r=t.width,i=r/2,a=i-16;n.clearRect(0,0,r,r),n.save(),n.translate(i,i),n.beginPath(),n.arc(0,0,i-3,0,7),n.fillStyle=`rgba(8,22,36,.9)`,n.fill(),n.lineWidth=3,n.strokeStyle=`rgba(233,185,73,.6)`,n.stroke();let o=(t,n)=>{let r=t-e.h;return[-Math.sin(r)*n,-Math.cos(r)*n]};for(let e=0;e<16;e++){let[t,r]=o(e/16*Math.PI*2,i-6),[a,s]=o(e/16*Math.PI*2,i-(e%4?10:13));n.strokeStyle=`rgba(243,233,210,.5)`,n.lineWidth=2,n.beginPath(),n.moveTo(t,r),n.lineTo(a,s),n.stroke()}let s=V.wind.ang,[c,l]=o(s+Math.PI,a-10),[u,d]=o(s,a-10);n.strokeStyle=`#7fd3e6`,n.fillStyle=`#7fd3e6`,n.lineWidth=4,n.beginPath(),n.moveTo(c,l),n.lineTo(u,d),n.stroke();let[f,p]=o(s,a-2),[m,h]=o(s+.35,a-20),[g,_]=o(s-.35,a-20);n.beginPath(),n.moveTo(f,p),n.lineTo(m,h),n.lineTo(g,_),n.fill(),n.font=`bold 17px Georgia`,n.textAlign=`center`,n.textBaseline=`middle`;for(let[e,t]of[[`N`,Math.PI],[`E`,Math.PI/2],[`S`,0],[`W`,-Math.PI/2]]){let[r,i]=o(t,a-4);n.fillStyle=e===`N`?`#ff6a55`:`#f3e9d2`,n.fillText(e,r,i)}n.fillStyle=`#e9b949`,n.beginPath(),n.moveTo(0,-i+4),n.lineTo(-7,-i+18),n.lineTo(7,-i+18),n.fill(),n.restore()}var gv=e=>e===`cove`?`#e9b949`:(eu[e]||eu.indie).css;function _v(e){let t=Q(`mini`),n=t.getContext(`2d`),r=t.width,i=r/2,a=3200,o=i/a;n.clearRect(0,0,r,r),n.save(),n.beginPath(),n.arc(i,i,i-2,0,7),n.clip(),n.fillStyle=`#0d3550`,n.fillRect(0,0,r,r),n.translate(i,i),n.rotate(e.h-Math.PI);let s=t=>(t-e.x)*o,c=t=>(t-e.z)*o;for(let t of U.islands)if(!(Math.abs(t.x-e.x)>a+t.r||Math.abs(t.z-e.z)>a+t.r)){n.beginPath();for(let e=0;e<=20;e++){let r=e/20*Math.PI*2,i=Pd(t,r),a=s(t.x+Math.cos(r)*i),o=c(t.z+Math.sin(r)*i);e?n.lineTo(a,o):n.moveTo(a,o)}n.fillStyle=`#c9b27a`,n.fill(),t.port&&(n.fillStyle=gv(t.port.fac),n.beginPath(),n.arc(s(t.dock.x),c(t.dock.z),7,0,7),n.fill())}for(let t of J.list)t.alive&&!t.isPlayer&&(Math.abs(t.x-e.x)>a||Math.abs(t.z-e.z)>a||(n.fillStyle=gv(t.fac),n.beginPath(),n.arc(s(t.x),c(t.z),t.fac===`player`?5:4,0,7),n.fill()));n.restore(),n.fillStyle=`#fff`,n.beginPath(),n.moveTo(i,i-12),n.lineTo(i-8,i+9),n.lineTo(i+8,i+9),n.fill()}function vv(e){if($.tab=e||$.tab,$.drawer=!0,Q(`drawer`).classList.add(`open`),document.querySelectorAll(`#tabs button`).forEach(e=>e.classList.toggle(`on`,e.dataset.tab===$.tab)),$.tab===`map`){let e=J.player;$.map.cx=e.x,$.map.cz=e.z}bv(),wv()}function yv(){$.drawer=!1,Q(`drawer`).classList.remove(`open`),W.denCover=!1}function bv(){Q(`drawer`).classList.toggle(`wide`,$.tab===`map`&&!!$.rt.mode||$.tab===`den`),Q(`dbody`).classList.toggle(`denMode`,$.tab===`den`),W.denCover=$.drawer&&$.tab===`den`&&innerWidth<=920}var xv=e=>`<span class="lv">`+[1,2,3,4,5].map(t=>`<i class="`+(t<=e?`f`:``)+`"></i>`).join(``)+`</span>`,Sv=e=>Math.round(e).toLocaleString(),Cv=Object.fromEntries(Jl.map(e=>[e.id,e]));function wv(){$.lastRender=performance.now();let e=Q(`dbody`),t=J.player,n=$.tab;if(n===`map`){Fv();return}if(n===`den`){nv(e);return}let r=W.docked?U.portById[W.docked]:null;if(n===`trade`){let n=``;if(r){let e=r.fac===`player`;n+=ty(r),n+=xy(r),n+=`<h3>`+r.name+` <span class="chip" style="border-color:`+gv(r.fac)+`">`+(e?`Your Port`:eu[r.fac].short)+`</span></h3><div class="muted">Produces: `+(r.prod.map(e=>Cv[e].name).join(`, `)||`—`)+` · Demands: `+(r.dem.map(e=>Cv[e].name).join(`, `)||`—`)+`</div>`+(W.dip&&W.dip[r.fac]===`allied`?`<div class="muted small">🤝 Allied port: better prices & 40% off repairs</div>`:``)+(Fg(r).length?`<div class="small dn">⚔ Wartime port — war supplies (iron, timber, provisions, sailcloth) fetch surge prices</div>`:``),n+=`<table class="t" style="margin-top:6px"><tr><th>Goods</th><th>Market</th><th>Buy</th><th>Sell</th><th>Hold</th><th></th></tr>`;let i=e=>{let t=Ig(r,e);return t>1?` <span class="chip warc" title="Wartime surge price">⚔+`+Math.round((t-1)*100)+`%</span>`:``};for(let e of Jl)n+=`<tr><td>`+e.icon+` `+e.name+i(e.id)+`</td><td>`+r.stock[e.id]+`</td><td>`+qg(r,e.id,t)+`</td><td>`+Jg(r,e.id,t)+`</td><td><b>`+W.cargo[e.id]+`</b></td><td style="white-space:nowrap"><button class="btn" data-a="buy" data-c="`+e.id+`" data-n="1">+1</button><button class="btn" data-a="buy" data-c="`+e.id+`" data-n="10">+10</button><button class="btn" data-a="sell" data-c="`+e.id+`" data-n="1">−1</button><button class="btn" data-a="sell" data-c="`+e.id+`" data-n="999">All</button></td></tr>`;if(n+=`</table>`,e){n+=`<h4>`+r.name+` Stockpile</h4><table class="t"><tr><th>Goods</th><th>Stockpile</th><th>Hold</th><th></th></tr>`;for(let e of Jl)n+=`<tr><td>`+e.icon+` `+e.name+`</td><td><b>`+(r.stockpile[e.id]||0)+`</b></td><td>`+W.cargo[e.id]+`</td><td><button class="btn g" data-a="unload" data-c="`+e.id+`">Unload all ⤓</button><button class="btn" data-a="load" data-c="`+e.id+`">Load 10 ⤒</button></td></tr>`;n+=`</table>`}let a=g1(r);n+=`<div class="card row"><span>Hull `+Math.round(t.hp)+`/`+Math.round(t.maxHp)+` · Sails `+Math.round(t.sails*100)+`%</span><button class="btn g" data-a="repair">`+(a?`Repair (`+a+` gold)`:`Repair (free)`)+`</button></div>`,n+=`<div class="row"><span class="muted">Cargo `+vp()+`/`+Xg()+` · Gold `+Sv(W.gold)+`</span><button class="btn" data-a="undock">⛵ Set Sail</button></div>`}else{n+=`<h3>Cargo Hold</h3><div class="muted">Dock at a port (sail close and press DOCK) to trade. Prices follow supply & demand — buy where goods are produced, sell where they are demanded.</div><table class="t" style="margin-top:6px"><tr><th>Goods</th><th>In hold</th></tr>`;for(let e of Jl)n+=`<tr><td>`+e.icon+` `+e.name+`</td><td>`+W.cargo[e.id]+`</td></tr>`;n+=`</table><div class="muted" style="margin-top:6px">Hold `+vp()+`/`+Xg()+`</div>`}e.innerHTML=n}else if(n===`ship`){let n=Xl[t.cls],i=`<h3>⛵ `+av(t.name)+` — `+n.name+` <button class="btn" data-a="rename" data-f="flag">✏️ Rename</button></h3><div class="grid2"><div class="card">Hull <b>`+Math.round(t.hp)+`/`+Math.round(t.maxHp)+`</b><br>Sails <b>`+Math.round(t.sails*100)+`%</b><br>Cannons <b>`+n.guns+`</b> (`+n.guns/2+` per side`+(n.decks?` · `+n.decks+` decks`:``)+`)<br>Cargo <b>`+Xg()+`</b>`+(Xg()>n.cargo?` <span class="up small">(+`+(Xg()-n.cargo)+` QM)</span>`:``)+`<br>Officers <b>`+Wp(`flag`).length+`/`+n.officerSlots+`</b> <span class="muted small">`+pu[t.cls]+`</span></div><div class="card">Full sail <b>`+Math.round(n.full*(1+.05*W.up.sail))+` m/s</b><br>Travel sail <b>`+Math.round(n.travel*(1+.05*W.up.sail))+` m/s</b><br>Turning <b>`+n.turn+`</b>`+(n.waveResist?`<br>Mortar <b>6 shells</b> · rogue waves <b>−`+Math.round((1-n.waveResist)*100)+`%</b>`:``)+`<br>Ammo <button class="btn on" data-a="ammo">`+(W.ammo===`round`?`● Round shot`:`⛓ Chain shot`)+`</button></div></div><h4>Upgrades</h4>`;for(let e in fu){let t=fu[e],n=W.up[e];i+=`<div class="card row"><span><b>`+t.name+`</b> `+xv(n).replace(/<i class="(f?)"><\/i>/g,(e,t,n)=>e)+` <span class="muted">`+t.desc+`</span></span>`+(n<3?`<button class="btn g" data-a="up" data-k="`+e+`"`+(r&&r.fac!==`pirate`||r&&W.rep.pirate>0?``:` disabled`)+`>`+t.cost[n]+` gold</button>`:`<span class="chip">MAX</span>`)+`</div>`}i+=`<div class="muted">`+(r?`Shipwrights at `+r.name+` can fit upgrades.`:`Dock at any friendly port to buy upgrades.`)+`</div>`,i+=hy(t,r),e.innerHTML=i}else if(n===`port`){let n=a_(),i=r&&r.fac!==`player`?xy(r):``;if(!n.length){i+=`<h3>🏘️ No Port Yet</h3><div class="card">You need your own Port before you can own a fleet. Sail to an <b style="color:var(--gold2)">Unclaimed Cove</b> (gold ⚓ on the map) and press <b>FOUND</b> (`+du+` gold) — or silence an enemy port's fort towers and <b>CAPTURE</b> it.</div><h4>Unclaimed Coves</h4><table class="t"><tr><th>Cove</th><th>Region</th><th>Distance</th></tr>`;for(let e of U.ports.filter(e=>e.fac===`cove`).sort((e,n)=>Math.hypot(e.x-t.x,e.z-t.z)-Math.hypot(n.x-t.x,n.z-t.z)))i+=`<tr><td>⚓ `+e.name+`</td><td>`+(e.island.region?e.island.region.name:`Open Sea`)+`</td><td>`+(Math.hypot(e.x-t.x,e.z-t.z)/1e3).toFixed(1)+` km</td></tr>`;i+=`</table>`}for(let e of n){let t=r===e;i+=`<h3>🏴 `+e.name+`</h3><div class="row"><span class="muted">`+(e.island.region?e.island.region.name:``)+(e.bought?` · charter bought`:e.captured?` · captured`:` · founded`)+`</span><span>Income <b style="color:var(--gold2)">+`+(v_(e)+O_(e))+`</b>/min · Fleet <b>`+W.fleet.length+`/`+o_()+`</b></span></div>`+uy(e),i+=`<div class="card"><b>Stockpile:</b> `+Jl.map(t=>t.icon+` `+(e.stockpile[t.id]||0)).join(` &nbsp; `)+`<div class="muted">Ship goods here in your hold and Unload them in Trade & Cargo while docked.</div></div><div class="grid2">`;for(let n in au){let r=au[n],a=e.levels[n],o=p_(e,n),s=o?m_(e,n):null,c=n===`den`?ey(e,t):n===`shipyard`?`Fleet `+uu[a]+` ships · builds tier ≤ `+a:n===`harbor`?a+` piers · `+[0,1,2,4,6,8][a]+` warehouses`:n===`town`?[0,6,12,20,30,44][a]+` houses`+(a>=2?`, tavern, windmill`:``)+(a>=3?`, lighthouse`:``):[0,1,2,4,6,8][a]+` cannon towers`+(a>=2?` + walls`:``);i+=`<div class="card`+(n===`den`?` denCard`:``)+`"><div class="row"><b>`+r.icon+` `+r.name+`</b>`+xv(a)+`</div><div class="muted" style="font-size:10.5px">`+c+`</div>`+(o?`<div style="font-size:10.5px;margin-top:3px">Next: 🪙`+o.gold+` 🪵`+o.timber+` 🪨`+o.stone+(o.iron?` ⚙️`+o.iron:``)+(o.sailcloth?` 🧵`+o.sailcloth:``)+(o.spice?` 🍶`+o.spice:``)+`</div><button class="btn `+(s.ok?`g`:``)+`" data-a="dist" data-p="`+e.id+`" data-d="`+n+`"`+(s.ok?``:` disabled`)+`>`+(n===`den`&&!a?`🎲 Open Den (L1)`:`Upgrade → L`+(a+1))+`</button>`+(s.ok?``:` <span class="muted" style="font-size:10px">`+s.msg+`</span>`):`<span class="chip">MAX</span>`)+`</div>`}i+=`</div>`}e.innerHTML=i}else if(n===`fleet`){H_();let n=a_(),i=``;if(!n.length){e.innerHTML=`<h3>⚓ Fleet — 🔒 Locked</h3><div class="card">You cannot own a fleet until you establish or capture your own <b>Port</b>. Found one at an Unclaimed Cove, then buy ships at your Shipyard or capture crippled enemies at sea (BOARD → Capture).</div>`;return}i+=`<h3>⚓ Fleet Roster <span class="chip">`+W.fleet.length+`/`+o_()+` ships</span></h3>`,W.fleet.length||(i+=`<div class="muted">No ships yet. Build them at your Shipyard (dock at your port) or capture crippled enemies.</div>`),i+=Yv();let a=U.ports.filter(e=>e.fac!==`cove`&&e.fac!==`player`&&n_(e));for(let e of W.fleet){let n=V_(e.fid),o=U.portById[e.home];if(!n)continue;let s=(Math.hypot(n.x-t.x,n.z-t.z)/1e3).toFixed(1)+` km away`;i+=`<div class="card"><div class="row"><b>`+av(e.name)+`</b> <button class="btn" data-a="rename" data-f="`+e.fid+`">✏️ Rename</button><span class="muted">`+Xl[e.cls].name+` · `+(n?Math.round(n.hp/n.maxHp*100)+`% hull`:``)+` · `+s+`</span></div><div style="margin-top:4px">`+[`escort`,`trade`,`patrol`,`docked`].filter(t=>t!==`trade`||e.cls!==`victoria`).map(t=>`<button class="btn `+(e.role===t?`on`:``)+`" data-a="role" data-f="`+e.fid+`" data-r="`+t+`">`+{escort:`🛡️ Escort`,trade:`⚖️ Auto-Trade`,patrol:`🔭 Patrol`,docked:`⚓ Docked`}[t]+`</button>`).join(``)+(e.role===`trade`?Xv(e,o,a,n):``)+(r&&r.fac===`player`&&n?` <button class="btn" data-a="flag" data-f="`+e.fid+`">Take command</button>`:``)+`</div>`+gy(e)+`</div>`}if(r&&r.fac===`player`){i+=`<h4>Shipyard — `+r.name+` (Level `+r.levels.shipyard+`)</h4><table class="t"><tr><th>Class</th><th>Guns</th><th>Cargo</th><th>Speed</th><th></th></tr>`;for(let e of Zl){if(e===`victoria`)continue;let t=Xl[e],n=t.tier<=r.levels.shipyard;i+=`<tr><td>`+t.name+`</td><td>`+t.guns+`</td><td>`+t.cargo+`</td><td>`+t.full+`/`+t.travel+`</td><td><button class="btn g" data-a="buyship" data-k="`+e+`"`+(n&&W.fleet.length<o_()?``:` disabled`)+`>`+(n?t.price.toLocaleString()+` gold`:`Shipyard L`+t.tier)+`</button></td></tr>`}i+=`</table>`+oy(r)}else i+=`<div class="muted" style="margin-top:6px">Dock at your port to build new ships.</div>`;e.innerHTML=i}else n===`factions`?e.innerHTML=ly():n===`settings`&&(e.innerHTML=`<h3>⚙️ Settings & Save</h3><h4>Graphics</h4>`+Object.keys(ql).map(e=>`<button class="btn `+(V.qName===e?`on`:``)+`" data-a="q" data-k="`+e+`">`+ql[e].label+`</button>`).join(``)+`<h4>Sound</h4><button class="btn `+(W.sound?`on`:``)+`" data-a="snd">`+(W.sound?`🔊 On`:`🔇 Off`)+`</button><h4>Game</h4><button class="btn g" data-a="save">💾 Save now</button> <button class="btn r" data-a="reset">New game</button><span class="muted"> · autosaves when docking & building</span><h4>Controls</h4><div class="card muted" style="line-height:1.6"><b>Touch:</b> helm stick ◀▶ steers, flick ▲▼ to change sail (Stop / Half / Full / Travel). Drag the sea to look around. Hold <b>BROADSIDE</b> to aim (look left/right, tilt to set range), release to fire. <b>MORTAR</b> lobs shells at the nearest enemy you face. <b>BRACE</b> halves incoming damage. The green button docks, boards, founds or captures. Crates are looted automatically.<br><b>Keyboard:</b> W/S sails · A/D rudder · Space or left-click broadside · Q mortar · E brace · F dock/board/found · R ammo · M map · mouse drag camera.</div>`)}function Tv(){let e=Q(`mapc`);if(!e)return;let t=e.getBoundingClientRect(),n=Math.min(2,devicePixelRatio||1),r=Math.max(10,Math.round(t.width*n)),i=Math.max(10,Math.round(t.height*n));(e.width!==r||e.height!==i)&&(e.width=r,e.height=i),Av()}function Ev(){let e=Q(`mapc`);Tv(),$.mapRO&&$.mapRO.disconnect(),window.ResizeObserver&&($.mapRO=new ResizeObserver(()=>Tv()),$.mapRO.observe(Q(`mapCol`)));let t=new Map,n=0;e.addEventListener(`pointerdown`,n=>{t.set(n.pointerId,{x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY});try{e.setPointerCapture(n.pointerId)}catch{}}),e.addEventListener(`pointermove`,r=>{let i=t.get(r.pointerId);if(!i)return;let a=$.map;if(t.size===2){let[e,o]=[...t.values()],s=Math.hypot(e.x-o.x,e.y-o.y);i.x=r.clientX,i.y=r.clientY;let c=Math.hypot(e.x-o.x,e.y-o.y);s>0&&(a.scale=Math.max(.012,Math.min(.6,a.scale*c/s))),n=1,Av();return}let o=e.width/e.getBoundingClientRect().width/a.scale;a.cx-=(r.clientX-i.x)*o,a.cz-=(r.clientY-i.y)*o,i.x=r.clientX,i.y=r.clientY,Av()});let r=e=>{let r=t.get(e.pointerId);t.delete(e.pointerId),r&&!n&&Math.hypot(e.clientX-r.x0,e.clientY-r.y0)<6&&Dv(e),t.size||(n=0)};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`wheel`,e=>{$.map.scale=Math.max(.012,Math.min(.6,$.map.scale*(e.deltaY>0?.85:1.18))),Av(),e.preventDefault()},{passive:!1})}function Dv(e){let t=Q(`mapc`),n=t.getBoundingClientRect(),r=t.width/n.width,i=$.map,a=i.cx+((e.clientX-n.left)*r-t.width/2)/i.scale,o=i.cz+((e.clientY-n.top)*r-t.height/2)/i.scale,s=null,c=30/i.scale*r;for(let e of U.ports){let t=Math.hypot(e.x-a,e.z-o);t<c+e.island.r&&(c=t,s=e)}if($.rt.mode)s&&Rv(s);else{if(i.sel=s?s.id:null,!s){let e=zv(a,o,14*r/i.scale);e&&($.rt.hl=e,Bv())}Av()}}function Ov(e,t,n){$.map.cx=e,$.map.cz=t,$.map.scale=n,Av()}function kv(e){$.map.sel=e,Av()}function Av(){let e=Q(`mapc`);if(!e)return;let t=e.getContext(`2d`),n=e.width,r=e.height,i=$.map,a=J.player,o=n/Math.max(1,e.getBoundingClientRect().width),s=e=>n/2+(e-i.cx)*i.scale,c=e=>r/2+(e-i.cz)*i.scale,l=t.createRadialGradient(n/2,r/2,10,n/2,r/2,Math.max(n,r));l.addColorStop(0,`#15496b`),l.addColorStop(1,`#0a2438`),t.fillStyle=l,t.fillRect(0,0,n,r),t.strokeStyle=`rgba(255,255,255,.07)`,t.lineWidth=1;for(let e=-10;e<=10;e+=2)t.beginPath(),t.moveTo(s(e*1e3),c(-1e4)),t.lineTo(s(e*1e3),c(1e4)),t.stroke(),t.beginPath(),t.moveTo(s(-1e4),c(e*1e3)),t.lineTo(s(1e4),c(e*1e3)),t.stroke();t.strokeStyle=`rgba(233,185,73,.55)`,t.lineWidth=2*o,t.strokeRect(s(-1e4),c(-1e4),2e4*i.scale,2e4*i.scale);for(let e of nu)t.beginPath(),t.arc(s(e.x),c(e.z),e.r*i.scale,0,7),t.fillStyle=e.col+`1c`,t.fill(),t.strokeStyle=e.col+`55`,t.setLineDash([6*o,6*o]),t.stroke(),t.setLineDash([]);t.textAlign=`center`,t.textBaseline=`middle`;for(let e of nu)t.font=`italic `+Math.round(Math.max(10,Math.min(22,e.r*i.scale*.12))*o/1.5*1.5)+`px Georgia`,t.fillStyle=e.col+`dd`,t.fillText(e.name.toUpperCase(),s(e.x),c(e.z-e.r*.72));for(let e of U.islands){t.beginPath();for(let n=0;n<=28;n++){let r=n/28*Math.PI*2,i=Pd(e,r),a=s(e.x+Math.cos(r)*i),o=c(e.z+Math.sin(r)*i);n?t.lineTo(a,o):t.moveTo(a,o)}t.fillStyle=e.pal===`dark`?`#8f8466`:`#d4bd84`,t.fill(),t.strokeStyle=`#3fb6b2aa`,t.lineWidth=2*o,t.stroke()}vy(t,s,c,o,i),qv(t,s,c,o);let u=i.scale>.035;for(let e of U.ports){let n=s(e.dock.x),r=c(e.dock.z),a=(3+e.size*1.4)*o;if(e.fac===`cove`)t.strokeStyle=`#e9b949`,t.lineWidth=2*o,t.setLineDash([3*o,3*o]),t.beginPath(),t.arc(n,r,a+3*o,0,7),t.stroke(),t.setLineDash([]),t.fillStyle=`#e9b949`,t.font=`bold `+12*o+`px Georgia`,t.fillText(`⚓`,n,r);else{if(t.fillStyle=gv(e.fac),t.beginPath(),e.fac===`player`)for(let e=0;e<10;e++){let i=e/10*Math.PI*2-Math.PI/2,o=e%2?a*.6:a*1.5;t.lineTo(n+Math.cos(i)*o,r+Math.sin(i)*o)}else t.arc(n,r,a,0,7);t.fill(),t.strokeStyle=`#0a1726`,t.lineWidth=1.5*o,t.stroke(),e.towers.length&&(t.fillStyle=`#0a1726`,t.fillRect(n-2*o,r-2*o,4*o,4*o))}(e.casino&&e.fac===e.casino.fac||e.fac===`player`&&e.levels.den>=1)&&(t.font=Math.round(12*o)+`px serif`,t.fillStyle=`#fff`,t.fillText(`🎲`,n+a+9*o,r+1)),(u||$.rt.mode||e.size>=4||e.fac===`player`||e.fac===`cove`||i.sel===e.id)&&(t.font=(e.size>=4||e.fac===`player`?`bold `:``)+Math.round((e.size>=4?12:10.5)*o)+`px Georgia`,t.fillStyle=`#000a`,t.fillText(e.name,n+1,r-a-8*o+1),t.fillStyle=e.fac===`cove`?`#f6dc8a`:`#f3e9d2`,t.fillText(e.name,n,r-a-8*o))}yy(t,s,c,o),Jv(t,s,c,o,n);for(let e of J.list){if(!e.alive||e.isPlayer)continue;let n=e.fac===`player`;if(!n&&Math.hypot(e.x-a.x,e.z-a.z)>4500)continue;let r=s(e.x),i=c(e.z);t.save(),t.translate(r,i),t.rotate(-e.h+Math.PI);let l=(n?5:3.5)*o*(.7+e.C.tier*.12);t.fillStyle=gv(e.fac),t.beginPath(),t.moveTo(0,-l*1.6),t.lineTo(-l,l),t.lineTo(l,l),t.fill(),n&&(t.strokeStyle=`#000`,t.lineWidth=o,t.stroke()),t.restore()}{let e=s(a.x),n=c(a.z);t.beginPath(),t.arc(e,n,4500*i.scale,0,7),t.strokeStyle=`rgba(255,255,255,.12)`,t.lineWidth=o,t.stroke(),t.save(),t.translate(e,n),t.rotate(-a.h+Math.PI);let r=8*o;t.fillStyle=`#fff`,t.strokeStyle=`#e9b949`,t.lineWidth=2*o,t.beginPath(),t.moveTo(0,-r*1.7),t.lineTo(-r,r),t.lineTo(0,r*.5),t.lineTo(r,r),t.closePath(),t.fill(),t.stroke(),t.restore()}t.textAlign=`left`,t.font=11*o+`px Georgia`;let d=i.scale*1e3<40?5:i.scale*1e3<120?2:1;if(t.fillStyle=`#f3e9d2`,t.fillRect(12*o,r-20*o,d*1e3*i.scale,3*o),t.fillText(d+` km`,12*o,r-28*o),!$.rt.mode){let e=[[`navy`,`Imperial Navy`],[`company`,`Trading Co.`],[`pirate`,`Pirates`],[`indie`,`Independent`],[`player`,`Yours`],[`cove`,`Unclaimed`]],n=[[`⛈`,`Tropical Storm`],[`🌧`,`Passing Squall`],[`🌫️`,`Fog Bank`],[`⚔`,`Faction War`],[`🎲`,`Casino`]],i=r<380*o?12.5:14,a=12*o;t.fillStyle=`rgba(8,19,31,.78)`,t.fillRect(8*o,6*o,116*o,((e.length+n.length)*i+22)*o),t.font=(i<14?10:11)*o+`px Georgia`;for(let[n,r]of e)t.fillStyle=gv(n),t.beginPath(),t.arc(18*o,a+5*o,4*o,0,7),t.fill(),t.fillStyle=`#f3e9d2`,t.fillText(r,28*o,a+5*o),a+=i*o;t.fillStyle=`rgba(233,185,73,.35)`,t.fillRect(14*o,a+1*o,100*o,+o),a+=4*o;for(let[e,r]of n)t.textAlign=`center`,t.fillStyle=e===`⚔`?`#ff6a55`:`#fff`,t.fillText(e,18*o,a+5*o),t.textAlign=`left`,t.fillStyle=`#f3e9d2`,t.fillText(r,28*o,a+5*o),a+=i*o;t.fillStyle=`#a9b6c2`,t.fillText(`World 20 × 20 km`,14*o,a+5*o)}let f=Q(`mapInfo`);if(f){let e=i.sel&&U.portById[i.sel];if(e){f.style.display=`block`;let t=Math.hypot(e.dock.x-a.x,e.dock.z-a.z),n=W.fleet.filter(t=>t.home===e.id||t.dest===e.id);f.innerHTML=`<b style="color:`+gv(e.fac)+`">`+e.name+`</b> · `+(e.fac===`cove`?`Unclaimed Cove — found your port here`:e.fac===`player`?`Your Port`:eu[e.fac].name)+` · `+(e.island.region?e.island.region.name:`Open Sea`)+` · `+(t/1e3).toFixed(1)+` km (~`+Math.max(1,Math.round(t/33/60))+` min)`+(e.prod.length?`<br>Produces `+e.prod.map(e=>Cv[e].name).join(`, `)+` · Demands `+e.dem.map(e=>Cv[e].name).join(`, `):``)+(e.towers.length?` · Fort: `+e.towers.filter(e=>e.alive).length+`/`+e.towers.length+` towers`:``)+ny(e)+by(e)+(n.length?`<br>Fleet: `+n.map(e=>e.name+` (`+e.role+`)`).join(`, `):``)}else f.style.display=`none`}}var jv=()=>({mode:null,editId:null,name:``,stops:[],color:null,hl:null,assignFid:null}),Mv=e=>e.map(e=>U.portById[e.portId]).filter(Boolean).map(e=>({x:e.dock.x,z:e.dock.z})),Nv=e=>{let t=e.length,n=e.map(e=>(U.portById[e.portId]||{name:`?`}).name);return t===2?n[0]+` ⇄ `+n[1]:n.join(` → `)+(t>2?` ↺`:``)};function Pv(e){let t=Q(`mapc`);if(!t||!e.length)return;let n=$.map,r=e.map(e=>e.x),i=e.map(e=>e.z),a=Math.min(...r),o=Math.max(...r),s=Math.min(...i),c=Math.max(...i);n.cx=(a+o)/2,n.cz=(s+c)/2,n.scale=Math.max(.012,Math.min(.1,Math.min(t.width/(o-a+3200),t.height/(c-s+3200))))}function Fv(){Q(`dbody`).innerHTML=`<div id="mapWrap"><div id="rtBar"></div><div id="mapRow"><div id="mapCol"><canvas id="mapc"></canvas><div id="mapTools"><button class="btn" data-a="mz+">＋</button><button class="btn" data-a="mz-">－</button><button class="btn" data-a="mzc">⌖</button><button class="btn" data-a="mzw">🌐</button></div><div id="mapInfo" class="panel"></div></div><div id="rtEd"></div></div></div>`,bv(),Ev(),Bv(),Vv(),Tv(),$.mapFit&&($.mapFit===`start`?$.map.scale=.028:Pv($.mapFit),$.mapFit=null),Av()}function Iv(e={}){let t=e.editId==null?null:K_(e.editId);$.rt={mode:`plot`,editId:t?t.id:null,name:t?t.name:``,stops:t?t.stops.map(e=>({...e,load:[...e.load]})):[],color:t?t.color:U_[(W.nextRid-1)%U_.length],hl:null,assignFid:e.assignFid==null?null:e.assignFid},$.map.sel=null,$.mapFit=t?Mv(t.stops):`start`,$.tab=`map`,vv(`map`)}function Lv(e){Bv(),Vv(e),Av()}function Rv(e){let t=$.rt;if(e.fac===`cove`){G(`⚓ `+e.name+` is an unclaimed cove — found it first to trade there`,`bad`);return}if(!n_(e)){G(`⚓ `+e.name+` refuses your ships entry`,`bad`);return}let n=t.stops.length;n>=12?G(`A route can have at most 12 stops`,`bad`):n&&t.stops[n-1].portId===e.id?G(`That is already the last stop — pick a different port`,`bad`):n>=2&&t.stops[0].portId===e.id?G(`Routes loop back to stop 1 automatically`,``):(t.stops.push(J_(e.id)),Lv(!0))}function zv(e,t,n){let r=null,i=n;for(let n of W.routes)for(let a of Q_(n)){let o=a.a.dock.x,s=a.a.dock.z,c=a.b.dock.x,l=a.b.dock.z,u=c-o,d=l-s,f=u*u+d*d||1,p=Math.max(0,Math.min(1,((e-o)*u+(t-s)*d)/f)),m=Math.hypot(e-(o+u*p),t-(s+d*p));m<i&&(i=m,r=n.id)}return r}function Bv(){let e=Q(`rtBar`);if(!e)return;let t=$.rt,n=``;if(t.mode){let e=t.stops.length;n=`<div class="rtRow"><span class="rtPrompt">🧭 `+(t.editId==null?``:`Editing route — `)+`Tap ports on the map to add stops (2+)</span><span class="chip">`+e+` stop`+(e===1?``:`s`)+`</span><span class="rtBtns"><button class="btn" data-a="rtUndo"`+(e?``:` disabled`)+`>↶ Undo</button><button class="btn" data-a="rtClear"`+(e?``:` disabled`)+`>Clear</button><button class="btn g" data-a="rtSave"`+(e>=2?``:` disabled`)+`>✔ Save Route</button><button class="btn r" data-a="rtCancel">✕ Cancel</button></span></div>`}else{t.hl!=null&&!K_(t.hl)&&(t.hl=null),n=`<div class="rtRow"><button class="btn g" data-a="rtNew">＋ New Route</button><div class="rtChips">`+(W.routes.length?W.routes.map(e=>`<button class="rtChip`+(t.hl===e.id?` on`:``)+`" style="--c:`+e.color+`" data-a="rtSel" data-r="`+e.id+`">`+av(e.name)+`</button>`).join(``):`<span class="muted">No saved routes yet — plot one between ports.</span>`)+`</div></div>`;let e=t.hl==null?null:K_(t.hl);if(e){let t=e1(e.id).length;n+=`<div class="rtSel" style="--c:`+e.color+`"><span class="rtInfo"><span class="dot"></span><b>`+av(e.name)+`</b> <span class="muted">`+av(Nv(e.stops))+` · `+$_(e).toFixed(1)+` km `+(e.stops.length===2?`round trip`:`loop`)+` · `+t+` ship`+(t===1?``:`s`)+` · +`+Sv(e.profit||0)+` gold</span></span><span class="rtBtns"><button class="btn" data-a="rtEdit" data-r="`+e.id+`">✏️ Edit</button><button class="btn" data-a="rtRename" data-r="`+e.id+`">Rename</button><button class="btn r" data-a="rtDelete" data-r="`+e.id+`">🗑 Delete</button></span></div>`}}e.innerHTML=n}function Vv(e){let t=Q(`rtEd`);if(!t)return;let n=$.rt,r=Q(`mapWrap`);if(r&&r.classList.toggle(`plotting`,!!n.mode),!n.mode){t.innerHTML=``;return}let i=t.scrollTop,a=n.stops.length,o=Q_({stops:n.stops}),s=o.reduce((e,t)=>e+t.km,0),c=`<div class="rtH"><span class="dot" style="--c:`+n.color+`"></span><b>`+(n.editId==null?`New Route`:`Edit Route`)+`</b></div>`;c+=`<input id="rtName" type="text" maxlength="28" autocomplete="off" enterkeyhint="done" placeholder="Route name (max 28)" value="`+av(n.name)+`">`,c+=`<div class="rtTot">`+(a<2?`Add `+(2-a)+` more port`+(a===1?``:`s`)+` to make a route`:a+` stops · `+(a===2?`round trip `:`loop `)+s.toFixed(1)+` km · ~`+Math.max(1,Math.round(s*1e3/33/60))+` min`)+`</div>`,a&&(c+=`<div class="rtChain muted">`+av(Nv(n.stops))+`</div><div class="rtLegend muted">Supply chips: buy price here → sell price at next stop</div>`),n.stops.forEach((e,t)=>{let r=U.portById[e.portId],i=n.stops[(t+1)%a],s=a>1&&i?U.portById[i.portId]:null,l=r.fac===`player`,u=e.load.includes(`auto`),d=o[t];c+=`<div class="rtStop"><div class="hd"><b style="color:`+gv(r.fac)+`">`+(t+1)+`. `+av(r.name)+`</b><span class="rtMv"><button class="btn" data-a="rtUp" data-i="`+t+`"`+(t?``:` disabled`)+`>▲</button><button class="btn" data-a="rtDn" data-i="`+t+`"`+(t<a-1?``:` disabled`)+`>▼</button><button class="btn r" data-a="rtDel" data-i="`+t+`" title="Remove stop">×</button></span></div>`,s&&d&&(c+=`<div class="muted rtNext">→ `+(t+1<a?t+2:1)+`. `+av(s.name)+` · `+d.km.toFixed(1)+` km</div>`),c+=`<div class="rtLoad"><button class="cc`+(u?` sel`:``)+`" data-a="rtLoad" data-i="`+t+`" data-c="auto"><span>✨ Auto</span><small>best profit</small></button>`;for(let n of Jl){let i=qg(r,n.id),a=s?Jg(s,n.id):null,o=a==null?0:a-i,l=r.stock[n.id]<=0;c+=`<button class="cc`+(!u&&e.load.includes(n.id)?` sel`:``)+(l?` out`:``)+`" data-a="rtLoad" data-i="`+t+`" data-c="`+n.id+`"><span>`+n.icon+` `+n.name.replace(` & Rum`,``)+`</span><small>`+i+(a==null?``:` → `+a+` <b class="`+(o>0?`up`:`dn`)+`">`+(o>0?`+`:``)+o+`</b>`)+`</small></button>`}if(c+=`</div>`,u&&s){let e=s1(r,s,!!(i&&i.toStockpile&&s.fac===`player`),1e9);c+=`<div class="muted rtNext">Auto now: `+(e?Cv[e].icon+` `+Cv[e].name+` (`+(Jg(s,e)-qg(r,e)>=0?`+`:``)+(Jg(s,e)-qg(r,e))+`/unit)`:`nothing profitable right now`)+`</div>`}c+=`<label class="rtChk"><input type="checkbox" data-a="rtProf" data-i="`+t+`"`+(e.profitableOnly?` checked`:``)+`> Only sell if profitable</label>`,l&&(c+=`<label class="rtChk"><input type="checkbox" data-a="rtStk" data-i="`+t+`"`+(e.toStockpile?` checked`:``)+`> 📦 Unload to Stockpile <span class="muted">(off = sell for gold)</span></label>`),c+=`</div>`}),t.innerHTML=c,t.scrollTop=e?t.scrollHeight:i;let l=Q(`rtName`);l&&(l.addEventListener(`input`,()=>{n.name=l.value.slice(0,28)}),l.addEventListener(`keydown`,e=>{e.stopPropagation(),e.key===`Enter`&&(e.preventDefault(),l.blur())}),l.addEventListener(`keyup`,e=>e.stopPropagation()))}var Hv=e=>{let t=K_(e);t&&Pv(Mv(t.stops))};function Uv(e,t){let n=$.rt,r=+t.dataset.i,i=t.dataset.r==null?null:+t.dataset.r;if(e===`rtNew`)Iv({});else if(e===`rtSel`)n.hl=n.hl===i?null:i,n.hl!=null&&Hv(n.hl),Bv(),Av();else if(e===`rtShow`){n.hl=i;let e=K_(i);$.mapFit=e?Mv(e.stops):null,vv(`map`)}else if(e===`rtEdit`)Iv({editId:i});else if(e===`rtRename`)Qv(`route:`+i);else if(e===`rtDelete`){let e=K_(i);if(!e)return;let t=e1(i).length;ry(`<h3>🗑 Delete route?</h3><div class="muted"><b>`+av(e.name)+`</b> will be removed.`+(t?` `+t+` assigned ship`+(t>1?`s`:``)+` will switch to Docked.`:``)+`</div><div style="margin-top:10px"><button class="btn r" data-a="m_del">Delete</button> <button class="btn" data-a="m_no">Cancel</button></div>`,e=>{if(e!==`del`)return;let t=i1(i);t.ok&&G(`🗑 Deleted route `+t.name),$.rt.hl===i&&($.rt.hl=null),Wv()})}else if(n.mode){if(e===`rtUndo`)n.stops.pop();else if(e===`rtClear`)n.stops=[];else if(e===`rtDel`)n.stops.splice(r,1);else if(e===`rtUp`&&r>0){let e=n.stops[r-1];n.stops[r-1]=n.stops[r],n.stops[r]=e}else if(e===`rtDn`&&r<n.stops.length-1){let e=n.stops[r+1];n.stops[r+1]=n.stops[r],n.stops[r]=e}else if(e===`rtLoad`){let e=n.stops[r],i=t.dataset.c;if(i===`auto`)e.load=[`auto`];else{let t=e.load.filter(e=>e!==`auto`);t=t.includes(i)?t.filter(e=>e!==i):[...t,i],e.load=t.length?t:[`auto`]}}else if(e===`rtProf`)n.stops[r].profitableOnly=!!t.checked;else if(e===`rtStk`)n.stops[r].toStockpile=!!t.checked;else if(e===`rtCancel`){$.rt=jv(),bv(),Bv(),Vv(),Tv();return}else if(e===`rtSave`){let e=Q(`rtName`);e&&(n.name=e.value.slice(0,28));let t={name:n.name,stops:n.stops,color:n.color},r=n.editId==null?t1(t):n1(n.editId,t);if(!r.ok){G(r.msg,`bad`);return}let i=r.route,a=``;n.assignFid!=null&&(a1(n.assignFid,i.id),a=` · assigned to your ship`),G(`🧭 Route "`+i.name+`" saved`+a,`good`),$.rt=jv(),$.rt.hl=i.id,bv(),Tv(),Bv(),Vv(),Av();return}Lv(!1)}}function Wv(){$.drawer&&($.tab===`map`?(Bv(),Av()):wv())}function Gv(e,t,n,r,i){let a=r(e.dock.x),o=i(e.dock.z),s=r(t.dock.x),c=i(t.dock.z),l=s-a,u=c-o,d=Math.hypot(l,u)||1,f=-u/d*n,p=l/d*n;return{ax:a+f,ay:o+p,bx:s+f,by:c+p,L:d,ang:Math.atan2(u,l)}}function Kv(e,t,n,r,i,a,o,s,c,l){let u=i.length;if(u<2)return;let d=i.map(e=>U.portById[e.portId]);if(d.some(e=>!e))return;let f=0;for(let i=0;i<u;i++){let p=d[i],m=d[(i+1)%u],h=Math.hypot(p.dock.x-m.dock.x,p.dock.z-m.dock.z)/1e3;f+=h;let g=Gv(p,m,(u===2?3.4:0)*r+(l?0:(o%3-1)*2.2*r),t,n),_=l&&i===u-1;if(e.save(),e.lineCap=`round`,e.globalAlpha=c?.4:_?.8:1,e.shadowColor=a,e.shadowBlur=(s?14:8)*r,e.strokeStyle=a,e.lineWidth=(s?3.8:2.5)*r,_&&e.setLineDash([7*r,6*r]),e.beginPath(),e.moveTo(g.ax,g.ay),e.lineTo(g.bx,g.by),e.stroke(),e.shadowBlur=0,e.setLineDash([]),g.L>26*r){let t=Math.max(1,Math.round(g.L/(70*r)));e.strokeStyle=`#fff`,e.lineWidth=(s?2.4:1.8)*r,e.lineJoin=`round`;let n=(s?5:4)*r;for(let r=0;r<t;r++){let i=(r+.5)/t;e.save(),e.translate(g.ax+(g.bx-g.ax)*i,g.ay+(g.by-g.ay)*i),e.rotate(g.ang),e.beginPath(),e.moveTo(-n,-n),e.lineTo(n*.7,0),e.lineTo(-n,n),e.stroke(),e.restore()}}if(e.restore(),(s||l)&&(u>2||i===0)){let t=(g.ax+g.bx)/2,n=(g.ay+g.by)/2,i=h.toFixed(1)+` km`+(u===2?` each way`:``);e.save(),e.font=`bold `+Math.round(10*r)+`px Georgia`;let o=e.measureText(i).width+10*r;e.fillStyle=`rgba(8,19,31,.88)`,e.strokeStyle=a,e.lineWidth=r,e.beginPath(),e.roundRect(t-o/2,n-8*r-(u===2?10*r:0),o,15*r,7*r),e.fill(),e.stroke(),e.fillStyle=`#f3e9d2`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(i,t,n-.5*r-(u===2?10*r:0)),e.restore()}}return f}function qv(e,t,n,r){let i=$.rt;W.routes.forEach((a,o)=>{i.mode&&a.id===i.editId||Kv(e,t,n,r,a.stops,a.color,o,!i.mode&&a.id===i.hl,i.mode||i.hl!=null&&a.id!==i.hl,!1)}),i.mode&&i.stops.length>=2&&Kv(e,t,n,r,i.stops,i.color,0,!0,!1,!0)}function Jv(e,t,n,r,i){let a=$.rt,o=W.routes.map((e,t)=>({stops:e.stops,color:e.color,ri:t,dim:a.mode||a.hl!=null&&e.id!==a.hl,hot:!a.mode&&e.id===a.hl,name:e.name})).filter(e=>!(a.mode&&W.routes[e.ri].id===a.editId));a.mode&&a.stops.length&&o.push({stops:a.stops,color:a.color,ri:0,dim:!1,hot:!0,name:a.name||`New route`,draft:!0});let s=null;for(let i of o)i.hot&&(s=i),i.stops.forEach((a,o)=>{let s=U.portById[a.portId];if(!s)return;let c=-.9+i.ri*.9+o*.7,l=(3+s.size*1.4)*r+10*r,u=t(s.dock.x)+Math.cos(c)*l,d=n(s.dock.z)+Math.sin(c)*l;e.save(),e.globalAlpha=i.dim?.55:1,e.shadowColor=i.color,e.shadowBlur=(i.hot?8:4)*r,e.fillStyle=i.color,e.strokeStyle=`#0a1726`,e.lineWidth=1.6*r,e.beginPath(),e.arc(u,d,(i.hot?8:7)*r,0,7),e.fill(),e.shadowBlur=0,e.stroke(),e.fillStyle=`#0a1726`,e.font=`bold `+Math.round((i.hot?10.5:9.5)*r)+`px Georgia`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(String(o+1),u,d+.5*r),e.restore()});if(s&&s.stops.length>=2){let t=s.stops.reduce((e,t,n)=>{let r=U.portById[t.portId],i=U.portById[s.stops[(n+1)%s.stops.length].portId];return e+(r&&i?Math.hypot(r.dock.x-i.dock.x,r.dock.z-i.dock.z)/1e3:0)},0),n=`🧭 `+(s.name||`Route`)+` · `+t.toFixed(1)+` km `+(s.stops.length===2?`round trip`:`loop`);e.save(),e.font=`bold `+Math.round(11*r)+`px Georgia`;let a=Math.min(i-80*r,e.measureText(n).width+16*r);e.fillStyle=`rgba(8,19,31,.9)`,e.strokeStyle=s.color,e.lineWidth=r,e.beginPath(),e.roundRect(i/2-a/2,6*r,a,20*r,10*r),e.fill(),e.stroke(),e.fillStyle=`#f3e9d2`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(n,i/2,16.5*r,a-12*r),e.restore()}}function Yv(){let e=`<div class="card"><div class="row"><b>🧭 Saved Trade Routes</b><button class="btn g" data-a="rtNew">＋ New Route on Map</button></div>`;W.routes.length||(e+=`<div class="muted" style="margin-top:3px">No routes yet. Plot a named route between ports on the World Map, then pick it from a ship's Auto-Trade menu.</div>`);for(let t of W.routes){let n=e1(t.id).length;e+=`<div class="rtF" style="--c:`+t.color+`"><div class="row"><span><span class="dot"></span><b>`+av(t.name)+`</b> <span class="muted">`+t.stops.length+` stops · `+$_(t).toFixed(1)+` km · `+n+` ship`+(n===1?``:`s`)+` · `+(t.trips||0)+` trips · +`+Sv(t.profit||0)+` gold`+(t.delivered?` · 📦 `+t.delivered+` delivered`:``)+`</span></span><span class="rtBtns"><button class="btn" data-a="rtShow" data-r="`+t.id+`">🗺️ Show</button><button class="btn" data-a="rtEdit" data-r="`+t.id+`">Edit</button><button class="btn" data-a="rtRename" data-r="`+t.id+`">Rename</button><button class="btn r" data-a="rtDelete" data-r="`+t.id+`">Delete</button></span></div><div class="muted rtChain">`+av(Nv(t.stops))+`</div></div>`}return e+`</div>`}function Xv(e,t,n,r){let i=e.routeId==null?null:K_(e.routeId),a=i?`route:`+i.id:`dest:`+e.dest,o=`<optgroup label="🧭 Saved Trade Routes">`+W.routes.map(e=>`<option value="route:`+e.id+`"`+(a===`route:`+e.id?` selected`:``)+`>`+av(e.name)+` (`+e.stops.length+` stops · `+$_(e).toFixed(1)+` km)</option>`).join(``)+`<option value="new">＋ Create Route…</option></optgroup>`;o+=`<optgroup label="Single-port run (legacy)">`+n.slice().sort((e,n)=>Math.hypot(e.x-t.x,e.z-t.z)-Math.hypot(n.x-t.x,n.z-t.z)).slice(0,14).map(e=>`<option value="dest:`+e.id+`"`+(a===`dest:`+e.id?` selected`:``)+`>`+e.name+` (`+(Math.hypot(e.x-t.x,e.z-t.z)/1e3).toFixed(1)+` km)</option>`).join(``)+`</optgroup>`;let s=(e.trips||0)+` trips · +`+Sv(e.profit||0)+` gold`;if(i&&r){let e=(r.ai.stopIdx|0)%i.stops.length,t=Object.entries(r.cargo||{}).filter(([,e])=>e>0).map(([e,t])=>t+` `+e).join(`, `);s=`→ stop `+(e+1)+`/`+i.stops.length+` `+av((U.portById[i.stops[e].portId]||{name:`?`}).name)+` · hold: `+(t||`empty`)+` · `+s}return` <select data-a="dest" data-f="`+e.fid+`" class="btn rtSelect" title="Trade route">`+o+`</select> <span class="muted">`+s+`</span>`}function Zv(e){let t=e.target.closest(`[data-a]`);if(!t||e.type===`click`&&t.tagName===`SELECT`||t.type===`checkbox`&&e.type===`click`)return;let n=t.dataset.a;if(n.startsWith(`rt`)){Uv(n,t);return}if(n===`dnEnter`){P1()?vv(`den`):G(`Dock here to play`,`bad`);return}if(n.startsWith(`dn`)){let e=iv(n,t);e&&e.tab?vv(e.tab):$.drawer&&$.tab===`den`&&wv();return}let r=W.docked?U.portById[W.docked]:null,i=null;if(n===`charter`&&r){let e=d_(r);if(!e.ok){G(e.msg,`bad`);return}let t=r;ry(`<h3>🏛 Buy the charter of `+av(t.name)+`?</h3><div class="muted">`+eu[t.fac].name+` will hand over the port, its harbor and town. You can set taxes, open a Gambling Den and upgrade every district.</div><p>Price <b class="gold">`+Sv(e.price)+` gold</b></p><button class="btn g big" data-a="m_buy">🏛 Buy Charter</button> <button class="btn big" data-a="m_no">Cancel</button>`,e=>{if(e!==`buy`)return;let n=f_(t);n.ok?vv(`port`):G(n.msg,`bad`)})}else if(n.startsWith(`dip`)||n.startsWith(`of`)||n===`tax`)_y(n,t,e,r),$.drawer&&$.tab!==`map`&&wv();else if(n===`mz+`)$.map.scale=Math.min(.6,$.map.scale*1.5),Av();else if(n===`mz-`)$.map.scale=Math.max(.012,$.map.scale/1.5),Av();else if(n===`mzc`)$.map.cx=J.player.x,$.map.cz=J.player.z,$.map.scale=.05,Av();else if(n===`mzw`){$.map.cx=0,$.map.cz=0;let e=Q(`mapc`);$.map.scale=Math.min(e.width,e.height)/21e3,Av()}else if(n===`buy`&&r&&(i=Zg(r,t.dataset.c,+t.dataset.n)),n===`sell`&&r&&(i=Qg(r,t.dataset.c,+t.dataset.n)),n===`unload`&&r&&(i={msg:`Unloaded `+g_(r,t.dataset.c,9999)+` `+t.dataset.c}),n===`load`&&r&&(i={msg:`Loaded `+__(r,t.dataset.c,10)+` `+t.dataset.c}),n===`repair`&&r&&(i=_1(r)),n===`undock`&&(i_(),J.player.sail=1,yv()),n===`up`&&(i=v1(t.dataset.k)),n===`ammo`&&(W.ammo=W.ammo===`round`?`chain`:`round`),n===`dist`&&(i=h_(U.portById[t.dataset.p],t.dataset.d)),n===`rename`)Qv(t.dataset.f);else if(n===`renameSave`)$v();else if(n===`renameCancel`)iy();else{if(n===`role`&&B_(+t.dataset.f,t.dataset.r),n===`dest`&&e.type===`change`){let e=String(t.value),n=+t.dataset.f;if(e===`new`){Iv({assignFid:n});return}e.startsWith(`route:`)?(a1(n,+e.slice(6)),G(`🧭 Ship assigned to route`,`good`)):B_(n,`trade`,e.replace(/^dest:/,``))}n===`buyship`&&r&&(i=R_(r,t.dataset.k)),n===`flag`&&(i=y1(+t.dataset.f)),n===`q`&&(ku(t.dataset.k),W.quality=t.dataset.k,b1()),n===`snd`&&(W.sound=!W.sound,wp(W.sound)),n===`save`&&(b1(),G(`💾 Saved`)),n===`reset`&&confirm(`Start a new game? Your save will be erased.`)&&(localStorage.removeItem(`highwater.save`),location.reload()),n.startsWith(`m_`)&&(iy(),$.modalFn&&$.modalFn(n.slice(2))),i&&i.msg&&!i.ok&&G(i.msg,`bad`),$.drawer&&$.tab!==`map`&&wv()}}function Qv(e){let t=e===`flag`,n=String(e).startsWith(`route:`)?K_(+String(e).slice(6)):null,r=t||n?null:W.fleet.find(t=>t.fid===+e);if(!t&&!r&&!n)return;let i=t?J.player.name:n?n.name:r.name;$.renameFor=t?`flag`:n?`route:`+n.id:r.fid,ry(`<h3>✏️ Rename `+(t?`Flagship`:n?`Trade Route`:`Ship`)+`</h3><div class="muted">Current name: <b>`+av(i)+`</b></div><input id="renameInput" type="text" maxlength="28" autocomplete="off" enterkeyhint="done" value="`+av(i)+`" style="width:92%;margin:10px 0;padding:8px 10px;font:inherit;font-size:16px;border-radius:6px;border:1px solid var(--gold2,#d8b25a);background:#0d1b26;color:#f3e9d2"><div><button class="btn g" data-a="renameSave">✔ Save</button> <button class="btn" data-a="renameCancel">Cancel</button></div>`,null);let a=Q(`renameInput`);a&&(a.addEventListener(`keydown`,e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),$v()):e.key===`Escape`&&iy()}),setTimeout(()=>{try{a.focus(),a.select()}catch{}},50))}function $v(){let e=Q(`renameInput`),t=e?e.value:``,n=$.renameFor;iy();let r=n===`flag`?u1(t):String(n).startsWith(`route:`)?r1(+String(n).slice(6),t):d1(n,t);r.ok?(n===`flag`&&(Q(`sName`).textContent=`⛵ `+J.player.name),G(`✏️ Renamed to `+r.name,`good`)):String(t).trim()&&G(r.msg,`bad`),$.drawer&&$.tab!==`map`?wv():$.drawer&&(Bv(),Av())}function ey(e,t){let n=e.levels.den||0;if(!n)return`Closed — open a dice hall for passive gold from Popularity & Visitors, plus `+(e.casino?e.casino.games.map(e=>cu[e]).join(` & `):`Liar’s Dice & Street Craps`)+`.`;let r=Math.round(e.den.pop);return`<b class="gold">`+(e.casino?av(e.casino.name)+` · `:``)+ou[n]+(e.casino?` · `+e.casino.games.map(e=>cu[e]).join(` & `):``)+`</b><div class="denStats"><span>⭐ Popularity <b>`+r+`</b>/100<i class="bar"><i style="width:`+r+`%;background:linear-gradient(90deg,#c9772a,#ffd27a)"></i></i></span><span>👥 Visitors <b>`+D_(e)+`</b></span><span>🏦 <b class="up">+`+O_(e)+`</b> gold/min</span><span class="muted">Earned `+Sv(e.den.houseEarned)+` · `+e.den.played+` hands</span></div>`+(t?`<button class="btn g big" data-a="dnEnter">🎲 Enter Gambling Den</button>`:`<span class="chip">⚓ Dock here to play</span>`)}function ty(e){if(!P1())return``;let t=N1();return`<div class="card casinoBan"><span>🎲 <b>`+av(t.signature?e.casino.name:ou[t.L])+`</b> <span class="muted">`+t.games.map(e=>cu[e]).join(` · `)+`</span></span><button class="btn g big" data-a="dnEnter">🎲 Enter `+av(t.signature?e.casino.name:`Gambling Den`)+`</button></div>`}function ny(e){return e.casino&&e.fac===e.casino.fac?`<br>🎲 `+av(e.casino.name.replace(/^The /,``))+` — `+e.casino.games.map(e=>cu[e]).join(` & `):e.fac===`player`&&e.levels.den>=1?`<br>🎲 `+(e.casino?av(e.casino.name.replace(/^The /,``))+` (`+ou[e.levels.den]+`)`:ou[e.levels.den])+` — `+(e.casino?e.casino.games.map(e=>cu[e]).join(` & `):`Liar’s Dice & Street Craps`)+` · +`+O_(e)+` gold/min`:``}function ry(e,t){Q(`modalBox`).innerHTML=e,Q(`modal`).style.display=`flex`,$.modalFn=t}function iy(){Q(`modal`).style.display=`none`}var ay=()=>$.drawer;$.refresh=()=>{$.drawer&&wv()};function oy(e){let t=Xl.victoria,n=F_(e),r=n.ok,i=e.size<Ql.minPort;return`<div class="card vicCard `+(r?`ready`:`locked`)+`"><div class="row"><b>⚓ `+t.name+` <span class="chip">First-Rate · Tier 6</span></b><span class="chip vicCap `+(n.n>=n.cap?`full`:``)+`">`+n.n+`/`+n.cap+` Victorias</span></div><div class="muted small" style="margin:3px 0">`+t.guns+` guns on 3 decks (`+t.guns/2+` a side, rippling broadside) · `+t.hp.toLocaleString()+` hull · `+t.cargo+` cargo · 8 officer slots · mortar volley of 6 · shrugs off rogue waves · slowest, deepest ship afloat (large harbours only)</div>`+n.req.map(e=>`<div class="vicReq `+(e.ok?`ok`:`no`)+`"><span>`+(e.ok?`✔`:`✖`)+` `+e.label+`</span>`+(e.need!=null&&e.k!==`port`?`<b>`+Sv(e.have||0)+` / `+Sv(e.need)+`</b>`:``)+`</div>`).join(``)+`<div style="margin-top:5px"><button class="btn g" data-a="buyship" data-k="victoria"`+(r?``:` disabled`)+`>`+(r?`⚓ Launch Victoria — `+Sv(t.price)+` gold`:i?`🔒 Needs a large port`:n.n>=n.cap?`🔒 Cap reached`:`🔒 Requirements not met`)+`</button> <span class="muted small">delivered instantly · max `+Ql.cap+` per faction</span></div></div>`}function sy(){let e=Q(`rogue`),t=Gm(),n=!!t;if(e.classList.contains(`on`)!==n&&(e.classList.toggle(`on`,n),Q(`toasts`).classList.toggle(`low`,n)),!n)return;let r={bow:`BOW ON ✓`,port:`◀ PORT`,starboard:`STARBOARD ▶`,astern:`ASTERN ⟲`}[t.zone],i=Q(`rgSide`);i.dataset.z!==t.zone&&(i.dataset.z=t.zone,i.textContent=r,e.dataset.z=t.zone),Q(`rgEta`).textContent=t.eta.toFixed(1)+`s`,Q(`rgSrc`).style.transform=`rotate(`+-t.deg+`deg)`}var cy=e=>{let t=gg(e),n=Tu[t];return`<span class="chip stance st-`+t+`" style="border-color:`+n.css+`;color:`+n.css+`">`+n.icon+` `+n.name+`</span>`};function ly(){let e=`<h3>🏳️ Factions & Diplomacy</h3>`,t=W.fwars||[];e+=`<div class="warStrip">`+(t.length?t.map(e=>{let t=U.portById[e.port];return`<div class="warItem"><b>⚔ <span style="color:`+eu[e.a].css+`">`+eu[e.a].short+`</span> vs <span style="color:`+eu[e.b].css+`">`+eu[e.b].short+`</span></b> <span class="muted">over</span> <b>`+av(t?t.name:`?`)+`</b> <span class="muted">· `+Mg(e.t)+` left ·</span> <span class="up">war supplies +30–35%</span></div>`}).join(``):`<span class="muted">🕊 No faction wars right now — an uneasy peace holds across the archipelago.</span>`)+`</div>`;let n=bg();e+=`<div class="muted small" style="margin:2px 0 4px">Your fleet strength <b class="gold">`+Sv(n)+`</b> (flagship + fleet ships + ports) — sets your tribute odds.</div>`;for(let n of xu){let r=eu[n],i=W.rep[n],a=gg(n),o=U.ports.filter(e=>e.fac===n).length,s=J.list.filter(e=>e.alive&&e.fac===n).length,c=W.dipCd[n]||0,l=[...new Set([...n===`pirate`?[`navy`,`company`,`indie`]:n===`indie`||n===`navy`||n===`company`?[`pirate`]:[],...t.filter(e=>e.a===n||e.b===n).map(e=>e.a===n?e.b:e.a)])].map(e=>eu[e].short),{odds:u}=Sg(n),d=mg.last[n],f=``;if(a===`neutral`){let e=Dg(n),t=wg(n);f+=`<button class="btn g" data-a="dipAlly" data-f="`+n+`"`+(e.ok?``:` disabled`)+`>🤝 Propose Alliance`+(t?` (`+Sv(t)+`g gift)`:``)+`</button>`}if(a!==`war`&&(f+=`<button class="btn r" data-a="dipWar" data-f="`+n+`">⚔ Declare War</button>`),a===`war`){let e=Tg(n);f+=`<button class="btn g" data-a="dipPeace" data-f="`+n+`"`+(W.gold>=e?``:` disabled`)+`>🕊 Broker Peace (`+Sv(e)+`g)</button>`}a!==`allied`&&(f+=`<button class="btn" data-a="dipTribute" data-f="`+n+`"`+(c>0?` disabled`:``)+`>`+(c>0?`⏳ Tribute in `+Mg(c):`💰 Demand Tribute · `+Math.round(u*100)+`% odds`)+`</button>`);let p=a===`allied`?`🤝 Allied: their ships never attack you & defend you nearby · port prices −3% buy / +2% sell · repairs −40%`:a===`war`?`⚔ At war: their patrols & forts attack on sight — their shipping and ports are fair game`:`⚖️ Neutral: trade freely; fire on them and they turn hostile`;e+=`<div class="card dipCard"><div class="row"><b style="color:`+r.css+`">`+r.name+`</b><span>`+cy(n)+`<span class="chip">`+gp(i)+` `+Math.round(i)+`</span></span></div><div class="bar"><i style="width:`+(i+100)/2+`%;background:`+r.css+`"></i></div><div class="muted small">`+o+` ports · `+s+` ships at sea`+(l.length?` · at war with `+l.join(`, `):``)+`</div><div class="small perk">`+p+`</div><div class="dipBtns">`+f+`</div>`+(d?`<div class="small `+(d.paid?`up`:`dn`)+`">`+(d.paid?`💰 Last demand: paid `+Sv(d.paid)+` gold`:`✋ Last demand: refused`+(d.war?` — they declared war!`:``))+`</div>`:``)+`</div>`}let r=a_();return e+=`<div class="card"><b style="color:var(--gold2)">Your Empire</b><div class="muted">`+r.length+` port(s) · `+W.fleet.length+` fleet ships · `+W.stats.sunk+` ships sunk · `+W.stats.captured+` captured · `+Sv(W.stats.income+W.stats.tradeIncome)+` gold earned from ports & trade</div></div>`}function uy(e){let t=y_(e),n=vu[t],r=v_(e)/n.mult,i=(e.levels.den||0)>=1,a=yu.map(n=>`<button class="btn `+(n===t?`on`:``)+`" data-a="tax" data-p="`+e.id+`" data-k="`+n+`">`+vu[n].name+` `+vu[n].pct+`%</button>`).join(``),o=(e,t=``)=>e===0?`<small class="muted">±0`+t+`</small>`:`<small class="`+(e>0?`up`:`dn`)+`">`+(e>0?`+`:``)+e+t+`</small>`;return`<div class="card taxCard"><div class="row"><b>💰 Tax Rate</b><span class="taxSeg">`+a+`</span></div><div class="taxFx"><span>🪙 Tax income <b class="gold">+`+v_(e)+`</b>/min <small class="muted">(×`+n.mult+` of `+Math.round(r)+`)</small></span><span>⭐ Popularity target <b>`+S_(e)+`</b> `+o(n.pop)+`</span><span>👥 Visitors <b>`+C_(e)+`</b> `+o(Math.round(n.vis*100),`%`)+`</span>`+(i?`<span>🎲 Den <b class="up">+`+O_(e)+`</b>/min</span>`:``)+`</div></div>`}function dy(e,t){let n=mu[e.role],r=e.lvl<5?em(e.xp)&&[0,120,300,560,900][e.lvl]:null,i=e.lvl<5?Math.min(100,Math.round((e.xp-[0,120,300,560,900][e.lvl-1])/(r-[0,120,300,560,900][e.lvl-1])*100)):100;return`<div class="ofc r-`+e.role+`" data-o="`+e.id+`"><div class="ofTop"><span class="ofIc">`+n.icon+`</span><b class="ofNm">`+av(e.name)+`</b><span class="stars">`+Qp(e.rank)+`</span></div><div class="ofRole">`+n.name+` · Lv `+e.lvl+`<i class="xpb"><i style="width:`+i+`%"></i></i><span class="muted">`+(e.lvl<5?Math.floor(e.xp)+`/`+r+` xp`:`MAX`)+`</span></div><div class="ofB">`+Zp(e)+`</div>`+(t||``)+`</div>`}function fy(e){let t=[[`flag`,`⛵ `+av(J.player.name)+` (flagship) `+Wp(`flag`).length+`/`+Yp(`flag`)]].concat(W.fleet.map(e=>[e.fid,`⚓ `+av(e.name)+` `+Wp(e.fid).length+`/`+Yp(e.fid)]));return`<select class="btn ofSel" data-a="ofMove" data-o="`+e.id+`"><option value="">Assign to ship…</option>`+t.map(([e,t])=>`<option value="`+e+`"`+(Wp(e).length>=Yp(e)?` disabled`:``)+`>`+t+`</option>`).join(``)+`</select>`}function py(e){let t=Gp();return`<select class="btn ofSel" data-a="ofAssignTo" data-k="`+e+`"><option value="">＋ Assign officer…</option>`+(t.length?t.map(e=>`<option value="`+e.id+`">`+mu[e.role].icon+` `+av(e.name)+` `+Qp(e.rank)+` Lv`+e.lvl+`</option>`).join(``):`<option value="" disabled>Crew Quarters is empty — hire at a tavern</option>`)+`</select>`}function my(e){let t=Kp(e),n=e=>Math.round(e*100),r=[];return t.speed&&r.push(`+`+n(t.speed)+`% speed`),t.travel&&r.push(`+`+n(t.travel)+`% travel`),t.turn&&r.push(`+`+n(t.turn)+`% turn`),t.accel&&r.push(`+`+n(t.accel)+`% accel`),t.upwind&&r.push(`+`+n(t.upwind)+`% upwind`),t.reload&&r.push(`−`+n(t.reload)+`% reload`),t.dmg&&r.push(`+`+n(t.dmg)+`% cannon`),t.cargo&&r.push(`+`+n(t.cargo)+`% cargo`),t.trade&&r.push(`+`+(t.trade*100).toFixed(1)+`% margins`),t.profit&&r.push(`+`+n(t.profit)+`% route profit`),t.repair&&r.push(`+`+(t.repair*6e3).toFixed(1)+`% hull/min`),t.taken&&r.push(`−`+n(t.taken)+`% dmg taken`),t.wave&&r.push(`−`+n(t.wave)+`% wave dmg`),t.repairCost&&r.push(`−`+n(t.repairCost)+`% repairs`),t.brace&&r.push(`−`+n(t.brace)+`% brace cd`),r.length?r.join(` · `):`No officers aboard yet`}function hy(e,t){let n=Xl[e.cls],r=Wp(`flag`),i=n.officerSlots,a=`<h4 id="ofHead">👤 Officers — `+av(e.name)+` <span class="chip ofCount">`+r.length+`/`+i+` slots filled</span> <span class="muted small" style="text-transform:none;letter-spacing:0">`+pu[e.cls]+`: `+i+` officer slots</span></h4><div class="ofGrid">`;for(let e=0;e<i;e++){let t=r[e];a+=t?dy(t,`<div class="ofAct"><button class="btn" data-a="ofUn" data-o="`+t.id+`">↩ To Crew Quarters</button></div>`):`<div class="ofc empty"><div class="ofTop"><span class="ofIc">＋</span><b>Empty slot `+(e+1)+`</b></div>`+py(`flag`)+`</div>`}a+=`</div><div class="muted small ofSum">⚓ Crew bonuses: `+my(`flag`)+`</div>`;let o=Gp();a+=`<h4>🛏 Crew Quarters <span class="chip">`+o.length+` on the bench</span></h4>`+(o.length?`<div class="ofGrid">`+o.map(e=>dy(e,`<div class="ofAct">`+fy(e)+`<button class="btn r" data-a="ofDismiss" data-o="`+e.id+`" title="Pay off">✕</button></div>`)).join(``)+`</div>`:`<div class="muted small">Unassigned officers wait here — you never lose them when you swap ships or reshuffle the fleet.</div>`);let s=t&&t.fac!==`cove`&&n_(t)?t:null;if(s){let e=mm(s);a+=`<h4>🍺 Tavern — `+av(s.name)+` <span class="muted small" style="text-transform:none;letter-spacing:0">new faces in `+Mg(fm())+`</span> <button class="btn" data-a="ofReroll">🔄 Buy a round (150g)</button></h4>`,a+=e.length?`<div class="ofGrid">`+e.map(e=>dy({id:0,name:e.name,role:e.role,rank:e.rank,lvl:e.lvl,xp:[0,120,300,560,900][e.lvl-1]},`<div class="ofAct"><button class="btn g" data-a="ofHire" data-k="`+e.key+`"`+(W.gold>=e.cost?``:` disabled`)+`>Hire · `+Sv(e.cost)+`g</button></div>`)).join(``)+`</div>`:`<div class="muted small">Everyone worth hiring has signed on. Check back later.</div>`}else a+=`<div class="muted small" style="margin-top:6px">🍺 Dock at any friendly port to recruit officers at its tavern (3–4 candidates, rotating).</div>`;return a}function gy(e){let t=Wp(e.fid),n=Yp(e.fid);return`<div class="ofLine"><span class="ofLbl">👤 Officers <b>`+t.length+`/`+n+`</b></span>`+t.map(e=>`<span class="ofChip" title="`+av(Zp(e))+`">`+mu[e.role].icon+` `+av(e.name)+` <small>`+Qp(e.rank)+` Lv`+e.lvl+`</small><button class="x" data-a="ofUn" data-o="`+e.id+`" title="To Crew Quarters">×</button></span>`).join(``)+(t.length<n?py(e.fid):``)+`</div>`}function _y(e,t,n,r){let i=null,a=t.dataset.f;if(e===`dipAlly`)i=Og(a);else if(e===`dipWar`)i=kg(a);else if(e===`dipPeace`)i=Ag(a);else if(e===`dipTribute`)i=jg(a);else if(e===`tax`)i=x_(U.portById[t.dataset.p],t.dataset.k),i.ok&&G(`💰 `+i.msg,`good`);else if(e===`ofHire`&&r)i=_m(r,t.dataset.k);else if(e===`ofReroll`&&r)i=gm(r),i.ok&&G(`🍺 `+i.msg);else if(e===`ofUn`)i=am(+t.dataset.o),i.ok&&G(`👤 `+i.msg);else if(e===`ofDismiss`)i=om(+t.dataset.o),i.ok&&G(`👤 `+i.msg);else if((e===`ofAssignTo`||e===`ofMove`)&&n.type===`change`){let n=String(t.value);if(!n)return;i=e===`ofAssignTo`?im(+n,t.dataset.k):im(+t.dataset.o,n===`flag`?`flag`:+n),i.ok&&G(`👤 `+i.msg,`good`)}i&&!i.ok&&i.msg&&G(i.msg,`bad`),i&&(e.startsWith(`dip`)||e.startsWith(`of`)||e===`tax`)&&b1()}function vy(e,t,n,r,i){let a=performance.now()/1e3;for(let o of q.cells){let s=Math.min(1,Math.min(o.age,o.life-o.age)/90)*o.str;if(s<=.02)continue;let c=t(o.x),l=n(o.z),u=o.r*i.scale;if(c<-u||l<-u||c>e.canvas.width+u||l>e.canvas.height+u)continue;e.save(),e.globalAlpha=.25+.75*s;let d=e.createRadialGradient(c,l,u*.05,c,l,u),f=o.kind===`storm`?[`rgba(60,40,90,.62)`,`rgba(70,60,110,.32)`,`rgba(70,60,110,0)`]:o.kind===`squall`?[`rgba(70,110,150,.5)`,`rgba(90,130,170,.25)`,`rgba(90,130,170,0)`]:[`rgba(235,240,245,.55)`,`rgba(220,228,235,.3)`,`rgba(220,228,235,0)`];if(d.addColorStop(0,f[0]),d.addColorStop(.6,f[1]),d.addColorStop(1,f[2]),e.fillStyle=d,e.beginPath(),e.arc(c,l,u,0,7),e.fill(),o.kind===`storm`){e.strokeStyle=`rgba(210,200,255,.55)`,e.lineWidth=1.6*r;let t=a*.25+o.id;for(let n=0;n<3;n++){e.beginPath();for(let r=0;r<=24;r++){let i=r/24,a=t+n*2.094+i*3.4,o=u*(.12+i*.75),s=c+Math.cos(a)*o,d=l+Math.sin(a)*o;r?e.lineTo(s,d):e.moveTo(s,d)}e.stroke()}}else if(o.kind===`squall`){e.strokeStyle=`rgba(190,215,240,.5)`,e.lineWidth=1.2*r;for(let t=0;t<9;t++){let n=o.id*1.7+t*.7,i=u*(.15+t%3*.22),a=c+Math.cos(n)*i,s=l+Math.sin(n)*i;e.beginPath(),e.moveTo(a,s),e.lineTo(a-3*r,s+8*r),e.stroke()}}else{e.fillStyle=`rgba(245,248,250,.28)`;for(let t=0;t<5;t++){let n=o.id+t*1.26+a*.03,r=u*.35;e.beginPath(),e.arc(c+Math.cos(n)*r,l+Math.sin(n)*r,u*.38,0,7),e.fill()}}e.globalAlpha=1,e.font=Math.round(Math.max(13,Math.min(22,u*.22))*r)+`px serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(bu[o.kind].icon,c,l),e.restore()}}function yy(e,t,n,r){let i=performance.now()/1e3;for(let a of W.fwars||[]){let o=U.portById[a.port];if(!o)continue;let s=t(o.dock.x),c=n(o.dock.z),l=(11+3*Math.sin(i*4))*r;e.save(),e.strokeStyle=`rgba(255,90,70,.85)`,e.lineWidth=2*r,e.beginPath(),e.arc(s,c,l+6*r,0,7),e.stroke(),e.fillStyle=`#7a160e`,e.strokeStyle=`#ffd27a`,e.lineWidth=1.5*r;let u=s-15*r,d=c+12*r;e.beginPath(),e.arc(u,d,8.5*r,0,7),e.fill(),e.stroke(),e.fillStyle=`#fff`,e.font=`bold `+Math.round(11*r)+`px serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`⚔`,u,d+.5*r);let f=eu[a.a].short+` vs `+eu[a.b].short;e.font=`bold `+Math.round(9.5*r)+`px Georgia`;let p=e.measureText(f).width+10*r;e.fillStyle=`rgba(90,15,10,.88)`,e.beginPath(),e.roundRect(s-p/2,c+22*r,p,14*r,7*r),e.fill(),e.fillStyle=`#ffe2c0`,e.fillText(f,s,c+29*r),e.restore()}}function by(e){let t=Fg(e),n=Fm(Nm(e.dock.x,e.dock.z)),r=``;for(let n of t)r+=`<br><span class="dn">⚔ `+(n.port===e.id?`Contested in the `:`At war: `)+eu[n.a].short+` vs `+eu[n.b].short+` war · war supplies +`+Math.round((Ig(e,`iron`)-1)*100)+`%</span>`;return n!==`clear`&&(r+=`<br>`+bu[n].icon+` `+bu[n].long+` over the harbor`),r}function xy(e){if(!e||e.fac===`player`||e.fac===`cove`||!eu[e.fac])return``;let t=d_(e);if(t.big)return`<div class="card charter dim"><span>🏛 <b>`+av(e.name)+`</b> <span class="muted">is not for sale — silence its fort towers and CAPTURE it by force.</span></span></div>`;let n=u_(e);return`<div class="card charter"><span class="chTxt">🏛 <b>Buy Port Charter</b> <span class="muted">· `+av(e.name)+` (small port) · or take it by force</span><br><span class="gold big2">`+Sv(n)+` gold</span>`+(t.ok?``:` <span class="dn small">`+av(t.msg)+`</span>`)+`</span><button class="btn g big" data-a="charter"`+(t.ok?``:` disabled`)+`>🏛 Buy Charter</button></div>`}var{WX:Sy}=Sm,Cy=new URLSearchParams(location.search);W.qa=Cy.has(`qa`);var wy={yaw:0,pitch:.24,dist:60,override:null,aimSide:0,range:300},Ty=e=>{let t=document.getElementById(`bootSub`);t&&(t.textContent=e)};async function Ey(){Ty(`RAISING THE SKY…`),Ou(document.getElementById(`c`),Cy.get(`q`)||`ultra`),await Dy(),Ty(`CHARTING 20 KM OF OCEAN…`),Bd();let e=_f(1024);nd(V.scene,e,1024),await Dy(),Ty(`RAISING ISLANDS & PORTS…`),hf(V.scene),jf(V.scene),J.scene=V.scene,await Dy(),Ty(`LAUNCHING THE FLEETS…`),_h();let t=!W.qa&&!Cy.has(`fresh`)?x1():null,n=U.portById[iu.port],r=U.portById[iu.cove],i=Math.atan2(r.dock.x-n.dock.x,r.dock.z-n.dock.z),a=ah({cls:t?t.ship.cls:`sloop`,fac:`player`,x:n.dock.x+Math.sin(i)*120,z:n.dock.z+Math.cos(i)*120,h:i,role:`player`,isPlayer:!0,name:t?t.ship.name:`Fuma`});J.player=a,wy.yaw=a.h,Am(V.scene,t&&t.weather),t?(S1(t),a.x=t.ship.x,a.z=t.ship.z,a.h=t.ship.h,a.maxHp=a.C.hp*(1+.2*W.up.hull),a.hp=a.maxHp*t.ship.hp,a.sails=t.ship.sails,Bu(t.hour||10),W.quality!==V.qName&&ku(W.quality),wp(W.sound)):Bu(10.2),W.vicMigrated=!!t&&!t.vic,sg(),W.hourRef=()=>V.hour,_g(),Fp.player=()=>J.player,nm(),Sy.player=()=>J.player,Sy.bonus=e=>qp(e),Sy.onSink=e=>Kh(e,1,null,`wave`),Sy.onRode=()=>lm(`flag`,`storm`,20),J.onKill=(e,t)=>{let n=t&&t.isPlayer?`flag`:t&&t.fac===`player`&&t.fid!=null?t.fid:null;n!=null&&lm(n,`combat`,12*e.C.tier)},J.onPlayerSunk=By,J.onFleetLost=()=>{rm(),b1(),H_(),ay()&&ov.tab===`fleet`&&ov.refresh()},J.onFleetChanged=()=>{ay()&&ov.tab===`fleet`&&ov.refresh()},H_(),sv(),Ty(`READY`),Vu(0),My(.016),Uu(),window.__boot=!0,document.getElementById(`boot`).classList.add(`hide`),setTimeout(()=>document.getElementById(`boot`).remove(),700),t||setTimeout(()=>G(`⚓ Welcome, Captain! Gull Cove lies 2 km north-west — found your own port there.`),1200);let o=performance.now(),s=e=>{let t=Math.min(.05,(e-o)/1e3);o=e,W.paused||My(t),W.denCover||Uu(),requestAnimationFrame(s)};requestAnimationFrame(s),setInterval(()=>{$g(),H_(),W.qa||b1()},2e4)}var Dy=()=>new Promise(e=>requestAnimationFrame(()=>e())),Oy=0,ky=null,Ay=0,jy=1;function My(e){let t=J.player;if(W.t+=e,Bm(e,t,!!W.docked),Vu(e),t.alive&&(Z.sailDelta&&(t.sail=Math.max(0,Math.min(3,t.sail+Z.sailDelta)),Z.sailDelta=0,W.docked&&t.sail>0&&i_()),t.rudder=W.docked?0:dv(),Z.brace&&(Z.brace=!1,t.braceCd<=0&&(t.braceT=2.6,t.braceCd=9*(1-qp(t).brace),G(`🛡️ Brace for impact!`))),Z.mortar&&(Z.mortar=!1,Ly()),Z.ctx&&(Z.ctx=!1,zy())),W.docked){let e=U.portById[W.docked];Math.hypot(e.dock.x-t.x,e.dock.z-t.z)>450&&i_()}ng(e,t.x,t.z),N_(e),Hg(e),jy-=e,jy<=0&&(jy=1,H_()),Ny(e),Iy(e),Ay-=e,Ay<=0&&(Ay=.4,Tf(t.x,t.z)),id(V.camera),ug(Gu),dp(V.t),Hu(e,V.camera.position),Bf(e,V.camera),Kf(J.balls),qf(J.crates,t.x,t.z),Tp(t.v,V.rain),Oy-=e,Oy<=0&&(Oy=.2,ky=Ry()),pv(e,ky)}function Ny(e){let t=J.player,n=V.camera;if(wy.override){let e=wy.override;n.position.set(e[0],e[1],e[2]),n.lookAt(e[3],e[4],e[5]);return}let r=performance.now(),i=Z.drag&&Z.drag.moved>3;(Z.camDX||Z.camDY)&&(wy.yaw-=Z.camDX*.006,wy.pitch=Math.max(.05,Math.min(.85,wy.pitch+Z.camDY*.004)),Z.camDX=Z.camDY=0),Z.zoom&&(wy.zoom=Math.max(.6,Math.min(2.2,(wy.zoom||1)*(Z.zoom>0?1.1:.9))),Z.zoom=0);let a=r-Z.lastCam>2600&&!Z.aim&&!wy.lock;if(Z.aim&&wy.aimSide){let n=t.h+wy.aimSide*1.3;!i&&r-Z.lastCam>600&&(wy.yaw+=Md(n-wy.yaw)*Math.min(1,e*3))}else a&&(wy.yaw+=Md(t.h-wy.yaw)*Math.min(1,e*.9),wy.pitch+=(.24-wy.pitch)*Math.min(1,e*.5));let o=(t.len*1.7+26)*(wy.zoom||1)*(Z.aim?.92:1),s=t.y+4+t.len*.12,c=Math.cos(wy.pitch),l=Math.sin(wy.pitch),u=t.x-Math.sin(wy.yaw)*c*o,d=t.z-Math.cos(wy.yaw)*c*o,f=s+l*o+2,p=Zu(u,d)+2.5;f<p&&(f=p);let m=Ld(u,d)+4;f<m&&(f=m);let h=V.shake;V.shake=Math.max(0,V.shake-e*1.6),n.position.set(u+(Math.random()-.5)*h*.8,f+(Math.random()-.5)*h*.6,d+(Math.random()-.5)*h*.8);let g=Z.aim?30:0;n.lookAt(t.x+Math.sin(wy.yaw)*g,s+(Z.aim?2:0),t.z+Math.cos(wy.yaw)*g)}function Py(e,t){let n=null,r=1e9;for(let i of J.nearShips||[]){if(!i.alive||i===e||!Fy(i))continue;let[a,o]=nh(e,i.x,i.z),s=a*t;if(s<25||s>470||Math.abs(o)>e.len*.6+s*.45)continue;let c=Math.hypot(a,o);c<r&&(r=c,n={s:i,lat:s,d:c})}for(let i of J.nearPorts||[])if(i.fac!==`player`)for(let a of i.towers){if(!a.alive)continue;let[i,o]=nh(e,a.x,a.z),s=i*t;if(s<25||s>470||Math.abs(o)>e.len*.6+s*.45)continue;let c=Math.hypot(i,o);c<r&&(r=c,n={tower:a,lat:s,d:c})}return n}var Fy=e=>e.fac!==`player`&&(mp(J.player,e)||e.hp/e.maxHp<.98&&e.lastBy&&(e.lastBy.isPlayer||e.lastBy.fac===`player`));function Iy(e){let t=J.player;if(!t.alive||W.docked)Of.arc.visible=!1,Z.fire=!1;else if(Z.aim||Z.fire){if(!wy.aimSide||!Z.aim){let e=Md(wy.yaw-t.h);if(Math.abs(e)>.45)wy.aimSide=e>0?1:-1;else{let e=Py(t,1),n=Py(t,-1);wy.aimSide=e&&(!n||e.d<n.d)?1:n?-1:1}}else{let e=Md(wy.yaw-t.h);Math.abs(e)>.6&&Math.sign(e)!==wy.aimSide&&performance.now()-Z.lastCam<400&&(wy.aimSide=Math.sign(e))}let e=wy.aimSide,n=430-(Math.max(.05,Math.min(.75,wy.pitch))-.05)/.7*300,r=Py(t,e),i=!1;r&&Math.abs(r.lat-n)<200&&(n=r.lat,i=!0),wy.range=n;let a=t.beam/2+2;if(Jf(t,e,n,(n-a)/(n*1.08-a),i),Z.fire){Z.fire=!1;let a=W.ammo,o=0,s=n+4;if(i&&r){let n=r.s||r.tower,i=r.s?r.s.v:0,a=r.s?r.s.h:0,[c,l]=nh(t,n.x,n.z),u=Math.hypot(c,l)/117,d=Math.sin(a)*i,f=Math.cos(a)*i,p=d*Math.sin(t.h)+f*Math.cos(t.h),m=d*Math.cos(t.h)-f*Math.sin(t.h),h=l+(p-t.v)*u,g=c*e+m*e*u;o=-e*Math.atan2(h,Math.max(20,g)),s=Math.hypot(h,g)+4}Ih(t,e,s,a,o)?wy.lastFire=performance.now():G(`⏳ `+(e>0?`Port`:`Starboard`)+` guns reloading…`),wy.aimSide=0,Of.arc.visible=!1}}else Of.arc.visible=!1,wy.aimSide=0}function Ly(){let e=J.player;if(e.mortarCd>0){G(`⏳ Mortar reloading…`);return}let t=null,n=1e9,r=Math.sin(wy.yaw),i=Math.cos(wy.yaw);for(let a of J.nearShips){if(!a.alive||a===e||!Fy(a))continue;let o=a.x-e.x,s=a.z-e.z,c=Math.hypot(o,s);if(c<60||c>950)continue;let l=(o*r+s*i)/c;if(l<.4)continue;let u=c*(1.6-l);u<n&&(n=u,t={x:a.x+Math.sin(a.h)*a.v*3.4,z:a.z+Math.cos(a.h)*a.v*3.4})}for(let a of J.nearPorts)if(a.fac!==`player`)for(let o of a.towers){if(!o.alive||!mp({fac:`player`},{fac:a.fac,aggro:a.aggro||0})&&!(a.aggro>0))continue;let s=o.x-e.x,c=o.z-e.z,l=Math.hypot(s,c);if(l>950||l<60)continue;let u=(s*r+c*i)/l;if(u<.4)continue;let d=l*(1.6-u);d<n&&(n=d,t={x:o.x,z:o.z})}let a=t||{x:e.x+r*600,z:e.z+i*600};Rh(e,a.x,a.z),Of.ring.position.set(a.x,Zu(a.x,a.z)+.6,a.z),Of.ring.visible=!0,setTimeout(()=>Of.ring.visible=!1,3200)}function Ry(){let e=J.player;if(!e.alive)return null;if(W.docked)return{kind:`undock`,icon:`⛵`,label:`SET SAIL`};let t=f1();if(t)return{kind:`board`,icon:`🪝`,label:`BOARD`,s:t};for(let t of U.ports){let n=Math.hypot(t.dock.x-e.x,t.dock.z-e.z);if(!(n>520)){if(t.fac===`cove`)return{kind:`found`,icon:`🏴`,label:`FOUND`,P:t};if(t.fac!==`player`&&t.towers.length&&t.towers.every(e=>!e.alive)&&e.v<16)return{kind:`capture`,icon:`🏳️`,label:`CAPTURE`,P:t};if(n<340&&n_(t))return{kind:`dock`,icon:`⚓`,label:`DOCK`,P:t};if(n<340&&t_(t))return{kind:`shallow`,icon:`⚠️`,label:`TOO DEEP`,P:t}}}return null}function zy(){let e=Ry();if(!e)return;let t=J.player,n;if(e.kind===`undock`)i_(),t.sail=1,yv();else if(e.kind===`dock`)n=r_(e.P),G(n.ok?`⚓ `+n.msg:n.msg,n.ok?`good`:`bad`),n.ok&&vv(e.P.fac===`player`?`port`:`trade`);else if(e.kind===`shallow`)G(`⚓ `+e.P.name+` is too shallow for a `+Xl[t.cls].name+` — she needs a large harbour (size `+Xl[t.cls].minPort+`+)`,`bad`);else if(e.kind===`found`)n=s_(e.P),n.ok?(r_(e.P),vv(`port`)):G(n.msg,`bad`);else if(e.kind===`capture`)n=l_(e.P),n.ok||G(n.msg,`bad`);else if(e.kind===`board`){let n=e.s,r=p1(n),i=n.cls===`victoria`&&rg(`player`)>=Ql.cap,a=a_().length&&W.fleet.length<o_()&&!i;ry(`<h3>🪝 Boarded `+n.name+`!</h3><div class="muted">`+Xl[n.cls].name+` · `+eu[n.fac].short+`</div><p>Seized <b>`+r.gold+` gold</b>`+(r.got.length?` and `+r.got.join(`, `):``)+`.</p><button class="btn g" data-a="m_capture"`+(a?``:` disabled`)+`>🏴 Capture into Fleet</button> <button class="btn" data-a="m_salvage">🔧 Salvage (repair + gold)</button> <button class="btn r" data-a="m_scuttle">🔥 Scuttle</button>`+(a?``:`<div class="muted" style="margin-top:6px">`+(i?`You already command `+Ql.cap+`/`+Ql.cap+` Victorias — the Crown allows no more. Salvage her for repairs and gold, or scuttle her.`:a_().length?`Fleet is full — upgrade your Shipyard.`:`Own a Port to capture ships into a fleet.`)+`</div>`),e=>{if(e===`capture`){let e=m1(n);e.ok||G(e.msg,`bad`)}else e===`salvage`?h1(n):Kh(n,1e6,t,`round`)})}}function By(){G(`💀 Your ship is sinking! The crew will make for the nearest friendly port…`,`bad`),setTimeout(()=>{let e=J.player,t=Ef(e.x,e.z,e=>n_(e)),n=t?t.port:U.portById.saltmere;e.alive=!0,e.sinkT=0,e.hp=e.maxHp*.6,e.sails=.8,e.x=n.dock.x,e.z=n.dock.z,e.v=0,e.sail=0,W.gold=Math.floor(W.gold*.75);for(let e of Yl)W.cargo[e]=0;e.vis&&(e.vis.group.visible=!0),G(`⚓ Washed ashore at `+n.name+` — lost your cargo and a quarter of your gold.`,`bad`)},W.qa?50:4500)}window.__hw={G:W,E:V,W:U,SH:J,O:Gu,CAM:wy,IN:Z,EC:Ug,FX:Of,DEN:C1,SHIPS:Xl,VIC:Ql,vicCount:rg,seedVictorias:sg,fireMortar:Rh,WORLD:Ul,NEAR_SHIP:Wl,NEAR_DETAIL:Gl,SIL_RANGE:Kl,REGIONS:nu,WX:Sy,WXM:Sm,DIP:fg,OF:Pp,TAX:vu,OFFICER_ROLES:mu,speedFor:sh,hitTower:Yh,fireBroadside:Ih,setQuality:ku,hostile:mp,tick(e,t=1/30){let n=0;for(;n<e-1e-6;){let r=Math.min(t,e-n);My(r),n+=r}return Uu(),V.calls},render(){return Uu(),V.calls},setHour(e){Bu(e)},lockTime(e){V.timeLock=e},player:()=>J.player,ctx:()=>Ry(),doContext:zy,doMortar:Ly,openDrawer:vv,closeDrawer:yv,mapView:Ov,mapSelect:kv,UIS:ov,damage:Kh,spawnRaid:dg,heightAt:Ld,islandH:Fd,coastR:Pd,syncTowers:ff,waveHeight:Zu,regionAt:zd,toLocal:nh,spawn(e){return ah(e)},tp(e,t,n){let r=J.player;r.x=e,r.z=t,n!==void 0&&(r.h=n,wy.yaw=n),r.v=0,Ay=0},press(e,t){e===`fire`?t?(Z.aim=!0,Z.aimT=performance.now()):(Z.aim=!1,Z.fire=!0):e===`mortar`?Z.mortar=!0:e===`brace`?Z.brace=!0:e===`ctx`&&(Z.ctx=!0)},aimSide:()=>wy.aimSide,range:()=>wy.range,setClass(e){let t=J.player;t.vis&&(t.vis.group.removeFromParent(),t.vis=null),t.cls=e,t.C=Xl[e],t.info=ip(e),t.len=t.C.len,t.beam=t.C.beam,t.maxHp=t.C.hp*(1+.2*W.up.hull),t.hp=t.maxHp,t.reload=[0,0],t.mortarCd=0,rm(!1),Hp()},updateStreaming:Tf,contextAction:Ry},Ey().catch(e=>{console.error(e),Ty(`ERROR: `+e.message)});