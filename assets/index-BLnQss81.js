(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,ee=1031,te=1033,j=33776,M=33777,ne=33778,N=33779,re=35840,ie=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2300,P=2301,lt=2302,ut=2303,dt=2400,F=2401,ft=2402,I=2500,pt=3200,mt=`srgb`,ht=`srgb-linear`,gt=`linear`,_t=`srgb`,vt=7680,yt=35044,bt=35048,xt=2e3;function St(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ct(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function wt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Tt(){let e=wt(`canvas`);return e.style.display=`block`,e}var Et={};function en(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nn(...e){let t=e.join(` `);t in Et||(Et[t]=!0,L(...e))}function rn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var an={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},on=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cn=1234567,ln=Math.PI/180,un=180/Math.PI;function dn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sn[e&255]+sn[e>>8&255]+sn[e>>16&255]+sn[e>>24&255]+`-`+sn[t&255]+sn[t>>8&255]+`-`+sn[t>>16&15|64]+sn[t>>24&255]+`-`+sn[n&63|128]+sn[n>>8&255]+`-`+sn[n>>16&255]+sn[n>>24&255]+sn[r&255]+sn[r>>8&255]+sn[r>>16&255]+sn[r>>24&255]).toLowerCase()}function fn(e,t,n){return Math.max(t,Math.min(n,e))}function pn(e,t){return(e%t+t)%t}function mn(e,t,n){return(1-n)*e+n*t}function hn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function gn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function _n(e,t){if(t.constructor===Float32Array)return e;let n=gn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function vn(e,t){if(t.constructor===Float32Array)return e;let n=gn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var yn={DEG2RAD:ln,RAD2DEG:un,generateUUID:dn,clamp:fn,euclideanModulo:pn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:mn,damp:function(e,t,n,r){return mn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(pn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(cn=e);let t=cn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ln},radToDeg:function(e){return e*un},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:hn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:vn,denormalize:_n},z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=fn(this.x,e.x,t.x),this.y=fn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=fn(this.x,e,t),this.y=fn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=fn(this.x,e.x,t.x),this.y=fn(this.y,e.y,t.y),this.z=fn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=fn(this.x,e,t),this.y=fn(this.y,e,t),this.z=fn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xn.copy(this).projectOnVector(e),this.sub(xn)}reflect(e){return this.sub(xn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xn=new B,Sn=new bn,Cn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(wn.makeScale(e,t)),this}rotate(e){return nn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(wn.makeRotation(-e)),this}translate(e,t){return nn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(wn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wn=new Cn,Tn=new Cn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),En=new Cn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),er=function(){let e={enabled:!0,workingColorSpace:ht,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=tr(e.r),e.g=tr(e.g),e.b=tr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=nr(e.r),e.g=nr(e.g),e.b=nr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ht]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),e}();function tr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function nr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var rr,ir=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=wt(`canvas`)),rr.width=e.width,rr.height=e.height;let t=rr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=wt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=tr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(tr(t[e]/255)*255):t[e]=tr(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ar=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ar++}),this.uuid=dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(sr(r[t].image)):e.push(sr(r[t]))}else e=sr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function sr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ir.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var cr=0,lr=new B,ur=class e extends on{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=dn(),this.name=``,this.source=new or(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Cn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lr).x}get height(){return this.source.getSize(lr).y}get depth(){return this.source.getSize(lr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ur.DEFAULT_IMAGE=null,ur.DEFAULT_MAPPING=300,ur.DEFAULT_ANISOTROPY=1;var dr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=fn(this.x,e.x,t.x),this.y=fn(this.y,e.y,t.y),this.z=fn(this.z,e.z,t.z),this.w=fn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=fn(this.x,e,t),this.y=fn(this.y,e,t),this.z=fn(this.z,e,t),this.w=fn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fr=class extends on{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dr(0,0,e,t),this.scissorTest=!1,this.viewport=new dr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ur({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new or(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pr=class extends fr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mr=class extends ur{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},hr=class extends ur{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},V=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/gr.setFromMatrixColumn(e,0).length(),i=1/gr.setFromMatrixColumn(e,1).length(),a=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vr,e,yr)}lookAt(e,t,n){let r=this.elements;return Sr.subVectors(e,t),Sr.lengthSq()===0&&(Sr.z=1),Sr.normalize(),br.crossVectors(n,Sr),br.lengthSq()===0&&(Math.abs(n.z)===1?Sr.x+=1e-4:Sr.z+=1e-4,Sr.normalize(),br.crossVectors(n,Sr)),br.normalize(),xr.crossVectors(Sr,br),r[0]=br.x,r[4]=xr.x,r[8]=Sr.x,r[1]=br.y,r[5]=xr.y,r[9]=Sr.y,r[2]=br.z,r[6]=xr.z,r[10]=Sr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*te+c*N,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*te+f*N,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*te+g*N,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*te+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=gr.set(r[0],r[1],r[2]).length(),o=gr.set(r[4],r[5],r[6]).length(),s=gr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),_r.copy(this);let c=1/a,l=1/o,u=1/s;return _r.elements[0]*=c,_r.elements[1]*=c,_r.elements[2]*=c,_r.elements[4]*=l,_r.elements[5]*=l,_r.elements[6]*=l,_r.elements[8]*=u,_r.elements[9]*=u,_r.elements[10]*=u,t.setFromRotationMatrix(_r),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new B,_r=new V,vr=new B(0,0,0),yr=new B(1,1,1),br=new B,xr=new B,Sr=new B,Cr=new V,wr=new bn,Tr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-fn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(fn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wr.setFromEuler(this),this.setFromQuaternion(wr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tr.DEFAULT_ORDER=`XYZ`;var Er=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ei=0,ti=new B,ni=new bn,ri=new V,ii=new B,ai=new B,oi=new B,si=new bn,ci=new B(1,0,0),li=new B(0,1,0),ui=new B(0,0,1),di={type:`added`},fi={type:`removed`},pi={type:`childadded`,child:null},mi={type:`childremoved`,child:null},hi=class e extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ei++}),this.uuid=dn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new Tr,r=new bn,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new V},normalMatrix:{value:new Cn}}),this.matrix=new V,this.matrixWorld=new V,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.multiply(ni),this}rotateOnWorldAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.premultiply(ni),this}rotateX(e){return this.rotateOnAxis(ci,e)}rotateY(e){return this.rotateOnAxis(li,e)}rotateZ(e){return this.rotateOnAxis(ui,e)}translateOnAxis(e,t){return ti.copy(e).applyQuaternion(this.quaternion),this.position.add(ti.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ci,e)}translateY(e){return this.translateOnAxis(li,e)}translateZ(e){return this.translateOnAxis(ui,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ii.copy(e):ii.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ai.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(ai,ii,this.up):ri.lookAt(ii,ai,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),ni.setFromRotationMatrix(ri),this.quaternion.premultiply(ni.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,e,oi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,si,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};hi.DEFAULT_UP=new B(0,1,0),hi.DEFAULT_MATRIX_AUTO_UPDATE=!0,hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=class extends hi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},_i={type:`move`},vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_i)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},bi={h:0,s:0,l:0},xi={h:0,s:0,l:0};function Si(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,er.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=er.workingColorSpace){return this.r=e,this.g=t,this.b=n,er.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=er.workingColorSpace){if(e=pn(e,1),t=fn(t,0,1),n=fn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Si(i,r,e+1/3),this.g=Si(i,r,e),this.b=Si(i,r,e-1/3)}return er.colorSpaceToWorking(this,r),this}setStyle(e,t=mt){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=yi[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return er.workingToColorSpace(Ci.copy(this),e),Math.round(fn(Ci.r*255,0,255))*65536+Math.round(fn(Ci.g*255,0,255))*256+Math.round(fn(Ci.b*255,0,255))}getHexString(e=mt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=er.workingColorSpace){er.workingToColorSpace(Ci.copy(this),t);let n=Ci.r,r=Ci.g,i=Ci.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=er.workingColorSpace){return er.workingToColorSpace(Ci.copy(this),t),e.r=Ci.r,e.g=Ci.g,e.b=Ci.b,e}getStyle(e=mt){er.workingToColorSpace(Ci.copy(this),e);let t=Ci.r,n=Ci.g,r=Ci.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(xi);let n=mn(bi.h,xi.h,t),r=mn(bi.s,xi.s,t),i=mn(bi.l,xi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ci=new H;H.NAMES=yi;var wi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new H(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Ti=class extends hi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tr,this.environmentIntensity=1,this.environmentRotation=new Tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new B,ea=new B,ta=new B,na=new B,ra=new B,ia=new B,aa=new B,oa=new B,sa=new B,ca=new B,la=new dr,ua=new dr,da=new dr,fa=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ei.subVectors(e,t),r.cross(Ei);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ei.subVectors(r,t),ea.subVectors(n,t),ta.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(ea),s=Ei.dot(ta),c=ea.dot(ea),l=ea.dot(ta),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,na)!==null&&na.x>=0&&na.y>=0&&na.x+na.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,na)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,na.x),s.addScaledVector(a,na.y),s.addScaledVector(o,na.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return la.setScalar(0),ua.setScalar(0),da.setScalar(0),la.fromBufferAttribute(e,t),ua.fromBufferAttribute(e,n),da.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(la,i.x),a.addScaledVector(ua,i.y),a.addScaledVector(da,i.z),a}static isFrontFacing(e,t,n,r){return Ei.subVectors(n,t),ea.subVectors(e,t),Ei.cross(ea).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ea.subVectors(this.a,this.b),Ei.cross(ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ra.subVectors(r,n),ia.subVectors(i,n),oa.subVectors(e,n);let s=ra.dot(oa),c=ia.dot(oa);if(s<=0&&c<=0)return t.copy(n);sa.subVectors(e,r);let l=ra.dot(sa),u=ia.dot(sa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ra,a);ca.subVectors(e,i);let f=ra.dot(ca),p=ia.dot(ca);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ia,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return aa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(aa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ra,a).addScaledVector(ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pa=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ha.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ha.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ha.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ha):ha.fromBufferAttribute(r,t),ha.applyMatrix4(e.matrixWorld),this.expandByPoint(ha);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ha),ha.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ca),wa.subVectors(this.max,Ca),_a.subVectors(e.a,Ca),va.subVectors(e.b,Ca),ya.subVectors(e.c,Ca),ba.subVectors(va,_a),xa.subVectors(ya,va),Sa.subVectors(_a,ya);let t=[0,-ba.z,ba.y,0,-xa.z,xa.y,0,-Sa.z,Sa.y,ba.z,0,-ba.x,xa.z,0,-xa.x,Sa.z,0,-Sa.x,-ba.y,ba.x,0,-xa.y,xa.x,0,-Sa.y,Sa.x,0];return!eo(t,_a,va,ya,wa)||(t=[1,0,0,0,1,0,0,0,1],!eo(t,_a,va,ya,wa))?!1:(Ta.crossVectors(ba,xa),t=[Ta.x,Ta.y,Ta.z],eo(t,_a,va,ya,wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ha).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ha).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ma=[new B,new B,new B,new B,new B,new B,new B,new B],ha=new B,ga=new pa,_a=new B,va=new B,ya=new B,ba=new B,xa=new B,Sa=new B,Ca=new B,wa=new B,Ta=new B,Ea=new B;function eo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ea.fromArray(e,a);let o=i.x*Math.abs(Ea.x)+i.y*Math.abs(Ea.y)+i.z*Math.abs(Ea.z),s=t.dot(Ea),c=n.dot(Ea),l=r.dot(Ea);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var to=new B,no=new z,ro=0,io=class extends on{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ro++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:gn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix4(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyNormalMatrix(e),this.setXYZ(t,to.x,to.y,to.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.transformDirection(e),this.setXYZ(t,to.x,to.y,to.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.array):Math.round(e*t)}},ao=class extends io{constructor(e,t,n){super(new Uint16Array(e),t,n)}},oo=class extends io{constructor(e,t,n){super(new Uint32Array(e),t,n)}},U=class extends io{constructor(e,t,n){super(new Float32Array(e),t,n)}},so=new pa,co=new B,lo=new B,uo=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?so.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(co,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(lo)),this.expandByPoint(co.copy(e.center).sub(lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fo=0,po=new V,mo=new hi,ho=new B,go=new pa,_o=new pa,vo=new B,yo=class e extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fo++}),this.uuid=dn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(St(e)?oo:ao)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Cn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return po.makeRotationFromQuaternion(e),this.applyMatrix4(po),this}rotateX(e){return po.makeRotationX(e),this.applyMatrix4(po),this}rotateY(e){return po.makeRotationY(e),this.applyMatrix4(po),this}rotateZ(e){return po.makeRotationZ(e),this.applyMatrix4(po),this}translate(e,t,n){return po.makeTranslation(e,t,n),this.applyMatrix4(po),this}scale(e,t,n){return po.makeScale(e,t,n),this.applyMatrix4(po),this}lookAt(e){return mo.lookAt(e),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new U(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];go.setFromBufferAttribute(n),this.morphTargetsRelative?(vo.addVectors(this.boundingBox.min,go.min),this.boundingBox.expandByPoint(vo),vo.addVectors(this.boundingBox.max,go.max),this.boundingBox.expandByPoint(vo)):(this.boundingBox.expandByPoint(go.min),this.boundingBox.expandByPoint(go.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(go.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(vo.addVectors(go.min,_o.min),go.expandByPoint(vo),vo.addVectors(go.max,_o.max),go.expandByPoint(vo)):(go.expandByPoint(_o.min),go.expandByPoint(_o.max))}go.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)vo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(vo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)vo.fromBufferAttribute(a,t),o&&(ho.fromBufferAttribute(e,t),vo.add(ho)),r=Math.max(r,n.distanceToSquared(vo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new io(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new io(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vo.fromBufferAttribute(e,t),vo.normalize(),e.setXYZ(t,vo.x,vo.y,vo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new io(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},bo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=yt,this.updateRanges=[],this.version=0,this.uuid=dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=dn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var So=new B,Co=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:gn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix4(e),this.setXYZ(t,So.x,So.y,So.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyNormalMatrix(e),this.setXYZ(t,So.x,So.y,So.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.transformDirection(e),this.setXYZ(t,So.x,So.y,So.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){en(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new io(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){en(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.data.array):Math.round(e*t)}},wo=new B,To=new B,Eo=new Cn,es=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wo.subVectors(n,t).cross(To.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Eo.getNormalMatrix(e),r=this.coplanarPoint(wo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ts=0,ns=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ts++}),this.uuid=dn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vt,this.stencilZFail=vt,this.stencilZPass=vt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new es().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},rs=class extends ns{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},is,as=new B,os=new B,ss=new B,cs=new z,ls=new z,us=new V,ds=new B,fs=new B,ps=new B,ms=new z,hs=new z,gs=new z,_s=class extends hi{constructor(e=new rs){if(super(),this.isSprite=!0,this.type=`Sprite`,is===void 0){is=new yo;let e=new bo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);is.setIndex([0,1,2,0,2,3]),is.setAttribute(`position`,new Co(e,3,0,!1)),is.setAttribute(`uv`,new Co(e,2,3,!1))}this.geometry=is,this.material=e,this.center=new z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&R(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),os.setFromMatrixScale(this.matrixWorld),us.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-ss.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;vs(ds.set(-.5,-.5,0),ss,a,os,r,i),vs(fs.set(.5,-.5,0),ss,a,os,r,i),vs(ps.set(.5,.5,0),ss,a,os,r,i),ms.set(0,0),hs.set(1,0),gs.set(1,1);let o=e.ray.intersectTriangle(ds,fs,ps,!1,as);if(o===null&&(vs(fs.set(-.5,.5,0),ss,a,os,r,i),hs.set(0,1),(o=e.ray.intersectTriangle(ds,ps,fs,!1,as))===null))return;let s=e.ray.origin.distanceTo(as);s<e.near||s>e.far||t.push({distance:s,point:as.clone(),uv:fa.getInterpolation(as,ds,fs,ps,ms,hs,gs,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function vs(e,t,n,r,i,a){cs.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ls.copy(cs):(ls.x=a*cs.x-i*cs.y,ls.y=i*cs.x+a*cs.y),e.copy(t),e.x+=ls.x,e.y+=ls.y,e.applyMatrix4(us)}var ys=new B,bs=new B,xs=new B,Ss=new B,Cs=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){bs.copy(e).add(t).multiplyScalar(.5),xs.copy(t).sub(e).normalize(),Ss.copy(this.origin).sub(bs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(xs),o=Ss.dot(this.direction),s=-Ss.dot(xs),c=Ss.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(bs).addScaledVector(xs,d),f}intersectSphere(e,t){if(e.radius<0)return null;ys.subVectors(e.center,this.origin);let n=ys.dot(this.direction),r=ys.dot(ys)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,j;if(y>=b&&y>=x?(w=s,D=u,A=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*j,ce=te-ne*j,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=N*(le*D+ue*A+de*j);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ws=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ts=new V,Es=new Cs,ec=new uo,tc=new B,nc=new B,rc=new B,ic=new B,ac=new B,oc=new B,sc=new B,cc=new B,W=class extends hi{constructor(e=new yo,t=new ws){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){oc.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ac.fromBufferAttribute(s,e),a?oc.addScaledVector(ac,r):oc.addScaledVector(ac.sub(t),r))}t.add(oc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(i),Es.copy(e.ray).recast(e.near),ec.containsPoint(Es.origin)===!1&&(Es.intersectSphere(ec,tc)===null||Es.origin.distanceToSquared(tc)>(e.far-e.near)**2)||(Ts.copy(i).invert(),Es.copy(e.ray).applyMatrix4(Ts),(n.boundingBox===null||Es.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=uc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=uc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=uc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=uc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function lc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;cc.copy(s),cc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(cc);return c<n.near||c>n.far?null:{distance:c,point:cc.clone(),object:e}}function uc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,nc),e.getVertexPosition(c,rc),e.getVertexPosition(l,ic);let u=lc(e,t,n,r,nc,rc,ic,sc);if(u){let e=new B;fa.getBarycoord(sc,nc,rc,ic,e),i&&(u.uv=fa.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=fa.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=fa.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};fa.getNormal(nc,rc,ic,t.normal),u.face=t,u.barycoord=e}return u}var dc=new dr,fc=new dr,pc=new dr,mc=new dr,hc=new V,gc=new B,_c=new uo,vc=new V,yc=new Cs,bc=class extends W{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new V,this.bindMatrixInverse=new V,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,gc),this.boundingBox.expandByPoint(gc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new uo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,gc),this.boundingSphere.expandByPoint(gc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_c.copy(this.boundingSphere),_c.applyMatrix4(r),e.ray.intersectsSphere(_c)!==!1&&(vc.copy(r).invert(),yc.copy(e.ray).applyMatrix4(vc),this.boundingBox===null||yc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,yc))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;fc.fromBufferAttribute(r.attributes.skinIndex,e),pc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(dc.copy(t),t.set(0,0,0,0)):(dc.set(t.x,t.y,t.z,1),t.set(0,0,0)),dc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=pc.getComponent(e);if(r!==0){let i=fc.getComponent(e);hc.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(mc.copy(dc).applyMatrix4(hc),r)}}return t.isVector4&&(t.w=dc.w),t.applyMatrix4(this.bindMatrixInverse)}},xc=class extends hi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Sc=class extends ur{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cc=new V,wc=new V,Tc=class e{constructor(e=[],t=[]){this.uuid=dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new V)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new V;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:wc;Cc.multiplyMatrices(i,t[r]),Cc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Sc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new xc),this.bones.push(i),this.boneInverses.push(new V().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Ec=class extends io{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},el=new V,tl=new V,nl=[],rl=new pa,il=new V,al=new W,ol=new uo,sl=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ec(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,il)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,el),rl.copy(e.boundingBox).applyMatrix4(el),this.boundingBox.union(rl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new uo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,el),ol.copy(e.boundingSphere).applyMatrix4(el),this.boundingSphere.union(ol)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(al.geometry=this.geometry,al.material=this.material,al.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ol.copy(this.boundingSphere),ol.applyMatrix4(n),e.ray.intersectsSphere(ol)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,el),tl.multiplyMatrices(n,el),al.matrixWorld=tl,al.raycast(e,nl);for(let e=0,n=nl.length;e<n;e++){let n=nl[e];n.instanceId=i,n.object=this,t.push(n)}nl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ec(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sc(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cl=new uo,ll=new z(.5,.5),ul=new B,dl=class{constructor(e=new es,t=new es,n=new es,r=new es,i=new es,a=new es){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cl)}intersectsSprite(e){return cl.center.set(0,0,0),cl.radius=.7071067811865476+ll.distanceTo(e.center),cl.applyMatrix4(e.matrixWorld),this.intersectsSphere(cl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ul.x=r.normal.x>0?e.max.x:e.min.x,ul.y=r.normal.y>0?e.max.y:e.min.y,ul.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fl=new V,pl=class e{constructor(){this.coordinateSystem=xt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];fl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new dl),n[e].setFromProjectionMatrix(fl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new dl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ml=class extends ns{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hl=new B,gl=new B,_l=new V,vl=new Cs,yl=new uo,bl=new B,xl=new B,Sl=class extends hi{constructor(e=new yo,t=new ml){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)hl.fromBufferAttribute(t,e-1),gl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=hl.distanceTo(gl);e.setAttribute(`lineDistance`,new U(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(r),yl.radius+=i,e.ray.intersectsSphere(yl)===!1)return;_l.copy(r).invert(),vl.copy(e.ray).applyMatrix4(_l);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Cl(this,e,vl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Cl(this,e,vl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Cl(this,e,vl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Cl(this,e,vl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Cl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(hl.fromBufferAttribute(s,i),gl.fromBufferAttribute(s,a),n.distanceSqToSegment(hl,gl,bl,xl)>r)return;bl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(bl);if(!(c<t.near||c>t.far))return{distance:c,point:xl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var wl=new B,Tl=new B,El=class extends Sl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)wl.fromBufferAttribute(t,e),Tl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+wl.distanceTo(Tl);e.setAttribute(`lineDistance`,new U(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},eu=class extends Sl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},tu=class extends ns{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nu=new V,ru=new Cs,iu=new uo,au=new B,ou=class extends hi{constructor(e=new yo,t=new tu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),iu.copy(n.boundingSphere),iu.applyMatrix4(r),iu.radius+=i,e.ray.intersectsSphere(iu)===!1)return;nu.copy(r).invert(),ru.copy(e.ray).applyMatrix4(nu);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);au.fromBufferAttribute(l,n),su(au,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)au.fromBufferAttribute(l,a),su(au,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function su(e,t,n,r,i,a,o){let s=ru.distanceSqToPoint(e);if(s<n){let n=new B;ru.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var cu=class extends ur{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lu=class extends ur{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},uu=class extends ur{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},du=class extends uu{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fu=class extends ur{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pu=class e extends yo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new U(c,3)),this.setAttribute(`normal`,new U(l,3)),this.setAttribute(`uv`,new U(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},mu=class e extends yo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new B,g=new B;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new U(o,3)),this.setAttribute(`normal`,new U(s,3)),this.setAttribute(`uv`,new U(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},hu=class e extends yo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new U(a,3)),this.setAttribute(`normal`,new U(o,3)),this.setAttribute(`uv`,new U(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gu=class e extends yo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new U(u,3)),this.setAttribute(`normal`,new U(d,3)),this.setAttribute(`uv`,new U(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_u=class e extends gu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vu=class e extends yo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new U(i,3)),this.setAttribute(`normal`,new U(i.slice(),3)),this.setAttribute(`uv`,new U(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},yu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new V;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(fn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(fn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},bu=class extends yu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xu=class extends bu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Su(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Cu=new B,wu=new B,Tu=new Su,Eu=new Su,ed=new Su,td=class extends yu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(wu.subVectors(r[0],r[1]).add(r[0]),c=wu);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Cu.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Cu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Tu.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Eu.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ed.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Tu.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Eu.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ed.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Tu.calc(s),Eu.calc(s),ed.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nd(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function rd(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function id(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var ad=class extends yu{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(id(e,r.x,i.x,a.x,o.x),id(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},od=class extends yu{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(id(e,r.x,i.x,a.x,o.x),id(e,r.y,i.y,a.y,o.y),id(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sd=class extends yu{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cd=class extends yu{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ld=class extends yu{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(rd(e,r.x,i.x,a.x),rd(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ud=class extends yu{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(rd(e,r.x,i.x,a.x),rd(e,r.y,i.y,a.y),rd(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dd=class extends yu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(nd(o,s.x,c.x,l.x,u.x),nd(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},fd=Object.freeze({__proto__:null,ArcCurve:xu,CatmullRomCurve3:td,CubicBezierCurve:ad,CubicBezierCurve3:od,EllipseCurve:bu,LineCurve:sd,LineCurve3:cd,QuadraticBezierCurve:ld,QuadraticBezierCurve3:ud,SplineCurve:dd}),pd=class extends yu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new fd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new fd[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},md=class extends pd{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new sd(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ld(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ad(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new dd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new bu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hd=class extends md{constructor(e){super(e),this.uuid=dn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new md().fromJSON(n))}return this}};function gd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=_d(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=wd(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return yd(a,o,n,s,c,l,0),o}function _d(e,t,n,r,i){let a;if(i===Sf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=yf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=yf(i/r|0,e[i],e[i+1],a);return a&&df(a,a.next)&&(bf(a),a=a.next),a}function vd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(df(n,n.next)||uf(n.prev,n,n.next)===0)){if(bf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function yd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&nf(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?xd(e,r,i,a):bd(e))t.push(c.i,e.i,l.i),bf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Sd(vd(e),t),yd(e,t,n,r,i,a,2)):o===2&&Cd(e,t,n,r,i,a):yd(vd(e),t,n,r,i,a,1);break}}}function bd(e){let t=e.prev,n=e,r=e.next;if(uf(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&cf(i,s,a,c,o,l,m.x,m.y)&&uf(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function xd(e,t,n,r){let i=e.prev,a=e,o=e.next;if(uf(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=af(p,m,t,n,r),v=af(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&cf(s,u,c,d,l,f,y.x,y.y)&&uf(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&cf(s,u,c,d,l,f,b.x,b.y)&&uf(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&cf(s,u,c,d,l,f,y.x,y.y)&&uf(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&cf(s,u,c,d,l,f,b.x,b.y)&&uf(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Sd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!df(r,i)&&ff(r,n,n.next,i)&&gf(r,i)&&gf(i,r)&&(t.push(r.i,n.i,i.i),bf(n),bf(n.next),n=e=i),n=n.next}while(n!==e);return vd(n)}function Cd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&lf(o,e)){let s=vf(o,e);o=vd(o,o.next),s=vd(s,s.next),yd(o,t,n,r,i,a,0),yd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function wd(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=_d(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(of(o))}i.sort(Td);for(let e=0;e<i.length;e++)n=Ed(i[e],n);return n}function Td(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function Ed(e,t){let n=ef(e,t);if(!n)return t;let r=vf(n,e);return vd(r,r.next),vd(n,n.next)}function ef(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(df(e,n))return n;do{if(df(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&sf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);gf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&tf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function tf(e,t){return uf(e.prev,e,t.prev)<0&&uf(t.next,e,e.next)<0}function nf(e,t,n,r){let i=e;do i.z===0&&(i.z=af(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,rf(i)}function rf(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function af(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function of(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function sf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function cf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&sf(e,t,n,r,i,a,o,s)}function lf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!hf(e,t)&&(gf(e,t)&&gf(t,e)&&_f(e,t)&&(uf(e.prev,e,t.prev)||uf(e,t.prev,t))||df(e,t)&&uf(e.prev,e,e.next)>0&&uf(t.prev,t,t.next)>0)}function uf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function df(e,t){return e.x===t.x&&e.y===t.y}function ff(e,t,n,r){let i=mf(uf(e,t,n)),a=mf(uf(e,t,r)),o=mf(uf(n,r,e)),s=mf(uf(n,r,t));return!!(i!==a&&o!==s||i===0&&pf(e,n,t)||a===0&&pf(e,r,t)||o===0&&pf(n,e,r)||s===0&&pf(n,t,r))}function pf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function mf(e){return e>0?1:e<0?-1:0}function hf(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ff(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function gf(e,t){return uf(e.prev,e,e.next)<0?uf(e,t,e.next)>=0&&uf(e,e.prev,t)>=0:uf(e,t,e.prev)<0||uf(e,e.next,t)<0}function _f(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function vf(e,t){let n=xf(e.i,e.x,e.y),r=xf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function yf(e,t,n,r){let i=xf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function bf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function xf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Cf=class{static triangulate(e,t,n=2){return gd(e,t,n)}},wf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Tf(e),Ef(n,e);let a=e.length;t.forEach(Tf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Ef(n,t[e]);let o=Cf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Tf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ef(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ep=class e extends yo{constructor(e=new hd([new z(.5,.5),new z(-.5,.5),new z(-.5,-.5),new z(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new U(r,3)),this.setAttribute(`uv`,new U(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?tp:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new B,b=new B,x=new B}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!wf.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];wf.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||R(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new z(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new z(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let te=[],j,M=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=A(t[e],t[r],t[i]);te.push(j),M=M.concat(j)}let ne;if(p===0)ne=wf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],j[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=wf.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],j[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];oe(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){ce(e),ce(t),ce(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function se(e,t,i,a){ce(e),ce(t),ce(a),ce(t),ce(i),ce(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function ce(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return np(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new fd[i.type]().fromJSON(i)),new e(r,t.options)}},tp={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new z(a,o),new z(s,c),new z(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new z(o,1-c),new z(l,1-d),new z(f,1-m),new z(h,1-_)]:[new z(s,1-c),new z(u,1-d),new z(p,1-m),new z(g,1-_)]}};function np(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var rp=class e extends vu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ip=class e extends yo{constructor(e=[new z(0,-.5),new z(.5,0),new z(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=fn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new B,d=new z,f=new B,p=new B,m=new B,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new U(a,3)),this.setAttribute(`uv`,new U(o,2)),this.setAttribute(`normal`,new U(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ap=class e extends yo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new U(p,3)),this.setAttribute(`normal`,new U(m,3)),this.setAttribute(`uv`,new U(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},op=class e extends yo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new U(s,3)),this.setAttribute(`normal`,new U(c,3)),this.setAttribute(`uv`,new U(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},sp=class e extends yo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new U(p,3)),this.setAttribute(`normal`,new U(m,3)),this.setAttribute(`uv`,new U(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},cp=class e extends yo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new U(c,3)),this.setAttribute(`normal`,new U(l,3)),this.setAttribute(`uv`,new U(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},lp=class e extends yo{constructor(e=new ud(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,s=new B,c=new z,l=new B,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new U(u,3)),this.setAttribute(`normal`,new U(d,3)),this.setAttribute(`uv`,new U(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new fd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function up(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(fp(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(fp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function dp(e){let t={};for(let n=0;n<e.length;n++){let r=up(e[n]);for(let e in r)t[e]=r[e]}return t}function fp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function pp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function mp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:er.workingColorSpace}var hp={clone:up,merge:dp},gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vp=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=up(e.uniforms),this.uniformsGroups=pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new dr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Cn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new V().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yp=class extends vp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},bp=class extends ns{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new H(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xp=class extends bp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new z(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new H(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new H(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new H(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return nn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){nn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Sp=class extends ns{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cp=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wp=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ep(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function em(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function tm(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function nm(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var rm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},im=class extends rm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dt,endingEnd:dt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case F:i=e,o=2*t-n;break;case ft:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case F:a=e,s=2*n-t;break;case ft:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},am=class extends rm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},om=class extends rm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},sm=class extends rm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=um(n,t,g,y,r);i[p]=cm(x,o,_,b,m)}return i}};function cm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function lm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function um(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=cm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=lm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var dm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Tp(t,this.TimeBufferType),this.values=Tp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tp(e.times,Array),values:Tp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ep(e.settings)&&(n.settings={inTangents:Tp(e.settings.inTangents,Array),outTangents:Tp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new om(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new am(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new im(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ct:t=this.InterpolantFactoryMethodDiscrete;break;case P:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth;break;case ut:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ct;case this.InterpolantFactoryMethodLinear:return P;case this.InterpolantFactoryMethodSmooth:return lt;case this.InterpolantFactoryMethodBezier:return ut}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ep(this.settings)&&(fm(this.settings.inTangents,e),fm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ep(this.settings)&&(pm(this.settings.inTangents,e),pm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ct(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ep(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function fm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function pm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}dm.prototype.ValueTypeName=``,dm.prototype.TimeBufferType=Float32Array,dm.prototype.ValueBufferType=Float32Array,dm.prototype.DefaultInterpolation=P;var mm=class extends dm{constructor(e,t,n){super(e,t,n)}};mm.prototype.ValueTypeName=`bool`,mm.prototype.ValueBufferType=Array,mm.prototype.DefaultInterpolation=ct,mm.prototype.InterpolantFactoryMethodLinear=void 0,mm.prototype.InterpolantFactoryMethodSmooth=void 0;var hm=class extends dm{constructor(e,t,n,r){super(e,t,n,r)}};hm.prototype.ValueTypeName=`color`;var gm=class extends dm{constructor(e,t,n,r){super(e,t,n,r)}};gm.prototype.ValueTypeName=`number`;var _m=class extends rm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)bn.slerpFlat(i,0,a,c-o,a,c,s);return i}},vm=class extends dm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new _m(this.times,this.values,this.getValueSize(),e)}};vm.prototype.ValueTypeName=`quaternion`,vm.prototype.InterpolantFactoryMethodSmooth=void 0;var ym=class extends dm{constructor(e,t,n){super(e,t,n)}};ym.prototype.ValueTypeName=`string`,ym.prototype.ValueBufferType=Array,ym.prototype.DefaultInterpolation=ct,ym.prototype.InterpolantFactoryMethodLinear=void 0,ym.prototype.InterpolantFactoryMethodSmooth=void 0;var bm=class extends dm{constructor(e,t,n,r){super(e,t,n,r)}};bm.prototype.ValueTypeName=`vector`;var xm=class{constructor(e=``,t=-1,n=[],r=I){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=dn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Cm(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(dm.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=em(o);o=tm(o,1,c),s=tm(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new gm(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Sm(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return gm;case`vector`:case`vector2`:case`vector3`:case`vector4`:return bm;case`color`:return hm;case`quaternion`:return vm;case`bool`:case`boolean`:return mm;case`string`:return ym}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function Cm(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=Sm(e.type),n;if(e.times===void 0){let t=[],n=[];nm(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Ep(e.settings)&&(n.settings={inTangents:Tp(e.settings.inTangents,Float32Array),outTangents:Tp(e.settings.outTangents,Float32Array)}),n}var wm={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Tm(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Tm(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Tm(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Em=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},eh=class{constructor(e){this.manager=e===void 0?Em:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};eh.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var th={},nh=class extends Error{constructor(e,t){super(e),this.response=t}},rh=class extends eh{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=wm.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(th[e]!==void 0){th[e].push({onLoad:t,onProgress:n,onError:r});return}th[e]=[],th[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&L(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=th[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new nh(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{wm.add(`file:${e}`,t);let n=th[e];delete th[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=th[e];if(n===void 0)throw this.manager.itemError(e),t;delete th[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ih=new WeakMap,ah=class extends eh{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=wm.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=ih.get(a);e===void 0&&(e=[],ih.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=wt(`img`);function s(){l(),t&&t(this);let n=ih.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}ih.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),wm.remove(`image:${e}`);let n=ih.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}ih.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wm.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},oh=class extends eh{constructor(e){super(e)}load(e,t,n,r){let i=new ur,a=new ah(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},sh=class extends hi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ch=class extends sh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lh=new V,uh=new B,dh=new B,fh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new V,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dl,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new dr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;uh.setFromMatrixPosition(e.matrixWorld),t.position.copy(uh),dh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){lh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(lh,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ph=new B,mh=new bn,hh=new B,gh=class extends hi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new V,this.projectionMatrix=new V,this.projectionMatrixInverse=new V,this.coordinateSystem=xt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ph,mh,hh),hh.x===1&&hh.y===1&&hh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ph,mh,hh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ph,mh,hh),hh.x===1&&hh.y===1&&hh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ph,mh,hh.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_h=new B,vh=new z,yh=new z,bh=class extends gh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=un*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ln*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return un*2*Math.atan(Math.tan(ln*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_h.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_h.x,_h.y).multiplyScalar(-e/_h.z),_h.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_h.x,_h.y).multiplyScalar(-e/_h.z)}getViewSize(e,t){return this.getViewBounds(e,vh,yh),t.subVectors(yh,vh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ln*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xh=class extends fh{constructor(){super(new bh(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=un*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Sh=class extends sh{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.target=new hi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new xh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ch=class extends fh{constructor(){super(new bh(90,1,.5,500)),this.isPointLightShadow=!0}},wh=class extends sh{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ch}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Th=class extends gh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eh=class extends fh{constructor(){super(new Th(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eg=class extends sh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.target=new hi,this.shadow=new Eh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},tg=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ng=new WeakMap,rg=class extends eh{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&L(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&L(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=wm.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{ng.has(a)===!0?(r&&r(ng.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return wm.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),ng.set(s,t),wm.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});wm.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ig=-90,ag=1,og=class extends hi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bh(ig,ag,e,t);r.layers=this.layers,this.add(r);let i=new bh(ig,ag,e,t);i.layers=this.layers,this.add(i);let a=new bh(ig,ag,e,t);a.layers=this.layers,this.add(a);let o=new bh(ig,ag,e,t);o.layers=this.layers,this.add(o);let s=new bh(ig,ag,e,t);s.layers=this.layers,this.add(s);let c=new bh(ig,ag,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sg=class extends bh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},cg=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=lg.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function lg(){this._document.hidden===!1&&this.reset()}var ug=RegExp(`[\\[\\]\\.:\\/]`,`g`),dg=`[^\\[\\]\\.:\\/]`,fg=`((?:WC+[\\/:])*)`.replace(`WC`,dg),pg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,dg),mg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,dg),hg=RegExp(`^`+fg+`([^\\[\\]:\\/]+)?`+pg+mg+`$`),gg=[`material`,`materials`,`bones`,`map`],_g=class{constructor(e,t,n){let r=n||vg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ug,``)}static parseTrackName(e){let t=hg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);gg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vg.Composite=_g,vg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},vg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},vg.prototype.GetterByBindingType=[vg.prototype._getValue_direct,vg.prototype._getValue_array,vg.prototype._getValue_arrayElement,vg.prototype._getValue_toArray],vg.prototype.SetterByBindingTypeAndVersioning=[[vg.prototype._setValue_direct,vg.prototype._setValue_direct_setNeedsUpdate,vg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vg.prototype._setValue_array,vg.prototype._setValue_array_setNeedsUpdate,vg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vg.prototype._setValue_arrayElement,vg.prototype._setValue_arrayElement_setNeedsUpdate,vg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vg.prototype._setValue_fromArray,vg.prototype._setValue_fromArray_setNeedsUpdate,vg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function yg(e,t,n,r){let i=bg(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case ee:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case oe:return Math.max(e,16)*Math.max(t,8)/4;case re:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function bg(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function xg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Sg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Cg={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},G={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Cn},alphaMap:{value:null},alphaMapTransform:{value:new Cn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Cn}},envmap:{envMap:{value:null},envMapRotation:{value:new Cn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Cn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Cn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Cn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Cn},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Cn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Cn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Cn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Cn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Cn},alphaTest:{value:0},uvTransform:{value:new Cn}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Cn},alphaMap:{value:null},alphaMapTransform:{value:new Cn},alphaTest:{value:0}}},wg={basic:{uniforms:dp([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:Cg.meshbasic_vert,fragmentShader:Cg.meshbasic_frag},lambert:{uniforms:dp([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:Cg.meshlambert_vert,fragmentShader:Cg.meshlambert_frag},phong:{uniforms:dp([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Cg.meshphong_vert,fragmentShader:Cg.meshphong_frag},standard:{uniforms:dp([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Cg.meshphysical_vert,fragmentShader:Cg.meshphysical_frag},toon:{uniforms:dp([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new H(0)}}]),vertexShader:Cg.meshtoon_vert,fragmentShader:Cg.meshtoon_frag},matcap:{uniforms:dp([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:Cg.meshmatcap_vert,fragmentShader:Cg.meshmatcap_frag},points:{uniforms:dp([G.points,G.fog]),vertexShader:Cg.points_vert,fragmentShader:Cg.points_frag},dashed:{uniforms:dp([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Cg.linedashed_vert,fragmentShader:Cg.linedashed_frag},depth:{uniforms:dp([G.common,G.displacementmap]),vertexShader:Cg.depth_vert,fragmentShader:Cg.depth_frag},normal:{uniforms:dp([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:Cg.meshnormal_vert,fragmentShader:Cg.meshnormal_frag},sprite:{uniforms:dp([G.sprite,G.fog]),vertexShader:Cg.sprite_vert,fragmentShader:Cg.sprite_frag},background:{uniforms:{uvTransform:{value:new Cn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Cg.background_vert,fragmentShader:Cg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Cn}},vertexShader:Cg.backgroundCube_vert,fragmentShader:Cg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Cg.cube_vert,fragmentShader:Cg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Cg.equirect_vert,fragmentShader:Cg.equirect_frag},distance:{uniforms:dp([G.common,G.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Cg.distance_vert,fragmentShader:Cg.distance_frag},shadow:{uniforms:dp([G.lights,G.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:Cg.shadow_vert,fragmentShader:Cg.shadow_frag}};wg.physical={uniforms:dp([wg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Cn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Cn},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Cn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Cn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Cn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Cn},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Cn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Cn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Cn},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Cn},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Cn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Cn},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Cn}}]),vertexShader:Cg.meshphysical_vert,fragmentShader:Cg.meshphysical_frag};var Tg={r:0,b:0,g:0},Eg=new V,e_=new Cn;e_.set(-1,0,0,0,1,0,0,0,1);function t_(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(Tg,mp(e)),n.buffers.color.setClear(Tg.r,Tg.g,Tg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new W(new pu(1,1,1),new vp({name:`BackgroundCubeMaterial`,uniforms:up(wg.backgroundCube.uniforms),vertexShader:wg.backgroundCube.vertexShader,fragmentShader:wg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(e_),l.material.toneMapped=er.getTransfer(i.colorSpace)!==_t,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new ap(2,2),new vp({name:`BackgroundMaterial`,uniforms:up(wg.background.uniforms),vertexShader:wg.background.vertexShader,fragmentShader:wg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=er.getTransfer(i.colorSpace)!==_t,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function n_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function r_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function i_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function a_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new es,s=new Cn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var o_=class extends pr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new cu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pu(5,5,5),i=new vp({name:`CubemapFromEquirect`,uniforms:up(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new og(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},s_=256,c_=3,l_=20,u_=256,d_=16,f_=3,p_=new B,m_=new H,h_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new og(1,10,null),this._boxMesh=new W(new pu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=p_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(m_));let h=new og(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(s_,hn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?s_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=g_(e,!1,!1),n=Math.log2(e)-c_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=g_(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=S_()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=x_()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=v_(),this._integrationMaterial=y_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/d_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-f_)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(u_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=b_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function g_(e,t,n){return new o_(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:ht,depthBuffer:n})}function __(e,t,n){return new vp({name:e,uniforms:t,vertexShader:Cg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function v_(){return __(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${u_}u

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
	`)}function y_(){return __(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:d_}},`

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
	`)}function b_(){return __(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l_}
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
	`)}function x_(){return __(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function S_(){return __(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function C_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new o_(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new h_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new h_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function w_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function T_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?oo:ao)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function E_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function e1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function t1(e,t,n){let r=new WeakMap,i=new dr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new mr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new z(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function n1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var r1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function i1(e,t,n,r,i,a){let o=new pr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new yo;u.setAttribute(`position`,new U([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new U([0,2,0,0,2,0],2));let d=new yp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new W(u,d),p=new Th(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new pr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new pr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new uu(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},er.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=r1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var a1=new ur,o1=new uu(1,1),s1=new du(1),c1=new mr,l1=new hr,u1=new cu,d1=[],f1=[],p1=new Float32Array(16),m1=new Float32Array(9),h1=new Float32Array(4);function g1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=d1[i];if(a===void 0&&(a=new Float32Array(i),d1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function v1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function y1(e,t){let n=f1[t];n===void 0&&(n=new Int32Array(t),f1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function b1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function x1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_1(n,t))return;e.uniform2fv(this.addr,t),v1(n,t)}}function S1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_1(n,t))return;e.uniform3fv(this.addr,t),v1(n,t)}}function C1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_1(n,t))return;e.uniform4fv(this.addr,t),v1(n,t)}}function w1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),v1(n,t)}else{if(_1(n,r))return;h1.set(r),e.uniformMatrix2fv(this.addr,!1,h1),v1(n,r)}}function T1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),v1(n,t)}else{if(_1(n,r))return;m1.set(r),e.uniformMatrix3fv(this.addr,!1,m1),v1(n,r)}}function E1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),v1(n,t)}else{if(_1(n,r))return;p1.set(r),e.uniformMatrix4fv(this.addr,!1,p1),v1(n,r)}}function e0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function t0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_1(n,t))return;e.uniform2iv(this.addr,t),v1(n,t)}}function n0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_1(n,t))return;e.uniform3iv(this.addr,t),v1(n,t)}}function r0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_1(n,t))return;e.uniform4iv(this.addr,t),v1(n,t)}}function i0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function a0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_1(n,t))return;e.uniform2uiv(this.addr,t),v1(n,t)}}function o0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_1(n,t))return;e.uniform3uiv(this.addr,t),v1(n,t)}}function s0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_1(n,t))return;e.uniform4uiv(this.addr,t),v1(n,t)}}function c0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function l0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?c0(o1):a1,n.setTexture2D(t||a,i)}function u0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||l1,i)}function d0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?c0(s1):u1,n.setTextureCube(t||a,i)}function f0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||c1,i)}function p0(e){switch(e){case 5126:return b1;case 35664:return x1;case 35665:return S1;case 35666:return C1;case 35674:return w1;case 35675:return T1;case 35676:return E1;case 5124:case 35670:return e0;case 35667:case 35671:return t0;case 35668:case 35672:return n0;case 35669:case 35673:return r0;case 5125:return i0;case 36294:return a0;case 36295:return o0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return f0}}function m0(e,t){e.uniform1fv(this.addr,t)}function h0(e,t){let n=g1(t,this.size,2);e.uniform2fv(this.addr,n)}function g0(e,t){let n=g1(t,this.size,3);e.uniform3fv(this.addr,n)}function _0(e,t){let n=g1(t,this.size,4);e.uniform4fv(this.addr,n)}function v0(e,t){let n=g1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function y0(e,t){let n=g1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function b0(e,t){let n=g1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function x0(e,t){e.uniform1iv(this.addr,t)}function S0(e,t){e.uniform2iv(this.addr,t)}function C0(e,t){e.uniform3iv(this.addr,t)}function w0(e,t){e.uniform4iv(this.addr,t)}function T0(e,t){e.uniform1uiv(this.addr,t)}function E0(e,t){e.uniform2uiv(this.addr,t)}function ev(e,t){e.uniform3uiv(this.addr,t)}function tv(e,t){e.uniform4uiv(this.addr,t)}function nv(e,t,n){let r=this.cache,i=t.length,a=y1(n,i),o;_1(r,a)||(e.uniform1iv(this.addr,a),v1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?c0(o1):a1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function rv(e,t,n){let r=this.cache,i=t.length,a=y1(n,i);_1(r,a)||(e.uniform1iv(this.addr,a),v1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||l1,a[e])}function iv(e,t,n){let r=this.cache,i=t.length,a=y1(n,i),o;_1(r,a)||(e.uniform1iv(this.addr,a),v1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?c0(s1):u1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function av(e,t,n){let r=this.cache,i=t.length,a=y1(n,i);_1(r,a)||(e.uniform1iv(this.addr,a),v1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||c1,a[e])}function ov(e){switch(e){case 5126:return m0;case 35664:return h0;case 35665:return g0;case 35666:return _0;case 35674:return v0;case 35675:return y0;case 35676:return b0;case 5124:case 35670:return x0;case 35667:case 35671:return S0;case 35668:case 35672:return C0;case 35669:case 35673:return w0;case 5125:return T0;case 36294:return E0;case 36295:return ev;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return av}}var sv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=p0(t.type)}},cv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ov(t.type)}},lv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},uv=/(\w+)(\])?(\[|\.)?/g;function dv(e,t){e.seq.push(t),e.map[t.id]=t}function fv(e,t,n){let r=e.name,i=r.length;for(uv.lastIndex=0;;){let a=uv.exec(r),o=uv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){dv(n,l===void 0?new sv(s,e,t):new cv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new lv(s),dv(n,e)),n=e}}}var pv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);fv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function mv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var hv=37297,gv=0;function _v(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var vv=new Cn;function yv(e){er._getMatrix(vv,er.workingColorSpace,e);let t=`mat3( ${vv.elements.map(e=>e.toFixed(4))} )`;switch(er.getTransfer(e)){case gt:return[t,`LinearTransferOETF`];case _t:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function bv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+_v(e.getShaderSource(t),r)}return i}var xv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Sv=new B;function Cv(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function wv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Tv(e){return e!==``}function Ev(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ey(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function ny(e){return e.replace(ty,ry)}function ry(e,t){let n=Cg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ny(n)}var iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ay(e){return e.replace(iy,oy)}function oy(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function sy(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var cy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ly={302:`ENVMAP_MODE_REFRACTION`},uy={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function dy(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return cy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ly[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:uy[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Tv).join(`
`),p=Cv(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Tv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Tv).join(`
`)).length>0&&(g+=`
`)):(h=[sy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Tv).join(`
`),g=[sy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Cg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=xv[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Cg.colorspace_pars_fragment,function(e,t){let n=yv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(er.getLuminanceCoefficients(Sv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Sv.x.toFixed(4)}, ${Sv.y.toFixed(4)}, ${Sv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Tv).join(`
`)),o=ny(o),o=Ev(o,n),o=ey(o,n),s=ny(s),s=Ev(s,n),s=ey(s,n),o=ay(o),s=ay(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=mv(i,i.VERTEX_SHADER,v),x=mv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=bv(i,b,`vertex`),n=bv(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new pv(i,m),w=wv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,hv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var fy=0,py=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new my(e),t.set(e,n)),n}},my=class{constructor(e){this.id=fy++,this.code=e,this.usedTimes=0}};function hy(e,t,n,r,i,a){let o=new Er,s=new py,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=wg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,P=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,dt=!!i.extensions,F=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(F=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,I={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:er.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:P,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:P&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||P),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:F,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&er.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&er.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return I.vertexUv1s=c.has(1),I.vertexUv2s=c.has(2),I.vertexUv3s=c.has(3),c.clear(),I},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=wg[t];n=hp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new dy(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function gy(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function _y(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function yy(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||_y),r.length>1&&r.sort(t||vy),i.length>1&&i.sort(t||vy)}}}function by(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new yy,e.set(t,[i])):n>=r.length?(i=new yy,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function xy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new H};break;case`SpotLight`:n={position:new B,direction:new B,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function Sy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Cy=0;function wy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ty(e){let t=new xy,n=Sy(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new V,o=new V;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(wy);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Cy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function Ey(e){let t=new Ty(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function e2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ey(e),t.set(n,[a])):r>=i.length?(a=new Ey(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var t2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n2=`uniform sampler2D shadow_pass;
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
}`,r2=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],i2=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],a2=new V,o2=new B,s2=new B;function c2(e,t,n){let r=new dl,a=new z,o=new z,c=new dr,l=new Cp,u=new wp,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new vp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:t2,fragmentShader:n2}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new yo;y.setAttribute(`position`,new io(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new W(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new pr(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new uu(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new o_(a.x),p.map.depthTexture=new du(a.x,h)):(p.map=new pr(a.x,a.y),p.map.depthTexture=new uu(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),o2.setFromMatrixPosition(d.matrixWorld),e.position.copy(o2),s2.copy(e.position),s2.add(r2[t]),e.up.copy(i2[t]),e.lookAt(s2),e.updateMatrixWorld(),n.makeTranslation(-o2.x,-o2.y,-o2.z),a2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(a2,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new pr(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function l2(e,t){let n=new function(){let t=!1,n=new dr,r=null,i=new dr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=an[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),A=ee>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new dr().fromArray(ne),ie=new dr().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+k-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function u2(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new z,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):wt(`canvas`)}function O(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&((s=u.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?gt:er.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function le(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ae(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let ue=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function pe(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?Se(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let me={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},he={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,me[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,me[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,me[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,he[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,he[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,ge[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),ne(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=de(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=ye(r.start,n.width,4),c=ye(t.start,n.width,4);r.start<=i+1&&s===c&&ye(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function xe(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ve(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=er.getPrimaries(er.workingColorSpace),r=n.colorSpace===``?null:er.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=O(n.image,!1,p.maxTextureSize);t=rt(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=te(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);_e(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=M(n,t);if(n.isDepthTexture)u=j(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&be(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=yg(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=yg(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=it(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=it(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Se(t,n,r){if(n.image.length!==6)return;let i=ve(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=er.getPrimaries(er.workingColorSpace),s=n.colorSpace===``?null:er.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=rt(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=te(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=M(n,h),C;if(_e(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=j(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=it(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Ce(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=te(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),nt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,tt(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;nt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=te(a.internalFormat,o,s,a.normalized,a.colorSpace);nt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?pe(n.depthTexture,0):fe(n.depthTexture,0);let s=a.__webglTexture,c=tt(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)nt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)nt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Te(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(n.__webglFramebuffer[0],t,0):Te(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),we(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),we(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let et=[];function tt(e){return Math.min(p.maxSamples,e.samples)}function nt(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(er.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ue;return e>=p.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?xe(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?xe(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=pe,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&Ce(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Ee(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,ie),ne(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&nt(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=te(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=tt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),we(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),_e(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)Ce(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else Ce(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),_e(s,i),Ce(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),_e(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)Ce(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else Ce(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&Ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(nt(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(et.length=0,et.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&et.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,et))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function d2(e,t){return{convert:function(n,r=``){let i,a=er.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var f2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p2=`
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

}`,m2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vp({vertexShader:f2,fragmentShader:p2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new ap(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},h2=class extends on{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new m2,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new z,k=null,A=null,ee=new bh;ee.viewport=new dr;let te=new bh;te.viewport=new dr;let j=[ee,te],M=new sg,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new vi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new vi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new vi,C[e]=t),t.getHandSpace()};function re(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new pr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new uu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new pr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=ee.near=t,M.far=te.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=un*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new xg;le.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new bh,o.layers.enable(n),o.viewport=new dr,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new fu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},g2=new V,_2=new Cn;_2.set(-1,0,0,0,1,0,0,0,1);function v2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(g2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,mp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function y2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var b2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),x2=null;function S2(){return x2===null&&(x2=new Sc(b2,16,16,A,_),x2.name=`DFG_LUT`,x2.minFilter=s,x2.magFilter=s,x2.wrapS=n,x2.wrapT=n,x2.generateMipmaps=!1,x2.needsUpdate=!0),x2}var C2=class{constructor(e={}){let{canvas:t=Tt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([te,ee,k]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,A=null,j=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=mt;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new dr,me=new dr,he=null,ge=new H(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new dr(0,0,ve,ye),we=new dr(0,0,ve,ye),Te=!1,Ee=new dl,et=new pl,tt=!1,nt=!1,rt=new V,it=new B,at=new dr,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let P=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,F,ft,I,pt,ht,gt,_t,vt,yt,bt,St,Ct,wt,Et,tn,nn,an,on,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),P===null){let t=`webgl2`;if((P=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),R(`WebGLRenderer: `+e.message),e}function un(){ut=new w_(P),ut.init(),sn=new d2(P,ut),dt=new i_(P,ut,e,sn),F=new l2(P,ut),dt.reversedDepthBuffer&&m&&F.buffers.depth.setReversed(!0),ae=P.createFramebuffer(),oe=P.createFramebuffer(),se=P.createFramebuffer(),ft=new e1(P),I=new gy,pt=new u2(P,ut,F,I,dt,sn,ft),ht=new C_(N),gt=new Sg(P),cn=new n_(P,gt),_t=new T_(P,gt,ft,cn),vt=new n1(P,_t,gt,cn,ft),nn=new t1(P,dt,pt),wt=new a_(I),yt=new hy(N,ht,ut,dt,cn,wt),bt=new v2(N,I),St=new by,Ct=new e2(ut),tn=new t_(N,ht,F,vt,x,s),Et=new c2(N,vt,dt),ln=new y2(P,ft,dt,F),an=new r_(P,ut,ft),on=new E_(P,ut,ft),ft.programs=yt.programs,N.capabilities=dt,N.extensions=ut,N.properties=I,N.renderLists=St,N.shadowMap=Et,N.state=F,N.info=ft}S!==1009&&(ne=new i1(S,t.width,t.height,o,r,i));let dn=new h2(N,P);this.xr=dn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){dn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(tn.getClearColor())},this.setClearColor=function(){tn.setClearColor(...arguments)},this.getClearAlpha=function(){return tn.getClearAlpha()},this.setClearAlpha=function(){tn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=C.has(t)}if(e){let e=ue.texture.type,t=w.has(e),n=tn.getClearColor(),r=tn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),tn.dispose(),St.dispose(),Ct.dispose(),pt.dispose(),I.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),cn.dispose(),ln.dispose(),yt.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,vn),dn.removeEventListener(`sessionend`,yn),z.stop()};function fn(e){e.preventDefault(),en(`WebGLRenderer: Context Lost.`),re=!0}function pn(){en(`WebGLRenderer: Context Restored.`),re=!1;let e=ft.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;un(),ft.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function mn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial&&yt.releaseShaderCache(e))})(e),I.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ir(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;cn.setup(i,r,s,n,c);let h,g=an;if(c!==null&&(h=gt.get(c),(g=on).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ct()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ct()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gn(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),tt===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),A=Ct.get(n),A.init(t),M.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ie!==null&&ie.updateLights(A.state.lightsArray),nt=this.localClippingEnabled,(tt=wt.init(this.clippingPlanes,nt))===!0&&wt.setGlobalState(this.clippingPlanes,t),ie!==null&&Et.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),A=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function vn(){z.stop()}function yn(){z.start()}let z=new xg;z.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&z.setContext(self),this.setAnimationLoop=function(e){_n=e,dn.setAnimationLoop(e),e===null?z.stop():z.start()},dn.addEventListener(`sessionstart`,vn),dn.addEventListener(`sessionend`,yn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=ne!==null&&(ue===null||n)&&ne.begin(N,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ue),A=Ct.get(e,M.length),A.init(t),A.state.textureUnits=pt.getTextureUnits(),M.push(A),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,xt,t.reversedDepth),nt=this.localClippingEnabled,tt=wt.init(this.clippingPlanes,nt),O=St.get(e,j.length),O.init(),j.push(O),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,N.sortObjects)}bn(e,t,0,N.sortObjects),O.finish(),ie!==null&&ie.updateLights(A.state.lightsArray),N.sortObjects===!0&&O.sort(xe,Se),(st=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&tn.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&wt.beginShadows();let i=A.state.shadowsArray;if(Et.render(i,e,t),tt===!0&&wt.endShadows(),(r&&ne.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);st&&tn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(O,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),st&&tn.render(e),xn(O,e,t)}ue!==null&&le===0&&(pt.updateMultisampleRenderTarget(ue),pt.updateRenderTargetMipmap(ue)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),cn.resetDefaultState(),de=-1,fe=null,M.pop(),M.length>0?(A=M[M.length-1],pt.setTextureUnits(A.state.textureUnits),tt===!0&&wt.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,j.pop(),O=j.length>0?j[j.length-1]:null,ie!==null&&ie.renderEnd()};function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=vt.update(e),a=e.material;a.visible&&O.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,at.z,s,t)}}else a.visible&&O.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),tt===!0&&wt.setGlobalState(N.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new pr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:er.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ge),(_e=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),st&&tn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),tt===!0&&wt.setGlobalState(N.clippingPlanes,r),Cn(e,n,r),pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=ot);let r=I.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=yt.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tn(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=pv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e,t,n,r,i){t.isScene!==!0&&(t=ot),pt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:er.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),y=A.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;wt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Tn(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?tr(r,t,i,s,h):En(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(F.useProgram(S.program)&&(T=w=C=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,pt),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,pt),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,pt),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,pt)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,pt))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,pt),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,pt),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,pt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&nn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=S2()),w){if(E.setValue(P,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&ar(O,T),a&&r.fog===!0&&bt.refreshFogUniforms(O,a),bt.refreshMaterialUniforms(O,r,be,ye,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}pv.upload(P,nr(v),O,pt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(pv.upload(P,nr(v),O,pt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,S),ln.bind(n,S)}}return S}function ar(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)pt.setupRenderTarget(e);else if(o.__hasExternalTextures)pt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);pt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&pt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).floor(),me.copy(we).multiplyScalar(be).floor(),he=Te;if(n!==0&&(r=ae),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function or(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=or(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{let e=ue===null?null:I.get(ue).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=or(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,sn.convert(l),sn.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=ue===null?null:I.get(ue).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await rn(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;pt.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(pt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(pt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(pt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,oe),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&pt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?pt.setTextureCube(e,0):e.isData3DTexture?pt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?pt.setTexture2DArray(e,0):pt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,F.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=er._getDrawingBufferColorSpace(e),t.unpackColorSpace=er._getUnpackColorSpace()}},w2=`flyfishing.lang`,T2=function(){try{let e=new URLSearchParams(globalThis.location?.search||``).get(`lang`);if(e===`zh`||e===`en`)return e;let t=globalThis.localStorage?.getItem(w2);if(t===`zh`||t===`en`)return t}catch{}let e=globalThis.navigator;return globalThis.document?/^zh/i.test(e?.language||``)||(e?.languages||[]).some(e=>/^zh/i.test(e))?`zh`:`en`:`zh`}(),E2=T2===`en`,K=(e,t)=>E2?t:e,e4=e=>e?E2&&e.en?e.en:e.name:``,t4={zh:`飞钓模拟器`,en:`Fly Fishing Simulator`},n4=()=>E2?t4.en:t4.zh;function r4(e){try{localStorage.setItem(w2,e)}catch{}let t=new URL(location.href);t.searchParams.delete(`lang`),location.replace(t.toString())}function i4(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263);return n=Math.imul(n^n>>>13,0x4bf19f61),((n^=n>>>16)>>>0)/0xffffffff}function a4(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x55dec49b);return r=Math.imul(r^r>>>13,0x4bf19f61),((r^=r>>>16)>>>0)/0xffffffff}function o4(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=i4(n,r),l=i4(n+1,r),u=i4(n,r+1),d=i4(n+1,r+1);return(c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s)*2-1}function s4(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,c=n-a,l=o*o*(3-2*o),u=s*s*(3-2*s),d=c*c*(3-2*c),f=(e,t,n)=>e+(t-e)*n,p=f(a4(r,i,a),a4(r+1,i,a),l),m=f(a4(r,i+1,a),a4(r+1,i+1,a),l),h=f(a4(r,i,a+1),a4(r+1,i,a+1),l),g=f(a4(r,i+1,a+1),a4(r+1,i+1,a+1),l);return f(f(p,m,u),f(h,g,u),d)*2-1}function c4(e,t,n=4){let r=0,i=.5,a=1,o=0;for(let s=0;s<n;s++)r+=i*o4(e*a+s*17.13,t*a-s*9.71),o+=i,i*=.5,a*=2.03;return r/o}function l4(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e^=e+Math.imul(e^e>>>7,61|e))^e>>>14)>>>0)/4294967296}}var q=(e,t,n)=>e<t?t:e>n?n:e,u4=(e,t,n)=>e+(t-e)*n,J=(e,t,n)=>{let r=q((n-e)/(t-e),0,1);return r*r*(3-2*r)};function Y(e,t){return Math.sqrt(e*e+t*t)}function d4(e,t,n){return Math.sqrt(e*e+t*t+n*n)}var f4=9.81;function p4(e,t){if(t<=e[0][0])return e[0][1];for(let n=0;n<e.length-1;n++){let[r,i]=e[n],[a,o]=e[n+1];if(t<=a){let e=(t-r)/(a-r),n=(1-Math.cos(Math.PI*e))/2;return i+(o-i)*n}}return e[e.length-1][1]}var m4=[[-130,.8],[-78,.95],[-54,.55],[-37,.36],[-25,.55],[-10,1.2],[5,1.4],[20,1.85],[34,2.5],[48,1.8],[62,.6],[76,.36],[94,.6],[140,.9]],h4=[[-130,.15],[-60,.2],[-37,0],[-15,-.42],[5,-.5],[30,-.38],[56,-.1],[76,.1],[140,.2]],g4=[{x:-7,n:-.22,r:.85,h:1.75},{x:6.5,n:.02,r:.55,h:.75},{x:-15,n:.22,r:.5,h:.42},{x:2.5,n:-.76,r:1.1,h:2.1},{x:16,n:-.45,r:.7,h:1},{x:-31,n:-.1,r:.5,h:.62},{x:-37.5,n:-.45,r:.6,h:.55},{x:-27,n:-.6,r:.45,h:.52},{x:-40,n:.32,r:.4,h:.42},{x:28,n:-.6,r:1.3,h:1.35},{x:-12,n:-.72,r:.8,h:1.25},{x:11,n:.38,r:.45,h:.35},{x:41,n:.1,r:.95,h:2.7},{x:-21,n:-.25,r:.55,h:.7}],_4=class{constructor(e={}){this.id=e.id||`stream`,this.spawn=e.spawn||{x:0,z:0,yaw:.35},this.wade=e.wade||{x0:-60,x1:70,z0:-40,z1:25},this.mapLabel=e.mapLabel||K(`↓ 下游 →`,`↓ downstream →`),[this.X0,this.X1,this.Z0,this.Z1]=e.box||[-100,110,-45,35],this.cell=e.cell||.5,this.nx=Math.round((this.X1-this.X0)/this.cell)+1,this.nz=Math.round((this.Z1-this.Z0)/this.cell)+1,this.depthCtrl=e.depth||m4,this.thalCtrl=e.thal||h4,this.riffles=e.riffles||[-36],this.Q=e.Q||12,this.z0=e.z0||.003,this.windSpeed=1.2,this.windDir=e.windDir??Math.atan2(.35,-1),e.lieScan&&(this.lieScan=e.lieScan),e.fish&&(this.fishPop=e.fish),e.foamArea&&(this.foamArea=e.foamArea),e.waterBounds&&(this.waterBounds=e.waterBounds);let[t,n]=e.rockSharp||[.45,.8];this.bedSharp=e.bedSharp??.15;let r=0;this.boulders=(e.boulders||g4).map(e=>{let i=Math.sin(++r*12.9898)*43758.5453,a=t+(n-t)*(i-Math.floor(i)),o=this.halfWidth(e.x),s=this.centerZ(e.x)+e.n*o;return{x:e.x,z:s,r:e.r,h:e.h,base:0,top:0,rx:e.r*1.2,rz:e.r,sharp:a}}),this._buildGrids()}centerZ(e){return-8.5+4*Math.sin(.028*e+.5)+1.5*Math.sin(.07*e+2)}centerSlope(e){return this.centerZ(e+.5)-this.centerZ(e-.5)}maxDepth(e){return p4(this.depthCtrl,e)}thalweg(e){return p4(this.thalCtrl,e)}halfWidth(e){return 12.5+3*q((1-this.maxDepth(e))/.6,0,1)}lateral(e,t){return(t-this.centerZ(e))/this.halfWidth(e)}baseBed(e,t){let n=this.halfWidth(e),r=(t-this.centerZ(e))/n,i=this.maxDepth(e),a=this.thalweg(e),o=1-q((i-.4)/.8,0,1),s;if(r>=-1&&r<=1){let n;n=r<a?1-((a-r)/(a+1))**(2.6+o*1.5):1-((r-a)/(1-a))**(1.4+o*1.8),s=-i*n;let c=(.07+.07*o)*J(0,.25,i*n+.05);s+=c*c4(e*.35,t*.35,3)+.025*o4(e*2.1,t*2.1),s+=o*.06*Math.sin(e*.9+2*o4(e*.2,t*.2))*J(.1,.3,i*n)}else if(r>1){let i=(r-1)*n;s=.055*i+Math.max(0,i-9)*.16+Math.max(0,i-22)*.25,s+=.06*c4(e*.3,t*.3,3)+Math.max(0,i-9)*.04*c4(e*.05,t*.05,2)}else{let i=(-1-r)*n;s=.75*Math.min(i,2.4)+Math.max(0,i-2.4)*.06+Math.max(0,i-14)*.35,s+=.12*c4(e*.15,t*.15,3)*J(0,3,i)+Math.max(0,i-14)*.1*c4(e*.03,t*.05,2)}return s}bedHeight(e,t){let n=this.sample(this.bed,e,t);for(let r=0;r<this.boulders.length;r++){let i=this.boulders[r],a=(e-i.x)/i.rx,o=(t-i.z)/i.rz,s=a*a+o*o;if(s<1){let e=i.base+i.h*Math.sqrt(1-s);e>n&&(n=e)}}return n}depth(e,t){return Math.max(0,0-this.bedHeight(e,t))}rockAt(e,t){let n=0;for(let r of this.boulders){let i=(e-r.x)/r.rx,a=(t-r.z)/r.rz,o=i*i+a*a;o<1.1&&(n=Math.max(n,r.sharp*(1+.6*J(.4,1,o))))}return n||this.bedSharp}snagAt(e,t){for(let n of this.boulders){let r=(e-n.x)/(n.rx*1.4),i=(t-n.z)/(n.rz*1.4);if(r*r+i*i<1)return 1}let n=1-q((this.maxDepth(e)-.4)/.8,0,1);return(this.snagBase||.4)+.3*n}inside(e,t){return e>=this.X0&&e<=this.X1&&t>=this.Z0&&t<=this.Z1}groundHeight(e,t){return this.inside(e,t)?this.bedHeight(e,t):this.baseBed(e,t)}idx(e,t){return t*this.nx+e}sample(e,t,n){let r=(t-this.X0)/this.cell,i=(n-this.Z0)/this.cell;r=q(r,0,this.nx-1.001),i=q(i,0,this.nz-1.001);let a=r|0,o=i|0,s=r-a,c=i-o,l=o*this.nx+a,u=e[l],d=e[l+1],f=e[l+this.nx],p=e[l+this.nx+1];return(u*(1-s)+d*s)*(1-c)+(f*(1-s)+p*s)*c}_buildGrids(){let{nx:e,nz:t,cell:n,X0:r,Z0:i}=this,a=e*t;this.bed=new Float32Array(a),this.vx=new Float32Array(a),this.vz=new Float32Array(a),this.turb=new Float32Array(a);for(let a=0;a<t;a++)for(let t=0;t<e;t++)this.bed[a*e+t]=this.baseBed(r+t*n,i+a*n);for(let e of this.boulders)e.base=this.sample(this.bed,e.x,e.z)-.15*e.h,e.top=e.base+e.h,e.protrudes=e.top>.04;let o=new Float32Array(a),s=new Float32Array(t),c=new Float32Array(t),l=new Float32Array(t);for(let r=0;r<e;r++){let i=0;for(let a=0;a<t;a++){let t=Math.max(0,-this.bed[a*e+r]);l[a]=t,i+=t**(5/3)*n}for(let e=0;e<t;e++)s[e]=i>0?this.Q*l[e]**(2/3)/i:0;for(let e=0;e<4;e++){for(let e=0;e<t;e++){if(l[e]<=0){c[e]=0;continue}let n=e>0&&l[e-1]>0?s[e-1]:s[e],r=e<t-1&&l[e+1]>0?s[e+1]:s[e];c[e]=.25*n+.5*s[e]+.25*r}s.set(c)}let a=0;for(let e=0;e<t;e++)a+=s[e]*l[e]*n;let u=a>1e-6?this.Q/a:0;for(let n=0;n<t;n++)o[n*e+r]=s[n]*u*J(0,.08,l[n])}let u=new Float32Array(a);for(let n=0;n<6;n++){for(let n=0;n<t;n++)for(let t=0;t<e;t++){let r=n*e+t;if(o[r]<=0){u[r]=0;continue}let i=t>0&&o[r-1]>0?o[r-1]:o[r],a=t<e-1&&o[r+1]>0?o[r+1]:o[r];u[r]=.25*i+.5*o[r]+.25*a}o.set(u)}for(let i=0;i<e;i++){let a=r+i*n,s=this.centerSlope(a),c=1/Y(1,s);for(let n=0;n<t;n++){let t=n*e+i;this.vx[t]=o[t]*c,this.vz[t]=o[t]*s*c;let r=Math.max(.05,-this.bed[t]),a=o[t]/Math.sqrt(f4*r);this.turb[t]=o[t]>0?.05+.55*J(.25,.75,a):0}}for(let a of this.boulders){let o=Math.max(.05,-a.base),s=a.protrudes?1:q(a.h/o,0,1),c=a.protrudes?1:s**1.6*.85;if(c<.05)continue;let l=a.r*(a.protrudes?1.05:.9),u=this.idx(Math.round((a.x-r)/n),Math.round((a.z-i)/n)),d=this.vx[u],f=this.vz[u],p=Y(d,f)||1;d/=p,f/=p;let m=Math.max(0,Math.floor((a.x-5*l-r)/n)),h=Math.min(e-1,Math.ceil((a.x+16*l-r)/n)),g=Math.max(0,Math.floor((a.z-6*l-i)/n)),_=Math.min(t-1,Math.ceil((a.z+6*l-i)/n));for(let t=g;t<=_;t++)for(let o=m;o<=h;o++){let s=t*e+o,u=Y(this.vx[s],this.vz[s]);if(u<=0)continue;let p=r+o*n-a.x,m=i+t*n-a.z,h=p*d+m*f,g=-p*f+m*d,_=h*h+g*g,v,y;if(_<l*l)v=a.protrudes?0:1.15,y=0;else{let e=l*l,t=_*_;if(v=1+c*(-e*(h*h-g*g)/t),y=c*(-2*e*h*g/t),h>0){let e=l*(.85+.09*h/l),t=c*1.35*Math.exp(-h/(7*l))*Math.exp(-(g*g)/(e*e));v-=t,y-=c*.25*Math.sign(g)*Math.exp(-h/(4*l))*Math.exp(-(g*g)/(e*e))*J(0,l,Math.abs(g)),this.turb[s]+=c*.7*Math.exp(-h/(9*l))*Math.exp(-(g*g)/(2.2*e*e))}else this.turb[s]+=c*.35*Math.exp(-_/(1.6*e))}let b=u*(v*d-y*f),x=u*(v*f+y*d);this.vx[s]=b,this.vz[s]=x}}for(let e=0;e<a;e++)this.turb[e]=Math.min(this.turb[e],1.2)}meanVel(e,t,n){return n.x=this.sample(this.vx,e,t),n.y=0,n.z=this.sample(this.vz,e,t),n}_turb(e,t,n,r,i,a){let o=this.sample(this.turb,e,t)*(.55*r+.04)*a;i.x+=o*s4(e*.33,t*.33,n*.5),i.z+=o*.8*s4(e*.33+31.7,t*.33-12.1,n*.5)}surfaceVel(e,t,n,r){let i=0-this.bedHeight(e,t);if(i<=.005)return r.x=r.y=r.z=0,r;let a=Math.log(Math.max(i,.03)/this.z0),o=a/Math.max(a-1,1.5),s=this.sample(this.vx,e,t),c=this.sample(this.vz,e,t);return r.x=s*o,r.y=0,r.z=c*o,this._turb(e,t,n,Y(s,c),r,1),r}velAt(e,t,n,r,i){let a=this.bedHeight(e,n),o=0-a,s=Math.min(t,0)-a;if(o<=.005||s<=0)return i.x=i.y=i.z=0,i;let c=Math.log(Math.max(o,.03)/this.z0),l=Math.max(0,Math.log(Math.max(s,this.z0*1.01)/this.z0))/Math.max(c-1,1.5),u=this.sample(this.vx,e,n),d=this.sample(this.vz,e,n);return i.x=u*l,i.y=0,i.z=d*l,this._turb(e,n,r*1.1+s,Y(u,d),i,1.1),i}windAt(e,t,n,r,i){let a=.65+.35*Math.sin(r*.31)+.25*o4(r*.6,3.3)+.15*o4(e*.05-r*.4,n*.05),o=Math.log(Math.max(t,.05)/.002)/Math.log(5e3),s=this.windSpeed*Math.max(0,a)*o*1.25,c=this.windDir+.25*o4(r*.15,7.1);return i.x=Math.cos(c)*s,i.y=0,i.z=Math.sin(c)*s,i}};function v4(e,t){if(t<=e[0][0])return e[0][1];for(let n=0;n<e.length-1;n++){let[r,i]=e[n],[a,o]=e[n+1];if(t<=a){let e=(t-r)/(a-r);return i+(o-i)*(1-Math.cos(Math.PI*e))/2}}return e[e.length-1][1]}var y4=[[-61,3.9],[-40,3.4],[-15,2.7],[10,2],[28,1.3],[40,.6],[48,0]],b4={x:-63.5,top:1.8,half:1.5,slope:2},x4={level:1.45},S4=class{constructor(){this.id=`reservoir`,this.still=!0,this.X0=-66,this.X1=80,this.Z0=-50,this.Z1=32,this.cell=.5,this.nx=Math.round((this.X1-this.X0)/this.cell)+1,this.nz=Math.round((this.Z1-this.Z0)/this.cell)+1,this.Q=.25,this.z0=.0015,this.windSpeed=1.6,this.windDir=Math.atan2(.18,-1),this.boulders=[],this.bedSharp=.05,this.inlet={x:b4.x+b4.half+b4.top*b4.slope+.5,z:-26},this.outlet={x:45.5,z:-12},this.weeds=[[-38,-2.5,5],[-12,-4.5,4],[14,-3.5,5.5],[30,-9,4],[-50,-8,4],[-24,-29,3.5],[6,-30,3]].map(([e,t,n])=>({x:e,z:t,r:n})),this.waterBounds={XA:-62,XB:80,ZA:-48,ZB:14},this.foamArea=[-58,100,-36,40],this.wade={x0:-58,x1:62,z0:-44,z1:26},this.spawn={x:39,z:-9,yaw:1.45},this.spacing=4,this.mapLabel=K(`→ 出水口`,`→ outlet`),this._buildGrids()}zNear(e){return 3.6+1.6*Math.sin(.047*e+.4)+.9*Math.sin(.12*e+1.3)}zFar(e){return-35+2.8*Math.sin(.052*e+1.1)+1.4*Math.sin(.13*e+.2)}halfWidth(e){let t=(this.zNear(e)-this.zFar(e))/2;if(e<=26)return t;let n=q((e-26)/22,0,1);return t*Math.sqrt(Math.max(0,1-n*n))}centerZ(e){let t=(this.zNear(e)+this.zFar(e))/2;return e<=26?t:u4(t,this.outlet.z,J(26,48,e))}lateral(e,t){return(t-this.centerZ(e))/Math.max(.5,this.halfWidth(e))}maxDepth(e){return v4(y4,e)}baseBed(e,t){let n=.55*Math.exp(-(((t-this.inlet.z)/1.6)**2)),r=b4.top-n-Math.max(0,Math.abs(e-b4.x)-b4.half)/b4.slope,i=e<b4.x?this._upper(e,t):this._pond(e,t);return Math.max(i,r)}_pond(e,t){let n=b4.x+b4.half+b4.top*b4.slope,r=this.halfWidth(e),i=(t-this.centerZ(e))/Math.max(.5,r);if(Math.abs(i)>=1||r<=.5||e>=48)return this._land(e,t);let a=this.maxDepth(e),o=(1-Math.abs(i))*r,s;s=i>0?.62*J(0,4.5,o)+Math.max(0,a-.62)*J(5.5,10.5,o):a*J(0,6.5,o)**.75,s+=.45*Math.exp(-(((i+.3)/.28)**2))*J(.9,2,a),s=Math.min(s,Math.max(0,(48-e)*.075+.05)),s=Math.min(s,Math.max(0,(e-n)*.5+.3));let c=-s+.08*c4(e*.18,t*.18,3)*J(0,.8,s);for(let n of this.weeds){let r=Y(e-n.x,t-n.z)/n.r;r<1&&(c+=.12*(1-r*r))}return Math.min(c,-.02*J(0,1,o))}_land(e,t){let n=this.zNear(e),r=this.zFar(e),i;if(t<r){let n=r-t;i=.85*n+.012*n*n+.6*c4(e*.08,t*.08,3)*J(1,5,n)}else if(t>n){let r=t-n;i=.95*J(0,5,r)+.035*Math.max(0,r-5)+.25*c4(e*.05,t*.05,2)*J(3,8,r)}else{let a=Math.max(.5,this.halfWidth(26)),o=q((t-this.centerZ(e))/a,-1,1),s=26+22*Math.sqrt(1-o*o);i=.06+.3*J(0,12,Math.max(0,e-s))+.08*c4(e*.09,t*.09,2),i=Math.max(i,.95*J(-3,2,t-n),.6*J(-2,0,r-t))}if(e>45){let n=this.outlet.z+3*Math.sin((e-48)*.06),r=Math.exp(-(((t-n)/1.4)**2));i=u4(i,-.22,r*J(45,49,e))}return i}_upper(e,t){let n=15+3*Math.sin(.04*e),r=-14+4*Math.sin(.03*e+1),i=n-Math.abs(t-r);return i<=0?x4.level+.2+.6*Math.min(-i,6):x4.level-Math.min(2.5,.45*i)}bedHeight(e,t){return this.inside(e,t)?this.sample(this.bed,e,t):this.baseBed(e,t)}depth(e,t){return Math.max(0,0-this.bedHeight(e,t))}inside(e,t){return e>=this.X0&&e<=this.X1&&t>=this.Z0&&t<=this.Z1}groundHeight(e,t){return this.inside(e,t)?this.bedHeight(e,t):this.baseBed(e,t)}idx(e,t){return t*this.nx+e}sample(e,t,n){let r=(t-this.X0)/this.cell,i=(n-this.Z0)/this.cell;r=q(r,0,this.nx-1.001),i=q(i,0,this.nz-1.001);let a=r|0,o=i|0,s=r-a,c=i-o,l=o*this.nx+a,u=e[l],d=e[l+1],f=e[l+this.nx],p=e[l+this.nx+1];return(u*(1-s)+d*s)*(1-c)+(f*(1-s)+p*s)*c}_buildGrids(){let{nx:e,nz:t,cell:n,X0:r,Z0:i}=this,a=e*t;this.bed=new Float32Array(a),this.vx=new Float32Array(a),this.vz=new Float32Array(a),this.turb=new Float32Array(a);let o=this.inlet,s=this.outlet;for(let a=0;a<t;a++)for(let t=0;t<e;t++){let c=a*e+t,l=r+t*n,u=i+a*n,d=this.baseBed(l,u);this.bed[c]=d;let f=-d;if(f<=.02)continue;let p=Math.max(0,l-o.x),m=2.5+.22*p,h=.22*Math.sqrt(2.5/m)*Math.exp(-(((u-o.z-.12*p)/m)**2))*Math.exp(-p/45),g=h,_=h*.12,v=s.x-l,y=s.z-u,b=Math.max(2.5,Y(v,y)),x=Math.min(.12,this.Q/Math.PI/(b*Math.max(.4,Math.min(f,1.5))));g+=v/b*x,_+=y/b*x;let S=J(.05,.4,f);this.vx[c]=g*S,this.vz[c]=_*S,this.turb[c]=.04+.5*Math.exp(-p/6)*Math.exp(-(((u-o.z)/3)**2))*(p>0)}}meanVel(e,t,n){return n.x=this.sample(this.vx,e,t),n.y=0,n.z=this.sample(this.vz,e,t),n}surfaceVel(e,t,n,r){let i=this.depth(e,t);if(i<=.005)return r.x=r.y=r.z=0,r;this.meanVel(e,t,r),this.windAt(e,10,t,n,this._w||={x:0,y:0,z:0});let a=.025*J(.05,.5,i);r.x+=this._w.x*a,r.z+=this._w.z*a;let o=this.sample(this.turb,e,t);return r.x+=o*.06*s4(e*.3,t*.3,n*.4),r.z+=o*.05*s4(e*.3+17,t*.3-9,n*.4),r}velAt(e,t,n,r,i){let a=this.bedHeight(e,n),o=0-a,s=Math.min(t,0)-a;if(o<=.005||s<=0)return i.x=i.y=i.z=0,i;this.meanVel(e,n,i);let c=Math.max(0,Math.log(Math.max(s,this.z0*1.01)/this.z0))/Math.max(Math.log(Math.max(o,.03)/this.z0)-1,1.5);i.x*=c,i.z*=c,this.windAt(e,10,n,r,this._w||={x:0,y:0,z:0});let l=0-Math.min(t,0),u=.025*(Math.exp(-l/.25)-.15*J(.4,1.5,l))*J(.05,.5,o);return i.x+=this._w.x*u,i.z+=this._w.z*u,i}windAt(e,t,n,r,i){let a=.65+.35*Math.sin(r*.27)+.25*o4(r*.5,3.3)+.15*o4(e*.05-r*.4,n*.05),o=Math.log(Math.max(t,.05)/.002)/Math.log(5e3),s=this.windSpeed*Math.max(0,a)*o*1.25,c=this.windDir+.3*o4(r*.12,7.1);return i.x=Math.cos(c)*s,i.y=0,i.z=Math.sin(c)*s,i}rockAt(){return this.bedSharp}findLies(e){let t=[];for(let n=-56;n<=42;n+=1)for(let r=-40;r<=2;r+=1){if(Y(n,r)<6)continue;let i=this.depth(n,r);if(i<.7||i>3.6)continue;let a=Math.abs(this.depth(n,r+1.5)-this.depth(n,r-1.5))/3,o=0;for(let e of this.weeds)o=Math.max(o,Math.exp(-(((Y(n-e.x,r-e.z)-e.r)/2.5)**2)));let s=Math.exp(-(((n-this.inlet.x-8)/10)**2))*Math.exp(-(((r-this.inlet.z)/6)**2)),c=Math.exp(-Y(n-this.spawn.x,r-this.spawn.z)/28),l=q(a,0,.6)*1.6+o*.9+s*.8+J(.7,1.6,i)*.5-J(2.6,3.6,i)*.3+c*.9+e()*.35;t.push({x:n,z:r,d:i,u:0,score:l})}return t.sort((e,t)=>t.score-e.score)}},C4={id:`tongariro`,box:[-175,185,-72,32],cell:.6,Q:30,z0:.006,depth:[[-175,1],[-145,.75],[-120,.5],[-102,.55],[-88,1.5],[-70,2.6],[-50,3.3],[-30,3],[-12,2],[4,1.1],[18,.6],[30,.5],[44,.62],[58,1.6],[76,2.7],[96,3.2],[116,2.4],[136,1.3],[156,.75],[185,.85]],thal:[[-175,0],[-120,.05],[-96,.28],[-72,.5],[-42,.54],[-16,.36],[8,.1],[30,0],[52,-.22],[76,-.48],[100,-.52],[132,-.3],[185,0]],boulders:function(){let e=l4(5),t=[];for(let[n,r,i]of[[-132,-96,22],[12,50,20]])for(let a=0;a<i;a++)t.push({x:n+e()*(r-n),n:-.8+e()*1.6,r:.35+e()**1.5*.75,h:.45+e()*.75});for(let[e,n,r,i]of[[-84,.42,1.4,1.9],[-62,.66,1.1,1.3],[-40,.3,1.6,2.6],[-24,.7,.9,1],[62,-.5,1.5,2.2],[84,-.7,1.2,1.6],[104,-.3,1.8,2.8],[-8,-.2,1,1.1]])t.push({x:e,n,r,h:i});return t}(),riffles:[-112,30],rockSharp:[.6,1],bedSharp:.25,wade:{x0:-160,x1:175,z0:-66,z1:30},mapLabel:K(`↓ 下游 → 陶波湖`,`↓ downstream → Lake Taupō`),windDir:Math.atan2(.3,-1),lieScan:{x0:-118,x1:40,z0:-48,z1:6,dMin:.6,dMax:3.5,uMin:.2,uMax:1.35},fish:{rainbow:.75,len:[.36,.64],surface:.4},foamArea:[-155,320,-58,70],waterBounds:{XA:-330,XB:340,ZA:-80,ZB:40}},w4=class extends _4{constructor(){super(C4),this.spacing=3.2,this.snagBase=.6;let e=this.Z1-1;for(;e>this.Z0&&this.depth(-74,e)<.38;)e-=.25;this.spawn={x:-74,z:e+.25,yaw:.42}}centerZ(e){return-24+5*Math.sin(.011*e+.6)+1.5*Math.sin(.037*e+2)}halfWidth(e){return 16.5+5.5*q((1.2-this.maxDepth(e))/.6,0,1)}baseBed(e,t){let n=this.halfWidth(e),r=(t-this.centerZ(e))/n,i=this.maxDepth(e),a=this.thalweg(e),o=1-q((i-.45)/.9,0,1),s;if(r>=-1&&r<=1){let n;if(r<a){let e=(a-r)/(a+1);n=a>.2?(1-e)**1.25:1-e**(2.6+o*1.5)}else n=1-((r-a)/(1-a))**(a>.2?2.4:1.4+o*1.8);s=-i*n;let c=(.11+.12*o)*J(0,.25,i*n+.05);s+=c*c4(e*.3,t*.3,3)+.04*o4(e*1.7,t*1.7),s+=o*.1*Math.sin(e*.8+2*o4(e*.15,t*.15))*J(.1,.3,i*n)}else if(r>1){let i=(r-1)*n;s=.045*i+1.6*J(11,15,i)+Math.max(0,i-15)*.05+Math.max(0,i-40)*.3,s+=.07*c4(e*.3,t*.3,3)+J(12,18,i)*.4*c4(e*.06,t*.06,2)}else{let i=(-1-r)*n,a=J(50,66,e)*(1-J(118,134,e));s=.7*Math.min(i,2.5)+Math.max(0,i-2.5)*.22+Math.max(0,i-14)*.35,s+=a*11*J(.5,5,i)*(.85+.15*c4(e*.08,3,2)),s+=.15*c4(e*.12,t*.12,3)*J(0,3,i)}return s}},T4={stream:{id:`stream`,name:K(`山溪 · 砾石河`,`Mountain stream`),short:K(`山溪`,`Stream`),sub:K(`流水 · 急流、流道、深潭`,`Moving water · riffles, runs, pools`),desc:K(`站在砾石河的浅滩上，读水、修线，让毛钩跟着水流自然漂。`,`Stand on a gravel bar, read the water, mend, and let the fly drift as freely as the current.`),make:()=>new _4},reservoir:{id:`reservoir`,name:K(`山谷水库`,`Valley reservoir`),short:K(`水库`,`Reservoir`),sub:K(`静水 · 两级水塘和土坝`,`Still water · two ponds and an earth dam`),desc:K(`山谷里的两级水塘，鱼沿着陡坎和水草巡游：干毛钩放着，若虫慢收，飘带拉。`,`Two ponds in a valley; trout cruise the drop-offs and weed beds. Leave a dry fly still, inch a nymph back, strip a streamer.`),make:()=>new S4},tongariro:{id:`tongariro`,name:K(`汤加里罗河 · 新西兰`,`Tongariro River · New Zealand`),short:K(`汤加里罗`,`Tongariro`),sub:K(`大河 · 急流、深潭、砾石滩`,`Big river · rapids, deep pools, gravel bars`),desc:K(`新西兰的名河：急流冲进 3 米深潭，大虹鳟、褐鳟贴底。挂浮标、夹咬铅，把若虫送下去。`,`New Zealand's famous river: rapids pour into pools 3 m deep, big rainbows and browns hold on the bottom. Indicator and split shot: get the nymph down.`),make:()=>new w4}},E4=`flyfishing.venue`;function e3(e){try{localStorage.setItem(E4,e)}catch{}let t=new URL(location.href);t.searchParams.set(`venue`,e),location.href=t.toString()}var t3={3:100,4:120,5:140,6:160,7:185,8:210},n3=.024525,r3={lengths:{"7.5":{name:`7 尺 6`,en:`7'6"`},"8.5":{name:`8 尺 6`,en:`8'6"`},9:{name:`9 尺`,en:`9'`},10:{name:`10 尺`,en:`10'`}},weights:[3,4,5,6,7,8],actions:{slow:{name:`慢调（深弯）`,en:`Slow (full flex)`,cents:37,d1:1.65,hz:2.2},medium:{name:`中快调`,en:`Medium-fast`,cents:42,d1:1.3,hz:2.6},fast:{name:`快调（硬挺）`,en:`Fast (tip flex)`,cents:48,d1:1.05,hz:3}}},i3={18:{cat:`dry`,name:`#18 小蜉蝣 BWO`,short:`BWO`,m:19e-6,a:.55,en:`#18 Blue-Winged Olive`,enShort:`BWO`,enNote:`Small and light: for picky fish on smooth water`,stock:6,note:`小而轻，挑剔的鱼吃，平静水面最好用`,look:{hook:18,tail:[`fib`,`#8d8a80`],body:[`#7d8063`,.5,null,`fuzz`],hackle:[`dun`,`#9a9590`],wing:[`cdc`,`#8e8f93`]}},16:{name:`#16 Adams`,short:`Adams`,cat:`dry`,m:3e-5,a:.75,en:`#16 Adams`,enShort:`Adams`,enNote:`The all-round grey mayfly`,stock:6,note:`万能灰色蜉蝣`,look:{hook:16,tail:[`fib`,`#7c6650`],body:[`#8d8b86`,.55,null,`fuzz`],hackle:[`grizzly`,`#6b5240`],wing:[`tips`,`#9c9a96`]}},14:{name:`#14 Parachute Adams`,short:`Para Adams`,cat:`dry`,m:42e-6,a:1,en:`#14 Parachute Adams`,enShort:`Para Adams`,enNote:`The post stands up on the water: easy to see, the most used dry`,stock:8,note:`伞翼立在水面上，好认，最常用`,look:{hook:14,tail:[`fib`,`#7c6650`],body:[`#8a8884`,.6,null,`fuzz`],hackle:[`para`,`#6e5a48`],wing:[`post`,`#f4f1ea`]}},12:{name:`#12 鹿毛石蛾 Elk Hair Caddis`,short:`鹿毛石蛾`,cat:`dry`,m:7e-5,a:1.45,en:`#12 Elk Hair Caddis`,enShort:`Elk Caddis`,enNote:`Floats high; a little twitch can tempt a fish`,stock:6,note:`浮力足，可以轻轻抽一下逗鱼`,look:{hook:12,body:[`#8a7a4e`,.7,null,`fuzz`],palmer:`#7a5a3a`,wing:[`elk`,`#c8b088`]}},wulff:{name:`#10 皇家伍尔夫 Royal Wulff`,short:`皇家伍尔夫`,cat:`dry`,m:95e-6,a:1.6,en:`#10 Royal Wulff`,enShort:`Royal Wulff`,enNote:`White wings you can see; floats in fast, broken water (a New Zealand favourite)`,stock:5,note:`白翅好认，急流和碎浪里浮得住（新西兰常用）`,look:{hook:10,tail:[`hair`,`#6b4a30`],body:[`royal`,.8,null],hackle:[`dry`,`#7a4a2a`],wing:[`calf`,`#f6f4ee`]}},cicada:{name:`#10 泡沫蝉 Cicada`,short:`泡沫蝉`,cat:`dry`,m:17e-5,a:2.3,en:`#10 Foam Cicada`,enShort:`Cicada`,enNote:`New Zealand's summer feast: slap it down and big fish come up for it`,stock:3,note:`新西兰夏天的大餐：啪地拍下去，大鱼会冲上来`,look:{hook:10,foam:[`#1c1a18`,`#c86a2a`],legs:`#2a2622`,wing:[`sheet`,`#e8e4d8`]}},8:{name:`#8 泡沫蚱蜢 Hopper`,short:`蚱蜢`,cat:`dry`,m:18e-5,a:2.6,en:`#8 Foam Hopper`,enShort:`Hopper`,enNote:`Grassy banks in summer: big, loud, and draggy in the air`,stock:3,note:`夏天岸边草多时，又大又响，风阻大`,look:{hook:8,foam:[`#c9a646`,`#7a6a2a`],legs:`#d8c060`,wing:[`sheet`,`#b89a6a`]}},po:{name:`#14 鹧鸪橙 Partridge & Orange`,short:`鹧鸪橙`,cat:`wet`,m:42e-6,a:.85,en:`#14 Partridge & Orange`,enShort:`P&O`,enNote:`Soft hackle: just under the surface, like a nymph about to hatch`,stock:5,note:`软毛湿钩：刚沉下水面，像正在羽化的若虫`,look:{hook:14,body:[`#e07a1e`,.45,null],soft:`#8a7a64`}},gg:{name:`#14 格林威尔 Greenwell's Glory`,short:`格林威尔`,cat:`wet`,m:45e-6,a:.9,en:`#14 Greenwell's Glory`,enShort:`Greenwell's`,enNote:`Classic wet fly: cast across and let it swing down`,stock:5,note:`经典湿钩，横流斜下摆过去`,look:{hook:14,body:[`#9a8a3a`,.5,`#d8b040`],soft:`#6a4a30`,wing:[`slip`,`#7c7a78`]}},2:{name:`#18 斑马摇蚊 Zebra Midge`,short:`斑马摇蚊`,cat:`nymph`,m:85e-6,a:.7,en:`#18 Zebra Midge`,enShort:`Zebra Midge`,enNote:`2 mm tungsten bead: the staple of still-water trout`,stock:8,note:`2 mm 钨珠，静水里鳟鱼的主食`,look:{hook:18,body:[`#141414`,.35,`#c8c8c8`],bead:[`#d0d0d0`,2]}},2.5:{name:`#16 雉尾若虫 Pheasant Tail`,short:`雉尾`,cat:`nymph`,m:16e-5,a:.85,en:`#16 Pheasant Tail`,enShort:`Pheasant Tail`,enNote:`2.5 mm tungsten bead: a mayfly nymph`,stock:8,note:`2.5 mm 钨珠，蜉蝣若虫`,look:{hook:16,tail:[`fib`,`#7a4a2a`],body:[`#7a4528`,.5,`#c87a3a`],thorax:`#3a4a2a`,wingcase:`#5a3a20`,bead:[`#d4a84a`,2.5]}},3:{name:`#14 兔耳若虫 Hare's Ear`,short:`兔耳`,cat:`nymph`,m:26e-5,a:1,en:`#14 Hare's Ear`,enShort:`Hare's Ear`,enNote:`3 mm tungsten bead: works in any water`,stock:8,note:`3 mm 钨珠，什么水都能用`,look:{hook:14,tail:[`fib`,`#8a7050`],body:[`#9a8462`,.6,`#d0a040`,`fuzz`],thorax:`#6a5640`,wingcase:`#4a3a28`,bead:[`#d4a84a`,3]}},hc:{name:`#12 兔铜若虫 Hare & Copper`,short:`兔铜`,cat:`nymph`,m:29e-5,a:1.1,en:`#12 Hare & Copper`,enShort:`Hare & Copper`,enNote:`The New Zealand classic: hare's fur ribbed with copper wire, copper bead, drifted along the bottom`,stock:8,note:`新西兰本地的经典：兔毛身子绕铜丝，配 3 mm 铜色钨珠，贴底漂`,look:{hook:12,tail:[`fib`,`#6a5038`],body:[`#7a6a54`,.7,`#c86a30`,`fuzz`],thorax:`#5a4a3a`,bead:[`#c87a40`,3]}},3.5:{name:`#12 Perdigon`,short:`Perdigon`,cat:`nymph`,m:39e-5,a:1.25,en:`#12 Perdigon`,enShort:`Perdigon`,enNote:`3.5 mm tungsten bead, slick body: sinks fast, for deep fast water`,stock:6,note:`3.5 mm 钨珠，身子光滑，沉得快，急流深水用`,look:{hook:12,tail:[`fib`,`#c8b8a0`],body:[`#5a6a3a`,.45,`#2a2a2a`,`glossy`],thorax:`#e05a20`,bead:[`#2a2a2a`,3.5]}},4:{name:`#10 石蝇若虫 Stonefly`,short:`石蝇`,cat:`nymph`,m:68e-5,a:1.5,en:`#10 Stonefly Nymph`,enShort:`Stonefly`,enNote:`4 mm tungsten bead: big, heavy, on the bottom`,stock:5,note:`4 mm 钨珠，又大又重，贴底`,look:{hook:10,tail:[`biot`,`#3a2a1a`],body:[`#4a3420`,.85,`#8a6a40`],thorax:`#3a2a18`,wingcase:`#2a1e12`,legs:`#5a4028`,bead:[`#2a2a2a`,4]}},glo:{name:`#10 鱼卵 Glo Bug`,short:`鱼卵`,cat:`nymph`,m:1e-4,a:1.7,en:`#10 Glo Bug`,enShort:`Glo Bug`,enNote:`The Tongariro's winter-run fly: a yarn egg — it won't sink without weight`,stock:8,note:`汤加里罗冬天洄游季的头号毛钩：毛线球像鱼卵，没坠子沉不下去`,look:{hook:10,egg:[`#f0904a`,`#e0402a`]}},wb:{name:`#8 黑色 Woolly Bugger`,short:`Woolly Bugger`,cat:`streamer`,m:56e-5,a:3.5,streamer:!0,en:`#8 Black Woolly Bugger`,enShort:`Woolly Bugger`,enNote:`Stripped in pull by pull: big still-water fish chase it`,stock:4,note:`一把一把拉着走，静水大鱼爱追`,look:{hook:8,long:!0,tail:[`marabou`,`#141414`],body:[`#1a1a1a`,.75,null,`chenille`],palmer:`#202020`,bead:[`#c8a040`,3.5]}},leech:{name:`#10 橄榄色水蛭 Leech`,short:`水蛭`,cat:`streamer`,m:25e-5,a:2.4,streamer:!0,en:`#10 Olive Leech`,enShort:`Leech`,enNote:`Strip it slowly: it stretches and shrinks like a leech`,stock:4,note:`慢慢拉，像水蛭一伸一缩`,look:{hook:10,long:!0,tail:[`marabou`,`#4a5228`],body:[`#4a5228`,.6,null,`fuzz`]}},killer:{name:`#8 哈米尔杀手 Hamill's Killer`,short:`哈米尔杀手`,cat:`streamer`,m:21e-5,a:2.8,streamer:!0,en:`#8 Hamill's Killer`,enShort:`Hamill's Killer`,enNote:`New Zealand's baitfish: swing it across the tail of a run or the edge of a pool`,stock:3,note:`新西兰的小鱼仿饵：在急流尾、深潭边横着摆过去`,look:{hook:8,long:!0,tail:[`hair`,`#1a1a1a`],body:[`#c02a1e`,.65,null,`chenille`],wing:[`killer`,`#6a7a3a`]}}};for(let[e,t]of Object.entries(i3))t.key=String(e);var a3=e=>e?E2?e.en:e.name:``,o3=e=>e?E2?e.enShort||e.en:e.short||e.name:``,s3=e=>e?E2?e.enNote:e.note:``,c3=[[`dry`,`干钩`,`DRY`],[`wet`,`湿钩`,`WET`],[`nymph`,`若虫`,`NYMPH`],[`streamer`,`飘带`,`STREAMER`]],l3=Object.fromEntries(Object.entries(i3).filter(([,e])=>e.cat===`dry`)),u3=Object.fromEntries(Object.entries(i3).filter(([,e])=>e.cat!==`dry`)),d3={2:229e-6,3:203e-6,4:178e-6,5:152e-6,6:127e-6,7:102e-6},f3={"7.5":2.286,9:2.743,12:3.658},p3=4.448,m3={nylon:{name:`尼龙`,en:`nylon`,rho:1150,lb:{2:11.5,3:8.2,4:6.4,5:5,6:3.4,7:2.5}},fluoro:{name:`氟碳`,en:`fluorocarbon`,rho:1780,lb:{2:11.8,3:8.8,4:7.3,5:5.2,6:3.8,7:2.6}}},h3=(e,t)=>m3[t].lb[e]*p3,g3={yarn:{name:`羊毛浮标`,en:`Yarn`,r:.0078,m:12e-5,cd:1.5,loud:.6,note:`最轻、最敏感，落水几乎没声；托不住太重的坠`,enNote:`Lightest and most sensitive, lands almost silently; cannot hold up much weight`},foam:{name:`泡沫球`,en:`Foam ball`,r:.009,m:25e-5,cd:.6,loud:1,note:`中规中矩，好抛好看`,enNote:`The middle way: casts well, easy to see`},bobber:{name:`气泡浮标`,en:`Thingamabobber`,r:.0125,m:9e-4,cd:.45,loud:1.6,note:`浮力最大，托得住两三颗大铅 + 钨珠；落水声大，静水和浅水易惊鱼`,enNote:`Most buoyant: holds up two or three big shot and a tungsten bead; lands loudly, can spook fish in still or shallow water`}},_3={6:{name:`#6`,g:.1},4:{name:`#4`,g:.2},BB:{name:`BB`,g:.4},AAA:{name:`AAA`,g:.8}},v3={dry:{leaderFt:`9`,leaderX:5,tippetLen:.5,tippetX:5},nymph:{leaderFt:`7.5`,leaderX:3,tippetLen:.9,tippetX:5,ind:{on:!0,type:`foam`,dist:1.2},shot:{n:0,size:`BB`,dist:.2}}};function y3(e,t){let n=v3[e],r=t||{},i={...n,...r};return n.ind&&(i.ind={...n.ind,...r.ind||{}},i.shot={...n.shot,...r.shot||{}}),f3[i.leaderFt]||(i.leaderFt=n.leaderFt),d3[i.leaderX]||(i.leaderX=n.leaderX),d3[i.tippetX]||(i.tippetX=n.tippetX),i.tippetLen=Math.min(2,Math.max(.2,Number(i.tippetLen)||n.tippetLen)),i.ind&&!g3[i.ind.type]&&(i.ind.type=n.ind.type),i.shot&&!_3[i.shot.size]&&(i.shot.size=n.shot.size),i}var b3={rodFt:`9`,rodWt:5,action:`medium`,lineWt:5,dry:14,nymph:`3`},x3=(e,t,n)=>e/(t*(1+(t/n)**2)),S3=x3(r3.actions.medium.cents*n3,2.743/3,1.3);function C3(e={}){let t={...b3,...e},n=r3.actions[t.action],r=t3[t.rodWt]/t3[5],i=t3[t.lineWt]/t3[5],a=Number(t.rodFt)*.3048,o=a-.243,s=n.d1*(o/2.5),c=x3(n.cents*n3*r**1.15,a/3,s),l=n.hz*(2.5/o)**.8*r**.15;return{...t,L:o,rodK:c,rodD1:s,tipMass:c/(2*Math.PI*l)**2,lineM:i,lineD:Math.sqrt(i),dryFly:l3[t.dry],nymphFly:u3[t.nymph]}}var w3=9.81,T3=1.2,E3=1e3,e6=1150,t6={TIP:0,LINE:1,LEADER:2,TIPPET:3,IND:4,DRY:5,NYMPH:6,SHOT:7},n6=[!1,!0,!0,!1,!1,!0,!1,!1],r6=500,i6=95,a6=2e8,o6=25e8,s6=[!1,!0,!0,!0,!1,!1,!1,!1],c6=.17,l6=.9;function u6(e){if(e<.15)return{mpl:45e-5,d:8e-4};if(e<2.4){let t=(e-.15)/2.25;return{mpl:45e-5+t*65e-5,d:8e-4+t*55e-5}}if(e<11)return{mpl:.0011,d:.00135};if(e<14){let t=(e-11)/3;return{mpl:.0011-t*6e-4,d:.00135-t*45e-5}}return{mpl:5e-4,d:9e-4}}var d6=e=>Math.PI*e*e*.25;function f6(e){return{kind:e,fl:n6[e],x:0,y:0,z:0,px:0,py:0,pz:0,vx:0,vy:0,vz:0,m:1,w:1,d:.001,r:.001,len:.3,s:0,rho:1e3,cdA:0,cdAw:0,lw:0,wx:0,wz:0,ax:0,az:0,bed:-10,wet:!1,impact:0,cool:0}}var p6={dry:{name:`干毛钩 Dry fly`,en:`Dry fly`},nymph:{name:`浮标若虫 Indicator nymph`,en:`Indicator nymph`},nymphFree:{name:`不装飘 · 沉水 Sunk fly`,en:`Sunk fly, no indicator`}};function m6(e){let t=e.rigs[e.rig],n=e.rig===`dry`,r=!n&&t.ind.on,i=n?p6.dry:r?p6.nymph:p6.nymphFree,a=K(`${t.leaderFt}ft ${t.leaderX}X 前导 + ${Math.round(t.tippetLen*100)}cm ${t.tippetX}X ${n?`尼龙`:`氟碳`}子线`,`${t.leaderFt}ft ${t.leaderX}X leader + ${Math.round(t.tippetLen*100)}cm ${t.tippetX}X ${n?`nylon`:`fluoro`} tippet`);return r&&(a+=` · ${e4(g3[t.ind.type])}`),!n&&t.shot.n>0&&(a+=` · ${t.shot.n}×${_3[t.shot.size].name} ${K(`咬铅`,`split shot`)}`),{...i,name:e4(i),leader:a}}var h6=class{constructor(e){this.river=e,this.segLen=.15,this.gear=C3(),this.rodLen=this.gear.L,this.tipMass=this.gear.tipMass,this.rodK=this.gear.rodK,this.rodD1=this.gear.rodD1,this.rodZeta=.3,this.substeps=12,this.iterations=1,this._sweep=0,this.sweepMode=0,this.guideFriction=.05,this.P=[],this.R=[],this.handLine=2,this.reelCapacity=30,this.shooting=!1,this.stripRate=0,this.feedRate=0,this.pullOff=-1,this.shakeRate=0,this.reelRate=0,this.rig=`dry`,this.rigs={dry:y3(`dry`),nymph:y3(`nymph`)},this.snag=null,this.snagRate=.22,this.flyLost=!1,this.wear={dry:new Float32Array(80),nymph:new Float32Array(80)},this.knotQ={dry:.86,nymph:.86},this.rub={rate:0,x:0,z:0,sharp:0},this.linkT=null,this._linkTM=0,this.events=[],this.time=0,this.rodLoad=0,this.straightTip={x:0,y:0,z:0},this.hand={x:0,y:0,z:0},this.rodDir={x:0,y:1,z:0},this.shotThisTick=0,this.drift={active:!1,time:0,dead:0,rel:0,level:0,dragTime:0,nymphDepth:0,nymphAbove:0,nymphRel:0,indRel:0},this.fishOn=null,this.reelDrag=3,this.dragOn=!1,this.handHold=!1,this.gripBrake=10,this.slackOut=0,this.onReel=!1,this.tangle=0,this.tangleRisk=.02,this._tr=l4(4242),this._sr=l4(977),this.tension={tip:0,fish:0,fishPeak:0},this.payout=0,this._cs=null,this._tmp={x:0,y:0,z:0},this.k=this.rodK,this.c=2*this.rodZeta*Math.sqrt(this.rodK*this.tipMass)}_lineParticle(e){let t=f6(t6.LINE),n=u6(e);return t.s=e,t.len=this.segLen,t.rho=880,this._weigh(t,n),t}_weigh(e,t=u6(e.s)){e.d=t.d*this.gear.lineD,e.r=e.d*.5,e.m=t.mpl*this.gear.lineM*this.segLen,e.w=1/e.m}setGear(e){if(this.gear=C3({...this.gear,...e}),this.rodLen=this.gear.L,this.rodK=this.gear.rodK,this.rodD1=this.gear.rodD1,this.tipMass=this.gear.tipMass,this.k=this.rodK,this.c=2*this.rodZeta*Math.sqrt(this.rodK*this.tipMass),this.P.length){this.P[0].m=this.tipMass,this.P[0].w=1/this.tipMass;for(let e of this.P)e.kind===t6.LINE&&this._weigh(e);this.setRig(this.rig)}}_tailSpec(){let e=this.rigs[this.rig],t=this.rig===`dry`,n=f3[e.leaderFt],r=e.tippetLen,i=n+r,a=5e-4,o=d3[e.leaderX],s=d3[e.tippetX],c=m3[t?`nylon`:`fluoro`],l=e=>{let t=e/n;return t<.25?a:t<.8?a+(o-a)*J(.25,.8,t):o},u=[],d=Math.max(6,Math.round(n/.16)),f=Math.max(3,Math.round(r/.1));for(let e=1;e<=d;e++)u.push({s:e*n/d,t:e===d?`knot`:``});for(let e=1;e<=f;e++)u.push({s:n+e*r/f,t:e===f?`fly`:``});let p=(e,t)=>{let n=-1,r=.035;for(let t=0;t<u.length-1;t++){let i=Math.abs(u[t].s-e);i<r&&!u[t].t.startsWith(`i`)&&u[t].t!==`shot`&&(r=i,n=t)}if(n>=0){u[n]={s:e,t};return}let i=0;for(;i<u.length&&u[i].s<e;)i++;u.splice(i,0,{s:e,t})};if(!t&&e.ind.on&&p(q(i-e.ind.dist,.2,i-.15),`ind`),!t&&e.shot.n>0){let t=q(i-e.shot.dist,.2,i-.06),n=u.find(e=>e.t===`ind`);n&&Math.abs(n.s-t)<.05&&(t=Math.min(i-.06,n.s+.05)),p(t,`shot`)}let m=[],h=0;for(let r of u){let i=r.s-h,a=.5*(r.s+h),o;if(h=r.s,r.t===`ind`){let t=g3[e.ind.type];o=f6(t6.IND),o.r=t.r,o.m=t.m,o.w=1/o.m,o.rho=t.m/(4/3*Math.PI*t.r**3),o.type=e.ind.type,o.loud=t.loud,o.cdA=.5*T3*t.cd*Math.PI*t.r*t.r,o.d=l(Math.min(a,n))}else if(r.t===`shot`){let t=_3[e.shot.size].g*.001,r=Math.cbrt(3*t/(4*Math.PI*11340));o=f6(t6.SHOT),o.n=e.shot.n,o.rEach=r,o.m=t*e.shot.n,o.w=1/o.m,o.rho=11340,o.r=r,o.d=a<=n?l(a):s,o.cdA=.5*T3*.5*Math.PI*r*r*e.shot.n,o.cdAw=.5*E3*.5*Math.PI*r*r*e.shot.n,o.lw=2e-5}else if(r.t===`fly`){if(t){let e=this.gear.dryFly;o=f6(t6.DRY),o.m=e.m,o.w=1/o.m,o.r=.004,o.d=s,o.cdA=.5*T3*12e-5*e.a,o.cdAw=.5*E3*15e-6*e.a,o.lw=2e-4}else{let e=this.gear.nymphFly;o=f6(t6.NYMPH),o.m=e.m,o.w=1/o.m,o.r=.002,o.d=s,o.rho=1e4,o.cdA=.5*T3*.9*4e-5*e.a,o.cdAw=.5*E3*1.1*5e-5*e.a,o.lw=1e-4}o.len=i*.5}else{let e=r.s<=n+1e-6,u=e?l(a):s;o=f6(e?t6.LEADER:t6.TIPPET),o.d=u,o.len=i,e?(o.r=u*.5,o.rho=e6,o.m=e6*d6(u)*i+2e-6):(o.rho=c.rho,o.r=t?u*.5:6e-4,o.fl=t,o.m=c.rho*d6(u)*i+3e-6),o.w=1/o.m}o.s=r.s,m.push({p:o,rest:i})}let g=m.findIndex(e=>e.p.kind===t6.IND);if(g>=0)for(let e=g+1;e<m.length;e++){let t=m[e].p;t.kind===t6.LEADER&&(t.fl=!1,t.r=6e-4)}return m}tailLength(){let e=this.rigs[this.rig];return f3[e.leaderFt]+e.tippetLen}tippetLen(){return this.rigs[this.rig].tippetLen}get useIndicator(){return this.rigs.nymph.ind.on}set useIndicator(e){this.rigs.nymph.ind.on=!!e}get indDepth(){return this.rigs.nymph.ind.dist}set indDepth(e){this.rigs.nymph.ind.dist=e}setIndicator(e){this.useIndicator=!!e,this.rig===`nymph`&&this.setRig(`nymph`)}setRigCfg(e,t){let n=this.rigs[e];if(t.leaderFt&&t.leaderFt!==n.leaderFt||t.leaderX&&t.leaderX!==n.leaderX)this.wear[e].fill(0);else if(t.tippetLen&&t.tippetLen!==n.tippetLen||t.tippetX&&t.tippetX!==n.tippetX){let r=this.wear[e];for(let e=0;e<r.length;e++)e*.1<Math.max(n.tippetLen,t.tippetLen||0)+.05&&(r[e]=0)}this.rigs[e]=y3(e,{...n,...t,...t.ind?{ind:{...n.ind,...t.ind}}:{},...t.shot?{shot:{...n.shot,...t.shot}}:{}});let r=this.rigs[e],i=f3[r.leaderFt]+r.tippetLen;r.ind&&(r.ind.dist=q(r.ind.dist,.3,i-.2),r.shot.dist=q(r.shot.dist,.08,i-.2)),e===this.rig&&this.P.length&&this.setRig(e)}tippetShy(){let e=this.rigs[this.rig].tippetX;return(this.rig===`dry`?{2:.6,3:.7,4:.85,5:1,6:1.1,7:1.15}:{2:.78,3:.86,4:.94,5:1,6:1.04,7:1.06})[e]||1}lineCount(){let e=0;for(let t=1;t<this.P.length&&this.P[t].kind===t6.LINE;t++)e++;return e}get lineOut(){let e=this.lineCount();return e>0?this.R[0]+(e-1)*this.segLen:0}get fly(){return this.P[this.P.length-1]}get indicator(){return this.rig===`nymph`&&this.useIndicator&&this.P.find(e=>e.kind===t6.IND)||null}get shot(){return this.rig===`nymph`&&this.P.find(e=>e.kind===t6.SHOT)||null}reset(e,t,n,r=7){this.hand={...e},this.rodDir={...t};let i=f6(t6.TIP);i.m=this.tipMass,i.w=1/i.m,i.x=e.x+t.x*this.rodLen,i.y=e.y+t.y*this.rodLen,i.z=e.z+t.z*this.rodLen;let a=Math.max(1,Math.round(r/this.segLen)),o=r-(a-1)*this.segLen,s=[i],c=[];for(let e=1;e<=a;e++)s.push(this._lineParticle((a-e)*this.segLen)),c.push(e===1?o:this.segLen);for(let{p:e,rest:t}of this._tailSpec())s.push(e),c.push(t);this.P=s,this.R=c;let l={x:i.x+n.x*1.6,y:0,z:i.z+n.z*1.6},u=d4(l.x-i.x,l.y-i.y,l.z-i.z),d=0;for(let e=1;e<s.length;e++){d+=c[e-1];let t=s[e];if(d<=u){let e=d/u;t.x=i.x+(l.x-i.x)*e,t.y=i.y+(l.y-i.y)*e,t.z=i.z+(l.z-i.z)*e}else{let e=d-u;t.x=l.x+n.x*e,t.y=0,t.z=l.z+n.z*e}let r=this.river.bedHeight(t.x,t.z);t.y<r+t.r&&(t.y=r+t.r)}for(let e of s)e.px=e.x,e.py=e.y,e.pz=e.z,e.vx=e.vy=e.vz=0,e.wet=e.y<=.002;this.events.length=0,this.drift.active=!1,this.snag=null,this.flyLost=!1,this.flyState=`water`,this.drift.active=!0}setRig(e){e&&(this.rig=e);let t=this.lineCount(),n=this.P.slice(0,t+1),r=this.R.slice(0,t),i=n[n.length-1],a=n[n.length-2],o=i.x-a.x,s=i.z-a.z,c=Y(o,s)||1;o/=c,s/=c;let l=0;for(let{p:e,rest:t}of this._tailSpec()){l+=t,e.x=i.x+o*l,e.z=i.z+s*l,e.y=Math.max(i.y,0);let a=this.river.bedHeight(e.x,e.z);e.y<a+e.r&&(e.y=a+e.r),e.px=e.x,e.py=e.y,e.pz=e.z,e.vx=i.vx,e.vy=i.vy,e.vz=i.vz,e.wet=e.y<=.002,n.push(e),r.push(t)}this.P=n,this.R=r,this.drift.active=!1,this.snag=null,this.flyLost=!1}attachFish(e){let t=this.fly;t.fish||(this.fishOn=e,this._solveChain(this.P,this.R,this._h||1/1440),t.fish=e,t.m0=t.m,t.w0=t.w,t.r0=t.r,t.m=e.mEff,t.w=1/t.m,this.tension.fish=this.tension.fishPeak=this.tension.tip=0,this.payout=0,this.onReel=this.handLine<.02,this.tangle=0,this.slackOut=0)}detachFish(){let e=this.fly;e.fish&&=(e.m=e.m0,e.w=e.w0,null),this.fishOn=null,this.dragOn=!1,this.handHold=!1,this.tangle=0,this.slackOut=0,this.tension.fish=this.tension.fishPeak=0}setIndicatorDepth(e){this.indDepth=q(e,.3,this.tailLength()-.2),this.rig===`nymph`&&this.setRig(`nymph`)}step(e,t,n,r,i){this._prepare();let a=this.substeps,o=e/a,s=this.rodLen;this._h=o,this.shotThisTick=0,this.payout=0,this.tension.fishPeak=0;let c=this._tmp,l=this.hand,u=this.straightTip;for(let e=0;e<a;e++){let d=e/a,f=(e+1)/a,p=n.x+(i.x-n.x)*d,m=n.y+(i.y-n.y)*d,h=n.z+(i.z-n.z)*d,g=d4(p,m,h);c.x=t.x+(r.x-t.x)*d+p/g*s,c.y=t.y+(r.y-t.y)*d+m/g*s,c.z=t.z+(r.z-t.z)*d+h/g*s,p=n.x+(i.x-n.x)*f,m=n.y+(i.y-n.y)*f,h=n.z+(i.z-n.z)*f,g=d4(p,m,h),l.x=t.x+(r.x-t.x)*f,l.y=t.y+(r.y-t.y)*f,l.z=t.z+(r.z-t.z)*f,this.rodDir.x=p/g,this.rodDir.y=m/g,this.rodDir.z=h/g,u.x=l.x+this.rodDir.x*s,u.y=l.y+this.rodDir.y*s,u.z=l.z+this.rodDir.z*s,this._substep(o,(u.x-c.x)/o,(u.y-c.y)/o,(u.z-c.z)/o)}let d=this.P[0];this.rodLoad=this.k*d4(d.x-u.x,d.y-u.y,d.z-u.z),this.fishOn&&this._slack(e),this._updateLength(e),this.time+=e,this._track(e),this._snagCheck(e),this._abrade(e),this._linkTM=0}_abrade(e){let t=this.P,n=this.rigs[this.rig],r=this.wear[this.rig],i=f3[n.leaderFt]+n.tippetLen,a=this.river,o=this._linkTM,s=this.linkT,c=this.rig===`dry`?1:.75,l=0,u=0,d=0,f=0;for(let p=this.lineCount()+1;p<t.length;p++){let m=t[p];if((m.kind===t6.SHOT||m.kind===t6.NYMPH)&&m.onBed&&!m.pinned&&m.y<0){let t=m.kind===t6.NYMPH?0:Math.min(r.length-1,Math.max(0,Math.floor((i-m.s)/.1))),l=o?s[p-1]||0:.6,u=Math.min(2,d4(m.vx,m.vy,m.vz)),d=c6*(a.rockAt?a.rockAt(m.x,m.z):.15)*(l/15)**1.3*(.3+u)*(d3[5]/d3[n.tippetX])**1.5*c*.6;r[t]=Math.min(.9,r[t]+d*e);continue}if(m.kind!==t6.LEADER&&m.kind!==t6.TIPPET)continue;let h=Math.min(r.length-1,Math.max(0,Math.floor((i-m.s)/.1)));if(m.onBed&&m.y<.3){let t=a.rockAt?a.rockAt(m.x,m.z):.15,n=o?Math.max(s[p-1]||0,p<o?s[p]:0):.6,i=Math.min(2,d4(m.vx,m.vy,m.vz)),g=c6*t*(n/15)**1.3*(.3+i)*(d3[5]/m.d)**1.5*c;g>0&&(r[h]=Math.min(.9,r[h]+g*e),g>l&&(l=g,u=m.x,d=m.z,f=t))}m.wear=r[h]}if(this.snag){let t=this.snag,i=c6*.7*(t.T/15)**1.3*.4*(d3[5]/d3[n.tippetX])**1.5*c;r[0]=Math.min(.9,r[0]+i*e),i>l&&(l=i,u=t.x,d=t.z,f=.7)}this.rub.rate=l,this.rub.x=u,this.rub.z=d,this.rub.sharp=f}_weakPoints(){let e=this.rigs[this.rig],t=this.wear[this.rig],n=e.tippetLen,r=f3[e.leaderFt]+n,i=h3(e.tippetX,this.rig===`dry`?`nylon`:`fluoro`),a=h3(e.leaderX,`nylon`),o=0,s=0;for(let e=0;e<t.length&&e*.1<r;e++)(e+.5)*.1<n?o=Math.max(o,t[e]):s=Math.max(s,t[e]);let c=this.knotQ[this.rig],l=[{N:i*c,why:c<.83?`knot`:`pull`,where:`fly`},{N:i*(1-o),why:o>.03?`abrade`:`pull`,where:`tippet`},{N:Math.min(i,a)*l6,why:`joint`,where:`joint`},{N:a*(1-s),why:s>.03?`abrade`:`pull`,where:`leader`}],u=l[0];for(let e of l)e.N<u.N&&(u=e);return{weakest:u,wT:o,wL:s,base:Math.min(i*c,i,Math.min(i,a)*l6,a)}}breakStrength(){return this._weakPoints().weakest.N}breakCause(){let e=this._weakPoints().weakest;return{why:e.why,where:e.where,N:e.N}}wearState(){let e=this._weakPoints();return{tippet:e.wT,leader:e.wL,strength:e.weakest.N,base:e.base}}newTie(e=!0,t=null){if(this.knotQ[this.rig]=t??.76+.19*this._sr(),e){let e=this.rigs[this.rig],t=this.wear[this.rig];for(let n=0;n*.1<e.tippetLen+.05&&n<t.length;n++)t[n]=0}}newLeader(){this.wear[this.rig].fill(0)}_snagCheck(e){let t=this.fly,n=this.P;if(this.snag){let r=this.snag;r.t+=e;let i=n.length-1,a=0;for(;i>0&&a<1.5;)a+=this.R[i-1],i--;let o=n[i],s=o.x-t.x,c=o.y-t.y,l=o.z-t.z,u=d4(s,c,l)||1;s/=u,c/=u,l/=u;let d=s*r.mx+l*r.mz;r.free=r.S*(1-.85*J(-.1,.7,Math.max(d,.9*c))),r.T=this.tension.fishPeak,r.peak=Math.max(r.peak,r.T);let f=this.breakStrength();r.T>Math.min(r.free,f)&&this._unsnag(r.free<=f?`snagfree`:`snagbreak`);return}if(this.fishOn||this.flyLost||t.kind!==t6.NYMPH||t.y>-.03||this.flyState===`air`)return;let r=this.river.bedHeight(t.x,t.z);if(t.y>r+t.r+.006)return;let i=Y(t.vx,t.vz),a=this.river.snagAt?this.river.snagAt(t.x,t.z):.5;if(i<.02||this._sr()>this.snagRate*a*q(i/.3,.15,2.5)*e)return;this._solveChain(n,this.R,this._h||1/1440);let o=this._sr();this.snag={x:t.x,y:t.y,z:t.z,mx:t.vx/i,mz:t.vz/i,S:o<.3?2+5*this._sr():o<.75?7+13*this._sr():20+40*this._sr(),t:0,T:0,peak:0,free:0},t.pinned=!0,t.w0=t.w,t.w=0,t.vx=t.vy=t.vz=0,this.dragOn=!1,this.handHold=!1,this.tension.fish=this.tension.fishPeak=0,this.drift.active=!1,this.events.push({type:`snag`,x:t.x,z:t.z})}_unsnag(e){let t=this.fly,n=this.snag;t.pinned=!1,t.w=t.w0,this.snag=null,e===`snagbreak`&&(this.flyLost=!0),this.events.push({type:e,x:t.x,z:t.z,T:n?n.T:0,cause:e===`snagbreak`?this.breakCause():null})}_slack(e){let t=Math.min(this.handLine,this.payout);if(this.handLine-=t,this.payout-=t,this.slackOut=t,this.tangle>0)this.tangle-=e,(this.tangle<=0||this.handLine<.02)&&(this.tangle=0,this.events.push({type:`untangle`}));else if(t>0&&this.dragOn){let n=t/e,r=this.tangleRisk*Math.max(0,n-.6)*Math.min(1,this.handLine/4)*e;this._tr()<r&&(this.tangle=.45+.35*this._tr(),this.events.push({type:`tangle`,slack:this.handLine}))}let n=this.handLine<.02;n&&!this.onReel&&this.fishOn.hooked&&this.events.push({type:`onreel`,by:this.reelRate>0?`reel`:`run`}),this.onReel=n}_prepare(){let e=this.river,t=this.time,n=this.P,r=this._tmp;for(let i=1;i<n.length;i++){let a=n[i];a.y<.3?(a.y>=-.004?e.surfaceVel(a.x,a.z,t,r):e.velAt(a.x,a.y,a.z,t,r),a.wx=r.x,a.wz=r.z):(a.wx=0,a.wz=0),e.windAt(a.x,Math.max(a.y,.05),a.z,t,r),a.ax=r.x,a.az=r.z,a.bed=e.bedHeight(a.x,a.z),a.cool>0&&(a.cool-=1/120)}}_substep(e,t,n,r){let i=this.P,a=i.length,o=i[0],s=this.straightTip,c=1/this.tipMass,l=(s.x-o.x)**2+(s.y-o.y)**2+(s.z-o.z)**2,u=this.k=this.rodK*(1+l/(this.rodD1*this.rodD1));o.vx+=(u*(s.x-o.x)+this.c*(t-o.vx))*c*e,o.vy+=((u*(s.y-o.y)+this.c*(n-o.vy))*c-w3)*e,o.vz+=(u*(s.z-o.z)+this.c*(r-o.vz))*c*e;for(let t=1;t<a;t++)this._forces(i,t,a,e);this._bend(i,a,e);for(let t=0;t<a;t++){let n=i[t];n.px=n.x,n.py=n.y,n.pz=n.z,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e}let d=this.hand,f=this.rodLen,p=this.R;if(this.fishOn||this.snag){if(this.stripRate>0){let t=Math.min(this.stripRate*e,Math.max(0,this.lineOut-.15));p[0]-=t,this.handLine+=t}if(this.reelRate>0){let t=this.reelRate*e,n=Math.min(t,this.handLine);this.handLine-=n,p[0]-=Math.min(t-n,Math.max(0,this.lineOut-.15))}(this.stripRate>0||this.reelRate>0)&&(this.knotAtTip=this.lineOut<.3),p[0]<.03&&(p[0]=.03),this.giveRate>0&&(p[0]+=this.giveRate*e,this.handLine=Math.max(0,this.handLine-this.giveRate*e)),this._tipOnRod(o,d,f),this._solveChain(i,p,e),this._tipOnRod(o,d,f)}else for(let e=0;e<this.iterations;e++)if(this._tipOnRod(o,d,f),e+this._sweep&1)for(let e=a-2;e>=0;e--)this._link(i,p,e);else for(let e=0;e<a-1;e++)this._link(i,p,e);this.sweepMode===2?this._sweep^=1:this._sweep=this.sweepMode,this._collide(i,a);let m=1/e,h=this.fishOn?1e9:70;for(let e=0;e<a;e++){let t=i[e];t.vx=(t.x-t.px)*m,t.vy=(t.y-t.py)*m,t.vz=(t.z-t.pz)*m;let n=t.vx*t.vx+t.vy*t.vy+t.vz*t.vz;if(n>h*h){let e=h/Math.sqrt(n);t.vx*=e,t.vy*=e,t.vz*=e}}}_bend(e,t,n){let r=this.R;for(let i=1;i<t-1;i++){let t=e[i-1],a=e[i],o=e[i+1];if(!s6[a.kind]||r[i-1]<.07)continue;let s=.5*(r[i-1]+r[i]),c=a.d*a.d,l=(a.kind===t6.LINE?a6:o6)*Math.PI*c*c/64/(s*s*s)*n,u=t.x+o.x-2*a.x,d=t.y+o.y-2*a.y,f=t.z+o.z-2*a.z,p=i>1?l*t.w:0,m=2*l*a.w,h=l*o.w;t.vx-=u*p,t.vy-=d*p,t.vz-=f*p,a.vx+=u*m,a.vy+=d*m,a.vz+=f*m,o.vx-=u*h,o.vy-=d*h,o.vz-=f*h}}_tipOnRod(e,t,n){let r=e.x-t.x,i=e.y-t.y,a=e.z-t.z,o=this.rodDir,s=Math.sqrt(r*r+i*i+a*a)||1e-9,c=Math.max(0,(r*o.x+i*o.y+a*o.z)/s),l=n*(1-.6*(1-c*c))/s;e.x=t.x+r*l,e.y=t.y+i*l,e.z=t.z+a*l}_solveChain(e,t,n){let r=e.length-1;if(!this._cs||this._cs.n<r){let e=r+64,t=()=>new Float64Array(e);this._cs={n:e,nx:t(),ny:t(),nz:t(),C:t(),a:t(),b:t(),c:t(),d:t(),cp:t(),dp:t(),lam:t(),al:t(),L:t()}}let i=this._cs,a=1/(n*n),o=0,s=0,c=r6;for(let n=0;n<r;n++){let r=e[n+1],o=r.kind;o===t6.LINE?c=r6:(o===t6.LEADER||o===t6.TIPPET)&&(c=i6*(r.d/15e-5)**2),i.al[n]=n===0?0:t[n]/c*a,i.L[n]=0}for(let c=0;c<8;c++){let l=0;for(let n=0;n<r;n++){let r=e[n],a=e[n+1],o=a.x-r.x,s=a.y-r.y,c=a.z-r.z,u=Math.sqrt(o*o+s*s+c*c)||1e-9;i.nx[n]=o/u,i.ny[n]=s/u,i.nz[n]=c/u,i.C[n]=u-t[n];let d=Math.abs(i.C[n]+i.al[n]*i.L[n])/t[n];d>l&&(l=d)}if(c>0&&l<1e-4)break;this._thomas(e,0,r);let u=-i.lam[0]*a,d=this.handHold?Math.max(this.gripBrake,this.reelDrag):this.reelDrag;if(this.dragOn&&!(this.tangle>0)&&o+u>d){u=Math.max(0,d-o);let a=u*n*n,s=e[0],c=e[1];if(s.x+=s.w*i.nx[0]*a,s.y+=s.w*i.ny[0]*a,s.z+=s.w*i.nz[0]*a,c.x-=c.w*i.nx[0]*a,c.y-=c.w*i.ny[0]*a,c.z-=c.w*i.nz[0]*a,r>1){this._thomas(e,1,r),this._applyLam(e,1,r);for(let e=1;e<r;e++)i.L[e]+=i.lam[e]}let l=d4(e[1].x-e[0].x,e[1].y-e[0].y,e[1].z-e[0].z);l>t[0]&&(this.payout+=l-t[0],t[0]=l)}else{this._applyLam(e,0,r);for(let e=0;e<r;e++)i.L[e]+=i.lam[e]}o+=u,s+=-i.lam[r-1]*a}this.tension.tip=Math.max(0,o),this.tension.fish=Math.max(0,s),(!this.linkT||this.linkT.length<r)&&(this.linkT=new Float64Array(r+64));for(let e=0;e<r;e++)this.linkT[e]=Math.max(0,-i.L[e]*a);this._linkTM=r,this.tension.fish>this.tension.fishPeak&&(this.tension.fishPeak=this.tension.fish)}_thomas(e,t,n){let r=this._cs;for(let i=t;i<n;i++){let a=e[i].w,o=e[i+1].w;r.b[i]=a+o+r.al[i],r.a[i]=i>t?-a*(r.nx[i-1]*r.nx[i]+r.ny[i-1]*r.ny[i]+r.nz[i-1]*r.nz[i]):0,r.c[i]=i<n-1?-o*(r.nx[i]*r.nx[i+1]+r.ny[i]*r.ny[i+1]+r.nz[i]*r.nz[i+1]):0,r.d[i]=-r.C[i]-r.al[i]*r.L[i]}r.cp[t]=r.c[t]/r.b[t],r.dp[t]=r.d[t]/r.b[t];for(let e=t+1;e<n;e++){let t=r.b[e]-r.a[e]*r.cp[e-1];r.cp[e]=r.c[e]/t,r.dp[e]=(r.d[e]-r.a[e]*r.dp[e-1])/t}r.lam[n-1]=r.dp[n-1];for(let e=n-2;e>=t;e--)r.lam[e]=r.dp[e]-r.cp[e]*r.lam[e+1]}_applyLam(e,t,n){let r=this._cs;for(let i=t;i<n;i++){let t=r.lam[i],n=e[i],a=e[i+1];n.x-=n.w*r.nx[i]*t,n.y-=n.w*r.ny[i]*t,n.z-=n.w*r.nz[i]*t,a.x+=a.w*r.nx[i]*t,a.y+=a.w*r.ny[i]*t,a.z+=a.w*r.nz[i]*t}}_link(e,t,n){let r=e[n],i=e[n+1],a=i.x-r.x,o=i.y-r.y,s=i.z-r.z,c=Math.sqrt(a*a+o*o+s*s)||1e-9,l=c-t[n];if(n===0&&l>0&&this.shooting&&this.handLine>0){let e=Math.min(Math.max(0,l-this.guideFriction*this._h*this._h*(r.w+i.w)),this.handLine);t[0]+=e,this.handLine-=e,this.shotThisTick+=e,l-=e}let u=r.w+i.w,d=l/(c*u);r.x+=a*d*r.w,r.y+=o*d*r.w,r.z+=s*d*r.w,i.x-=a*d*i.w,i.y-=o*d*i.w,i.z-=s*d*i.w}_forces(e,t,n,r){let i=e[t],a=i.kind;if(i.pinned){i.vx=i.vy=i.vz=0;return}if(i.fish){i.fish.lineForces(i,r);return}let o=0,s=0,c=0;if(s6[a]){let r=e[t-1],a=t<n-1?e[t+1]:i;o=a.x-r.x,s=a.y-r.y,c=a.z-r.z;let l=Math.sqrt(o*o+s*s+c*c);l>1e-9?(o/=l,s/=l,c/=l):o=1}if(a===t6.IND){this._indicator(i,r);return}let l=this.fishOn||this.snag;if(i.fl&&i.y<=.0015&&(!l||i.y>-.004)&&i.bed<-.004){i.vy-=w3*r;let e=i.vx-i.wx,t=i.vz-i.wz;if(s6[a]){let n=o,a=c,s=Y(n,a);s>1e-6?(n/=s,a/=s):(n=1,a=0);let l=i.d*.85,u=.5*E3*l*i.len,d=.5*E3*.015*Math.PI*l*i.len,f=.004*i.len,p=.0015*i.len,m=e*n+t*a,h=e-m*n,g=t-m*a,_=Y(h,g),v=1/(1+(d*Math.abs(m)+p)*r*i.w),y=1/(1+(u*_+f)*r*i.w);i.vx=i.wx+m*v*n+h*y,i.vz=i.wz+m*v*a+g*y}else{let n=Y(e,t),a=1/(1+(i.cdAw*n+i.lw)*r*i.w);i.vx=i.wx+e*a,i.vz=i.wz+t*a}}else if((!i.fl||l)&&i.y<0&&i.bed<0){if(i.vy-=w3*(1-E3/i.rho)*r,s6[a]){let e=.5*E3*1.2*i.d*i.len,t=.5*E3*.015*Math.PI*i.d*i.len;_6(i,i.wx,0,i.wz,o,s,c,e,t,.002*i.len,5e-4*i.len,r)}else v6(i,i.wx,0,i.wz,i.cdAw,i.lw,r)}else if(i.vy-=w3*r,s6[a]){let e=.5*T3*1.1*i.d*i.len,t=.5*T3*.015*Math.PI*i.d*i.len;_6(i,i.ax,0,i.az,o,s,c,e,t,0,0,r)}else v6(i,i.ax,0,i.az,i.cdA,0,r)}_indicator(e,t){let n=e.r;e.vy-=w3*t;let r=q(n-e.y,0,2*n);if(r>0&&e.bed<0){let i=Math.PI*r*r*(3*n-r)/3;e.vy+=E3*w3*i*e.w*t;let a=r/(2*n),o=Math.PI*n*n*Math.min(1,a*1.6);v6(e,e.wx,0,e.wz,.5*E3*.8*o,2e-4*a,t),e.vy/=1+45*Math.min(1,a*2)*t}else v6(e,e.ax,0,e.az,e.cdA,0,t)}_collide(e,t){let n=this.river;for(let r=0;r<t;r++){let t=e[r],i=t.bed;if(r===0){t.y<1.2&&(i=n.bedHeight(t.x,t.z),t.y<i+.01&&(t.y=i+.01));continue}if(t.pinned){t.wet=!0,t.onBed=!0;continue}t.y<i+.5&&(i=n.bedHeight(t.x,t.z));let a=i+t.r;if(t.y<a){let e=a-t.y;t.y=a;let n=t.fish?.15:t.kind===t6.NYMPH?.7:.5,r=t.x-t.px,i=t.z-t.pz,o=Y(r,i);if(o>0){if(o<=n*e)t.x=t.px,t.z=t.pz;else{let a=(o-n*e)/o;t.x=t.px+r*a,t.z=t.pz+i*a}}t.fish&&t.py<t.y&&(t.py=t.y),t.onBed=!0}else t.onBed=!1;let o=t.kind;if(t.fish)t.wet=t.y<0;else if(t.fl&&(this.fishOn||this.snag))t.wet=t.y<.003&&i<0;else if(t.fl)t.y<0&&i<-.004?(t.wet||this._splash(t,-t.vy),t.y=0,t.wet=!0):t.y>.003&&(t.wet=!1);else{let e=t.y<(o===t6.IND?g6(t):0)&&i<0;e&&!t.wet&&this._splash(t,-t.vy),t.wet=e}}}_splash(e,t){e.impact=t,e.cool>0||t<.35||(e.cool=.35,this.events.push({type:`splash`,x:e.x,z:e.z,speed:t,kind:e.kind}))}_updateLength(e){let t=this.P,n=this.R,r=this.segLen;if(this.feedRate>0){let t=this.reelCapacity-this.lineOut-this.handLine;this.handLine+=q(this.feedRate*e,0,Math.max(0,t))}let i=this.fishOn||this.snag;if(this.reelRate>0&&!i){let t=this.reelRate*e,r=Math.min(t,this.handLine);this.handLine-=r,n[0]-=q(t-r,0,Math.max(0,this.lineOut-.6))}if(this.shakeRate>0&&!this.fishOn){let t=this.shakeRate*e;n[0]+=t,this.handLine=Math.max(0,this.handLine-t)}if(this.stripRate>0&&!i){let t=this.lineOut-.6,r=q(this.stripRate*e,0,Math.max(0,t));n[0]-=r,this.handLine+=r}for(;n[0]>1.5*r;)this._insert();for(;n[0]<.3*r&&t[1].kind===t6.LINE&&t[2].kind===t6.LINE;)this._remove();n[0]<.03&&(n[0]=.03)}_insert(){let e=this.P,t=this.R,n=e[0],r=e[1],i=this.segLen,a=this._lineParticle(r.kind===t6.LINE?r.s+i:0),o=n.x-r.x,s=n.y-r.y,c=n.z-r.z,l=Math.sqrt(o*o+s*s+c*c),u=l>1e-6?i/l:.5;u>1&&(u=.5),a.x=r.x+o*u,a.y=r.y+s*u,a.z=r.z+c*u,a.px=r.px+(n.px-r.px)*u,a.py=r.py+(n.py-r.py)*u,a.pz=r.pz+(n.pz-r.pz)*u,a.vx=n.vx+(r.vx-n.vx)*.15,a.vy=n.vy+(r.vy-n.vy)*.15,a.vz=n.vz+(r.vz-n.vz)*.15,a.px=a.x-a.vx/1440,a.py=a.y-a.vy/1440,a.pz=a.z-a.vz/1440,a.bed=r.bed,a.wet=r.wet&&n.y<.05,e.splice(1,0,a),t.splice(0,1,t[0]-i,i)}_remove(){let e=this.R,t=e[0]+e[1];this.P.splice(1,1),e.splice(0,2,t)}_track(e){if(this.fishOn||this.snag||this.flyLost){this.drift.active=!1;return}let t=this.fly,n=this.drift,r=this.river,i=this.indicator,a=i||t;if(this.flyState===`air`?(this.airTime+=e,a.wet&&(this.flyState=`water`,this.airTime>.25&&this.events.push({type:`land`,x:a.x,z:a.z,speed:a.impact,fly:{x:t.x,z:t.z},airTime:this.airTime}),n.active=!0,n.time=0,n.dead=0,n.dragTime=0,n.rel=0,n.maxRel=0,n.level=0)):!a.wet&&a.y>.04&&(this.flyState=`air`,this.airTime=0,n.active&&this.events.push({type:`lift`,time:n.time,dead:n.dead}),n.active=!1),!n.active)return;n.time+=e;let o=this._tmp;if(this.rig===`dry`){r.surfaceVel(t.x,t.z,this.time,o);let i=Y(t.vx-o.x,t.vz-o.z),a=1-Math.exp(-e/.3);n.rel+=(i-n.rel)*a}else{i?(r.surfaceVel(i.x,i.z,this.time,o),n.indRel=Y(i.vx-o.x,i.vz-o.z)):n.indRel=0,r.meanVel(t.x,t.z,o);let a=Y(t.vx-o.x,t.vz-o.z),s=1-Math.exp(-e/.25);n.rel+=(a-n.rel)*s,n.nymphDepth=Math.max(0,-t.y),n.nymphAbove=Math.max(0,t.y-r.bedHeight(t.x,t.z)),n.nymphRel=n.rel}n.settled=n.time>.8;let[s,c]=this.rig===`nymph`?[.18,.35]:[.06,.15];n.level=n.settled?n.rel<s?0:n.rel<c?1:2:-1,n.level===0?n.dead+=e:n.level===2&&(n.dragTime+=e),n.maxRel=Math.max(n.maxRel||0,n.rel)}slack(){let e=this.P,t=0;for(let n=0;n<e.length-1;n++)t+=Y(e[n+1].x-e[n].x,e[n+1].z-e[n].z);let n=e[0],r=this.fly;return Math.max(0,t-Y(r.x-n.x,r.z-n.z))}endState(e,t){let n=this.P[0],r=this.fly,i=r.x-n.x,a=r.y-n.y,o=r.z-n.z,s=this.lineOut+this.tailLength();return{straight:Math.sqrt(i*i+a*a+o*o)/s,along:i*e+o*t,height:r.y}}};function g6(e){return e.r}function _6(e,t,n,r,i,a,o,s,c,l,u,d){let f=e.vx-t,p=e.vy-n,m=e.vz-r,h=f*i+p*a+m*o,g=f-h*i,_=p-h*a,v=m-h*o,y=Math.sqrt(g*g+_*_+v*v),b=1/(1+(c*Math.abs(h)+u)*d*e.w),x=1/(1+(s*y+l)*d*e.w);e.vx=t+h*b*i+g*x,e.vy=n+h*b*a+_*x,e.vz=r+h*b*o+v*x}function v6(e,t,n,r,i,a,o){let s=e.vx-t,c=e.vy-n,l=e.vz-r,u=1/(1+(i*Math.sqrt(s*s+c*c+l*l)+a)*o*e.w);e.vx=t+s*u,e.vy=n+c*u,e.vz=r+l*u}var y6=Math.PI/180,b6=Math.cos(14*y6),x6={u:.1,y:-.42},S6=.35,C6=e=>Math.atan2(Math.sin(e),Math.cos(e)),w6=e=>(e=q(e,0,1))*e*(3-2*e),T6=.25,E6=.14,eb=e=>e<=0||e>=1?0:e<T6?w6(e/T6):e>.86?1-w6((e-1+E6)/E6):1,tb={len:.7,t:.38,back:.17},nb=200,rb=[0],ib=[0];for(let e=1;e<=nb;e++)rb[e]=rb[e-1]+eb((e-.5)/nb)/nb,ib[e]=ib[e-1]+(rb[e-1]+rb[e])/2/nb;var ab=rb[nb],ob=ib[nb],sb=e=>{let t=q(e,0,1)*nb,n=Math.min(199,Math.floor(t));return(ib[n]+(ib[n+1]-ib[n])*(t-n))/ob},cb=class e{static opts={pickLen:8.2306,maxCarry:13.433,shoot0:1.7181,shootK:.6224,v0:38.2243,vL:1.5546,vB:1.1475,vS:1.4289,backTh:39.64,fwdTh:40.5259,p:2.779,aimH:2.91,fcUp:5.8753,wait:.7256,tug:2.1938,haul:.1774,slack:.0194,sag:.56,drift:16.0186,liftT:.3505,lower:45.7583,foreB:9.8268,foreF:47.8242,liftB:.086,liftF:-.0104,backUp:6.4014,liftTh:41.3767,reach:50,reachSlack:.8,arcK:1.8586,elbB:.0576,elbF:.1283,soft:18,light:.3,lever:0};static optsNymph={pickLen:6.4396,maxCarry:11.9962,shoot0:.8807,shootK:.6478,v0:32.0619,vL:1.5258,vB:.9023,vS:.7352,backTh:35.557,fwdTh:32.5645,p:3.1428,aimH:4.7361,fcUp:11.2293,wait:.785,tug:2.8709,haul:.3368,slack:-.0112,sag:1.7,drift:12.6155,liftT:.5141,lower:47.5698,foreB:-.2607,foreF:48.4044,liftB:-4e-4,liftF:-.0621,backUp:1.616,liftTh:25.8573,reach:50,reachSlack:.8,arcK:.5102,elbB:.0156,elbF:.0347};static optsFor(t){return t===`nymph`&&e.optsNymph?e.optsNymph:e.opts}static MAXD=20;static{for(let t of[e.opts,e.optsNymph])t.reach??=50,t.reachSlack??=.8,t.arcK??=0,t.elbB??=0,t.elbF??=0,t.soft??=18,t.light??=.3,t.lever??=0}constructor(t,n,r,i={}){this.o=e.optsFor(n.rig),this.hold=i.hold||(()=>!1),this.getAim=i.getAim||null,this.an=t,this.holdMode=!1,this.holdCount=0;let a=n.fly,o=t.eye();this.fromWater=a.wet||a.y<.1||n.lineOut<3,this.plane=this.fromWater?Math.atan2(-(a.x-o.x),-(a.z-o.z)):t.bodyYaw,this._aim(t,n,r),this.phase=`prep`,this.t=0,this._mark(t,n),this.fromWater||this._next(t,n,`back`)}_mark(e,t){this.th0=e.theta,this.hf0=e.hf,this.hu0=e.hu,this.hand0=t.handLine}_aim(t,n,r){let i=this.o,a=t.eye(),o=Y(r.x-a.x,r.z-a.z);if(this.clamped=o>e.MAXD,this.clamped){let t=e.MAXD/o;r={...r,x:a.x+(r.x-a.x)*t,z:a.z+(r.z-a.z)*t,dist:e.MAXD}}this.target=r,this.D=Y(r.x-a.x,r.z-a.z),this.heading=Math.atan2(-(r.x-a.x),-(r.z-a.z)),this.need=Math.max(1.5,(this.D-.85*n.rodLen)*(1+i.slack)+i.sag-n.tailLength()),this.Ld=this.need,this.carry=q((this.need-i.shoot0)/(1+i.shootK),Math.min(this.need,3.5),i.maxCarry)}_tip(e,t){let n=e.eye(),r=t.P[0],i=Math.sin(e.heading),a=Math.cos(e.heading);return{u:-(r.x-n.x)*i-(r.z-n.z)*a,y:r.y}}_bent(e,t){let n=e.rodLen,r=t/e.rodK;for(let n=0;n<12;n++)r=.5*(r+t/(e.rodK*(1+(r/e.rodD1)**2)));let i=Math.asin(q(r/n,-.75,.75));return{ph:i,Lc:n*(1-.6*Math.sin(i)**2)}}_hand(e,t,n,r){let i=Math.sin(r);e.theta=e.thetaTarget=r,e.hf=q(t-(.16+.22*i),-.7,.75),e.hu=q(n-(e.eye().y-.48-.12*i),-.45,.7)}_begin(e,t,n,r,i,a,o,s,c){let l=this._tip(t,n),u=t.eye(),d=Math.sin(t.heading),f=Math.cos(t.heading),p=n.hand,m=n.rodLen,h=-(p.x-u.x)*d-(p.z-u.z)*f,g=Math.atan2(l.u-h,Math.max(.05,(l.y-p.y)/b6)),_={u:x6.u+c,y:u.y+x6.y+s},v=q(Math.atan2(h-x6.u,p.y-(u.y+x6.y)),-.6,1.9),y={u:h-S6*Math.sin(v),y:p.y-S6*Math.cos(v)},b=_.u+S6*Math.sin(r)+m*Math.sin(i),x=Math.max(.8,Math.abs(b-l.u)),S=n.tipMass;for(let e=1;e<n.P.length;e++)S+=n.P[e].m;let C=x*ab/(a*ob);this.k={A:l,Bu:b,T:C,a:a/(C*ab),m:S,dir:Math.sign(b-l.u)||1,E0:y,E1:_,w0:g-v,w1:i-r,slope:o},this.phase=e,this.t=0,this.hand0=n.handLine}_stroke(e,t){let n=this.k,r=this.t/n.T,i=sb(r),a=w6(i/.6),{ph:o,Lc:s}=this._bent(t,n.dir*n.m*n.a*eb(r)),c=n.w0+(n.w1-n.w0)*i**+this.o.p,l=n.E0.u+(n.E1.u-n.E0.u)*a,u=n.E0.y+(n.E1.y-n.E0.y)*a,d=n.A.u+(n.Bu-n.A.u)*i,f=e=>l+S6*Math.sin(e)+s*Math.sin(e+c),p=-1.1,m=1.9;for(let e=0;e<22;e++){let e=(p+m)/2;f(e)<d?p=e:m=e}let h=(p+m)/2,g=n.A.y+Math.abs(d-n.A.u)*n.slope,_=u+(S6*Math.cos(h)+s*Math.cos(h+c))*b6,v=e.eye().y+x6.y;return u=q(u+q(g-_,-.05,.1)*a,Math.min(u,v-.08),Math.max(v+.13,n.E0.y+(v+.13-n.E0.y)*a)),this._hand(e,l+S6*Math.sin(h),u+S6*b6*Math.cos(h),h+c+o),r>.45&&r<=1&&(t.stripRate=this.o.haul/(.55*n.T)),r>=1}_speed(e){let t=this.o;return(t.v0+t.vL*e.lineOut)*e.gear.lineM**+-t.light*(e.rodLen/2.5)**t.lever}_more(e){return this.holdMode&&this.hold()?!0:this.count>=5?!1:this.need-e.lineOut>this.o.shoot0+this.o.shootK*e.lineOut+.3||Math.abs(C6(this.heading-this.plane))>6*y6}_next(e,t,n){let r=this.o,i=this._tip(e,t),a=t.lineOut-8,o=r.arcK*a+r.soft*(S3*t.gear.lineM/t.rodK*(2.5/t.rodLen)**2-1),s=q(.5+a/8,0,1.3);if(n===`pick`||n===`back`)this._begin(n,e,t,(r.foreB-.4*o)*y6,-q(r.backTh+o,8,60)*y6,this._speed(t)*r.vB,Math.tan(r.backUp*y6),r.liftB,-r.elbB*s);else{this.fwdFalse=this._more(t);let n=q(this.need-t.lineOut,0,8),a=this.fwdFalse?Math.tan(r.fcUp*y6):(r.aimH-i.y)/this.D;this._begin(`fwd`,e,t,(r.foreF+.4*o)*y6,q(r.fwdTh+o,15,66)*y6,this._speed(t)+(this.fwdFalse?0:r.vS*n),a,r.liftF,r.elbF*s)}}update(e,t,n){let r=this.o;this.t+=e,n.stripRate=0,n.shooting=!1,n.feedRate=0,n.pullOff=-1,this.phase!==`present`&&this.phase!==`tidy`&&(t.yawOff*=Math.exp(-e*8)),t.bodyYaw+=C6(this.plane-t.bodyYaw)*(1-Math.exp(-e*(this.phase===`waitBack`?9:12)));let i=n.endState(-Math.sin(t.bodyYaw),-Math.cos(t.bodyYaw)),a=2.1*(n.lineOut+n.tailLength())/this._speed(n)+.25,o=(i.straight-(this.st??i.straight))/e;this.st=i.straight,this.sr=(this.sr??0)+(o-(this.sr??0))*Math.min(1,e*25);let s=e=>this.t>.15&&i.along*e>0&&(i.straight>r.wait||i.straight>.55&&this.sr<r.tug)||this.t>a;switch(this.phase){case`prep`:{let i=w6(this.t/.3);t.theta=t.thetaTarget=this.th0+(66*y6-this.th0)*i,t.hf=this.hf0*(1-i),t.hu=this.hu0*(1-i);let a=n.lineOut>r.pickLen+.1,o=n.slack()>.4&&this.t<5&&n.lineOut>2;a?n.stripRate=4:o&&(n.stripRate=2.5);let s=!a&&!o&&this._pull(e,n,this._shootLine(t,n));if(i>=1&&!a&&!o&&!s){let e=t.eye(),r=n.hand;this.H0={u:-(r.x-e.x)*Math.sin(t.heading)-(r.z-e.z)*Math.cos(t.heading),y:r.y},this.phase=`lift`,this.t=0}break}case`lift`:{let e=w6(this.t/(r.liftT*1.2)),i=this.H0,a=t.eye(),o=55*y6,s=x6.u+S6*Math.sin(o),c=a.y+x6.y+S6*b6*Math.cos(o),l=66*y6+(r.liftTh-66)*y6*e;this._hand(t,i.u+(s-i.u)*e,i.y+(c-i.y)*e,l),this.t>=r.liftT&&(this.holdMode=this.hold(),this.count=0,this._next(t,n,`pick`));break}case`pick`:case`back`:if(this._stroke(t,n)){if(this.phase=`waitBack`,this.t=0,this._mark(t,n),this.holdMode&&this.getAim){let e=this.getAim();e&&this._aim(t,n,e)}this.plane=C6(this.plane+q(C6(this.heading-this.plane),-55*y6,55*y6))}break;case`waitBack`:t.theta=t.thetaTarget=this.th0-r.drift*y6*w6(this.t/.35),n.shooting=this.hand0-n.handLine<r.haul,n.shooting||this._pull(e,n,this._shootLine(t,n)+r.haul),s(-1)&&this._next(t,n,`fwd`);break;case`fwd`:this._stroke(t,n)&&(this._mark(t,n),this.fwdFalse?(this.holdCount++,this.count=(this.count||0)+1,this.give=Math.min(r.haul+q(this.carry-n.lineOut-r.haul,0,1.8),n.handLine),this.phase=`waitFwd`):(this.shot0=n.lineOut,this.phase=`present`),this.t=0,this.hand0=n.handLine);break;case`waitFwd`:t.theta=t.thetaTarget=this.th0+.5*r.drift*y6*w6(this.t/.35),n.shooting=this.hand0-n.handLine<this.give,s(1)&&this._next(t,n,`back`);break;case`present`:{this.reach===void 0&&(this.reach=this._reach(t)),t.yawOff=this.reach*w6((this.t-.22)/.6),n.shooting=n.lineOut<this.need+(this.t>.22?n.rodLen*.9*(1-Math.cos(this.reach))+r.reachSlack*Math.abs(this.reach):0);let e=w6((this.t-.25)/.9);if(t.theta=t.thetaTarget=this.th0+(r.lower*y6-this.th0)*e,t.hf=this.hf0*(1-e),t.hu=this.hu0*(1-e),n.drift.active&&this.t>.5||this.t>3.5){if(!n.drift.active)return!0;this.phase=`tidy`,this.t=0}break}case`tidy`:{t.follow=!0,t.followDrift(e,n);let r=n.rig===`nymph`;if(n.slack()>(r?2:2.2)&&n.drift.active&&this.t<2&&!n.fishOn)n.stripRate=r?.6:.7;else return!0}}return!1}_shootLine(e,t){let n=Math.abs(this._reach(e));return this.need-t.lineOut+.25+t.rodLen*.9*(1-Math.cos(n))+this.o.reachSlack*n}_pull(e,t,n){if(this.pT===void 0){if(t.handLine>=n-.05||t.lineOut+t.handLine>=t.reelCapacity-.1)return!1;this.pT=0}this.pT+=e;let r=this.pT%(tb.t+tb.back),i=r<tb.t;return t.handLine>=n-.05||t.lineOut+t.handLine>=t.reelCapacity-.1?(this.pT=void 0,!1):(t.pullOff=i?r/tb.t:1-(r-tb.t)/tb.back,i&&(t.feedRate=tb.len/tb.t),!0)}_reach(e){let t={x:0,y:0,z:0},n=0;for(let r of[.35,.65,1])e.river.surfaceVel(e.x+(this.target.x-e.x)*r,e.z+(this.target.z-e.z)*r,0,t),n+=(t.x*Math.cos(this.plane)-t.z*Math.sin(this.plane))/3;return q(n/.35,-1,1)*this.o.reach*y6}finish(e,t){e.follow=!!t.drift.active,t.shooting=!1,t.stripRate=0,t.feedRate=0,t.pullOff=-1,e.thetaTarget=e.theta}},lb={handle:.3,butt:.085,len:.42,wid:.3,bag:.32},ub={reach:.65,pull:.75,dip:.55,lift:.45,miss:.6,bag:2.8,release:1.4,stow:.75,clip:.5},db={reach:`pull`,pull:`dip`,dip:`hold`,miss:`dip`,bag:`release`,release:`stow`,stow:`clip`,clip:`back`},fb={min:.55,max:1.05,right:Math.PI/180*-20,left:Math.PI/180*80},pb=.9,mb=(e=0,t=0,n=0)=>({x:e,y:t,z:n}),hb=(e,t,n=1)=>mb(e.x+t.x*n,e.y+t.y*n,e.z+t.z*n),gb=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,_b=e=>{let t=d4(e.x,e.y,e.z)||1;return mb(e.x/t,e.y/t,e.z/t)},vb=(e,t)=>mb(e.y*t.z-e.z*t.y,e.z*t.x-e.x*t.z,e.x*t.y-e.y*t.x),yb=(e,t)=>_b(hb(e,t,-gb(t,e))),bb=e=>(e=q(e,0,1))*e*(3-2*e),xb=e=>Math.atan2(Math.sin(e),Math.cos(e));function Sb(e){return hb(e.grip,e.axis,lb.handle+lb.len/2)}function Cb(e,t,n,r){let i=mb(0,1,0),a=t.x-e.x,o=t.z-e.z,s=Y(a,o)||1,c=mb(a/s,0,o/s);if(r){let e=Math.atan2(c.x,c.z),t=e+q(xb(Math.atan2(r.x,r.z)-e),-.52,.52);c=mb(Math.sin(t),0,Math.cos(t))}let l=hb(mb(c.x*Math.cos(n),0,c.z*Math.cos(n)),i,-Math.sin(n));return{grip:hb(t,l,-(lb.handle+lb.len/2)),axis:l,normal:hb(mb(c.x*Math.sin(n),0,c.z*Math.sin(n)),i,Math.cos(n))}}function wb(e,t,n){let r=t.eye(),i=t.bodyYaw,a=mb(0,1,0),o=mb(-Math.sin(i),0,-Math.cos(i)),s=mb(Math.cos(i),0,-Math.sin(i)),c=hb(hb(r,a,-.24),s,-.19),l,u,d,f=n&&n.hoopC?n.hoopC:hb(hb(mb(t.x,0,t.z),o,.9),s,-.3);switch(e){case`mount`:l=hb(hb(hb(c,o,-.17),s,.13),a,.03),u=_b(hb(mb(0,-1,0),s,.22)),d=yb(o,u);break;case`side`:l=hb(hb(hb(c,s,-.3),a,-.1),o,.08),u=_b(hb(hb(mb(-s.x,0,-s.z),o,.6),a,-.3)),d=yb(hb(o,a,1),u);break;case`ready`:l=hb(hb(hb(c,o,.34),a,-.36),s,.05),u=_b(hb(hb(o,a,-.3),s,-.12)),d=yb(a,u);break;case`water`:return Cb(t,mb(f.x,-.03,f.z),Math.PI/180*40,n&&n.face);case`lifted`:return Cb(t,mb(f.x,.13,f.z),Math.PI/180*28,n&&n.face);case`bag`:return Cb(t,mb(f.x,0,f.z),Math.PI/180*24,n&&n.face);case`release`:return Cb(t,mb(f.x,-.11,f.z),Math.PI/180*44,n&&n.face)}return{grip:l,axis:u,normal:d}}var Tb=class{constructor(){this.state=`back`,this.t=0,this.hoopC=null,this.target=null,this.vel=mb(),this.speed=0,this.fish=null,this.judge=!1,this.result=null,this.over=null,this.bag=null,this.bagDrawn=null,this.axisDrawn=null,this.pose=null}get busy(){return this.state!==`back`}get ready(){return[`reach`,`pull`,`dip`,`hold`,`miss`].includes(this.state)}get waiting(){return this.state===`hold`||this.state===`dip`&&this.t>ub.dip*.6}start(e,t){if(this.state!==`back`)return;this.state=`reach`,this.t=0,this.fish=null,this.result=null,this.over=null;let n=e.bodyYaw,r=n+q(xb((t?Math.atan2(-(t.pos.x-e.x),-(t.pos.z-e.z)):n)-n)+.15,fb.right,fb.left);this.hoopC=mb(e.x-Math.sin(r)*.9,0,e.z-Math.cos(r)*.9),this.face=null,this.slow=!1,this.yaw0=n,this.vel=mb(),this.speed=0}cancel(){this.ready&&(this.state=`stow`,this.t=0,this.pose=null)}lift(){return this.state===`hold`&&(this.state=`lift`,this.t=0,this.judge=!0,this.result=null,!0)}netted(e){this.fish=e,this.result=`ok`}capture(e){if(!this.pose)return{inside:!1,dist:9};let t=this.pose,n=Sb(t),r=mb(e.x-n.x,e.y-n.y,e.z-n.z),i=gb(r,t.axis),a=gb(r,vb(t.axis,t.normal)),o=gb(r,t.normal);return{inside:(i/(lb.len/2))**2+(a/(lb.wid/2))**2<1&&o>-.2&&o<.12,dist:Y(r.x,r.z)}}_place(e,t){let n=this.yaw0??t.bodyYaw,r=this.target||this.hoopC,i=r.x-t.x,a=r.z-t.z,o=Y(i,a)||1,s=n+q(xb(Math.atan2(-i,-a)-n),fb.right,fb.left);o=q(o,fb.min,fb.max);let c=t.x-Math.sin(s)*o,l=t.z-Math.cos(s)*o,u=this.hoopC,d=c-u.x,f=l-u.z,p=Y(d,f),m=Math.min(p,(this.slow?.25:pb)*e),h=u.x,g=u.z;p>1e-4&&(u.x+=d/p*m,u.z+=f/p*m);let _=1-Math.exp(-e/.12);this.vel.x+=((u.x-h)/e-this.vel.x)*_,this.vel.z+=((u.z-g)/e-this.vel.z)*_,this.speed=Y(this.vel.x,this.vel.z)}update(e,t,n){if(this.state===`back`){this.pose=null,this.speed=0;return}if(this.t+=e,this.ready&&(!(n&&n.hooked)||this.putAway)&&(this.putAway=!1,this.cancel()),this.state===`reach`||this.state===`pull`||this.state===`dip`||this.state===`hold`||this.state===`miss`?this._place(e,t):(this.vel.x=this.vel.z=0,this.speed=0),n&&this.ready&&this.hoopC){let t=n.pos.x-this.hoopC.x,r=n.pos.z-this.hoopC.z,i=Y(t,r);if(!this.face)this.face=mb(t/(i||1),0,r/(i||1));else if(i>.6){let n=Math.atan2(t,r),i=Math.atan2(this.face.x,this.face.z),a=i+q(xb(n-i),-1.2*e,1.2*e);this.face.x=Math.sin(a),this.face.z=Math.cos(a)}}let r=ub[this.state];if(r!==void 0&&this.t>=r&&(this.state=this.state===`lift`?this.fish?`bag`:`miss`:db[this.state],this.t=0),this.pose=this.waiting||this.state===`lift`&&this.t<.12?wb(`water`,t,this):null,this.state!==`hold`&&this.state!==`dip`&&(this.over=null),this.fish){let e=wb(this.state===`release`?`release`:`bag`,t,this);this.bag=this.bagDrawn||hb(hb(Sb(e),e.normal,-lb.bag*.55),mb(0,-1,0),.04)}else this.bag=null}},Eb=Math.PI/180,e8=14*Eb,t8=-20*Eb,n8=-32*Eb,r8={len:.6,pull:.42,back:.26},i8=class{constructor(e){this.river=e,this.x=0,this.z=0,this.camYaw=.35,this.camPitch=-.16,this.bodyYaw=this.camYaw,this.yawOff=0,this.theta=55*Eb,this.thetaTarget=this.theta,this.follow=!1,this.hf=0,this.hu=0,this.hr=0,this.cantOff=0,this.maxRodRate=14,this.eyeH=1.68,this.script=null,this.rodControl=!1,this.net=new Tb}get heading(){return this.bodyYaw+this.yawOff}eye(e={}){let t=this.river.bedHeight(this.x,this.z);return e.x=this.x,e.y=Math.max(t+this.eyeH,.55),e.z=this.z,e}pose(e={hand:{},dir:{}}){let t=this.eye(this._e||={}),n=this.heading,r=this.theta,i=-Math.sin(n),a=-Math.cos(n),o=Math.cos(n),s=-Math.sin(n),c=Math.sin(r),l=Math.cos(r),u=.16+.22*c+this.hf,d=-.12*c+this.hu;e.hand.x=t.x+o*(.24+this.hr)+i*u,e.hand.y=t.y-.48+d,e.hand.z=t.z+s*(.24+this.hr)+a*u;let f=e8+this.cantOff,p=Math.cos(f),m=Math.sin(f);return e.dir.x=i*c+o*m*l,e.dir.y=p*l,e.dir.z=a*c+s*m*l,e}update(e,t,n){if(n&&(n.shakeRate=0),t.look&&(this.camYaw-=t.look.dx*.0022,this.camPitch=q(this.camPitch-t.look.dy*.0022,-1.3,1)),t.rod&&this.script&&(this.script.finish?.(this,n),this.script=null),t.rod){this.thetaTarget=q(this.thetaTarget-t.rod.dy*.0065,-75*Eb,100*Eb);let e=-t.rod.dx*.0016;this.camYaw+=e,this.bodyYaw+=e,this.rodControl=!0}else this.rodControl=!1;if(t.wheel&&(this.thetaTarget=q(this.thetaTarget+t.wheel*.0012,-75*Eb,100*Eb)),t.bow&&!this.script?(this._preBow===void 0&&(this._preBow=this.thetaTarget),this.thetaTarget=82*Eb,this._easeUp=!1):!t.bow&&this._preBow!==void 0&&(this.thetaTarget=this._preBow,this._preBow=void 0,this._easeUp=!0),this.script)this.script.update(e,this,n)&&(this.script.finish?.(this,n),this.script=null);else{if(!this.rodControl&&!this.net.busy){let t=a8(this.camYaw-this.bodyYaw);this.bodyYaw+=t*(1-Math.exp(-e*2.2))}!this.rodControl&&n&&n.drift.active||(this.follow=!1),this.follow?this.followDrift(e,n):this.yawOff*=Math.exp(-e*2.5),this.river.still&&n&&n.drift.active&&!n.fishOn&&!this.rodControl&&!this.net.busy&&!t.bow&&(this.thetaTarget+=(76*Eb-this.thetaTarget)*(1-Math.exp(-e*1.5)));{let t=Math.exp(-e*4);this.hr*=t,this.cantOff*=t}if(t.sweep&&this.net.busy||(this.leadShort=!1),n&&n.fishOn&&n.fishOn.hooked||(this.leading=!1,n&&(n.giveRate=0),this.autoLand&&(this.net.fish?this.autoLand=null:this._endLand(`lost`))),this.rodControl)this._forearm(e);else if(this.net.busy&&n&&n.fishOn&&n.fishOn.hooked){let t=q((25*Eb-this.theta)/(35*Eb),0,1),n=1-Math.exp(-e*4);this.hf+=(-.03*t-this.hf)*n,this.hu+=(.15*t-this.hu)*n}else{let t=Math.exp(-e*3);this.hf*=t,this.hu*=t}let r=n&&n.fishOn;this._fought&&!(r&&r.hooked)&&(this._fought=!1,this.thetaTarget<45*Eb&&(this.thetaTarget=55*Eb,this._easeUp=!0)),r&&r.hooked&&(this._fought=!0,r.rodUp||(r.rodUp=!0,this.thetaTarget>25*Eb&&!t.bow&&(this.thetaTarget=25*Eb,this._easeUp=!0)),r.stamina<.2&&n.lineOut<1&&(n.stripRate>0||n.reelRate>0)&&!t.bow&&!this.net.busy&&(this.thetaTarget=Math.max(-8*Eb,this.thetaTarget-.6*e)),this.autoLand&&this._autoLand(e,n,r,t),this.net.busy&&t.sweep&&!t.bow&&this.net.hoopC&&this._lead(e,n),this.leading=this.net.waiting&&this.theta<15*Eb&&n.lineOut<.6,n.giveRate=this.leading&&n.tension.fish>.4&&n.lineOut<.55?.25:0,this.thetaTarget=Math.max(this.thetaTarget,n8)),this.highStick=!!(r&&r.hooked)&&this.theta<t8&&!(this.script instanceof d8)&&!this._easeUp;let i=this.thetaTarget-this.theta,a=(this._easeUp?2.5:this.maxRodRate)*e;this.theta+=q(i,-a,a),this._easeUp&&Math.abs(i)<.01&&(this._easeUp=!1)}n&&this.net.update(e,this,n.fishOn),t.move&&(t.move.f||t.move.r)&&this._wade(e,t.move)}followDrift(e,t){let n=t.P,r=n[Math.min(n.length-1,14)],i=this._v||={x:0,y:0,z:0},a=this.heading;this.river.surfaceVel(r.x,r.z,t.time,i);let o=i.x*Math.cos(a)-i.z*Math.sin(a);t.shakeRate=t.slack()<.9&&t.lineOut<t.reelCapacity-6?.55:0,this.yawOff=q(this.yawOff-o/(.3+t.rodLen*Math.max(.4,Math.sin(this.theta)))*e,-60*Eb,60*Eb)}_forearm(e){let t=Math.sin(this.theta),n=this.theta/Eb,r=(q((n+36)/76,0,1)*50-2)*Eb,i=q((66-n)/26,0,1),a=i*i*(3-2*i),o=x6.u+S6*Math.sin(r),s=x6.y+S6*b6*Math.cos(r),c=1-Math.exp(-e*22);this.hf+=(a*(o-(.16+.22*t))-this.hf)*c,this.hu+=(a*(s+.48+.12*t)-this.hu)*c}_wade(e,t){let n=this.camYaw,r=-Math.sin(n),i=-Math.cos(n),a=Math.cos(n),o=-Math.sin(n),s=r*t.f+a*t.r,c=i*t.f+o*t.r,l=Y(s,c)||1,u=1.1/(1+this.river.depth(this.x,this.z)*1.5)*Math.min(1,l);s=s/l*u*e,c=c/l*u*e;let d=this.x+s,f=this.z+c,p=this.river.depth(d,f),m=this.river.bedHeight(this.x,this.z),h=this.river.bedHeight(d,f);if(p>1.05||h-m>.35)return;let g=this.river.wade||{x0:-60,x1:70,z0:-40,z1:25};d<g.x0||d>g.x1||f<g.z0||f>g.z1||(this.x=d,this.z=f)}startAutoCast(e,t,n){this.script?.finish?.(this,t),this.script=new cb(this,t,e,n)}startNet(e){let t=this.net,n=e.fishOn;return this.landHow=null,this.autoLand?(this._endLand(`abort`),`cancel`):t.busy?`busy`:!n||!n.hooked?`nofish`:Y(n.pos.x-this.x,n.pos.z-this.z)>6?`far`:(this.autoLand={phase:`reel`,t:0,why:null,how:e.handLine>.3?`strip`:`reel`},this.landHow=this.autoLand.how,e.lineOut<=.32&&this._drawNet(n),n.state===`tired`?`ok`:`fresh`)}_drawNet(e){let t=this.net,n=a8(Math.atan2(-(e.pos.x-this.x),-(e.pos.z-this.z))-this.bodyYaw),r=this.bodyYaw+q(n,-15*Eb,60*Eb),i=q(Y(e.pos.x-this.x,e.pos.z-this.z)-.6,.7,.95);this.stripFish(0,!1),t.start(this,e),t.target={x:this.x-Math.sin(r)*i,z:this.z-Math.cos(r)*i},this.autoLand.phase=`net`,this.autoLand.t=0}_endLand(e,t){this.net.ready?this.net.cancel():this.net.busy&&!this.net.fish&&(this.net.putAway=!0),e===`slow`&&t&&t.state===`tired`&&(e=`retry`),e!==`lost`&&this.thetaTarget<20*Eb&&(this.thetaTarget=25*Eb,this._easeUp=!0),this.autoLand=null,this.landEnd=e}_autoLand(e,t,n,r){let i=this.autoLand,a=this.net;if(i.t+=e,a.fish){this.autoLand=null;return}switch(i.phase){case`reel`:i.how===`reel`?t.reelRate=1:t.stripRate=this.stripFish(e,!0),t.handHold=!1,(t.lineOut<=.32||i.t>25)&&this._drawNet(n);break;case`net`:a.state===`hold`&&a.speed<.05&&(i.phase=`lead`,i.t=0);break;case`lead`:{if(i.run)break;if(t.lineOut>.45){t.stripRate=.5,r.sweep=!1,i.t-=e*.5;break}r.sweep=this.theta>-10*Eb,n.state===`tired`&&!i.beaten&&(i.beaten=!0,i.t=0);let o=a.over;if(a.state===`hold`&&o&&o.frac>=.8&&o.aligned)a.lift(),i.phase=`lift`,i.t=0;else if(i.t>12&&!i.again){let e=this.x-n.pos.x,t=this.z-n.pos.z,r=Y(e,t)||1,o=Math.min(.45,Math.max(0,r-.6));a.target={x:n.pos.x+e/r*o,z:n.pos.z+t/r*o},a.slow=!0,i.again=!0,i.t=0}else i.t>12&&this._endLand(`slow`,n);break}case`lift`:a.state===`hold`&&(i.phase=`lead`,i.t=0)}if(!this.autoLand||i.phase===`reel`)return;let o=n.state===`run`||n.state===`jump`||n.state===`air`;if(o&&!i.run){if(i.runs=(i.runs||0)+1,i.runs>=3){this._endLand(`green`);return}i.run={t:0},this.landNote=`run`,r.sweep=!1,this.thetaTarget<25*Eb&&(this.thetaTarget=25*Eb,this._easeUp=!0)}i.run&&(i.run.t+=e,r.sweep=!1,Y(n.pos.x-this.x,n.pos.z-this.z)>6||t.lineOut>2.2?this._endLand(`bolt`):o||(i.run=null,i.phase===`lift`&&(i.phase=`lead`)))}_lead(e,t){this.thetaTarget-=.25*e;let n=this.net.hoopC,r=this.net.yaw0??this.bodyYaw,i=r+q(a8(Math.atan2(-(n.x-this.x),-(n.z-this.z))-r),-50*Eb,50*Eb);this.bodyYaw+=q(a8(i-this.bodyYaw),-.6*e,.6*e),this.leadShort=t.lineOut>.6}stripFish(e,t){if(!t)return this.stripT=0,this.stripPos=0,this.stripPull=!1,0;let{len:n,pull:r,back:i}=r8,a=this.stripT=((this.stripT||0)+e)%(r+i);if(a<r){let e=Math.PI*a/r;return this.stripPos=n*(1-Math.cos(e))/2,this.stripPull=!0,n*Math.PI*Math.sin(e)/(2*r)}return this.stripPos=n*(1+Math.cos(Math.PI*(a-r)/i))/2,this.stripPull=!1,0}startMend(e,t){this.follow=!1,this.script||=new u8(this,e)}startStrike(e){this.script?.finish?.(this,e),this.script=new d8(this)}startRollCast(e,t){this.script?.finish?.(this,t),this.script=new l8(this,t,e)}};function a8(e){for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e}var o8=e=>1-Math.cos(Math.PI/2*q(e,0,1)),s8=e=>(e=q(e,0,1))*e*(3-2*e),c8=(e,t)=>{e=q(e,0,1);let n=1/(1-t);return e<t?n*e*e/(2*t):e>1-t?1-n*(1-e)**2/(2*t):n*(e-t/2)},l8=class e{static opts={lift:1.696,ramp:.346,backTh:-30.465,tilt:21.145,hu:.322,hf:-.102,hr:.074,hang:.847,fT:.15,fTh:63.167,fTilt:8.748,fHu:.277,fHf:.22,pP:1.49,lower:74.257};static optsNymph={lift:3.6,ramp:.1,backTh:-35,tilt:15.922,hu:.374,hf:-.039,hr:.091,hang:.624,fT:.169,fTh:58.612,fTilt:29.158,fHu:.36,fHf:.22,pP:2.685,lower:64.987};static optsFor(t){return t===`nymph`?e.optsNymph:e.opts}constructor(t,n,r){let i=t.pose(),a=r.x-i.hand.x,o=r.z-i.hand.z;this.heading=Math.atan2(-a,-o),this.o=e.optsFor(n?n.rig:`dry`),this.phase=`lift`,this.t=0,this.th0=t.theta,this.s0={hu:t.hu,hf:t.hf,hr:t.hr,c:t.cantOff}}update(e,t,n){let r=this.o,i=Eb;this.t+=e,t.bodyYaw+=a8(this.heading-t.bodyYaw)*(1-Math.exp(-e*6)),t.yawOff*=Math.exp(-e*6),n&&(n.shooting=!1,n.stripRate=0);let a=(e,n,r,i,a)=>{t.theta=t.thetaTarget=e,t.hu=n,t.hf=r,t.hr=i,t.cantOff=a};if(this.phase===`lift`){let e=c8(this.t/r.lift,r.ramp),t=this.s0,n=(t,n)=>t+(n-t)*e;a(n(this.th0,r.backTh*i),n(t.hu,r.hu),n(t.hf,r.hf),n(t.hr,r.hr),n(t.c,r.tilt*i)),this.t>=r.lift&&(this.phase=`hang`,this.t=0)}else if(this.phase===`hang`)this.t>=r.hang&&(this.phase=`fwd`,this.t=0);else if(this.phase===`fwd`){let e=o8(q(this.t/r.fT,0,1))**+r.pP,t=(t,n)=>t+(n-t)*e;a(t(r.backTh*i,r.fTh*i),t(r.hu,r.fHu),t(r.hf,r.fHf),t(r.hr,r.hr*.5),t(r.tilt*i,r.fTilt*i)),this.t>=r.fT&&(this.phase=`follow`,this.t=0)}else{let e=s8(this.t/.8),t=(t,n)=>t+(n-t)*e;if(a(t(r.fTh*i,r.lower*i),t(r.fHu,0),t(r.fHf,0),t(r.hr*.5,0),t(r.fTilt*i,0)),this.t>.9)return!0}return!1}finish(e){e.thetaTarget=e.theta}},u8=class e{static opts={T:.34,lift:16,swing:28,hold:.25,ret:.9,slip:.6};constructor(e,t){this.dir=t,this.t=0,this.th0=e.theta;let n=e.heading,r=Math.cos(n)>0;this.sign=(r?1:-1)*t,this.slipped=0}update(t,n,r){let i=e.opts;this.t+=t;let a=this.t/i.T;n.theta=n.thetaTarget=this.th0-i.lift*Eb*Math.sin(Math.PI*q(a,0,1));let o=i.swing*Eb*(a<1?Math.sin(Math.PI/2*a):1-s8((this.t-i.T-i.hold)/i.ret));n.yawOff=this.sign*o;let s=r.handLine;return this.wantsShoot=a<1&&this.slipped<i.slip&&r.handLine>0,this.slipped+=Math.max(0,(this._h??s)-s),this._h=s,this.t>i.T+i.hold+i.ret}finish(e){e.theta=e.thetaTarget=this.th0,this.wantsShoot=!1}},d8=class{constructor(e){this.t=0,this.th0=e.theta}update(e,t,n){this.t+=e;let r=Math.min(1,this.t/.2);return t.theta=t.thetaTarget=Math.max(-35*Eb,this.th0-70*Eb*(1-Math.cos(Math.PI/2*r))),t.hu=.15*r,n&&(n.stripRate=this.t<.2?6:0),this.t>.4}finish(e,t){e.thetaTarget=e.theta,t&&(t.stripRate=0),t&&t.fishOn&&t.fishOn.hooked&&e.theta<20*Eb&&(e.thetaTarget=20*Eb,e._easeUp=!0)}},f8=Math.PI/180*-20,p8=9.81,m8=1e3,h8={fish:30,spacing:2.6,surface:.85,bite:1.3,take:1,range:1.25,alert:.4},g8={brown:{name:`褐鳟`,en:`Brown trout`},rainbow:{name:`虹鳟`,en:`Rainbow trout`}};function _8(e){let t=d4(e.x,e.y,e.z)||1;return e.x/=t,e.y/=t,e.z/=t,e}var v8=class{constructor(e,{lie:t,len:n,species:r,activity:i,surface:a,seed:o}){this.river=e,this.r=l4(o),this.species=r,this.len=n,this.mass=.0118*(n*100)**3/1e3,this.mEff=this.mass*1.25,this.Tmax=8*this.mass,this.lie={...t},this.activity=i,this.surface=a,this.pos={x:t.x,y:t.y,z:t.z},this.vel={x:0,y:0,z:0},this.hd={x:-1,y:0,z:0},this.thrust={x:0,y:0,z:0},this.leadF={x:0,z:0},this.state=`hold`,this.t=0,this.tState=0,this.wary=0,this.seen=-1,this.nextRise=4+this.r()*20,this.stamina=1,this.hookHold=1,this.hooked=!1,this.jumps=0,this.lastJump=-99,this.fightT=0,this.tail={phase:this.r()*6,freq:1.5,amp:.05},this.roll=0,this.bend=0,this.attached=!1,this.gone=!1,this.target=null,this.u={x:0,y:0,z:0}}swimFree(e,t,n){let r=Y(t.x,t.z);if(r>.05){let e=this.pos.x+t.x/r*1.2,n=this.pos.z+t.z/r*1.2;if(this.river.depth(e,n)<.22){let e=this.deeper();t.x=e.x*r,t.z=e.z*r}}let i=this.vel,a=(t.x-i.x)/.25,o=(t.y-i.y)/.25,s=(t.z-i.z)/.25,c=d4(a,o,s);c>n&&(a*=n/c,o*=n/c,s*=n/c),i.x+=a*e,i.y+=o*e,i.z+=s*e;let l=this.pos;l.x+=i.x*e,l.y+=i.y*e,l.z+=i.z*e;let u=this.river.bedHeight(l.x,l.z);l.y<u+.06&&(l.y=u+.06,i.y<0&&(i.y=0)),l.y>-.03&&this.state!==`rise`&&this.state!==`riseFly`&&(l.y=-.03,i.y>0&&(i.y=0)),this.face(e,4)}face(e,t){let n=this.u,r=this.vel,i=r.x-n.x,a=r.y-n.y,o=r.z-n.z,s=d4(i,a,o),c,l,u;if(s>.06)c=i/s,l=a/s,u=o/s;else{let e=Y(n.x,n.z)||1;c=-n.x/e,l=0,u=-n.z/e}this.turnTo(c,l*.8,u,e,t),this.tail.freq=1.2+2.2*s/Math.max(this.len,.2),this.tail.amp=.04+Math.min(.1,s*.06)}deeper(){let e=null,t=-1;for(let n=0;n<12;n++){let r=n/12*Math.PI*2,i=Math.cos(r),a=Math.sin(r),o=this.river.depth(this.pos.x+i*1.5,this.pos.z+a*1.5);o>t&&(t=o,e={x:i,z:a})}return e}turnTo(e,t,n,r,i){let a=this.hd,o=1-Math.exp(-r*i);a.x+=(e-a.x)*o,a.y+=(t-a.y)*o,a.z+=(n-a.z)*o,_8(a)}lineForces(e,t){if(e.y<-.02){if(e.vx+=(this.thrust.x+this.leadF.x)/e.m*t,e.vy+=this.thrust.y/e.m*t,e.vz+=(this.thrust.z+this.leadF.z)/e.m*t,this.hooked&&this.state!==`air`&&this.state!==`jump`){let n=this.state===`tired`,r=e.y+(n?.07:.3);r>0&&(e.vy-=Math.min(n?.35:this.Tmax*.18*(.3+.7*this.stamina),r*20)/e.m*t)}let n=this.len,r=this.hd,i=.012*n*n,a=.16*n*n,o=.5*m8*.25*i*(this.state===`tired`?5:1),s=.5*m8*1.1*a,c=e.vx-e.wx,l=e.vy,u=e.vz-e.wz,d=c*r.x+l*r.y+u*r.z,f=c-d*r.x,p=l-d*r.y,m=u-d*r.z,h=d4(f,p,m),g=1/(1+o*Math.abs(d)*t/e.m),_=1/(1+(s*h+.5)*t/e.m);e.vx=e.wx+d*g*r.x+f*_,e.vy=d*g*r.y+p*_,e.vz=e.wz+d*g*r.z+m*_}else(this.state===`air`||this.state===`jump`)&&(e.vx+=this.thrust.x/e.m*t,e.vz+=this.thrust.z/e.m*t),e.vy-=p8*t}};function y8(e,t,n){if(Math.abs(e.y)<=t)return;e.y+=(Math.sign(e.y)*t-e.y)*(1-Math.exp(-n*14));let r=Y(e.x,e.z),i=Math.sqrt(Math.max(0,1-e.y*e.y));r>1e-4?(e.x*=i/r,e.z*=i/r):(e.x=i,e.z=0)}var b8=class{constructor(e,t=11){this.river=e,this.r=l4(t),this.fish=[],this.events=[],this.lies=this._findLies(),this.time=0,this.driftId=0,this.catches=[],this.respawnT=0,this.autoNet=!0,this._o={x:0,y:0,z:0};let n=Math.min(h8.fish,this.lies.length);for(let e=0;e<n;e++)this.fish.push(this._spawn(this.lies[e],e))}_findLies(){let e=this.river,t={x:0,y:0,z:0};if(e.findLies){let t=[],n=e.spacing||h8.spacing;for(let r of e.findLies(this.r))if(t.every(e=>Y(e.x-r.x,e.z-r.z)>n)&&(t.push(r),t.length>=h8.fish+8))break;return t}let n=[],r=e.lieScan||{x0:-28,x1:28,z0:-21,z1:3,dMin:.35,dMax:1.9,uMin:.12,uMax:.95},i=e.spawn||{x:0,z:0};for(let a=r.x0;a<=r.x1;a+=1)for(let o=r.z0;o<=r.z1;o+=1){if(Y(a-i.x,o-i.z)<4.5)continue;let s=e.depth(a,o);if(s<r.dMin||s>r.dMax)continue;e.meanVel(a,o,t);let c=Y(t.x,t.z);if(c<r.uMin||c>r.uMax)continue;let l=0;for(let[n,r]of[[0,1.5],[0,-1.5],[1.5,0],[-1.5,0]])e.meanVel(a+n,o+r,t),l=Math.max(l,Y(t.x,t.z)-c);let u=e.sample(e.turb,a,o),d=q(l,0,.6)*2+J(.35,1.2,s)*.8+q(u-.1,0,.6)+(.55-Math.abs(c-.45))*.6+this.r()*.25;n.push({x:a,z:o,d:s,u:c,score:d})}n.sort((e,t)=>t.score-e.score);let a=[],o=e.spacing||h8.spacing;for(let e of n)a.every(t=>Y(t.x-e.x,t.z-e.z)>o)&&a.push(e);return a.slice(0,h8.fish+8)}_spawn(e,t){let n=this.river,r=this.r,i=n.bedHeight(e.x,e.z);if(n.still){let a=r()<h8.surface*.8,o=Math.max(i+.3,a?-.35-r()*.5:-.7-r()*.9),s=new v8(n,{lie:{x:e.x,y:Math.min(o,-.25),z:e.z},len:q(.3+r()**1.4*.26,.28,.58),species:r()<.85?`rainbow`:`brown`,activity:.4+r()*.6,surface:a,seed:1e3+t*77+Math.floor(r()*1e3)}),c=r()<.5?1:-1;return s.beat={x:e.x,z:e.z,rx:2.5+r()*4,rz:1.5+r()*2.5,w:c*(.035+r()*.035),ph:r()*Math.PI*2},s}let a=Math.min(i+.14+r()*.1,-.12),o=n.fishPop,s=o?q(o.len[0]+r()**1.5*(o.len[1]-o.len[0]),o.len[0],o.len[1]):q(.24+r()**1.6*.22+e.score*.03,.22,.5);return new v8(n,{lie:{x:e.x+(r()-.5)*.6,y:a,z:e.z+(r()-.5)*.6},len:s,species:r()<(o?o.rainbow:.3)?`rainbow`:`brown`,activity:.45+r()*.55,surface:r()<h8.surface*(o?o.surface:1)*(e.d<1.3?1:.65),seed:1e3+t*77+Math.floor(r()*1e3)})}emit(e,t,n={}){this.events.push({type:e,fish:t,x:t.pos.x,z:t.pos.z,...n})}newDrift(){this.driftId++}update(e,t,n){this.time+=e;for(let r of this.fish)r.gone||(r.state===`netted`?(this._inNet(r,e,n),r.tail.phase+=r.tail.freq*e*Math.PI*2):(this.river.velAt(r.pos.x,Math.min(r.pos.y,-.01),r.pos.z,this.time,r.u),r.attached?this._onLine(r,e,t,n):this._free(r,e,t,n),r.tail.phase+=r.tail.freq*e*Math.PI*2));if(this.fish=this.fish.filter(e=>!e.gone),this.fish.length<Math.min(h8.fish,this.lies.length)&&(this.respawnT+=e,this.respawnT>25)){this.respawnT=0;let e=this.lies.filter(e=>this.fish.every(t=>Y(t.lie.x-e.x,t.lie.z-e.z)>2.5)&&Y(e.x-n.x,e.z-n.z)>8);e.length&&this.fish.push(this._spawn(e[Math.floor(this.r()*e.length)],this.fish.length+this.catches.length*13))}}_free(e,t,n,r){let i=this.river,a=e.r,o=e.pos,s=e.u;e.t+=t,e.wary=Math.max(0,e.wary-t/60),e.roll*=Math.exp(-t*3),e.bend*=Math.exp(-t*3);let c={x:0,y:0,z:0},l=(e,t,n,r,i=null)=>{let a=e-o.x,s=t-o.y,l=n-o.z,u=d4(a,s,l),d=Math.min(r,u*(i?3:1.6));return c.x=a/(u||1)*d,c.y=s/(u||1)*d,c.z=l/(u||1)*d,i&&(c.x+=i.x,c.y+=i.y,c.z+=i.z),u};switch(e.state!==`flee`&&e.state!==`hide`&&e.state!==`leave`&&e.state!==`revive`&&Y(r.x-o.x,r.z-o.z)<3.2&&this._spook(e,r,K(`涉水太近，惊鱼了`,`Waded too close: the fish spooked`)),e.state){case`hold`:case`return`:{if(e.beat){let t=e.beat,n=t.ph+this.time*t.w,r=t.x+Math.cos(n)*t.rx,a=t.z+Math.sin(n)*t.rz;i.depth(r,a)<.6&&(r=u4(r,t.x,.7),a=u4(a,t.z,.7)),e.lie.x=r,e.lie.z=a}let r=this.time*.4+e.lie.x,a=l(e.lie.x+Math.sin(r)*.25,e.lie.y+Math.sin(r*1.7)*.03,e.lie.z+Math.sin(r*.73)*.18,e.state===`return`?.5:.35);e.state===`return`&&a<.3&&(e.state=`hold`),e.state===`hold`&&(this._lookForFly(e,n),e.nextRise-=t*(.4+e.activity),e.surface&&e.wary<.3&&e.nextRise<=0&&e.state===`hold`&&(e.state=`rise`,e.t=0,e.target={x:o.x-s.x*.6,z:o.z-s.z*.6})),e.swimFree(t,c,3);break}case`rise`:{let n=e.target;i.surfaceVel(n.x,n.z,this.time,this._o),n.x+=this._o.x*t,n.z+=this._o.z*t;let r=l(n.x,0,n.z,.9,{x:this._o.x,y:0,z:this._o.z});e.swimFree(t,c,5),(r<.1||e.t>3)&&(this.emit(`rise`,e),e.state=`return`,e.t=0,e.nextRise=10+a()*30);break}case`riseFly`:{let r=n.fly;if(n.rig!==`dry`||!r.wet||n.fishOn){e.state=`return`,e.t=0;break}let o=l(r.x,-.02,r.z,1.1,{x:r.vx,y:0,z:r.vz});if(e.swimFree(t,c,6),i.surfaceVel(r.x,r.z,this.time,this._o),n.drift.time>.8&&n.drift.rel/Math.max(.25,Y(this._o.x,this._o.z))>.7&&o<.6){e.state=`return`,e.t=0,e.wary=Math.min(1,e.wary+.4),this.emit(`refuse`,e,{why:`drag`});break}o<.12&&(a()<.12*(1-e.activity)?(e.state=`return`,e.t=0,this.emit(`refuse`,e,{why:`look`})):this._take(e,n,.55+a()*.35)),e.t>3.5&&(e.state=`return`,e.t=0,this.emit(`refuse`,e,{why:`late`}));break}case`intercept`:{let r=n.fly;if(!(n.rig===`nymph`&&r.y<0&&!n.fishOn)){e.state=`return`,e.t=0,this.emit(`refuse`,e,{why:`gone`});break}let i=l(r.x,r.y,r.z,1.6,{x:r.vx,y:r.vy,z:r.vz});e.swimFree(t,c,12),i<.1?this._take(e,n,.5+a()*.4):e.t>2&&(e.state=`return`,e.t=0,this.emit(`refuse`,e,{why:`late:`+i.toFixed(2)}));break}case`flee`:l(e.target.x,e.target.y,e.target.z,2.2),e.swimFree(t,c,14),e.t>2.5&&(e.state=`hide`,e.t=0);break;case`hide`:l(e.target.x,e.target.y,e.target.z,.4),e.swimFree(t,c,3),e.t>45+a()*40&&(e.state=`return`,e.t=0);break;case`revive`:if(l(e.reviveAt.x,e.reviveAt.y,e.reviveAt.z,.35),e.swimFree(t,c,3),e.roll*=Math.exp(-t*2),e.t>2.4){let t=Y(s.x,s.z)||1,n=e.deeper(),r=o.x-s.x/t*4+n.x*2,a=o.z-s.z/t*4+n.z*2;e.target={x:r,y:i.bedHeight(r,a)+.25,z:a},e.state=`leave`,e.t=0,this.emit(`released`,e)}break;case`leave`:l(e.target.x,e.target.y,e.target.z,1.8),e.swimFree(t,c,10),e.t>6&&(e.gone=!0)}}_lookForFly(e,t){if(t.fishOn||t.snag||t.flyLost||e.wary>.6)return;if(this.river.still){this._lookStill(e,t);return}if(e.seen!==this.driftId)e.looks=0;else if(this.time<e.nextLook)return;let n=t.fly,r=e.pos,i=t.drift,a=this._o;n.y>-.05?this.river.surfaceVel(n.x,n.z,this.time,a):this.river.velAt(n.x,n.y,n.z,this.time,a);let o=Y(a.x,a.z);if(o<.05)return;let s=a.x/o,c=a.z/o,l=n.x-r.x,u=n.z-r.z,d=-(l*s+u*c),f=Math.abs(l*c-u*s),p=-r.y,m=e.r;if(t.rig===`dry`){if(!n.wet||!i.active||!e.surface)return;let r=(.45+.55*e.activity+.35*q(p/1.5,0,1))*h8.range;if(d<-.2||d>3||f>r)return;if(this._looked(e),e.looks===1&&this._lined(e,t)&&m()<.5*h8.alert){this._spook(e,null,K(`线落在鱼头上，惊鱼了`,`Line landed over the fish: it spooked`));return}let a=i.rel/Math.max(.25,o),s=a<.2?1:a<.4?.6:a<.65?.2:.02,c=e.activity*s*(1-e.wary)*h8.bite*t.tippetShy()*.7**(e.looks-1);m()<c?(e.state=`riseFly`,e.t=0):a>.8&&e.looks===1&&m()<.4*h8.alert&&this._spook(e,null,K(`毛钩拖拽，鱼被惊走了`,`The fly dragged: the fish spooked`))}else{if(n.y>-.05)return;let a=(.45+.45*e.activity)*h8.range;if(d<-.2||d>2||f>a||Math.abs(n.y-r.y)>(.5+.3*e.activity)*h8.range)return;this._looked(e);let o=this.river.meanVel(n.x,n.z,{x:0,y:0,z:0}),s=i.nymphRel/Math.max(.25,Y(o.x,o.z)),c=s<.5?1:s<1?.45:s<1.6?.15:.04,l=i.nymphAbove<.5?1:.5,u=e.activity*c*l*(1-e.wary)*h8.bite*t.tippetShy()*.7**(e.looks-1);m()<u&&(e.state=`intercept`,e.t=0)}}_lookStill(e,t){let n=t.fly,r=e.pos,i=t.drift,a=e.r;if(e.seen!==this.driftId)e.looks=0;else if(this.time<e.nextLook)return;let o=Y(n.x-r.x,n.z-r.z),s=-r.y,c=i.rel,l=.75*e.activity*(1-e.wary)*h8.bite*t.tippetShy();if(t.rig===`dry`){if(!n.wet||!i.active||!e.surface||o>(1+1.6*e.activity+.8*q(s/1.5,0,1))*h8.range)return;if(this._looked(e),e.looks===1&&this._lined(e,t)&&a()<.5*h8.alert){this._spook(e,null,K(`线落在鱼头上，惊鱼了`,`Line landed over the fish: it spooked`));return}let r=c<.05?1:c<.12?.9:c<.25?.3:.03;a()<l*r*.7**(e.looks-1)?(e.state=`riseFly`,e.t=0):c>.35&&e.looks===1&&a()<.3*h8.alert&&this._spook(e,null,K(`毛钩在水面上拖得太快，鱼被惊走了`,`The fly skated across the surface: the fish spooked`))}else{if(n.y>-.05||!i.active||o>(.9+1.2*e.activity)*h8.range||Math.abs(n.y-r.y)>(.6+.5*e.activity)*h8.range)return;this._looked(e);let s=t.gear.nymphFly.streamer?c<.08?.25:c<.25?.7:c<.8?1:.4:c<.03?.6:c<.2?1:c<.4?.45:.08;a()<l*s*.7**(e.looks-1)&&(e.state=`intercept`,e.t=0)}}_looked(e){e.seen=this.driftId,e.looks=(e.looks||0)+1,e.nextLook=this.time+.7}_lined(e,t){let n=t.P,r=t.lineCount();for(let t=1;t<=r&&t<n.length-2;t++){let r=n[t];if(r.y<.05&&Y(r.x-e.pos.x,r.z-e.pos.z)<.65-.25*q(-e.pos.y,0,1))return!0}return!1}_spook(e,t,n){let r=this.river,i=e.pos,a=null,o=-1e9;for(let n=0;n<12;n++){let s=n/12*Math.PI*2,c=i.x+Math.cos(s)*5,l=i.z+Math.sin(s)*5,u=r.depth(c,l);if(u<.4)continue;let d=u+(t?Y(c-t.x,l-t.z):0)*.15+e.r()*.3;d>o&&(o=d,a={x:c,z:l,d:u})}a||={x:i.x,z:i.z,d:r.depth(i.x,i.z)},e.target={x:a.x,y:r.bedHeight(a.x,a.z)+.15,z:a.z},e.state=`flee`,e.t=0,e.wary=1,this.emit(`spook`,e,{why:n})}onLanding(e,t){e.P;let n=e.fly;for(let r of this.fish){if(r.gone||r.attached||r.state===`flee`||r.state===`hide`)continue;if(this._lined(r,e)&&r.r()<h8.alert){this._spook(r,null,K(`线落在鱼头上，惊鱼了`,`Line landed over the fish: it spooked`));continue}let i=Y(n.x-r.pos.x,n.z-r.pos.z),a=e.indicator;(e.rig===`dry`?t>2.6:t*(a?a.loud:1)>5)&&i<.7&&-r.pos.y<1&&r.r()<h8.alert&&this._spook(r,null,K(`毛钩拍水，惊鱼了`,`The fly slapped down: the fish spooked`))}}_take(e,t,n){let r=t.fly;r.y=Math.min(r.y,-.03),e.pos.x=r.x,e.pos.y=r.y,e.pos.z=r.z,e.vel.x=r.vx,e.vel.y=Math.min(r.vy,0),e.vel.z=r.vz,r.vy=e.vel.y,t.attachFish(e),e.attached=!0,e.hooked=!1,e.state=`mouthing`,e.t=0,e.tState=n+(t.rig===`nymph`?.3:0),e.setTime=0,e.hit=h8.take*(.55+.7*e.r())*(.75+.3*e.activity+.8*(e.len-.25)),e.from={x:r.x,z:r.z},e.closeT=t.rig===`dry`?.1+.24*q((e.len-.3)/.25,0,1)+.04*e.r():0,this.emit(`take`,e,{rig:t.rig,hit:e.hit})}_release(e,t,n,r){t.detachFish(),e.attached=!1,e.hooked=!1;let i=e.pos,a={x:i.x-(t.hand.x-i.x)*.5,z:i.z-(t.hand.z-i.z)*.5};e.target={x:a.x,y:this.river.bedHeight(a.x,a.z)+.2,z:a.z},e.state=n,e.t=0,e.wary=1,r===`break`&&(t.flyLost=!0),e.vel.x=t.fly.vx,e.vel.y=t.fly.vy,e.vel.z=t.fly.vz,r&&this.emit(r,e)}_onLine(e,t,n,r){let i=n.fly,a=this.river,o=e.r;e.pos.x=i.x,e.pos.y=i.y,e.pos.z=i.z,e.vel.x=i.vx,e.vel.y=i.vy,e.vel.z=i.vz,e.t+=t,e.leadF.x=e.leadF.z=0;let s=n.tension.fish,c=n.tension.fishPeak,l=e.thrust,u=null,d=0,f=0;if(e.hooked){e.fightT+=t;let l=e.stamina;switch(e.t>e.tState&&e.state!==`jump`&&e.state!==`air`&&this._nextFightMove(e,r,n),e.state){case`run`:u=e.runDir,d=.6+.3*l;break;case`shake`:u=e.runDir,d=.35,f=Math.sin(e.t*2*Math.PI*5)*.65;break;case`sulk`:u={x:-e.u.x,y:(a.bedHeight(e.pos.x,e.pos.z)+.15-e.pos.y)*2,z:-e.u.z},d=.3;break;case`tired`:{let t=n.P[0],i=t.x-e.pos.x,a=t.z-e.pos.z,o=Y(i,a)||1,c=this._leadTo(e,r);c?(u=c.dir,d=0,e.leadF.x=c.fx,e.leadF.z=c.fz):s>.15?(u={x:i/o,y:(-.06-e.pos.y)*2,z:a/o},d=.02):(u={x:-e.u.x,y:(-.06-e.pos.y)*2,z:-e.u.z},d=0);break}case`jump`:if(!e.burst&&e.t>.12&&(e.pos.y<-.35||e.t>.5)&&(e.burst=!0),!e.burst)u={x:e.hd.x,y:-.7,z:e.hd.z},d=1;else{let t=e.jumpDir||e.hd;u={x:t.x*.6,y:1,z:t.z*.6},d=1.6}i.y>.02?(e.state=`air`,e.t=0,e.jumps++,e.lastJump=this.time,e.airPeak=0,this.emit(`jump`,e)):e.t>1.4&&(e.state=`shake`,e.t=0,e.tState=1);break;case`air`:d=0,f=Math.sin(e.t*2*Math.PI*9)*1.6,e.airPeak=Math.max(e.airPeak,c),i.y<-.02&&e.t>.1&&(e.airPeak>7&&(e.hookHold-=.15*Math.min(2,(e.airPeak-7)/3)),this.emit(`reentry`,e),e.state=`shake`,e.t=0,e.tState=.6+o()*.8)}if((e.state===`sulk`||e.state===`shake`)&&u){let t=this._leadTo(e,r);if(t){let n=q((e.stamina-.12)/.6,0,1),r=1-.7*n;u={x:t.dir.x*r+u.x*(1-r),y:t.dir.y*r+u.y*(1-r),z:t.dir.z*r+u.z*(1-r)},d*=.3+.7*n,f*=n,e.leadF.x=t.fx,e.leadF.z=t.fz}}let p=0;if(u&&(e.state===`run`||e.state===`sulk`||e.state===`shake`)){let t=n.P[0],r=t.x-e.pos.x,i=t.z-e.pos.z,a=Y(r,i)||1,o=Y(e.hd.x,e.hd.z)||1,c=Math.atan2(t.y-e.pos.y,a),l=Math.abs((e.hd.x*i-e.hd.z*r)/(o*a));if((p=q(s/(.45*e.Tmax),0,1)*l*q((Math.cos(c)-.55)/.45,0,1))>.05){let e=Math.min(.8,p*.9);u={x:u.x*(1-e)+r/a*e,y:u.y,z:u.z*(1-e)+i/a*e}}e.state===`run`&&p>.5&&(e.tState=Math.min(e.tState,e.t+.4))}e.sideP=(e.sideP||0)+(p-(e.sideP||0))*(1-Math.exp(-t*2)),e.sideP>.45&&!e.sideSaid&&(e.sideSaid=!0,this.emit(`sidepressure`,e)),e.stamina=q(l-t*(.06*d*d+.006*s+.035*e.sideP)+t*.004*(1-d),0,1),e.stamina<.12&&e.state!==`air`&&e.state!==`jump`&&(e.state!==`tired`&&this.emit(`tired`,e),e.state=`tired`,e.tState=1e9);let m=e.state===`shake`||e.state===`air`;if(e.state===`air`?s<.2?e.hookHold-=t*.35:s>3.5&&(e.hookHold-=t*.45*((s-3.5)/3)):s<.25?e.hookHold-=t*(m?.12:.02):s>6&&m?e.hookHold-=t*.3*((s-6)/4):s>.5&&s<5&&(e.hookHold=Math.min(1,e.hookHold+t*.05)),c>n.breakStrength()){e.breakWhy=n.breakCause().why,e.breakN=n.breakStrength(),this._release(e,n,`leave`,`break`);return}if(e.hookHold<=0){this._release(e,n,`leave`,`unhooked`);return}if(this.autoNet){let i=Y(e.pos.x-r.x,e.pos.z-r.z);if(e.netT=e.stamina<.2&&i<3.5&&e.pos.y>-.5?(e.netT||0)+t:0,e.netT>1){this._landed(e,n);return}}else if(r.net&&r.net.busy){let t=r.net;if(t.judge){if(t.judge=!1,this._judgeLift(e,n,r,t))return}else if(t.waiting){let i=this._overNet(e,t),a=t.hoopC,s=this._hdh(e),c=e.len;t.over=i;let l=e.pos.x-s.x*c*.5,u=e.pos.z-s.z*c*.5,d=Y(a.x-l,a.z-u);if(i.dist<1.4&&this.time-(e.shyT??-9)>3&&e.state!==`air`&&e.state!==`jump`&&e.state!==`tired`){if(e.shyT=this.time,o()<q((e.stamina-.25)/.5,0,.85)&&(this._bolt(e,{x:e.pos.x-a.x,z:e.pos.z-a.z},0),this.emit(`netshy`,e),this._closeBreak(e,n,r)))return}else if(t.speed>.4&&d<.75&&this.time-(e.shyT??-9)>1.5){let n=(a.x-e.pos.x)*s.x+(a.z-e.pos.z)*s.z<-.05&&t.vel.x*s.x+t.vel.z*s.z>.2*t.speed,r=-((a.x-l)*t.vel.x+(a.z-u)*t.vel.z)/Math.max(d,.05);(n||r>.6&&d<.6)&&(e.shyT=this.time,this._bolt(e,n?s:{x:e.pos.x-a.x,z:e.pos.z-a.z},.1),this.emit(n?`netchase`:`netshy`,e))}}}}else if(e.state===`mouthing`){if(u={x:e.lie.x-e.pos.x,y:e.lie.y-e.pos.y-.2,z:e.lie.z-e.pos.z},n.rig===`dry`)d=Math.min(.8,.26*e.hit);else{let t=Y(e.u.x,e.u.z)||1;u={x:-e.u.x/t+.5*u.x,y:-.55,z:-e.u.z/t+.5*u.z},d=Math.min(.75,.3*e.hit)}if(c>.6?e.setTime+=t:e.setTime=0,e.setTime>.024&&e.t<e.closeT){this._release(e,n,`flee`,`early`),this._spook(e,r,null);return}if(e.setTime>.024){e.hooked=!0,e.state=`run`,e.tState=.8+o()*1.2,e.t=0,e.fightT=0,e.hookHold=q(.55+.08*c,.6,1),e.stamina=1,e.pickRun=!0,n.dragOn=!0,this.emit(`hooked`,e);return}if(e.t>e.tState){this._release(e,n,`return`,`spit`);return}}let p=e.hooked&&e.state!==`air`&&e.state!==`jump`?a.depth(e.pos.x,e.pos.z):1;if(p<.12){let n=e.deeper();u={x:n.x,y:0,z:n.z},d=Math.max(d,e.state===`tired`?.45:.7),f=Math.sin(e.t*2*Math.PI*4)*.5,e.flopT=(e.flopT||0)-t,p<.03&&i.onBed&&e.flopT<=0&&(i.vx+=n.x*.9,i.vz+=n.z*.9,i.vy+=.8,e.flopT=.3+o()*.3)}if(u){let t=Y(u.x,u.z);if(t>.05&&a.depth(e.pos.x+u.x/t*1.5,e.pos.z+u.z/t*1.5)<.25){let t=e.deeper();u={x:t.x,y:u.y*.3,z:t.z},e.state===`run`&&(e.runDir={x:t.x,y:-.1,z:t.z},e.tState=Math.min(e.tState,e.t+.6))}}if(u){let n=d4(u.x,u.y,u.z)||1;e.turnTo(u.x/n,u.y/n,u.z/n,t,3+6*Math.min(d,1))}if(e.state===`air`){let n=e.vel,r=d4(n.x,n.y,n.z);r>.3&&e.turnTo(n.x/r,n.y/r,n.z/r,t,12)}let m=e.state===`air`||e.state===`jump`&&e.burst;y8(e.hd,m?.94:e.state===`tired`?.21:e.hooked?.34:.42,t);let h=e.hd,g=-h.z,_=h.x,v=e.Tmax*d*(.3+.7*e.stamina);l.x=h.x*v+g*e.Tmax*f*.5,l.y=h.y*v,l.z=h.z*v+_*e.Tmax*f*.5;let y=e.state===`tired`?1.3:e.stamina<.3?.55*((.3-e.stamina)/.18)*Math.sin(this.time*1.7+e.lie.x)**2:0;e.roll+=(y-e.roll)*(1-Math.exp(-t*3)),e.bend=f*.5,e.tail.freq=2+6*Math.min(d,1.2)+(e.state===`air`?6:0),e.tail.amp=.05+.1*Math.min(d,1)}_nextFightMove(e,t,n){let r=e.r,i=e.stamina,a=this.river,o=e.pos,s=-o.y;e.t=0;let c=e.species===`rainbow`,l=i>.25&&s<1.8&&a.depth(o.x,o.z)>.4&&e.jumps<(c?5:3)&&this.time-e.lastJump>4,u=n.P[0],d=Math.atan2(u.y-o.y,Y(u.x-o.x,u.z-o.z)),f=q(.3+2.2*Math.sin(d),.15,1.6),p=l?(c?.5:.3)*(e.fightT<15?1:.6)*i*f:0,m=()=>{let t=Y(e.hd.x,e.hd.z)||1;e.jumpDir={x:e.hd.x/t,z:e.hd.z/t}};if(e.pickRun&&l&&r()<(c?.45:.2)*f){e.pickRun=!1,e.state=`jump`,e.burst=!1,e.tState=1.6,m();return}let h=r();if(e.pickRun||h<.42*i+.1){e.pickRun=!1;let n=null,i=-1e9;for(let s=0;s<16;s++){let c=s/16*Math.PI*2,l=Math.cos(c),u=Math.sin(c),d=o.x+l*3,f=o.z+u*3,p=a.depth(d,f);if(p<.3)continue;let m=o.x-t.x,h=o.z-t.z,g=Y(m,h)||1,_=(l*m+u*h)/g+p*.6+r()*.8+(l*e.u.x+u*e.u.z)*.6;_>i&&(i=_,n={x:l,z:u})}n||={x:-e.u.x,z:-e.u.z};let s=a.boulders&&r()<(e.species===`brown`?.5:.35)*(.5+e.len)?a.boulders.filter(e=>Y(e.x-o.x,e.z-o.z)<9&&e.top>o.y-.3).sort((e,t)=>Y(e.x-o.x,e.z-o.z)-Y(t.x-o.x,t.z-o.z))[0]:null;if(s){let r=s.x-t.x,i=s.z-t.z,a=Y(r,i)||1,c=s.x+r/a*(s.r+.9),l=s.z+i/a*(s.r+.9),u=Y(c-o.x,l-o.z)||1;n={x:(c-o.x)/u,z:(l-o.z)/u},e.cover=s}e.runDir={x:n.x,y:-.1,z:n.z},e.state=`run`,e.tState=s?1.6+r()*1.2:.8+r()*1.4}else h<.42*i+.1+p?(e.state=`jump`,e.burst=!1,e.tState=1.5,m()):h<.75?(e.state=`shake`,e.tState=.8+r()*1.4,e.runDir={x:e.hd.x,y:0,z:e.hd.z}):(e.state=`sulk`,e.tState=2+r()*3)}_hdh(e){let t=Y(e.hd.x,e.hd.z)||1;return{x:e.hd.x/t,z:e.hd.z/t}}_overNet(e,t){let n=this._hdh(e),r=Math.min(e.len,.36),i=0;for(let a of[0,.25,.5,.75,.95])t.capture({x:e.pos.x-n.x*r*a,y:e.pos.y,z:e.pos.z-n.z*r*a}).inside&&i++;let a=t.pose?t.pose.axis:{x:0,z:0},o=Y(a.x,a.z)||1,s=t.capture(e.pos);return{frac:i/5,aligned:-(n.x*a.x+n.z*a.z)/o>.2,dist:s.dist,mouthIn:s.inside}}_bolt(e,t,n){let r=Y(t.x,t.z)||1;e.state=`run`,e.t=0,e.tState=1+e.r()*.8,e.runDir={x:t.x/r,y:-.2,z:t.z/r},e.stamina=Math.min(.5,Math.max(e.stamina,.15)+n)}_leadTo(e,t){let n=t.net,r=t.leading&&n&&n.pose?Sb(n.pose):null;if(!r)return null;let i=q((15*Math.PI/180-t.theta)/(25*Math.PI/180),0,1),a=Y(n.pose.axis.x,n.pose.axis.z)||1,o=n.pose.axis.x/a,s=n.pose.axis.z/a;e.leadIn!==n&&Y(r.x+o*.36-e.pos.x,r.z+s*.36-e.pos.z)<.12&&(e.leadIn=n);let c=e.leadIn===n?-.18:.36,l=r.x+o*c-e.pos.x,u=r.z+s*c-e.pos.z,d=Y(l,u);if(d>=4)return null;let f=(.3+1*i)*Math.min(1,d/(e.leadIn===n?.2:.08))*q(e.mass/.4,1,3);return{dir:{x:l,y:(-.04-e.pos.y)*2,z:u},fx:l/(d||1)*f,fz:u/(d||1)*f}}_closeBreak(e,t,n){return Y(e.pos.x-n.x,e.pos.z-n.z)<3&&(t.reelDrag>.5*t.breakStrength()||t.handHold||n.theta<f8)?(e.breakWhy=`close`,this._release(e,t,`leave`,`break`),!0):!1}_judgeLift(e,t,n,r){let i=this._overNet(e,r),a=null;return i.frac<.2&&i.dist>.45?a=`empty`:i.frac>0&&!i.mouthIn||i.frac>=.8&&!i.aligned?a=`tail`:(i.frac<.6||!i.aligned)&&(a=`early`),a?(r.result=a,this.emit(`netmiss`,e,{why:a}),a!==`empty`&&(this._bolt(e,this._hdh(e),.12),this._closeBreak(e,t,n))):(this._netted(e,t,r),!0)}_netted(e,t,n){let r=g8[e.species],i={species:e.species,name:e4(r),len:e.len,mass:e.mass,time:e.fightT,jumps:e.jumps};this.catches.push(i),t.detachFish(),e.attached=!1,e.hooked=!1,e.state=`netted`,e.t=0,n.netted(e),this.emit(`landed`,e,{catch:i})}_inNet(e,t,n){let r=n.net;if(e.t+=t,this.river.velAt(e.pos.x,Math.min(e.pos.y,-.01),e.pos.z,this.time,e.u),r&&r.fish===e&&r.bag){let n=r.axisDrawn||r.pose&&r.pose.axis,i=n&&Y(n.x,n.z)||1,a=Y(e.u.x,e.u.z),o=r.state===`release`&&a>.03?{x:-e.u.x/a,z:-e.u.z/a}:n?{x:-n.x/i,z:-n.z/i}:this._hdh(e);e.turnTo(o.x,0,o.z,t,r.state===`release`?3:8);let s=this._hdh(e),c=e.len*.45;e.pos.x=r.bag.x+s.x*c,e.pos.y=r.bag.y,e.pos.z=r.bag.z+s.z*c,e.vel.x=e.vel.y=e.vel.z=0,e.roll+=(u4(1.2,.25,J(0,2.2,e.t))-e.roll)*(1-Math.exp(-t*3));let l=Math.max(0,Math.sin(e.t*1.3)*Math.sin(e.t*.7+1))**3;e.bend=.35*l*Math.sin(e.t*22),e.tail.freq=1.5+7*l}(!r||r.fish!==e||r.state===`release`&&r.t>.5||!r.busy)&&(r&&r.fish===e&&(r.fish=null),e.pos.y=Math.min(e.pos.y,-.12),e.reviveAt={x:e.pos.x,y:e.pos.y,z:e.pos.z},e.state=`revive`,e.t=0,e.bend=0,this.emit(`revive`,e))}_landed(e,t){let n=g8[e.species],r={species:e.species,name:e4(n),len:e.len,mass:e.mass,time:e.fightT,jumps:e.jumps};this.catches.push(r),this._release(e,t,`leave`,null),this.emit(`landed`,e,{catch:r})}},x8=class e extends W{constructor(){let t=e.SkyShader,n=new vp({name:t.name,uniforms:hp.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new pu(1,1,1),n),this.isSky=!0}};x8.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new B},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var S8={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},C8=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},w8=new Th(-1,1,1,-1,0,1),T8=new class extends yo{constructor(){super(),this.setAttribute(`position`,new U([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new U([0,2,0,0,2,0],2))}},E8=class{constructor(e){this._mesh=new W(T8,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,w8)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ex=class extends C8{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof vp?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=hp.clone(e.uniforms),this.material=new vp({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new E8(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},tx=class extends C8{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},nx=class extends C8{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},rx=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new z);this._width=n.width,this._height=n.height,t=new pr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ex(S8),this.copyPass.material.blending=0,this.timer=new cg}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}tx!==void 0&&(r instanceof tx?n=!0:r instanceof nx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},ix=class extends C8{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new H}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},ax={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},ox=class extends C8{constructor(){super(),this.isOutputPass=!0,this.uniforms=hp.clone(ax.uniforms),this.material=new yp({name:ax.name,uniforms:this.uniforms,vertexShader:ax.vertexShader,fragmentShader:ax.fragmentShader}),this._fsQuad=new E8(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},er.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},sx=new B(-.45,.62,-.64).normalize();Cg.fog_pars_vertex=`#ifdef USE_FOG
	varying float vFogDepth;
	varying float vFogY;
#endif`,Cg.fog_vertex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
	vFogY = cameraPosition.y + dot( viewMatrix[ 1 ].xyz, mvPosition.xyz );
#endif`,Cg.fog_pars_fragment=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	varying float vFogY;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cg.fog_fragment=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogH = exp( - max( 0.5 * ( vFogY + cameraPosition.y ) - 6.0, 0.0 ) / 110.0 );
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth * fogH );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`;var cx=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,lx=e=>e.map(cx),ux=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],dx=[.62,.7,.74],fx=[1,.93,.82],px=[.46,.56,.74],mx={forest:lx([.2,.3,.17]),forestDark:lx([.11,.18,.11]),meadow:lx([.46,.5,.31]),rock:lx([.47,.45,.42]),rockDark:lx([.29,.28,.28]),snow:lx([.95,.96,.99]),tussock:lx([.6,.53,.36]),lava:lx([.27,.25,.25]),scoria:lx([.45,.31,.25])};function hx(e,t,n=5){let r=0,i=.55,a=1,o=1,s=0;for(let c=0;c<n;c++){let n=1-Math.abs(o4(e*a+c*17.3,t*a-c*9.1));n*=n,r+=n*i*o,s+=i,o=q(n*1.7,0,1),a*=2.07,i*=.52}return q(r/s*1.5,0,1)}function gx(e,t,{cx:n=0,cz:r=0,hazeD:i=2600,hazeLow:a=55,hazeMin:o=.08}={}){e.computeVertexNormals();let s=e.attributes.position,c=e.attributes.normal,l=new Float32Array(s.count*3);for(let e=0;e<s.count;e++){let u=s.getX(e),d=s.getY(e),f=s.getZ(e),p=c.getX(e),m=c.getY(e),h=c.getZ(e),g=t(e,u,d,f,1-m),_=q((p*sx.x+m*sx.y+h*sx.z+.12)/1.12,0,1),v=.38+.32*m,y=1.35,b=[g[0]*y*(v*px[0]+_*fx[0]*1.2),g[1]*y*(v*px[1]+_*fx[1]*1.2),g[2]*y*(v*px[2]+_*fx[2]*1.2)],x=Math.hypot(u-n,f-r),S=q(o+(1-o)*.58*(1-Math.exp(-x/i))+.95*Math.exp(-Math.max(0,d)/a),0,1);b=ux(b,dx,S),l[e*3]=b[0],l[e*3+1]=b[1],l[e*3+2]=b[2]}return e.setAttribute(`color`,new io(l,3)),e}var _x=()=>new ws({vertexColors:!0,fog:!1,side:2});function vx(e,t,n,r,i,a,o,s){let c=new Float32Array(i*(a+1)*3);for(let s=0;s<=a;s++){let l=s/a,u=n+(r-n)*l**1.25;for(let n=0;n<i;n++){let r=n/i*Math.PI*2,a=e+Math.cos(r)*u,d=t+Math.sin(r)*u,f=s*i+n;c[f*3]=a,c[f*3+1]=o(a,d,r,l,f),c[f*3+2]=d}}let l=[];for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=e*i+t,r=e*i+(t+1)%i,a=n+i,o=r+i;l.push(n,r,a,r,o,a)}let u=new yo;if(u.setAttribute(`position`,new io(c,3)),u.setIndex(l),u.computeVertexNormals(),u.attributes.normal.getY(i*Math.floor(a/2))<0){for(let e=0;e<l.length;e+=3){let t=l[e+1];l[e+1]=l[e+2],l[e+2]=t}u.setIndex(l)}return u}function yx(e={}){let{cx:t=0,cz:n=0,r0:r=1150,r1:i=2700,segs:a=512,rings:o=44,peak:s=540,low:c=.42,base:l=-30,freq:u=1/470,seed:d=0,treeline:f=170,snowline:p=400,dip:m=null,forest:h=mx.forest}=e,g=new Float32Array(a*(o+1)),_=vx(t,n,r,i,a,o,(e,t,n,r,i)=>{let a=.5+.5*c4(Math.cos(n)*1.7+d,Math.sin(n)*1.7-d,3),o=J(0,.3,r)*(1-.4*J(.6,1,r)),f=hx(e*u+d*3.1,t*u-d*1.7);g[i]=f;let p=1;if(m){let e=Math.atan2(Math.sin(n-m[0]),Math.cos(n-m[0]));p=1-m[2]*Math.exp(-((e/m[1])**2))}return l+s*p*o*(c+(1-c)*a)*(.2+.95*f)});gx(_,(e,t,n,r,i)=>{let a=o4(t*.012,r*.012),o=o4(t*.035+5,r*.035),s=f+45*a,c=ux(mx.forestDark,h,.5+.5*o);c=ux(c,mx.meadow,J(s-25,s+10,n)*(1-J(.35,.55,i))*.8);let l=Math.max(J(s,s+70,n),J(.42,.68,i));c=ux(c,ux(mx.rockDark,mx.rock,.5+.5*o4(t*.02,r*.02+3)),l);let u=p+55*o4(t*.006,r*.006)+70*(g[e]-.5),d=J(u-18,u+22,n)*(1-J(.5,.82,i));return ux(c,mx.snow,d)},{cx:t,cz:n});let v=new W(_,_x());return v.renderOrder=-1,v}function bx(e,t,n,r,i={}){let a=i.segs||192,o=i.rings||56,s=i.profile??1.7,c=new yo,l=new Float32Array(a*(o+1)*3),u=new Float32Array(a*(o+1));for(let c=0;c<=o;c++){let d=.004+.996*(c/o)**1.15;for(let o=0;o<a;o++){let f=o/a*Math.PI*2,p=c*a+o,m=(1-Math.abs(o4(f*9+1.7*o4(f*2.2,d*1.6)+(i.seed||0),d*2.4)))**3;u[p]=m;let h=1+(i.lumps||.08)*c4(Math.cos(f)*1.8+(i.seed||0),Math.sin(f)*1.8+d*1.5,3),g=n*d*h,_=e+Math.cos(f)*g,v=t+Math.sin(f)*g,y=r*(1-d)**s;i.flat&&(y=Math.min(y,r*i.flat+(y-r*i.flat)*.25)*(1+.12*(hx(_/260,v/260)-.5))),y-=r*.05*m*Math.sin(Math.min(1,d*1.25)*Math.PI),i.crater&&d<.07&&(y-=i.crater*(1-(d/.07)**2)),l[p*3]=_,l[p*3+1]=y,l[p*3+2]=v}}let d=[];for(let e=0;e<o;e++)for(let t=0;t<a;t++){let n=e*a+t,r=e*a+(t+1)%a,i=n+a,o=r+a;d.push(n,i,r,r,i,o)}if(c.setAttribute(`position`,new io(l,3)),c.setIndex(d),c.computeVertexNormals(),c.attributes.normal.getY(a*Math.floor(o/2))<0){for(let e=0;e<d.length;e+=3){let t=d[e+1];d[e+1]=d[e+2],d[e+2]=t}c.setIndex(d)}let f=i.snowline??.62,p=i.rock||mx.lava,m=i.top||null;return gx(c,(e,t,n,a,o)=>{let s=n/r,c=o4(t*.02,a*.02);if(i.forest)return ux(ux(mx.forestDark,mx.forest,.5+.5*c),mx.rockDark,J(.55,.8,o)*.6);let l=ux(mx.tussock,p,J(.12,.32,s+.08*c));m&&(l=ux(l,m,J(.6,.85,s+.1*o4(t*.01,a*.01))));let d=f-.16*u[e]+.05*o4(t*.008,a*.008),h=J(d-.03,d+.04,s)*(1-J(.62,.9,o));return ux(l,mx.snow,h)},{cx:i.cx||0,cz:i.cz||0,hazeD:i.hazeD||2600,hazeLow:i.hazeLow||55}),c}function xx(e){let t=0,n=0;for(let r of e)t+=r.attributes.position.count,n+=r.index.count;let r=new Float32Array(t*3),i=new Float32Array(t*3),a=new Uint32Array(n),o=0,s=0;for(let t of e){r.set(t.attributes.position.array,o*3),i.set(t.attributes.color.array,o*3);for(let e=0;e<t.index.count;e++)a[s++]=t.index.array[e]+o;o+=t.attributes.position.count}let c=new yo;return c.setAttribute(`position`,new io(r,3)),c.setAttribute(`color`,new io(i,3)),c.setIndex(new io(a,1)),c}var Sx=mx;function Cx(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new yo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=wx(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=wx(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function wx(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new io(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Tx(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var Ex=new Cp,e5=new Cp;function t5(e){return e.isInstancedMesh?e.customDepthMaterial=Ex:e.isSkinnedMesh&&(e.customDepthMaterial=e5),e}function n5(e){return e&&e.transparent&&e.side===2&&(e.forceSinglePass=!0),e}function r5(e,t,n,r=128){let i=new Map,a=new B,o=new gi;for(let e of n){a.setFromMatrixPosition(e.m);let t=Math.floor(a.x/r)+`,`+Math.floor(a.z/r);(i.get(t)||i.set(t,[]).get(t)).push(e)}for(let n of i.values()){let r=new sl(e,t,n.length);n.forEach((e,t)=>{r.setMatrixAt(t,e.m),r.setColorAt(t,e.c)}),r.computeBoundingSphere(),r.castShadow=!0,r.receiveShadow=!0,t5(r),o.add(r)}return o}function i5(e,{keep:t=[],skip:n=[]}={}){e.updateMatrixWorld(!0);let r=new V().copy(e.matrixWorld).invert(),i=new V,a=new Map,o=[];e.traverse(s=>{if(!s.isMesh||s.isInstancedMesh||s.isSkinnedMesh||Array.isArray(s.material)||!s.visible||n.includes(s)||t.includes(s))return;for(let n=s.parent;n&&n!==e;n=n.parent)if(t.includes(n))return;let c=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();for(let e of Object.keys(c.attributes))e!==`position`&&e!==`normal`&&e!==`uv`&&c.deleteAttribute(e);c.attributes.normal||c.computeVertexNormals(),c.attributes.uv||c.setAttribute(`uv`,new io(new Float32Array(c.attributes.position.count*2),2));for(let e of Object.keys(c.morphAttributes))delete c.morphAttributes[e];if(i.multiplyMatrices(r,s.matrixWorld),c.applyMatrix4(i),i.determinant()<0)for(let e of Object.values(c.attributes)){let t=e.itemSize,n=e.array;for(let r=0;r<e.count;r+=3)for(let e=0;e<t;e++){let i=(r+1)*t+e,a=(r+2)*t+e,o=n[i];n[i]=n[a],n[a]=o}}let l=s.material.uuid+(s.castShadow?`c`:``)+(s.receiveShadow?`r`:``);(a.get(l)||a.set(l,{mat:s.material,cast:s.castShadow,recv:s.receiveShadow,geos:[]}).get(l)).geos.push(c),o.push(s)});for(let e of o)e.parent.remove(e);for(let t of a.values()){let n=new W(Cx(t.geos),t.mat);n.castShadow=t.cast,n.receiveShadow=t.recv,n.name=`merged`,e.add(n)}return o.length-a.size}var a5=`
uniform float uTime;
varying vec3 vWPos;
float causticPattern(vec2 uv, float time) {
  vec2 p = mod(uv * 6.28318, 6.28318) - 250.0;
  vec2 i = p; float c = 1.0; float inten = 0.005;
  for (int n = 0; n < 4; n++) {
    float t = time * (1.0 - (3.5 / float(n + 1)));
    i = p + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + t) / inten), p.y / (cos(i.y + t) / inten)));
  }
  c /= 4.0; c = 1.17 - pow(c, 1.4);
  return clamp(pow(abs(c), 8.0), 0.0, 1.0);
}
`;function o5(e,t,n={}){let r=(n.wet??1).toFixed(3),i=n.collar?`1.0`:`0.0`;return e.onBeforeCompile=e=>{e.uniforms.uTime=t.uTime,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWPos;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        #ifdef USE_INSTANCING
          vWPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+a5).replace(`#include <color_fragment>`,`#include <color_fragment>
        float uwDepth = -vWPos.y;
        if (uwDepth > 0.0) {
          // sunlight is absorbed on its way down (red first) …
          vec3 absorb = exp(-uwDepth * vec3(0.42, 0.13, 0.24));
          diffuseColor.rgb *= absorb * ${r};
          // … and focused into caustics by the surface waves
          float c = causticPattern(vWPos.xz * 0.33 + vec2(uTime * 0.03, 0.0), uTime * 0.55);
          diffuseColor.rgb *= 1.0 + c * 1.3 * exp(-uwDepth * 0.9) * smoothstep(0.0, 0.06, uwDepth);
        } else if (vWPos.y < 0.1) {
          diffuseColor.rgb *= mix(0.62, 1.0, smoothstep(0.0, 0.1, vWPos.y)); // wet margin
        }
        diffuseColor.rgb += ${i} * vec3(0.55) * (1.0 - smoothstep(0.0, 0.02, abs(vWPos.y - 0.004)));`)},e.customProgramCacheKey=()=>`underwater`+r+i,e}function s5(){let e=document.createElement(`canvas`);e.width=e.height=512;let n=e.getContext(`2d`),r=l4(7);n.fillStyle=`rgb(150,142,128)`,n.fillRect(0,0,512,512);let i=n.getImageData(0,0,512,512);for(let e=0;e<i.data.length;e+=4){let t=(r()-.5)*50;i.data[e]+=t,i.data[e+1]+=t,i.data[e+2]+=t*.9}n.putImageData(i,0,0);let a=[[168,160,146],[140,132,120],[182,170,150],[120,112,100],[160,140,118],[196,188,172],[110,100,88],[150,128,108]];for(let e=0;e<4200;e++){let t=r()*512,i=r()*512,o=(1-e/4200)*13+2.2+r()*3,s=a[Math.floor(r()*a.length)],c=.85+r()*.3,l=r()*Math.PI,u=.55+r()*.45;for(let e of[-512,0,512])for(let r of[-512,0,512]){let a=t+e,d=i+r;a<-o||a>512+o||d<-o||d>512+o||(n.fillStyle=`rgba(40,36,30,0.55)`,n.beginPath(),n.ellipse(a+.8,d+1.2,o*1.08,o*u*1.08,l,0,Math.PI*2),n.fill(),n.fillStyle=`rgb(${s[0]*c},${s[1]*c},${s[2]*c})`,n.beginPath(),n.ellipse(a,d,o,o*u,l,0,Math.PI*2),n.fill(),n.fillStyle=`rgba(255,255,255,0.07)`,n.beginPath(),n.ellipse(a-o*.2,d-o*.25,o*.55,o*u*.5,l,0,Math.PI*2),n.fill())}}let o=new lu(e);return o.wrapS=o.wrapT=t,o.colorSpace=mt,o.anisotropy=8,o}var c5=(e,t,n)=>[e/255,t/255,n/255],l5=[c5(150,128,96),c5(132,124,108),c5(112,98,76),c5(160,140,110)],u5=c5(104,92,70),d5=c5(86,98,52),f5=c5(150,140,122),p5=c5(196,186,166),m5=c5(170,160,140),h5=c5(86,112,48),g5=c5(110,128,60),_5=c5(112,86,58),v5=c5(58,72,36);function y5(e,t,n){return[u4(e[0],t[0],n),u4(e[1],t[1],n),u4(e[2],t[2],n)]}var b5=e=>[e[0]**2.2,e[1]**2.2,e[2]**2.2];function x5(e,t,n,r,i){let a=e.lateral(t,n),o=1-q((e.maxDepth(t)-.4)/.8,0,1),s=c4(t*.08,n*.08,3),c=o4(t*.7,n*.7),l;if(r<.02){let e=q(Math.floor((s*.5+.5)*4),0,3);l=y5(l5[e],l5[(e+1)%4],c*.5+.5),l=y5(l,f5,o*.5);let t=J(.9,2.2,-r);l=y5(l,u5,t*.6),l=y5(l,d5,q(.25+.35*s,0,.6)*J(.3,1.2,-r))}else a>0?l=y5(y5(p5,m5,c*.5+.5),y5(h5,g5,s*.5+.5),J(.55,.95,r+s*.2)):(l=y5(y5(h5,v5,J(2,6,r)),_5,J(.55,.85,i)),r<.5&&(l=y5(l,m5,.5)));let u=.92+.16*c;return[l[0]*u,l[1]*u,l[2]*u]}function S5(e,t,n={}){let r=new gi,i=n.groundColor||x5,a=n.far||v5,o=s5(),{nx:s,nz:c,cell:l,X0:u,Z0:d}=e,f=s*c,p=new Float32Array(f*3),m=new Float32Array(f*2),h=new Float32Array(f*3);for(let t=0;t<c;t++)for(let n=0;n<s;n++){let r=t*s+n,i=u+n*l,a=d+t*l;p[r*3]=i,p[r*3+1]=e.bed[r],p[r*3+2]=a,m[r*2]=i*.42,m[r*2+1]=a*.42}let g=new Uint32Array((s-1)*(c-1)*6),_=0;for(let e=0;e<c-1;e++)for(let t=0;t<s-1;t++){let n=e*s+t,r=n+1,i=n+s,a=i+1;g[_++]=n,g[_++]=i,g[_++]=r,g[_++]=r,g[_++]=i,g[_++]=a}let v=new yo;v.setAttribute(`position`,new io(p,3)),v.setAttribute(`uv`,new io(m,2)),v.setIndex(new io(g,1)),v.computeVertexNormals();let y=v.attributes.normal.array;for(let t=0;t<f;t++){let n=1-y[t*3+1],r=b5(i(e,p[t*3],p[t*3+2],p[t*3+1],n*4));h[t*3]=r[0],h[t*3+1]=r[1],h[t*3+2]=r[2]}v.setAttribute(`color`,new io(h,3));let b=new W(v,o5(new bp({vertexColors:!0,map:o,roughness:.93,metalness:0}),t));b.receiveShadow=!0,b.userData.bedGrid={nx:s,nz:c},r.add(b);let x=new ap(1800,1300,225,163);x.rotateX(-Math.PI/2),x.translate(0,0,-50);let S=x.attributes.position,C=new Float32Array(S.count*3),w=x.attributes.uv,T=(t,n)=>{let r=Math.abs(n-e.centerZ(t));return e.baseBed(t,n)+J(60,260,r)*(35*(c4(t*.004,n*.004,4)+.6))+J(150,500,r)*90*(.5+.5*c4(t*.0025+3,n*.003,3))+J(200,620,r)*120*(hx(t*.0034+2,n*.0034-1,4)-.25)};for(let t=0;t<S.count;t++){let n=S.getX(t),r=S.getZ(t),i=T(n,r);n>u+2&&n<e.X1-2&&r>d+2&&r<e.Z1-2&&(i-=1.5),S.setY(t,i),w.setXY(t,n*.42,r*.42)}x.computeVertexNormals();let E=x.attributes.normal,D=y5(a,[.12,.16,.1],.45),O=[.36,.34,.3];for(let t=0;t<S.count;t++){let n=S.getX(t),r=S.getZ(t),o=S.getY(t),s=Math.abs(r-e.centerZ(n)),c=1-E.getY(t),l=i(e,n,r,o,.2),u=J(120,400,s),d=y5(l,y5(D,a,.5+.5*o4(n*.045,r*.045)*.7+.15*o4(n*.15,r*.15)),u*.85);d=y5(d,O,J(.45,.7,c)*u*.7);let f=.6+.4*u+.08*o4(n*.09,r*.09);d=b5([d[0]*f,d[1]*f,d[2]*f]),C[t*3]=d[0],C[t*3+1]=d[1],C[t*3+2]=d[2]}x.setAttribute(`color`,new io(C,3));let k=new W(x,new bp({vertexColors:!0,roughness:.96,metalness:0}));k.receiveShadow=!0,k.userData.pipSkip=!0,r.add(k);let A=e=>(e.userData.pipSkip=!0,e);return r.add(A(C5(e,T,a,n.slopeTree||`conifer`))),r.add(w5(e,t,n)),r.add(A(n.trees?n.trees(e,t):t7(e,t))),r.add(A(n.backdrop?n.backdrop():n7())),r}function C5(e,t,n,r){let i=3200,a=l4(31337),o=new sl(r===`bush`?new rp(3.2,0).scale(1,.85,1).translate(0,3.2,0):new _u(2.3,10,6).translate(0,5.6,0),new Sp({color:0xffffff,flatShading:!0}),i),s=new V,c=new bn,l=new B,u=new B,d=new B(0,1,0),f=new H,p=b5(y5(n,[.1,.14,.08],.2)),m=0;for(let n=0;n<i*8&&m<i;n++){let n=-880+a()*1760,r=a()<.5?-1:1,i=95+a()**1.3*360,h=e.centerZ(n)+r*i;if(h<-690||h>590||n>e.X0-10&&n<e.X1+10&&h>e.Z0-10&&h<e.Z1+10)continue;let g=t(n,h),_=t(n+4,h)-t(n-4,h),v=t(n,h+4)-t(n,h-4);if(Math.hypot(_,v)/8>1.1||a()>1-J(130,260,g)||o4(n*.02,h*.02)<-.35)continue;let y=.7+a()*.8;s.compose(u.set(n,g-.5,h),c.setFromAxisAngle(d,a()*6.28),l.set(y,y*(.85+a()*.4),y)),o.setMatrixAt(m,s);let b=.65+a()*.6;f.setRGB(p[0]*b*1.6,p[1]*b*1.6,p[2]*b*1.6),o.setColorAt(m,f),m++}return o.count=m,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.frustumCulled=!1,o}function w5(e,t,n={}){let r=n.rock||[1,.97,.92],[i,a,o,s]=n.cobbles||[-70,70,-30,15],c=new gi,l=o5(new bp({vertexColors:!0,roughness:.85,metalness:0}),t);e.boulders.forEach((e,t)=>{let n=new rp(1,4),i=n.attributes.position,a=new Float32Array(i.count*3);for(let n=0;n<i.count;n++){let o=i.getX(n),s=i.getY(n),c=i.getZ(n),l=1+.09*o4(o*2.1+t*7,c*2.1+s*1.7)+.04*o4(o*6+s*3,c*6-t);o*=l,s*=l,c*=l,s<0&&(s*=.6),i.setXYZ(n,o*e.rx,s*e.h,c*e.rz);let u=e.base+s*e.h,d=.36+.1*o4(o*4+t,c*4),f=[d*r[0],d*r[1],d*r[2]];u>.05&&s>.55&&(f=y5(f,[.25,.3,.14],.45*J(.55,.9,s))),u<0&&(f=y5(f,[.28,.27,.16],.45)),f=b5(f),a[n*3]=f[0],a[n*3+1]=f[1],a[n*3+2]=f[2]}n.setAttribute(`color`,new io(a,3)),n.computeVertexNormals();let o=new W(n,l);o.position.set(e.x,e.base,e.z),o.castShadow=!0,o.receiveShadow=!0,c.add(o)});let u=l4(11),d=new sl(new rp(1,1),o5(new bp({color:8222314,roughness:.95,flatShading:!0}),t),500),f=new V,p=new bn,m=new Tr,h=new H,g=0;for(;g<500;){let t=i+u()*(a-i),n=o+u()*(s-o),r=e.bedHeight(t,n);if(r>.45||r<-.15)continue;let c=.06+u()**2.5*.22;m.set(u()*3,u()*3,u()*3),p.setFromEuler(m),f.compose(new B(t,r+c*.2,n),p,new B(c*(1+u()*.5),c*.55,c)),d.setMatrixAt(g,f);let l=.55+u()*.5;d.setColorAt(g,h.setRGB(l,l*(.9+u()*.1),l*(.78+u()*.15))),g++}return d.castShadow=!0,d.receiveShadow=!0,t5(d),c.add(d),c}function T5(e,t){t=b5(t);let n=e.attributes.position.count,r=new Float32Array(n*3);for(let e=0;e<n;e++)r[e*3]=t[0],r[e*3+1]=t[1],r[e*3+2]=t[2];return e.setAttribute(`color`,new io(r,3)),e}function E5(){let e=[T5(new gu(.12,.22,3,6).translate(0,1.5,0),[.3,.2,.13])];for(let t=0;t<5;t++){let n=t/4,r=u4(2.3,.7,n),i=u4(4.2,2.6,n),a=1.6+t*1.8,o=new _u(r,i,9).translate(0,a+i/2,0);e.push(T5(o,[.13+.02*n,.24+.05*n,.12]))}return Cx(e.map(e=>e.index?e.toNonIndexed():e))}function e7(){let e=[T5(new gu(.14,.26,3.2,6).translate(0,1.6,0),[.32,.24,.16])];for(let[t,n,r,i]of[[0,4.6,0,2.3],[1.3,3.9,.5,1.6],[-1.2,4,-.4,1.7],[.2,5.8,.3,1.5]])e.push(T5(new rp(i,1).translate(t,n,r),[.25,.36,.14]));return Cx(e.map(e=>e.index?e.toNonIndexed():e))}function t7(e,t){let n=new gi,r=new bp({vertexColors:!0,roughness:.9,flatShading:!0}),i=l4(23),a=(t,a,o,s,c)=>{let l=[],u=new bn,d=0,f=0;for(;d<a&&f++<a*60;){let t=-260+i()*520,n=-170+i()*300;if(!o(t,n))continue;let r=e.groundHeight(t,n),a=s+i()*(c-s);u.setFromAxisAngle(new B(0,1,0),i()*6.28);let f=new V().compose(new B(t,r-.2,n),u,new B(a,a*(.85+i()*.35),a)),p=.8+i()*.4;l.push({m:f,c:new H().setRGB(p,p*(.9+i()*.2),p)}),d++}n.add(r5(t,r,l))},o=(t,n)=>(-1-e.lateral(t,n))*e.halfWidth(t)>7+4*o4(t*.1,1),s=(t,n)=>(e.lateral(t,n)-1)*e.halfWidth(t)>17+6*o4(t*.08,5)&&!(Math.abs(t)<10&&n<30);return a(E5(),900,(e,t)=>o(e,t)&&i()<.85,.75,1.5),a(E5(),500,(e,t)=>s(e,t),.8,1.5),a(e7(),260,(t,n)=>{let r=e.lateral(t,n),i=Math.abs(r)>1?(Math.abs(r)-1)*e.halfWidth(t):-1;return i>5&&i<22&&r<0},.7,1.2),n}function n7(e={}){return yx(e)}var r7=(e,t,n)=>[e/255,t/255,n/255],i7=r7(96,88,64),a7=r7(70,72,52),o7=r7(52,78,34),s7=r7(206,190,158),c7=r7(160,146,116),l7=r7(92,116,52),u7=r7(118,132,64),d7=r7(116,92,62),f7=r7(44,66,40),p7=r7(34,56,40),m7=r7(128,122,108),h7=r7(58,92,44),g7=r7(88,112,52),_7=r7(78,80,84),v7=r7(150,144,128);function y7(e,t){return e.zNear(q(t,-60,26))+23+5*Math.sin(.018*t+.6)+(t<-60?(-60-t)*.12:0)}var b7={x0:-118,x1:-66,z0:34,z1:56};function x7(e,t,n){let r=e.zFar(t);e.zNear(q(t,-200,200));let i=e.baseBed(t,n);if(t>80&&(i-=(t-80)*.035),t<-160&&(i+=(-160-t)*.06),n<r){let e=r-n,a=.9*e-9e-4*e*e+(30*c4(t*.008,n*.008,4)+22*Math.sin(.03*t+1.2))*J(12,90,e);i=Math.max(i,e>400?a+(e-400)*.1:a)}let a=n-y7(e,t);a>4&&(i=Math.max(i,1.6+.55*(a-4)-6e-4*(a-4)**2+18*c4(t*.01+4,n*.01,3)*J(10,80,a)));let o=Math.exp(-((a/3.2)**4));if(o>.01&&(i=u4(i,Math.max(1.4,function(e,t){return 1.9+(t<-60?(-60-t)*.05:0)-(t>60?(t-60)*.03:0)}(e,t)),o)),t>b7.x0-6&&t<b7.x1+6&&n>b7.z0-4&&n<b7.z1+6){let e=Math.min(J(b7.x0-6,b7.x0,t),1-J(b7.x1,b7.x1+6,t),J(b7.z0-4,b7.z0,n),1-J(b7.z1,b7.z1+6,n));i=u4(i,3.2,e)}return i}function S7(e,t,n,r,i){let a=c4(t*.06,n*.06,3),o=o4(t*.5,n*.5),s,c=n-y7(e,t);if(r<.03){s=y5(i7,a7,J(.8,3,-r)),s=y5(s,c7,J(26,44,t)*.8);for(let r of e.weeds){let e=Y(t-r.x,n-r.z)/r.r;e<1.2&&(s=y5(s,o7,q(1.2-e,0,1)*(.7+.3*a)))}}else if(Math.abs(c)<2.6)s=_7;else if(n<e.zFar(t))s=y5(f7,p7,a*.5+.5),s=y5(s,d7,J(.75,.95,i)*.6),r<1.5&&(s=y5(s,s7,.3)),o>.55&&r>20&&(s=y5(s,m7,.35));else if(t>b7.x0-4&&t<b7.x1+4&&n>b7.z0-2&&n<b7.z1+4)s=y5(v7,l7,.35);else if(Math.abs(t-b4.x)<b4.half+b4.top*b4.slope&&n>e.zFar(t)&&n<e.zNear(t)+6)s=Math.abs(t-b4.x)<b4.half?v7:y5(l7,u7,.5);else if(r<.5&&t>20)s=y5(s7,c7,J(.3,.05,r));else if(c>2.6)s=y5(f7,l7,q(1-(c-4)/40,0,1)*.6+.2*a);else{let i=J(5,9,n-e.zNear(q(t,-60,26)))*+(t>-60),o=Math.sin(n*2.4+Math.floor(t/22)*1.7)>0?h7:g7,c=Math.floor(t/22)+Math.floor(n/9)&1?o:y5(o,u7,.4);s=y5(y5(l7,u7,a*.5+.5),c,i*.85),r<.35&&(s=y5(s,c7,.5))}let l=.9+.18*o;return[s[0]*l,s[1]*l,s[2]*l]}function C7(){let e=document.createElement(`canvas`);e.width=e.height=256;let n=e.getContext(`2d`),r=l4(5);n.fillStyle=`rgb(150,150,150)`,n.fillRect(0,0,256,256);for(let e=0;e<900;e++){let e=r()*256,t=r()*256,i=5+r()*9,a=150+r()*105;for(let[r,o]of[[0,0],[256,0],[-256,0],[0,256],[0,-256]]){n.fillStyle=`rgba(40,40,40,0.55)`,n.beginPath(),n.arc(e+r+i*.35,t+o+i*.35,i,0,Math.PI*2),n.fill();let s=n.createRadialGradient(e+r-i*.3,t+o-i*.3,i*.1,e+r,t+o,i);s.addColorStop(0,`rgb(${a+20},${a+20},${a+20})`),s.addColorStop(1,`rgb(${a*.7},${a*.7},${a*.7})`),n.fillStyle=s,n.beginPath(),n.arc(e+r,t+o,i,0,Math.PI*2),n.fill()}}let i=new lu(e);return i.wrapS=i.wrapT=t,i.colorSpace=mt,i.anisotropy=4,i}var w7=(e,t,n,r)=>r>1.5&&(n<e.zFar(t)-2||n-y7(e,t)>6)&&!(t>b7.x0-6&&t<b7.x1+6&&n>b7.z0-4&&n<b7.z1+8);function T7(e){let t=new gi,n=new bp({color:0xe6e2d8,roughness:.9}),r=new bp({color:0xb8433a,roughness:.7}),i=new bp({color:0x9aa3a8,roughness:.6}),a=new bp({color:8365752,roughness:.2,metalness:.1}),o=[[-112,38,26,r],[-84,38,24,r],[-112,49,26,r],[-84,49,24,i]];for(let[e,r,i,a]of o){let o=new W(new pu(i,3,8),n);o.position.set(e+i/2,4.7,r),o.castShadow=o.receiveShadow=!0,t.add(o);let s=new yo,c=4.4,l=1.6,u=i/2+.4;s.setAttribute(`position`,new U([-u,0,-4.4,u,0,-4.4,u,l,0,-u,l,0,-u,0,c,u,0,c,u,l,0,-u,l,0],3)),s.setIndex([0,2,1,0,3,2,4,5,6,4,6,7]),s.computeVertexNormals();let d=new W(s,a);d.material.side=2,d.position.set(e+i/2,6.2,r),d.castShadow=!0,t.add(d)}for(let e=0;e<3;e++){let n=new W(new pu(20,.25,2.2),a);n.position.set(-110+e*9.5*0,3.3200000000000003,43.5+(e-1)*2.6),n.scale.x=e===1?1.2:1,t.add(n)}return t}function E7(e){let t=new gi,n=new bp({color:0xa8a59c,roughness:.85}),r=e.inlet.z,i=new W(new pu(b4.half*2+1.2,.3,3.4),n);i.position.set(b4.x,b4.top-.55+.1,r),t.add(i);for(let e of[-1,1]){let i=new W(new pu(b4.half*2+1.2,.9,.35),n);i.position.set(b4.x,b4.top-.3,r+e*1.85),t.add(i)}let a=new ap(1,1,1,6),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=o.getY(e)+.5,n=o.getX(e),i=b4.x+b4.half+t*b4.top*b4.slope;o.setXYZ(e,i,b4.top-.5-t*(b4.top-.45)+.04,r+n*3)}return a.computeVertexNormals(),t.add(new W(a,new bp({color:0xf2f6f7,roughness:.4,transparent:!0,opacity:.75,side:2,forceSinglePass:!0}))),t}function e9(e){let t=new gi,n=new bp({vertexColors:!0,roughness:.9,flatShading:!0}),r=l4(71),i=(i,a,o,s,c,l)=>{let u=[],d=new bn,f=new B(0,1,0),p=0,m=0;for(;p<a&&m++<a*40;){let t=o[0]+r()*(o[1]-o[0]),n=o[2]+r()*(o[3]-o[2]);if(!s(t,n))continue;let i=x7(e,t,n),a=c+r()*(l-c);d.setFromAxisAngle(f,r()*6.28);let m=new V().compose(new B(t,i-.3,n),d,new B(a,a*(.8+r()*.4),a)),h=.7+r()*.45;u.push({m,c:new H().setRGB(h*.9,h,h*.92)}),p++}t.add(r5(i,n,u))},a=(t,n)=>{let r=e.zFar(t)-n;return r>3+3*o4(t*.1,2)&&r<260},o=(t,n)=>n-y7(e,t)>7&&!(t>b7.x0-8&&t<b7.x1+8&&n<b7.z1+10);return i(E5(),1300,[-320,320,-320,0],a,.7,1.4),i(e7(),1e3,[-320,320,-300,0],a,.8,1.6),i(e7(),800,[-320,320,0,320],o,.8,1.5),i(E5(),350,[-320,320,0,320],o,.7,1.2),i(e7(),70,[-60,70,0,30],(t,n)=>{let r=n-e.zNear(q(t,-60,26));return r>2.5&&r<6&&Math.abs(t-e.spawn.x)>8&&t<60&&t>-56&&o4(t*.15,9)>-.1},.45,.8),t}var t9=(e,t,n)=>[e/255,t/255,n/255],n9=t9(92,92,90),r9=t9(128,126,120),i9=t9(204,196,176),a9=t9(118,92,80),o9=t9(96,100,96),s9=t9(176,172,160),c9=t9(150,146,136),l9=t9(156,152,92),u9=t9(72,84,50),d9=t9(44,62,34),f9=t9(214,206,186);function p9(e,t,n,r,i){let a=e.lateral(t,n),o=1-q((e.maxDepth(t)-.45)/.9,0,1),s=c4(t*.08,n*.08,3),c=o4(t*.7,n*.7),l=o4(t*2.3,n*2.3),u;if(r<.02)u=y5(n9,r9,c*.5+.5),l>.55?u=y5(u,i9,.55):l<-.6&&(u=y5(u,a9,.5)),u=y5(u,n9,o*.3),u=y5(u,o9,J(1.4,3.2,-r)*.45);else if(a>0){let e=y5(s9,c9,c*.5+.5);u=l>.6?y5(e,i9,.6):e,u=y5(u,l9,J(1.2,1.8,r+s*.25)),u=y5(u,u9,J(2.2,3.2,r+s*.5)*.7)}else{let e=J(.55,.85,i)*J(1,3,r);u=y5(y5(d9,u9,s*.5+.5),f9,e),e>.3&&(u=y5(u,t9(186,176,152),q(.5+.5*o4(t*.2,r*1.5),0,1)*.4)),r<.5&&(u=y5(u,c9,.6))}let d=.92+.16*c;return[u[0]*d,u[1]*d,u[2]*d]}function m9(){let e=[T5(new gu(.06,.12,2.2,5).translate(0,1.1,0),[.32,.25,.18])];for(let[t,n,r,i]of[[0,2.6,0,1],[.7,2.1,.3,.75],[-.6,2.3,-.4,.8],[.1,3.2,.2,.7],[-.3,1.7,.6,.6]])e.push(T5(new rp(i,0).translate(t,n,r),[.2,.27,.13]));return Cx(e.map(e=>e.index?e.toNonIndexed():e))}function h9(){let e=[];for(let t=0;t<9;t++){let n=t/9*Math.PI*2;e.push(T5(new _u(.12,1.3,3).rotateZ(.5).rotateY(n).translate(Math.cos(n)*.3,.55,Math.sin(n)*.3),[.5,.52,.26]))}for(let t=0;t<4;t++){let n=t*1.7,r=Math.cos(n)*.2,i=Math.sin(n)*.2,a=1.9+t%2*.3;e.push(T5(new gu(.015,.02,a,3).translate(r,a/2,i),[.55,.52,.32])),e.push(T5(new _u(.11,.7,5).rotateZ(Math.PI+.35).translate(r+.12,a+.05,i),[.86,.82,.68]))}return Cx(e.map(e=>e.index?e.toNonIndexed():e))}function g9(){let e=[T5(new gu(.22,.4,9,6).translate(0,4.5,0),[.3,.24,.18])];for(let[t,n,r,i]of[[0,10,0,2.6],[1.6,9,.8,1.8],[-1.5,9.4,-.6,2],[.3,11.6,-.3,1.8]])e.push(T5(new rp(i,1).translate(t,n,r),[.15,.24,.12]));return Cx(e.map(e=>e.index?e.toNonIndexed():e))}function _9(e){let t=new gi,n=new bp({vertexColors:!0,roughness:.92,flatShading:!0}),r=l4(31),i=(i,a,o,s,c)=>{let l=[],u=new bn,d=new B(0,1,0),f=0,p=0;for(;f<a&&p++<a*60;){let t=-320+r()*640,n=-200+r()*330;if(!o(t,n))continue;let i=e.groundHeight(t,n),a=s+r()*(c-s);u.setFromAxisAngle(d,r()*6.28);let p=.8+r()*.4;l.push({m:new V().compose(new B(t,i-.15,n),u,new B(a,a*(.85+r()*.35),a)),c:new H().setRGB(p,p*(.92+r()*.16),p)}),f++}t.add(r5(i,n,l))},a=(t,n)=>{let r=e.lateral(t,n);return r>1?(r-1)*e.halfWidth(t):r<-1?(-1-r)*e.halfWidth(t):-1},o=(t,n)=>e.lateral(t,n)>1,s=(t,n)=>e.lateral(t,n)<-1,c=e.spawn,l=(e,t)=>Math.hypot(e-c.x,t-c.z)>9;return i(h9(),520,(e,t)=>o(e,t)&&a(e,t)>10+3*o4(e*.1,2)&&a(e,t)<24&&l(e,t),.8,1.25),i(m9(),900,(e,t)=>o(e,t)&&a(e,t)>16+5*o4(e*.07,4)&&l(e,t),.8,1.4),i(h9(),160,(e,t)=>s(e,t)&&a(e,t)>1.5&&a(e,t)<5&&r()<.7,.8,1.2),i(m9(),700,(e,t)=>s(e,t)&&a(e,t)>3,1,1.6),i(e7(),600,(e,t)=>s(e,t)&&a(e,t)>6+4*o4(e*.1,1),.8,1.3),i(g9(),260,(e,t)=>s(e,t)&&a(e,t)>12&&r()<.8,.8,1.3),i(g9(),120,(e,t)=>o(e,t)&&a(e,t)>45,.8,1.2),t}function v9(){var e,t;let n=new gi;return n.add(yx({cx:-74,cz:-10,r0:1050,r1:1950,peak:210,low:.5,base:-25,freq:1/360,seed:7.7,treeline:9999,snowline:99999,dip:[Math.PI+.25,.75,.55],forest:Sx.forest})),n.add((e=[bx(-2500,-1050,1150,520,{flat:.8,lumps:.16,snowline:.5,seed:1.3,profile:1.25,cx:-74,cz:-10}),bx(-2150,-260,520,420,{crater:22,lumps:.025,snowline:.7,top:Sx.scoria,profile:1.55,seed:2.1,cx:-74,cz:-10}),bx(-2250,260,900,300,{flat:.72,lumps:.2,snowline:.84,seed:3.4,profile:1.15,cx:-74,cz:-10}),bx(-1150,-700,420,230,{forest:!0,lumps:.1,profile:1.4,seed:4.6,cx:-74,cz:-10,hazeLow:60})],t=new W(e.length===1?e[0]:xx(e),_x()),t.renderOrder=-1,t)),n}function y9(){let e=l4(3),n=[];for(let t=0;t<48;t++){let t=Math.round((e()-.5)*16),r=Math.round((e()-.5)*16);if(!t&&!r)continue;let i=Y(t,r);n.push({kx:t,ky:r,a:1/i**1.3,ph:e()*Math.PI*2})}let r=new Float32Array(65536),i=1e9,a=-1e9;for(let e=0;e<256;e++)for(let t=0;t<256;t++){let o=0;for(let r of n)o+=r.a*Math.sin(2*Math.PI*(r.kx*t+r.ky*e)/256+r.ph);r[e*256+t]=o,i=Math.min(i,o),a=Math.max(a,o)}let o=new Uint8Array(262144);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=(e,t)=>r[(t+256)%256*256+(e+256)%256],s=(n(t+1,e)-n(t-1,e))*3,c=(n(t,e+1)-n(t,e-1))*3,l=d4(s,c,1),u=(e*256+t)*4;o[u]=(s/l*.5+.5)*255,o[u+1]=(c/l*.5+.5)*255,o[u+2]=1/l*255,o[u+3]=(r[e*256+t]-i)/(a-i)*255}let c=new Sc(o,256,256,T);return c.wrapS=c.wrapT=t,c.magFilter=s,c.minFilter=l,c.generateMipmaps=!0,c.needsUpdate=!0,c}var b9=`
attribute float aDepth;
attribute vec2 aFlow;
attribute float aTurb;
uniform mat4 uTexMat;
varying vec4 vRefl;
varying vec3 vWorld;
varying float vDepth;
varying vec2 vFlow;
varying float vTurb;
#include <fog_pars_vertex>
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz; vDepth = aDepth; vFlow = aFlow; vTurb = aTurb;
  vRefl = uTexMat * vec4(wp.xyz, 1.0);
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,x9=`
uniform float uTime;
uniform samplerCube uEnv;
uniform sampler2D uNoise;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uOverlay;
uniform vec2 uWind;
uniform sampler2D uRefl;
uniform float uHasRefl;
varying vec4 vRefl;
varying vec3 vWorld;
varying float vDepth;
varying vec2 vFlow;
varying float vTurb;
#include <common>
#include <fog_pars_fragment>

vec4 tap(vec2 uv) { return texture2D(uNoise, uv); }

// two-phase flow-map: texture advected along the local current without stretching
vec4 flowTap(vec2 p, vec2 flow, float scale, float t, float period, float seed) {
  float ph0 = fract(t / period + seed), ph1 = fract(t / period + seed + 0.5);
  float w0 = 1.0 - abs(1.0 - 2.0 * ph0);
  vec4 a = tap((p - flow * ph0 * period) * scale + seed);
  vec4 b = tap((p - flow * ph1 * period) * scale + seed + 0.37);
  return a * w0 + b * (1.0 - w0);
}

void main() {
  if (vDepth < -0.05) discard;
  float rough = clamp(vTurb, 0.0, 1.2);
  vec2 p = vWorld.xz;
  vec4 n1 = flowTap(p, vFlow, 0.55, uTime, 1.4, 0.0);
  vec4 n2 = flowTap(p, vFlow, 0.19, uTime, 2.2, 0.21);
  vec4 n3 = flowTap(p, vFlow, 1.7, uTime, 0.9, 0.53);
  vec2 wind = tap(p * 0.9 + uWind * uTime * 0.6).xy * 2.0 - 1.0;
  float run = clamp(length(vFlow) / 0.8, 0.0, 1.0);   // faster water → more surface chop
  vec2 g = (n1.xy * 2.0 - 1.0) * (0.09 + run * 0.08 + rough * 0.55)
         + (n2.xy * 2.0 - 1.0) * (0.12 + run * 0.06 + rough * 0.35)
         + (n3.xy * 2.0 - 1.0) * (0.05 + run * 0.06 + rough * 0.28)
         + wind * 0.035 * length(uWind);
  vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 V = normalize(cameraPosition - vWorld);
  float NdV = max(dot(N, V), 0.0);
  float F = 0.02 + 0.98 * pow(1.0 - NdV, 5.0);
  vec3 R = reflect(-V, N);
  R.y = abs(R.y);
  vec3 refl = textureCube(uEnv, R).rgb;
  if (uHasRefl > 0.5) {
    // planar reflection of the valley (banks, trees, sky), rippled by the surface normals
    vec2 ruv = vRefl.xy / vRefl.w + g * 0.11;
    refl = texture2D(uRefl, clamp(ruv, 0.001, 0.999)).rgb;
  }
  float sd = max(dot(R, uSunDir), 0.0);
  vec3 spec = uSunColor * (pow(sd, 1200.0) * 90.0 + pow(sd, 160.0) * 1.2);

  // transmission through the water column (refracted path), clear freestone water
  float cosV = max(V.y, 0.05);
  float cosR = sqrt(1.0 - (1.0 - cosV * cosV) / 1.77);
  float path = max(vDepth, 0.0) / cosR;
  float T = exp(-path * 0.5);
  vec3 scatter = vec3(0.012, 0.05, 0.045);

  // foam: broken water in riffles and boulder wakes, advected with the flow
  float foamTex = (n1.a * 0.6 + n3.a * 0.4);
  float foam = smoothstep(1.02 - rough * 0.55, 1.12 - rough * 0.55, foamTex) * smoothstep(0.3, 0.75, rough);

  refl *= 0.6; // sky model is brighter than our scene lighting; keep the bed visible
  vec3 col = F * refl + spec + (1.0 - F) * (1.0 - T) * scatter;
  float alpha = 1.0 - (1.0 - F) * T;

  // reading-the-water overlay: depth contours every 25 cm + speed tint
  if (uOverlay > 0.5) {
    float d = max(vDepth, 0.0) / 0.25;
    float line = 1.0 - smoothstep(0.0, 1.2, abs(fract(d + 0.5) - 0.5) / fwidth(d));
    float sp = length(vFlow);
    // 0.15 blue · 0.45 green · 0.75 yellow · 1.1+ red (m/s)
    vec3 sc = sp < 0.45 ? mix(vec3(0.1, 0.3, 1.0), vec3(0.15, 0.9, 0.35), smoothstep(0.15, 0.45, sp))
            : sp < 0.75 ? mix(vec3(0.15, 0.9, 0.35), vec3(1.0, 0.9, 0.15), smoothstep(0.45, 0.75, sp))
            : mix(vec3(1.0, 0.9, 0.15), vec3(1.0, 0.25, 0.1), smoothstep(0.75, 1.1, sp));
    col = mix(col, sc * 0.35, 0.55) + line * vec3(0.9);
    alpha = max(alpha, 0.55 + line * 0.4);
  }

  col = mix(col, vec3(0.75, 0.78, 0.78), foam * 0.9);
  alpha = mix(alpha, 1.0, foam * 0.9);
  float edge = smoothstep(-0.05, 0.02, vDepth);
  alpha *= edge;
  col *= edge;

  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #ifdef USE_FOG
    float fogFactor = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor * gl_FragColor.a, fogFactor);
  #endif
}`,S9=class{constructor(e,t=.5){this.u=e,this.scale=t,this.rt=new pr(16,16,{type:_}),this.cam=new bh,this.u.uRefl.value=this.rt.texture,this.u.uHasRefl.value=1,this._v=new B,this._t=new B,this._l=new B,this._r=new V,this._clip=new dr,this._q=new dr,this._plane=new es,this.hide=[]}setSize(e,t){this.rt.setSize(Math.max(16,Math.round(e*this.scale)),Math.max(16,Math.round(t*this.scale)))}render(e,t,n){let r=new B(0,1,0),i=new B(0,0,0),a=this._v.setFromMatrixPosition(n.matrixWorld);if(a.y<=.01)return;let o=this._t.copy(i).sub(a).reflect(r).negate().add(i);this._r.extractRotation(n.matrixWorld);let s=this._l.set(0,0,-1).applyMatrix4(this._r).add(a),c=new B().subVectors(i,s).reflect(r).negate().add(i),l=this.cam;l.position.copy(o),l.up.set(0,1,0).applyMatrix4(this._r).reflect(r),l.lookAt(c),l.far=n.far,l.near=n.near,l.updateMatrixWorld(),l.projectionMatrix.copy(n.projectionMatrix);let u=this.u.uTexMat.value;u.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),u.multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),this._plane.setFromNormalAndCoplanarPoint(r,i).applyMatrix4(l.matrixWorldInverse);let d=this._clip.set(this._plane.normal.x,this._plane.normal.y,this._plane.normal.z,this._plane.constant),f=l.projectionMatrix.elements,p=this._q;p.x=(Math.sign(d.x)+f[8])/f[0],p.y=(Math.sign(d.y)+f[9])/f[5],p.z=-1,p.w=(1+f[10])/f[14],d.multiplyScalar(2/d.dot(p)),f[2]=d.x,f[6]=d.y,f[10]=d.z+1-.003,f[14]=d.w;let m=this.extraHide?this.hide.concat(this.extraHide()):this.hide,h=m.map(e=>e.visible);m.forEach(e=>e.visible=!1);let g=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1;let _=e.getRenderTarget();e.setRenderTarget(this.rt),e.clear(),e.render(t,l),e.setRenderTarget(_),e.shadowMap.autoUpdate=g,m.forEach((e,t)=>e.visible=h[t])}};function C9(){let e=document.createElement(`canvas`);e.width=e.height=32;let t=e.getContext(`2d`),n=t.createRadialGradient(16,16,0,16,16,16);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.5,`rgba(255,255,255,0.7)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,32,32),new lu(e)}var w9=class{constructor(e,t=350){this.river=e,this.n=t,this.r=l4(99),this.pos=new Float32Array(t*3),this.life=new Float32Array(t);let n=new yo;n.setAttribute(`position`,new io(this.pos,3)),this.points=new ou(n,new tu({size:.036,map:C9(),transparent:!0,opacity:.4,depthWrite:!1,color:0xe9eee9})),this.points.frustumCulled=!1,this.points.renderOrder=3;for(let e=0;e<t;e++)this.spawn(e,!0);this._o={x:0,y:0,z:0};for(let e=0;e<90;e++)this.update(.5,e*.5)}spawn(e,t){let n=this.river,r=this.r;for(let i=0;i<60;i++){let[i,a,o,s]=n.foamArea||[-75,140,-32,48],c=t?i+r()*a:i+r()*a*.3,l=o+r()*s;if(n.depth(c,l)<.08)continue;let u=n.sample(n.turb,c,l);if(!(r()>.04+u*u*1.6)){this.pos[e*3]=c,this.pos[e*3+1]=.004,this.pos[e*3+2]=l,this.life[e]=25+r()*60;return}}this.pos[e*3]=n.foamArea?n.foamArea[0]+5:-60,this.pos[e*3+2]=-10,this.life[e]=5}update(e,t){let n=this.river,r=this._o;for(let i=0;i<this.n;i++){let a=i*3,o=this.pos[a],s=this.pos[a+2];n.surfaceVel(o,s,t+i*.37,r),o+=r.x*e,s+=r.z*e,this.life[i]-=e,this.pos[a]=o,this.pos[a+2]=s,(this.life[i]<=0||o>(n.foamArea?n.foamArea[0]+n.foamArea[1]:75)||n.depth(o,s)<.03||r.x*r.x+r.z*r.z<1e-4&&this.r()<e*.2)&&this.spawn(i,!1)}this.points.geometry.attributes.position.needsUpdate=!0}},T9=class{constructor(e,t=120){this.river=e,this.max=t,this.list=[];let n=new op(.9,1,48);n.rotateX(-Math.PI/2),this.mesh=new sl(n,new ws({color:0xffffff,transparent:!0,blending:2,depthWrite:!1}),t),this.mesh.instanceMatrix.setUsage(bt),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.count=0,this._m=new V,this._c=new H,this._o={x:0,y:0,z:0},this.mesh.setColorAt(0,this._c.setRGB(0,0,0))}add(e,t,n=1,r={}){this.list.length>=this.max&&this.list.shift(),this.list.push({x:e,z:t,age:0,life:r.life??1.6+n*.8,r0:r.r0??.02,speed:r.speed??.28+.12*n,s:Math.min(1.5,n)})}update(e,t){let n=this._o;this.list=this.list.filter(t=>(t.age+=e)<t.life);let r=0;for(let i of this.list){this.river.surfaceVel(i.x,i.z,t,n),i.x+=n.x*e,i.z+=n.z*e;let a=i.r0+i.age*i.speed,o=(1-i.age/i.life)*i.s*.55;this._m.makeScale(a,1,a).setPosition(i.x,.006,i.z),this.mesh.setMatrixAt(r,this._m),this.mesh.setColorAt(r,this._c.setRGB(o,o,o)),r++}this.mesh.count=r,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},E9=class{constructor(e,t,n,r=!1){this.max=e,this.rad=t;let i=e*t;this.pos=new Float32Array(i*3),this.nrm=new Float32Array(i*3);let a=[];for(let n=0;n<e-1;n++)for(let e=0;e<t;e++){let r=n*t+e,i=n*t+(e+1)%t,o=r+t,s=i+t;a.push(r,o,i,i,o,s)}let o=new yo;o.setAttribute(`position`,new io(this.pos,3).setUsage(bt)),o.setAttribute(`normal`,new io(this.nrm,3).setUsage(bt)),r&&(this.col=new Float32Array(i*3).fill(1),o.setAttribute(`color`,new io(this.col,3))),o.setIndex(a),this.mesh=new W(o,n),this.mesh.frustumCulled=!1,this._n=new B,this._t=new B,this._b=new B}setColor(e,t){for(let n=0;n<this.rad;n++){let r=(e*this.rad+n)*3;this.col[r]=t.r,this.col[r+1]=t.g,this.col[r+2]=t.b}this.mesh.geometry.attributes.color.needsUpdate=!0}update(e,t,n){t=Math.min(t,this.max);let r=this._n,i=this._t,a=this._b,o=this.rad;r.set(0,1,0);for(let s=0;s<t;s++){let c=e[Math.max(0,s-1)],l=e[Math.min(t-1,s+1)];i.set(l.x-c.x,l.y-c.y,l.z-c.z),i.lengthSq()<1e-12&&i.set(1,0,0),i.normalize(),r.addScaledVector(i,-r.dot(i)),r.lengthSq()<1e-8&&(r.set(0,1,0).addScaledVector(i,-i.y),r.lengthSq()<1e-8&&r.set(1,0,0)),r.normalize(),a.crossVectors(i,r);let u=n(s,t),d=e[s];for(let e=0;e<o;e++){let t=e/o*Math.PI*2,n=Math.cos(t),i=Math.sin(t),c=r.x*n+a.x*i,l=r.y*n+a.y*i,f=r.z*n+a.z*i,p=(s*o+e)*3;this.pos[p]=d.x+c*u,this.pos[p+1]=d.y+l*u,this.pos[p+2]=d.z+f*u,this.nrm[p]=c,this.nrm[p+1]=l,this.nrm[p+2]=f}}let s=this.mesh.geometry;s.attributes.position.needsUpdate=!0,s.attributes.normal.needsUpdate=!0,s.setDrawRange(0,Math.max(0,t-1)*o*6)}},eS=-.243,tS=-.178,nS=.062,rS=.028,iS=.03,aS=14*Math.PI/180;function oS(e,t,n){let r=-Math.sin(t),i=-Math.cos(t),a=Math.sin(aS),o=Math.cos(t)*a,s=Math.cos(aS),c=-Math.sin(t)*a,l=e.x*o+e.y*s+e.z*c,u=e.x*r+e.z*i;return n.set(r*l-o*u,-s*u,i*l-c*u).normalize()}function sS(e,t,n,r,i){let a=oS(t,n,new B),o=new B(t.x,t.y,t.z),s=new B().crossVectors(o,a);return i.set(e.x,e.y,e.z).addScaledVector(o,tS+Math.cos(r)*rS).addScaledVector(a,nS+Math.sin(r)*rS).addScaledVector(s,iS)}var cS=[{t:1.8,R:.0056,strip:!0,h:.015},{t:1.5,R:.0045,strip:!0,h:.0118},{t:1.235,R:.0036},{t:1,R:.0033},{t:.785,R:.003},{t:.595,R:.0028},{t:.425,R:.0026},{t:.27,R:.0024},{t:.13,R:.0023}],lS=e=>.0046+-.0037*Math.min(1,Math.max(0,e))**.85;function uS(){let e=document.createElement(`canvas`);e.width=256,e.height=512;let t=e.getContext(`2d`),n=l4(21);t.fillStyle=`#c79f6c`,t.fillRect(0,0,256,512);for(let e=0;e<14;e++){let r=n()*26-13;t.fillStyle=`rgba(${r>0?`255,232,190`:`70,40,15`},${Math.abs(r)/90})`,t.fillRect(0,e/14*512,256,512/14),t.fillStyle=`rgba(80,48,22,0.28)`,t.fillRect(0,e/14*512,256,1.2)}for(let e=0;e<900;e++)t.fillStyle=n()<.75?`rgba(84,50,24,${.12+n()*.4})`:`rgba(246,222,180,${.1+n()*.25})`,t.beginPath(),t.ellipse(n()*256,n()*512,.8+n()*3.6,.5+n()*1.3,(n()-.5)*.9,0,7),t.fill();for(let[e,r]of[[0,.07],[.93,1]]){t.fillStyle=`#6d4526`,t.fillRect(0,e*512,256,(r-e)*512);for(let i=0;i<240;i++)t.fillStyle=n()<.5?`rgba(30,16,8,0.6)`:`rgba(196,140,82,0.6)`,t.fillRect(n()*256,(e+n()*(r-e))*512,1+n()*5,1+n()*3)}let r=new lu(e);return r.colorSpace=mt,r.anisotropy=8,r}function dS(){let e=document.createElement(`canvas`);e.width=e.height=256;let n=e.getContext(`2d`),r=l4(8);n.fillStyle=`#5a2f17`,n.fillRect(0,0,256,256);for(let e=0;e<170;e++){n.strokeStyle=r()<.55?`rgba(28,12,5,${.15+r()*.35})`:`rgba(190,112,54,${.1+r()*.3})`,n.lineWidth=.6+r()*1.8,n.beginPath();let e=r()*256,t=r()*256;n.ellipse(e,t,4+r()*30,3+r()*14,r()*3,0,2+r()*4),n.stroke()}let i=new lu(e);return i.colorSpace=mt,i.wrapS=i.wrapT=t,i}function fS(){let e=document.createElement(`canvas`);e.width=64,e.height=256;let t=e.getContext(`2d`);for(let e=0;e<16;e++){let n=t.createLinearGradient(0,e*16,0,(e+1)*16);n.addColorStop(0,`#6d6a2a`),n.addColorStop(.45,`#eeea86`),n.addColorStop(1,`#7d7932`),t.fillStyle=n,t.fillRect(0,e*16,64,16)}let n=new lu(e);return n.colorSpace=mt,n}function pS(e,t,n=36,r=!0){let i;return i=r?new dd(e.map(([e,t])=>new z(t,e))).getSpacedPoints(n):e.map(([e,t])=>new z(t,e)),new W(new ip(i,28),t)}function mS(e,t,n,r,i,a,o){let s=new hd;if(s.absarc(0,0,e,0,Math.PI*2),t>0){let e=new md;e.absarc(0,0,t,0,Math.PI*2,!0),s.holes.push(e)}for(let e=0;e<n;e++){let t=e/n*Math.PI*2,a=new md;a.absarc(Math.cos(t)*i,Math.sin(t)*i,r,0,Math.PI*2,!0),s.holes.push(a)}let c=new ep(s,{depth:a,bevelEnabled:!0,bevelSize:5e-4,bevelThickness:5e-4,bevelSegments:2,curveSegments:40});return c.translate(0,0,-a/2),c.rotateY(Math.PI/2),new W(c,o)}function hS(e,t,n,r=40){return new W(new lp(new td(e.map(e=>new B(...e))),r,t,6),n)}var gS=class{constructor(e,t){this.L=t,this.gd=cS.map(e=>({...e,t:e.t*t/2.5})),this.root=new gi,this.root.name=`rod`,e.add(this.root);let n=new bp({color:0xd3d6da,metalness:1,roughness:.2}),r=new bp({color:0xb9bcc0,metalness:.95,roughness:.28}),i=new bp({color:4869717,metalness:.9,roughness:.34}),a=new bp({color:0xc98a4b,metalness:1,roughness:.26}),o=new xp({color:1053466,roughness:.12,clearcoat:1});this._blank(new xp({vertexColors:!0,roughness:.6,metalness:0,clearcoat:.45,clearcoatRoughness:.22,envMap:e.environment,envMapIntensity:.16})),this._butt(n,i,a),this._guides(r,n,o),i5(this.butt,{keep:[this.spool]}),i5(this.spool,{skip:[this.wound]}),this.lineTube=new E9(20,6,new bp({color:0xe3e06a,roughness:.6,emissive:2763272})),this.root.add(this.lineTube.mesh),this.linePts=[...Array(20)].map(()=>new B),this.angle=0,this.total=null,this.reelExit=new B,this.held=this.linePts[0],this.g=new B,this.d=new B,this.left=new B,this._D=new B,this._p=new B,this._q=new B,this._t=new B,this._s=new B,this._x=new B,this._m=new V}_blank(e){let t=this.L,n=.045,r=[1,2,3].map(e=>eS+(t-eS)*e/4),i=[],a=0xe0b04c,o=(e,t,n)=>{i.push([e,t,45e-5,9316886]),i.push(n<0?[e-.0022,e,4e-4,a]:[t,t+.0022,4e-4,a])};o(.066,.098,1),o(.112,.12,1);for(let e of r)o(e-.052,e-.03,-1),i.push([e-.03,e,6e-4,855818]),o(e+.004,e+.02,1);for(let e of this.gd){let n=t-e.t,r=e.strip?e.R*2.6:e.R*1.35,i=e.strip?.014:.009;o(n-r-i,n-r+.0012,-1),o(n+r-.0012,n+r+i,1)}o(t-.024,t-.013,-1);let s=new Set([n,t-.0025]);for(let e=n;e<t;e+=.03)s.add(e);for(let[e,t]of i)s.add(e-1e-4),s.add(e+3e-4),s.add(t-3e-4),s.add(t+1e-4);this.st=[...s].filter(e=>e>=n&&e<t).sort((e,t)=>e-t),this.stR=new Float32Array(this.st.length),this.tube=new E9(this.st.length,12,e,!0);let c=new H,l=new H(2831129);this.st.forEach((e,n)=>{let r=i.find(([t,n])=>e>t&&e<n);this.stR[n]=lS(e/t)+(r?r[2]:0),this.tube.setColor(n,r?c.set(r[3]):l)}),this.pts=this.st.map(()=>new B),this.root.add(this.tube.mesh)}_butt(e,t,n){let r=this.butt=new gi;this.root.add(r),r.add(pS([[-.128,.0122],[-.118,.0134],[-.09,.0143],[-.055,.0136],[-.015,.0117],[.018,.0113],[.038,.0124],[.05,.0112],[.058,.0078]],new bp({map:uS(),roughness:.92}),48)),r.add(pS([[.057,.0052],[.057,.0076],[.0605,.0076],[.0635,.0062],[.0635,.0045]],n,0,!1));let i=new xp({map:dS(),roughness:.45,clearcoat:.9,clearcoatRoughness:.15});r.add(pS([[-.218,.0086],[-.128,.0086]],i,0,!1)),r.add(pS([[-.137,.0086],[-.137,.0112],[-.1275,.0118],[-.1265,.0105]],e,0,!1)),r.add(pS([[-.2215,.0086],[-.2215,.011],[-.2085,.0116],[-.2075,.0086]],e,0,!1));for(let n of[-.2255,-.2315]){let i=new W(new gu(.0112,.0112,.0046,40,1),t);i.position.y=n,r.add(i);let a=new W(new cp(.0112,9e-4,6,40),e);a.rotation.x=Math.PI/2,a.position.y=n,r.add(a)}r.add(pS([[-.243,0],[-.243,.0082],[-.2415,.0096],[-.236,.01],[-.234,.0086]],e,0,!1));let a=new W(new cp(.0026,4e-4,6,18),e);a.position.set(0,.105,lS(.04)+.0022),a.rotation.y=Math.PI/2,r.add(a);let o=new gi;o.position.set(0,tS,nS),r.add(o);let s=new W(new mu(.0062,.062,4,12),t);s.scale.set(1,1,.34),s.position.set(0,0,-.0516),o.add(s);let c=new W(new gu(.0042,.0085,.011,16),t);c.rotation.x=Math.PI/2,c.scale.set(1.2,1,1),c.position.z=-.0455,o.add(c);let l=.0425,u=.026,d=mS(l,0,8,.0068,.028,.0022,t);d.position.x=-.013,o.add(d);let f=mS(l,.0391,0,0,0,.0022,t);f.position.x=u/2,o.add(f);for(let e of[-Math.PI/2,.75,Math.PI-.75]){let n=new W(new gu(.0023,.0023,u,10),t);n.rotation.z=Math.PI/2,n.position.set(0,Math.cos(e)*.0405,Math.sin(e)*.0405),o.add(n)}let p=new W(new gu(.0095,.011,.006,24),n);p.rotation.z=Math.PI/2,p.position.x=-.017,o.add(p);let m=new bp({color:2303531,metalness:.75,roughness:.42}),h=this.spool=new gi;o.add(h);for(let[e,t,n,r]of[[u/2-.001,10,.0046,.0295],[-.013+.003,0,0,0]]){let i=mS(.0382,0,t,n,r,.0014,m);i.position.x=e,h.add(i)}let g=new W(new cp(.0375,.0011,8,60),n);g.rotation.y=Math.PI/2,g.position.x=.0132,h.add(g);let _=new W(new cp(.0185,5e-4,6,48),n);_.rotation.y=Math.PI/2,_.position.x=.0132,h.add(_),this.wound=new W(new gu(.0335,.0335,.019999999999999997,40,1,!0),new bp({map:fS(),roughness:.75})),this.wound.rotation.z=Math.PI/2,h.add(this.wound);let v=new W(new gu(.0075,.009,.004,24),n);v.rotation.z=-Math.PI/2,v.position.x=.015,h.add(v);let y=new W(new mu(.0046,.012,4,12),new xp({color:5910295,roughness:.45,clearcoat:.7}));y.rotation.z=Math.PI/2,y.position.set(.024,rS,0),h.add(y);let b=new W(new gu(.005,.005,.003,16),e);b.rotation.z=Math.PI/2,b.position.set(.013999999999999999,-.028,0),h.add(b)}_guides(e,t,n){this.guides=this.gd.map(r=>{let i=new gi,a=r.R;if(r.strip){let e=r.h-lS((this.L-r.t)/this.L),o=a*2.6,s=new gi;s.position.y=e,i.add(s),s.add(new W(new cp(a+.0011,6e-4,8,36),t),new W(new cp(a+2e-4,9e-4,10,36),n));for(let n of[-1,1])i.add(hS([[0,0,-o-.012],[0,2e-4,-o],[n*a*.6,e*.42,-o*.45],[n*(a+.0011),e,0]],6e-4,t));i.add(hS([[0,0,o+.012],[0,2e-4,o],[0,Math.max(.001,e-a-.0012)*.6,o*.4],[0,Math.max(8e-4,e-a-.0012),0]],6e-4,t))}else{let t=a*1.35,n=[[0,0,-t-.008],[0,0,-t-.003]];for(let e=0;e<=16;e++){let r=e/16*Math.PI*2;n.push([a*Math.sin(r),a*(1-Math.cos(r)),(e/8-1)*t])}n.push([0,0,t+.003],[0,0,t+.008]),i.add(hS(n,42e-5,e,72))}return this.root.add(i),{g:i,s:this.L-r.t,R:a,h:r.strip?r.h-lS((this.L-r.t)/this.L):a,c:new B}});let r=this.tipTop=new gi,i=new W(new cp(.0024,45e-5,8,28),t);i.scale.set(.9,1.12,1),r.add(i);let a=new W(new gu(.00125,.00145,.013,12),t);a.rotation.x=Math.PI/2,a.position.set(0,-.0031,-.0055),r.add(a),this.root.add(r)}_at(e,t){let n=(Math.max(0,e)/this.L)**+this.pow,r=this._D,i=this.d,a=this.hand;return t.set(a.x+i.x*e+r.x*n,a.y+i.y*e+r.y*n,a.z+i.z*e+r.z*n)}_frame(e,t){this._at(t+.004,this._q),this._at(t-.004,this._p);let n=this._t.subVectors(this._q,this._p).normalize(),r=this._s.copy(this.g).addScaledVector(n,-this.g.dot(n)).normalize();return this._m.makeBasis(this._x.crossVectors(r,n),r,n),e.quaternion.setFromRotationMatrix(this._m),r}update(e,t,n,r,i,a,o,s){let c=this.L,l=e.P[0];this.hand=t,this.d.set(n.x,n.y,n.z).normalize();let u=this.d,d=oS(u,r,this.g);this.left.crossVectors(u,d);let f=Math.min(3,Math.max(1,a(l,1.3)/.0024)),p=.0031*f;this._D.set(l.x-d.x*p-t.x-u.x*c,l.y-d.y*p-t.y-u.y*c,l.z-d.z*p-t.z-u.z*c),this.pow=3.2-1.1*Math.min(1,this._D.length()/1.1);for(let e=0;e<this.st.length;e++)this._at(this.st[e],this.pts[e]);this.tube.update(this.pts,this.st.length,e=>Math.max(this.stR[e],a(this.pts[e],.55-.15*(this.st[e]/c)))),this.butt.position.set(t.x,t.y,t.z),this.butt.quaternion.setFromRotationMatrix(this._m.makeBasis(this.left,u,d)),this._spin(e),this.spool.rotation.x=this.angle;let m=this.linePts,h=0;this.reelExit.set(t.x,t.y,t.z).addScaledVector(u,-.144).addScaledVector(d,.05),!o&&e.handLine<.05&&m[h++].copy(this.reelExit),o&&m[h++].copy(o),s?m[h++].copy(s):o||m[h++].set(t.x,t.y,t.z).addScaledVector(u,.075).addScaledVector(d,.019);for(let e of this.guides){let t=this._frame(e.g,e.s),n=this._at(e.s,this._p),r=Math.max(lS(e.s/c),a(n,.45)),i=Math.min(3,Math.max(1,a(n,1.3)/e.R));e.g.position.copy(n).addScaledVector(t,r),e.g.scale.setScalar(i),m[h++].copy(n).addScaledVector(t,r+e.h*i)}this._frame(this.tipTop,c-.004),this.tipTop.position.set(l.x,l.y,l.z),this.tipTop.scale.setScalar(f),m[h++].set(l.x,l.y,l.z),this.held=m[0],this.lineTube.update(m,h,e=>Math.max(55e-5,a(m[e],.4)))}_spin(e){let t=e.lineOut+e.handLine,n=this.total===null?0:t-this.total;this.total=t,Math.abs(n)<.4&&(this.angle-=n/.0335)}},_S=64,vS=1/.13,yS=3,bS=class{constructor(e,t){this.p=new Float64Array(192),this.q=new Float64Array(192),this.tube=new E9(190,6,t),this.pts=[...Array(190)].map(()=>new B),this.len=0,this.ready=!1,this._o={x:0,y:0,z:0},e.add(this.tube.mesh)}update(e,t,n,r,i,a){let o=this.p,s=this.q,c=d4(n.x-t.x,n.y-t.y,n.z-t.z),l=Math.max(c*1.01,r+.06);if(!this.ready||Y(o[0]-t.x,o[2]-t.z)>1.2){for(let e=0;e<_S;e++){let r=e/63;o[e*3]=s[e*3]=t.x+(n.x-t.x)*r,o[e*3+1]=s[e*3+1]=t.y+(n.y-t.y)*r,o[e*3+2]=s[e*3+2]=t.z+(n.z-t.z)*r}this.ready=!0,this.len=l}l<this.len-1e-4?this._take(Math.min(this.len-Math.max(l,c*1.01),30*e)):this.len+=Math.min(7*e,l-this.len),this.len=Math.max(this.len,c*1.01);let u=e>0?Math.min(6,Math.ceil(e*240)):0,d=e/Math.max(1,u),f=this.len/63,p=this._o,m=i.river;u&&(m.surfaceVel(i.x,i.z,i.time,p),this.wx=p.x,this.wz=p.z);let h=Math.sqrt(this.wx*this.wx+this.wz*this.wz)||1,g=this.wx/h,_=this.wz/h,v=this.W||=new Float64Array(128);if(u)for(let e=1;e<63;e++){let t=e*3,n=o[t],r=o[t+2];if(o[t+1]>.05){v[e*2]=v[e*2+1]=0;continue}m.surfaceVel(n,r,i.time,p);let a=n-i.x,s=r-i.z,c=a*g+s*_,l=Math.abs(a*_-s*g),u=c>-.2?1-.8*Math.exp(-((l/.5)**2))*Math.exp(-Math.max(0,c)/2.2):1;v[e*2]=p.x*u,v[e*2+1]=p.z*u}for(let e=0;e<u;e++){for(let e=1;e<63;e++){let t=e*3,n=o[t],r=o[t+1],i=o[t+2],a=(n-s[t])/d,c=(r-s[t+1])/d,l=(i-s[t+2])/d,u=r<.006,p=Math.exp(-(u?16:1.6)*d),m=u?v[e*2]:0,h=u?v[e*2+1]:0;a=m+(a-m)*p,l=h+(l-h)*p,c=u?c*Math.exp(-30*d):c*p-9.81*d;let g=o[t+3]-o[t-3],_=o[t+5]-o[t-1],y=Y(g,_)||1,b=Math.sin(e*f*2.6+.6)>-.25?1:-1,x=(o[t+3]+o[t-3])/2-n,S=(o[t+5]+o[t-1])/2-i,C=u?5:10,w=.5*vS*f*f*b;a+=(x-_/y*w)*C*d*12,l+=(S+g/y*w)*C*d*12,s[t]=n,s[t+1]=r,s[t+2]=i,o[t]=n+a*d,o[t+1]=Math.max(.002,r+c*d),o[t+2]=i+l*d}for(let e=0;e<14;e++){o[0]=t.x,o[1]=t.y,o[2]=t.z,o[189]=n.x,o[190]=n.y,o[191]=n.z;for(let t=0;t<63;t++){let n=e&1?62-t:t,r=n*3,i=o[r+3]-o[r],a=o[r+4]-o[r+1],s=o[r+5]-o[r+2],c=d4(i,a,s)||1e-6;if(c<f*.6)continue;let l=n===0?0:1,u=n===62?0:1,d=(c-f)/c/(l+u||1);o[r]+=i*d*l,o[r+1]+=a*d*l,o[r+2]+=s*d*l,o[r+3]-=i*d*u,o[r+4]-=a*d*u,o[r+5]-=s*d*u}}for(let e=1;e<63;e++){let t=e*3;o[t+1]<.002&&(o[t+1]=.002);let n=o[t]-i.x,r=o[t+2]-i.z,a=Y(n,r);a<.26&&a>1e-4&&o[t+1]<.35&&(o[t]=i.x+n/a*.26,o[t+2]=i.z+r/a*.26)}}o[0]=t.x,o[1]=t.y,o[2]=t.z,o[189]=n.x,o[190]=n.y,o[191]=n.z;let y=(e,t)=>e<0?2*o[t]-o[3+t]:e>63?2*o[189+t]-o[186+t]:o[e*3+t],b=0;for(let e=0;e<_S;e++)for(let t=0;t<(e<63?yS:1);t++){let n=t/yS,r=n*n,i=r*n,a=(1-3*n+3*r-i)/6,o=(4-6*r+3*i)/6,s=(1+3*n+3*r-3*i)/6,c=i/6;this.pts[b++].set(a*y(e-1,0)+o*y(e,0)+s*y(e+1,0)+c*y(e+2,0),a*y(e-1,1)+o*y(e,1)+s*y(e+1,1)+c*y(e+2,1),a*y(e-1,2)+o*y(e,2)+s*y(e+1,2)+c*y(e+2,2))}this.tube.update(this.pts,b,e=>Math.max(55e-5,a(this.pts[e],.5)))}_take(e){if(e<=0)return;let t=this.p,n=this.q,r=this._cum||=new Float64Array(_S),i=this._tp||=new Float64Array(192),a=this._tq||=new Float64Array(192);r[0]=0;for(let e=1;e<_S;e++){let n=e*3;r[e]=r[e-1]+d4(t[n]-t[n-3],t[n+1]-t[n-2],t[n+2]-t[n-1])}let o=r[63]/Math.max(1e-6,this.len),s=this.len-e,c=0;for(let e=0;e<_S;e++){let l=e*s/63*o;for(;c<62&&r[c+1]<l;)c++;let u=Math.min(1,Math.max(0,(l-r[c])/Math.max(1e-9,r[c+1]-r[c])));for(let r=0;r<3;r++)i[e*3+r]=t[c*3+r]+(t[c*3+3+r]-t[c*3+r])*u,a[e*3+r]=n[c*3+r]+(n[c*3+3+r]-n[c*3+r])*u}t.set(i),n.set(a),this.len=s}},xS=new Map;function SS(e,t={}){let n=e+JSON.stringify(t);return xS.has(n)||xS.set(n,new bp({color:e,roughness:.95,...t})),xS.get(n)}var CS=()=>SS(`#2a2a2c`,{metalness:.85,roughness:.3});function wS(e,t,n,r=0,i=0,a=0,o=0,s=0){let c=new W(t,n);return c.position.set(r,i,a),c.rotation.set(s,0,o),e.add(c),c}function TS(e,t){let n=new gi,r=(14/e.hook)**.85,i=.011*r*(e.long?1.55:1),a=32e-5*r,o=-i*.5,s=i*.5,c=wS(n,new cp(.0026*r,a,4,10,Math.PI),CS(),o+.0026*r*.2,-.0026*r,0,Math.PI);c.scale.x=.9,wS(n,new gu(a,a,i,4),CS(),0,0,0,Math.PI/2),wS(n,new cp(7e-4*r,a*.8,4,8),CS(),s+7e-4*r,0,0);let l=.0011*r*(e.body?e.body[1]/.6:1);if(e.tail){let[t,r]=e.tail,a=t===`marabou`,s=(a?1:.6)*i,c=wS(n,new _u(a?l*1.3:l*.45,s,6),SS(r,a?{transparent:!0,opacity:.85}:{}),o-s*.45,2e-4,0,Math.PI/2);t===`biot`&&c.scale.set(.5,1,2.2)}if(e.foam){let[t,r]=e.foam;wS(n,new pu(i*1.05,l*2.3,l*2.1),SS(t),0,l*.9,0),wS(n,new pu(i*.95,l*.7,l*1.9),SS(r),0,-l*.45,0)}else if(e.egg)wS(n,new sp(.0034*r,12,10),SS(e.egg[0],{roughness:1}),s-.0028*r,4e-4*r,0),wS(n,new sp(.0012*r,8,6),SS(e.egg[1]),s-.0024*r,.0021*r,.0021*r);else if(e.body){let[t,a,s,c]=e.body,u=l*(e.long?1.15:1),d=u*(c===`chenille`?.95:.55),f=(e.thorax||e.bead?.66:.82)*i;if(wS(n,new gu(u,d,f,8),SS(t,c===`glossy`?{roughness:.25}:{}),o+f*.5+3e-4,0,0,Math.PI/2),s)for(let e=1;e<5;e++)wS(n,new cp(d+(u-d)*(e/5)+6e-5,9e-5*r,3,10),SS(s,{metalness:.6,roughness:.4}),o+3e-4+f*e/5,0,0,0,0).rotation.y=Math.PI/2;e.thorax&&wS(n,new sp(u*1.35,8,6),SS(e.thorax),o+f+u*.9,0,0).scale.set(1.3,1,1),e.wingcase&&wS(n,new pu(u*2.6,u*.35,u*1.9),SS(e.wingcase,{roughness:.4}),o+f+u*.9,u*1.25,0)}if(e.bead&&wS(n,new sp(e.bead[1]*5e-4,12,10),SS(e.bead[0],{metalness:.9,roughness:.25}),s-e.bead[1]*4e-4,0,0),e.hackle){let[t,a]=e.hackle,o=.0062*r;if(t===`para`)wS(n,new hu(o*1.1,18),SS(a,{transparent:!0,opacity:.75,side:2,forceSinglePass:!0}),s-i*.28,l*2,0,0,-Math.PI/2);else{let e=wS(n,new hu(o,18),SS(a,{transparent:!0,opacity:.7,side:2,forceSinglePass:!0}),s-i*.25,0,0);e.rotation.y=Math.PI/2}}if(e.soft&&wS(n,new _u(l*3.2,i*.45,10,1,!0),SS(e.soft,{transparent:!0,opacity:.8,side:2}),s-i*.3,0,0,Math.PI/2),e.palmer&&wS(n,new gu(l*2.3,l*1.8,i*.7,8,1,!0),SS(e.palmer,{transparent:!0,opacity:.55,side:2}),0,0,0,Math.PI/2),e.wing){let[t,a]=e.wing,o=SS(a,{roughness:1});if(t===`post`)wS(n,new gu(.0011*r,.0014*r,.0075*r,6),SS(a,{emissive:2236962}),s-i*.28,l+.0035*r,0);else if(t===`calf`||t===`tips`||t===`cdc`)for(let e of[-1,1])wS(n,new _u(.0013*r,.0075*r,6),o,s-i*.25,l+.0036*r,e*.0015*r,0,e*.35).scale.set(1,1,t===`tips`?.4:1);else(t===`elk`||t===`sheet`||t===`slip`||t===`killer`)&&wS(n,new _u(l*(t===`elk`?1.6:1.3),i*(t===`killer`?.95:.85),8),o,-i*.05,l*(e.foam?2.2:1.2),0,Math.PI/2+.12).scale.set(1,1,t===`killer`?.35:.8)}if(e.legs)for(let t of[-1,1])for(let a of[0,1])wS(n,new gu(18e-5*r,18e-5*r,.008*r,4),SS(e.legs),-i*.1+a*i*.3,-l*.3,t*l*1.8,.4-a*.8,t*.9);return n.traverse(e=>{e.isMesh&&(e.castShadow=!1)}),n}function ES(e,t,n){for(let t of[...e.children])e.remove(t),t.traverse?.(e=>e.geometry?.dispose());let r=TS(t,n);for(let t of[...r.children])e.add(t)}function eC(e,t){let n=new gi;if(e===`yarn`){let e=[`#f2f2ea`,`#c8f040`,`#f2f2ea`,`#ff7a3a`];for(let r=0;r<9;r++){let i=r/9*Math.PI*2;wS(n,new sp(t*(.55+.25*(r*37%5)/5),7,5),SS(e[r%e.length],{roughness:1}),Math.cos(i)*t*.55,t*(.2+.35*(r*13%3)/3),Math.sin(i)*t*.55)}}else e===`bobber`?(wS(n,new sp(t,20,14),SS(`#f0e030`,{roughness:.18,metalness:.05,emissive:2761728})),wS(n,new gu(t*.18,t*.18,t*.6,6),SS(`#202020`),0,t*1.15,0)):wS(n,new sp(t,18,14),SS(`#ff5a1f`,{roughness:.55,emissive:4198400}));return n.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),n}var tC=4,nC=1100;function rC(e){let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`);return n.strokeStyle=`rgba(${e},0.9)`,n.lineWidth=3,n.beginPath(),n.arc(32,32,22,0,Math.PI*2),n.stroke(),n.strokeStyle=`rgba(${e},0.35)`,n.lineWidth=6,n.beginPath(),n.arc(32,32,26,0,Math.PI*2),n.stroke(),new lu(t)}var iC=class{constructor(e,t){this.scene=e,this.rod=new gS(e,t),this.lineTube=new E9(nC,7,new bp({color:0xe3e06a,roughness:.6,emissive:2763272})),e.add(this.lineTube.mesh),this.slack=new bS(e,this.lineTube.mesh.material),this.leaderTube=new E9(1600,5,new bp({vertexColors:!0,transparent:!0,opacity:.62,roughness:.3,metalness:.05}),!0),e.add(this.leaderTube.mesh),this._lref=[],this._lkind=new Uint8Array(nC),this._lwear=new Float32Array(nC),this.knots=[0,1].map(()=>{let t=new W(new sp(9e-4,6,4),new bp({color:0xcfd2c8,roughness:.5}));return e.add(t),t}),this.shot=new gi,this.shotBalls=[0,1,2,3].map(()=>{let e=new W(new sp(1,10,8),new bp({color:6053988,metalness:.55,roughness:.45}));return this.shot.add(e),e}),e.add(this.shot),this.dry=new gi,this.nymph=new gi,this.ind=new gi,this._indType=``,this.setFlies(`14`,`3`),e.add(this.dry,this.nymph,this.ind);let n=(t,n)=>{let r=new _s(new rs({map:rC(t),sizeAttenuation:!1,depthTest:!1,transparent:!0,opacity:.85}));return r.scale.set(n,n,1),r.renderOrder=10,e.add(r),r};this.flyHalo=n(`255,255,255`,.03),this.indHalo=n(`255,140,60`,.028),this.nymphHalo=n(`255,210,90`,.022),this.nymphHalo.material.opacity=.45,this.showHalos=!0,this._pts=[...Array(nC)].map(()=>new B),this._rad=new Float32Array(nC),this._c=new Float64Array(1200),this._c2=new Float64Array(1200)}setFlies(e,t){let n=i3[e]||i3[14],r=i3[t]||i3[3];this._dryKey!==n.key&&(ES(this.dry,n.look,n.cat),this._dryKey=n.key),this._nymphKey!==r.key&&(ES(this.nymph,r.look,r.cat),this._nymphKey=r.key)}setRod(e){if(Math.abs(e-this.rod.L)<1e-6)return;this.scene.remove(this.rod.root),this.rod.root.traverse(e=>e.geometry?.dispose());let t=this.rod.root.visible;this.rod=new gS(this.scene,e),this.rod.root.visible=t}_smooth(e,t){let n=e.length,r=this._c,i=this._c2;r.length<n*3&&(r=this._c=new Float64Array(n*6),i=this._c2=new Float64Array(n*6));for(let t=0;t<n;t++)r[t*3]=e[t].x,r[t*3+1]=e[t].y,r[t*3+2]=e[t].z;for(let e of[.5,-.52,.5,-.52]){for(let e=0;e<3;e++)i[e]=r[e],i[(n-1)*3+e]=r[(n-1)*3+e];for(let a=1;a<n-1;a++){let n=a*3;if(a===t){i[n]=r[n],i[n+1]=r[n+1],i[n+2]=r[n+2];continue}let o=d4(r[n]-r[n-3],r[n+1]-r[n-2],r[n+2]-r[n-1])+1e-6,s=d4(r[n+3]-r[n],r[n+4]-r[n+1],r[n+5]-r[n+2])+1e-6,c=s/(o+s),l=1-c;for(let t=0;t<3;t++)i[n+t]=r[n+t]+e*(r[n-3+t]*c+r[n+3+t]*l-r[n+t])}[r,i]=[i,r]}for(let t=1;t<n-1;t++){let n=Math.min(e[t-1].y,e[t].y,e[t+1].y);r[t*3+1]<n&&(r[t*3+1]=n)}return r}_spline(e,t,n,r,i,a,o){let s=(r,i)=>r<t?2*e[t*3+i]-e[(t+1)*3+i]:r>n?2*e[n*3+i]-e[(n-1)*3+i]:e[r*3+i];for(let e=t;e<=n;e++)for(let t=0;t<(e<n?tC:1)&&i<r.length;t++){let n=t/tC,c=n*n,l=c*n,u=(1-3*n+3*c-l)/6,d=(4-6*c+3*l)/6,f=(1+3*n+3*c-3*l)/6,p=l/6,m=r[i];if(m.x=u*s(e-1,0)+d*s(e,0)+f*s(e+1,0)+p*s(e+2,0),m.y=u*s(e-1,1)+d*s(e,1)+f*s(e+1,1)+p*s(e+2,1),m.z=u*s(e-1,2)+d*s(e,2)+f*s(e+1,2)+p*s(e+2,2),m.y<=.001&&m.y>-.003){let t=o[Math.max(1,e)];m.y=t.kind===t6.LEADER&&t.d<17e-5?-.0022:.0016+.0024*Math.sin(1.9*m.x+2.7*m.z+1.7*this._t)*Math.sin(1.3*m.z-.8*m.x+1.1*this._t)}this._lkind[i]=o[Math.max(1,e)].kind,this._lwear[i]=o[Math.max(1,e)].wear||0,a[i++]=o[Math.max(1,e)].d*.5}return i}update(e,t,n,r,i,a,o,s,c){this._t=s?s.time:0;let l=e.P,u=l.length-1,d=e.lineCount(),f=2*Math.tan(i.fov*Math.PI/360)/window.innerHeight,p=i.position,m=(e,t)=>d4(e.x-p.x,e.y-p.y,e.z-p.z)*f*t;this.rod.update(e,t,n,r,a,m,o,c),this.slack.tube.mesh.visible=this.rod.held.distanceToSquared(this.rod.reelExit)>1e-6,this.slack.update(a,this.rod.reelExit,this.rod.held,e.handLine,s,m);let h=e.indicator,g=e.shot,_=h?l.indexOf(h):-1,v=this._smooth(l,_),y=this._pts,b=this._rad,x;_>0?(x=this._spline(v,0,_,y,0,b,l),x=this._spline(v,_,u,y,x-1,b,l)):x=this._spline(v,0,u,y,0,b,l);let S=Math.min(x,d*tC+1);this.lineTube.update(y,S,e=>Math.max(b[e],m(y[e],.6)));let C=Math.min(x-S+1,this.leaderTube.max),w=this._lref,T=this._lkind;w.length=C;for(let e=0;e<C;e++)w[e]=y[S-1+e];let E=this.leaderTube,D={r:.74,g:.8,b:.62},O={r:.66,g:.74,b:.82},k=-1;for(let e=0;e<C;e++){let t=T[S-1+e],n=t===t6.TIPPET||t===t6.NYMPH||t===t6.DRY||t===t6.SHOT&&e>0&&T[S-2+e]===t6.TIPPET;n&&k<0&&(k=e);let r=n?O:D,i=e*E.rad*3,a=Math.min(1,this._lwear[S-1+e]*1.6),o=r.r+(.97-r.r)*a,s=r.g+(.95-r.g)*a,c=r.b+(.9-r.b)*a;if(E.col[i]!==o||E.col[i+1]!==s)for(let e=0;e<E.rad;e++){let t=i+e*3;E.col[t]=o,E.col[t+1]=s,E.col[t+2]=c}}if(E.mesh.geometry.attributes.color.needsUpdate=!0,E.update(w,C,e=>{let t=T[S-1+e],n=k>=0&&e>=k;return Math.max(t===t6.IND||t===t6.SHOT?12e-5:b[S-1+e],m(w[e],n?.34:.5))}),this.knots[0].position.copy(y[S-1]),this.knots[1].visible=k>0,k>0&&this.knots[1].position.copy(w[k]),this.shot.visible=!!g,g){let e=l[l.indexOf(g)-1]||g,t=g.x-e.x,n=g.y-e.y,r=g.z-e.z,i=d4(t,n,r)||1;this.shotBalls.forEach((e,a)=>{e.visible=a<g.n;let o=(a-(g.n-1)/2)*g.rEach*2.3;e.scale.setScalar(g.rEach),e.position.set(g.x+t/i*o,g.y+n/i*o,g.z+r/i*o)})}let A=l[l.length-1],ee=l[l.length-2],te=Math.atan2(-(A.z-ee.z),A.x-ee.x),j=e.rig===`dry`,M=!!e.fishOn||e.flyLost;this.dry.visible=j&&!M,this.nymph.visible=!j&&!M;let ne=j?this.dry:this.nymph;if(ne.position.set(A.x,A.y+(j?.001:0),A.z),ne.rotation.set(0,te,j?0:Math.atan2(A.y-ee.y,Y(A.x-ee.x,A.z-ee.z))),this.ind.visible=!!h,h&&h.type!==this._indType){for(let e of[...this.ind.children])this.ind.remove(e);let e=eC(h.type,h.r);for(let t of[...e.children])this.ind.add(t);this._indType=h.type}h&&this.ind.position.set(h.x,h.y,h.z),this.flyHalo.visible=this.showHalos&&j&&!M,this.flyHalo.position.set(A.x,A.y+.01,A.z),this.indHalo.visible=this.showHalos&&!!h&&h.y>-h.r*3,h&&this.indHalo.position.set(h.x,h.y+.005,h.z),this.nymphHalo.visible=this.showHalos&&!j&&!M,this.flyHalo.visible=this.flyHalo.visible&&!e.flyLost,this.nymphHalo.position.set(A.x,A.y,A.z)}},aC={...b3,take:h8.take,bite:h8.bite,pip:2},oC=`flyfishing.gear`,sC=e=>Object.entries(e).map(([e,t])=>[e,e4(t)||t]),cC=[[`rodFt`,K(`竿长`,`Rod length`),sC(r3.lengths).sort((e,t)=>e[0]-t[0])],[`rodWt`,K(`竿号`,`Rod weight`),r3.weights.map(e=>[e,K(`${e} 号竿`,`${e} wt`)])],[`action`,K(`竿调`,`Action`),sC(r3.actions)],[`lineWt`,K(`主线`,`Fly line`),r3.weights.map(e=>[e,`WF-${e}-F`])],[`take`,K(`咬口轻重`,`How hard they take`),[[.5,K(`轻（细看浮标）`,`Light (watch closely)`)],[1,K(`正常`,`Normal`)],[1.6,K(`重`,`Firm`)],[2.4,K(`凶猛`,`Savage`)]]],[`pip`,K(`咬口特写`,`Take close-up`),[[0,K(`关`,`Off`)],[1,K(`画中画`,`Picture-in-picture`)],[2,K(`画中画 + 慢动作`,`PiP + slow motion`)]]],[`bite`,K(`鱼口多少`,`How often they bite`),[[.6,K(`冷淡`,`Slow`)],[1.3,K(`正常`,`Normal`)],[2,K(`活跃`,`Active`)],[4,K(`爆护`,`On fire`)]]]];function lC(){try{return{...aC,...JSON.parse(localStorage.getItem(oC)||`{}`)}}catch{return{...aC}}}function uC(e){let t=e.lineWt-e.rodWt,n=[];t===0?n.push(K(`竿线匹配，最好抛。`,`Rod and line match: the easiest to cast.`)):t===1?n.push(K(`线重 1 号：竿弯得更深，近距离更容易上手。`,`Line one size heavy: the rod bends deeper, easier at short range.`)):t===-1?n.push(K(`线轻 1 号：竿显硬，近距离不易弯竿。`,`Line one size light: the rod feels stiff and hardly loads up close.`)):n.push(t>0?K(`线太重：竿会过载，远投线环容易变大。`,`Line far too heavy: the rod overloads and loops open up at distance.`):K(`线太轻：竿弯不下去，抛不出力。`,`Line far too light: the rod will not bend, no power.`)),Number(e.dry)<=8&&e.lineWt<5&&n.push(K(`大毛钩风阻大，建议 5 号线以上才翻得过去。`,`Big flies are draggy in the air: a 5 wt line or heavier turns them over.`)),Number(e.nymph)>=3.5&&e.lineWt<5&&n.push(K(`重若虫配轻线，抛投会甩、会塌。`,`A heavy nymph on a light line: casts will hinge and collapse.`));let r=function(e){let t=C3(e),n=Number(t.rodFt)*.3048/3,r=t.rodK*n*(1+(n/t.rodD1)**2);return{cents:r/n3,N:r,hz:Math.sqrt(t.rodK/t.tipMass)/(2*Math.PI),tipG:t.tipMass*1e3}}(e);return n.push(K(`这支竿实测：Common Cents 静态负载 ${Math.round(r.cents)} 美分（${r.N.toFixed(2)} N，竿尖压下竿长的 1/3），固有频率 ${r.hz.toFixed(1)} Hz。`,`This rod measures: Common Cents static load ${Math.round(r.cents)} cents (${r.N.toFixed(2)} N to pull the tip down a third of its length), first mode ${r.hz.toFixed(1)} Hz.`)),n.join(`<br>`)}var dC=class{constructor(e,t){this.el=e,this.gear=lC(),this.onChange=t,e.innerHTML=`<h3>${K(`装备与鱼情`,`Gear & fish`)}</h3>`+cC.map(([e,t,n])=>`<label><span>${t}</span><select data-k="${e}">${n.map(([e,t])=>`<option value="${e}">${t}</option>`).join(``)}</select></label>`).join(``)+`<p class="advice"></p><div class="row"><button data-a="reset">${K(`恢复默认`,`Defaults`)}</button><button data-a="close" class="main">${K(`完成（K）`,`Done (K)`)}</button></div>`,this._sync(),e.addEventListener(`change`,e=>{let t=e.target.dataset.k;if(!t)return;let n=e.target.value;this.gear[t]=typeof aC[t]==`number`?Number(n):n,this._apply()}),e.addEventListener(`click`,e=>{let t=e.target.dataset.a;t===`reset`&&(this.gear={...aC},this._sync(),this._apply()),t===`close`&&this.toggle(!1)})}_sync(){for(let e of this.el.querySelectorAll(`select`))e.value=String(this.gear[e.dataset.k]);this.el.querySelector(`.advice`).innerHTML=uC(this.gear)}_apply(){localStorage.setItem(oC,JSON.stringify(this.gear)),this._sync(),this.onChange(this.gear)}get open(){return!this.el.classList.contains(`hidden`)}toggle(e=!this.open){this.el.classList.toggle(`hidden`,!e),this.onToggle?.(e)}},fC=200,pC=140,mC=2,hC=new Map;function gC(e,t,n=1){let[r,i,a]=function(e){let t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255]}(e),o=e=>Math.round(t<0?e*(1+t):e+(255-e)*t);return`rgba(${o(r)},${o(i)},${o(a)},${n})`}function _C(e){if(hC.has(e.key))return hC.get(e.key);let t=document.createElement(`canvas`);t.width=400,t.height=280;let n=t.getContext(`2d`);n.scale(mC,mC);let r=document.createElement(`canvas`);r.width=400*mC,r.height=280*mC;let i=r.getContext(`2d`,{willReadFrequently:!0});i.scale(mC,mC),i.lineCap=`round`,i.lineJoin=`round`,yC(i,e.look,l4(vC(e.key)),200,140);let a=i.getImageData(0,0,r.width,r.height).data,o=r.width,s=r.height,c=0,l=0;for(let e=0;e<r.height;e+=2)for(let t=0;t<r.width;t+=2)a[(e*r.width+t)*4+3]>24&&(t<o&&(o=t),t>c&&(c=t),e<s&&(s=e),e>l&&(l=e));let u=Math.max(8,c-o)/mC,d=Math.max(8,l-s)/mC,f=Math.min(182/u,118/d,1.55),p=u*f,m=d*f;n.shadowColor=`rgba(0,0,0,0.45)`,n.shadowBlur=7,n.shadowOffsetY=4,n.shadowOffsetX=1,n.drawImage(r,o,s,u*mC,d*mC,(fC-p)/2,(pC-m)/2-2,p,m);let h=t.toDataURL(`image/png`);return hC.set(e.key,h),h}function vC(e){let t=7;for(let n of String(e))t=t*31+n.charCodeAt(0)>>>0;return t%1e5}function yC(e,t,n,r,i){let a=(14/t.hook)**.75,o=74*a*(t.long?1.4:t.egg?.45:1),s=r-o/2,c=r+o/2,l=i,u={x0:s,x1:c,y:l,gap:20*a,sz:a,bodyR:(t.body?t.body[1]:.6)*9*a*(t.long?1.15:1),shank:o};if(bC(e,u),t.tail&&SC(e,u,t.tail,n),t.foam)rw(e,u,t,n);else if(t.egg)iw(e,u,t.egg,n);else if(t.body){let r=t.bead?c-t.bead[1]*2.2*a:c-6*a,i=r-(t.thorax?o*.28:0);t.palmer&&ew(e,u,s,i,t.palmer,n,`back`),CC(e,u,s+2,i,t.body,n),t.palmer&&ew(e,u,s,i,t.palmer,n,`front`),t.legs&&EC(e,u,i,r,t.legs,n),t.thorax&&wC(e,u,i-2,r,t.thorax,n),t.wingcase&&TC(e,u,i-1,r,t.wingcase),t.soft&&function(e,t,n,r,i){let{y:a,bodyR:o,shank:s}=t;for(let t of[-1,1])xC(e,i,n,a+t*o*.6,Math.PI-t*.32,.28,s*.42,34,r,.7,{bar:gC(r,-.45),wavy:.3})}(e,u,r,t.soft,n)}t.wing&&nw(e,u,t.wing,n,t),t.hackle&&tw(e,u,t.hackle,n),t.bead?aw(e,c-t.bead[1]*1.15*a,l,t.bead[1]*1.15*a,t.bead[0]):ow(e,u)}function bC(e,{x0:t,x1:n,y:r,gap:i,sz:a}){let o=1.9*a,s=i/2,c=()=>{e.beginPath(),e.moveTo(n,r),e.lineTo(t,r),e.arc(t,r+s,s,-Math.PI/2,Math.PI/2,!0),e.lineTo(t+i*.95,r+i-1.5*a)};e.strokeStyle=`#1d1c1f`,e.lineWidth=o,c(),e.stroke(),e.strokeStyle=`rgba(170,165,170,0.55)`,e.lineWidth=o*.35,c(),e.stroke();let l=t+i*.95,u=r+i-1.5*a;e.fillStyle=`#1d1c1f`,e.beginPath(),e.moveTo(l+1.5*a,u-.5*a),e.lineTo(l-4.5*a,u+2.6*a),e.lineTo(l-2.6*a,u-.2*a),e.fill(),e.strokeStyle=`#1d1c1f`,e.lineWidth=o*.9,e.beginPath(),e.ellipse(n+2.8*a,r+1.2*a,2.6*a,2.2*a,.4,0,Math.PI*2),e.stroke()}function xC(e,t,n,r,i,a,o,s,c,l=.6,u={}){for(let d=0;d<s;d++){let s=i+(t()-.5)*2*a,d=o*(.7+.4*t()),f=(t()-.5)*(u.wavy||.25),p=n+Math.cos(s)*d,m=r+Math.sin(s)*d,h=n+Math.cos(s+f)*d*.55,g=r+Math.sin(s+f)*d*.55,_=(t()-.5)*.5;if(e.lineWidth=l*(.7+.6*t()),u.bar)for(let t=0;t<5;t++){let i=t/5,a=(t+1)/5;e.strokeStyle=t%2?gC(u.bar,_,u.alpha||.9):gC(c,_,u.alpha||.9),e.beginPath(),e.moveTo(n+(p-n)*i,r+(m-r)*i),e.lineTo(n+(p-n)*a,r+(m-r)*a),e.stroke()}else e.strokeStyle=gC(c,_,u.alpha||.85),e.beginPath(),e.moveTo(n,r),e.quadraticCurveTo(h,g,p,m),e.stroke()}}function SC(e,t,[n,r],i){let{x0:a,y:o,shank:s,sz:c}=t;if(n===`marabou`){for(let t=0;t<55;t++){let t=s*(.55+.45*i()),n=(i()-.5)*16*c,l=(i()-.5)*16*c;e.strokeStyle=gC(r,(i()-.2)*.6,.2+.3*i()),e.lineWidth=.8+i()*1.8,e.beginPath(),e.moveTo(a+6,o+n*.3),e.bezierCurveTo(a-t*.35,o+n+l,a-t*.7,o+n-l,a-t,o+n*1.6+l*.5),e.stroke()}return}if(n===`biot`){for(let t of[-1,1])e.strokeStyle=gC(r,.1),e.lineWidth=2.2*c,e.beginPath(),e.moveTo(a+2,o),e.quadraticCurveTo(a-s*.2,o+t*3*c,a-s*.42,o+t*8*c),e.stroke();return}let l=n===`hair`?40:16;xC(e,i,a+3,o-.5,Math.PI+.02,n===`hair`?.12:.17,s*.55,l,r,n===`hair`?.7:.8,{wavy:.08})}function CC(e,t,n,r,[i,,a,o],s){let{y:c,bodyR:l,sz:u}=t,d=e=>l*(o===`chenille`?.92+.08*e:.5+.5*e**.8),f=[],p=[];for(let e=0;e<=24;e++){let t=e/24,i=n+(r-n)*t,a=d(t);f.push([i,c-a]),p.push([i,c+a])}let m=e.createLinearGradient(0,c-l,0,c+l);m.addColorStop(0,gC(i,-.25)),m.addColorStop(.28,gC(i,o===`glossy`?.45:.18)),m.addColorStop(.55,gC(i,0)),m.addColorStop(1,gC(i,-.5)),e.fillStyle=m,e.beginPath(),e.moveTo(...f[0]);for(let t of f)e.lineTo(...t);for(let t=p.length-1;t>=0;t--)e.lineTo(...p[t]);if(e.closePath(),e.fill(),i===`royal`){let t=(t,i,a)=>{e.fillStyle=a,e.beginPath();for(let a=0;a<=8;a++){let o=t+(i-t)*a/8;e.lineTo(n+(r-n)*o,c-d(o))}for(let a=8;a>=0;a--){let o=t+(i-t)*a/8;e.lineTo(n+(r-n)*o,c+d(o))}e.fill()};t(0,.32,`#2c3a1c`),t(.32,.66,`#b0182a`),t(.66,1,`#2c3a1c`),xC(e,s,(n+r)/2,c,0,Math.PI,l*1.1,60,`#4a6a2a`,.5,{alpha:.5})}if(o===`chenille`)for(let t=0;t<9;t++){let a=n+(r-n)*(t+.5)/9;e.strokeStyle=gC(i,.25,.5),e.lineWidth=1,e.beginPath(),e.ellipse(a,c,(r-n)/16,d(t/9)*.95,0,-Math.PI*.9,-Math.PI*.1),e.stroke()}if(o===`fuzz`||o===`chenille`)for(let t=0;t<160;t++){let t=s(),a=n+(r-n)*t,o=s()<.5?-1:1,l=d(t);e.strokeStyle=gC(i,(s()-.4)*.6,.65),e.lineWidth=.5+s()*.6,e.beginPath(),e.moveTo(a,c+o*l*.7),e.lineTo(a+(s()-.6)*4*u,c+o*(l+s()*3.5*u)),e.stroke()}if(a)for(let t=1;t<6;t++){let i=t/6,o=n+(r-n)*i,s=d(i)*1.02;e.strokeStyle=gC(a,-.2),e.lineWidth=1.3*u,e.beginPath(),e.moveTo(o-2.5*u,c+s),e.lineTo(o+2.5*u,c-s),e.stroke(),e.strokeStyle=gC(a,.5,.8),e.lineWidth=.5*u,e.beginPath(),e.moveTo(o-1.2*u,c+s*.2),e.lineTo(o+1.6*u,c-s*.8),e.stroke()}o===`glossy`&&(e.strokeStyle=`rgba(255,255,255,0.55)`,e.lineWidth=1.2,e.beginPath(),e.moveTo(n+4,c-d(.2)*.55),e.lineTo(r-3,c-d(.9)*.6),e.stroke())}function wC(e,t,n,r,i,a){let{y:o,bodyR:s}=t,c=s*1.25,l=(n+r)/2,u=e.createRadialGradient(l-1,o-c*.4,1,l,o,c*1.3);u.addColorStop(0,gC(i,.2)),u.addColorStop(1,gC(i,-.45)),e.fillStyle=u,e.beginPath(),e.ellipse(l,o,(r-n)/2+1,c,0,0,Math.PI*2),e.fill(),i===`#3a4a2a`&&xC(e,a,l,o,0,Math.PI,c*1.05,50,`#4a7a3a`,.5,{alpha:.6});for(let t=0;t<70;t++){let t=a()*Math.PI*2,s=l+Math.cos(t)*(r-n)/2,u=o+Math.sin(t)*c;e.strokeStyle=gC(i,(a()-.3)*.5,.6),e.lineWidth=.6,e.beginPath(),e.moveTo(s,u),e.lineTo(s+Math.cos(t)*2.5,u+Math.sin(t)*2.5),e.stroke()}}function TC(e,t,n,r,i){let{y:a,bodyR:o}=t,s=o*1.3;e.fillStyle=gC(i,-.1),e.beginPath(),e.moveTo(n,a-s*.55),e.quadraticCurveTo((n+r)/2,a-s*1.35,r+1,a-s*.6),e.lineTo(r,a-s*.3),e.quadraticCurveTo((n+r)/2,a-s*.95,n,a-s*.25),e.fill(),e.strokeStyle=`rgba(255,255,255,0.35)`,e.lineWidth=.8,e.beginPath(),e.moveTo(n+2,a-s*.75),e.quadraticCurveTo((n+r)/2,a-s*1.2,r-2,a-s*.75),e.stroke()}function EC(e,t,n,r,i,a){let{y:o,bodyR:s,sz:c}=t;for(let t=0;t<3;t++){let l=n+(r-n)*(.2+.3*t),u=l-5*c+a()*2,d=o+s+6*c;e.strokeStyle=gC(i,(a()-.5)*.3),e.lineWidth=1.1*c,e.beginPath(),e.moveTo(l,o+s*.6),e.lineTo(u,d),e.lineTo(u-6*c,d+4*c),e.stroke()}}function ew(e,t,n,r,i,a,o){let{y:s,bodyR:c,sz:l}=t;for(let t=0;t<26;t++){let u=n+(r-n)*(t+.5)/26,d=a()<.5?-1:1;xC(e,a,u,s+d*c*.5,d*Math.PI/2+Math.PI*.18*d,.25,(c+7*l)*(o===`back`?1:.85),1,i,.6,{alpha:o===`back`?.5:.8})}}function tw(e,t,[n,r],i){let{x1:a,y:o,sz:s,shank:c,bodyR:l}=t,u=a-c*.22;if(n===`para`){let t=o-l-2.5*s;for(let n=0;n<70;n++){let n=i()*Math.PI*2,a=(19+5*i())*s;e.strokeStyle=gC(r,(i()-.4)*.6,.85),e.lineWidth=.6,e.beginPath(),e.moveTo(u,t),e.lineTo(u+Math.cos(n)*a,t+Math.sin(n)*a*.22),e.stroke()}return}let d=n===`grizzly`?`#f0ece4`:null,f=24*s;for(let t of[-1,1])xC(e,i,u,o,t*Math.PI/2+.12,.62,f,130,r,.65,{bar:d&&gC(d,0),wavy:.12,alpha:.8})}function nw(e,t,[n,r],i,a){let{x1:o,y:s,sz:c,shank:l,bodyR:u,x0:d}=t,f=o-l*.24,p=s-u;if(n===`post`)for(let t=0;t<60;t++){let t=(i()-.5)*4*c;e.strokeStyle=gC(r,(i()-.5)*.15,.9),e.lineWidth=.8,e.beginPath(),e.moveTo(f+t*.5,p),e.quadraticCurveTo(f+t,p-9*c,f+t*1.3+(i()-.5)*2,p-(16+4*i())*c),e.stroke()}else if(n===`calf`||n===`cdc`)for(let t of[-.22,.12])for(let a=0;a<45;a++){let a=-Math.PI/2+t+(i()-.5)*.25,o=(n===`cdc`?13:17)*c*(.85+.25*i());e.strokeStyle=gC(r,(i()-.5)*.2,n===`cdc`?.55:.9),e.lineWidth=n===`cdc`?1.2:.7,e.beginPath(),e.moveTo(f,p),e.quadraticCurveTo(f+Math.cos(a)*o*.5+(i()-.5)*3,p+Math.sin(a)*o*.5,f+Math.cos(a)*o,p+Math.sin(a)*o),e.stroke()}else if(n===`tips`)for(let t of[-.3,.05]){e.save(),e.translate(f,p),e.rotate(-Math.PI/2+t);let n=16*c,i=3.4*c,a=e.createLinearGradient(0,-i,0,i);a.addColorStop(0,gC(r,-.2,.9)),a.addColorStop(.5,gC(r,.25,.9)),a.addColorStop(1,gC(r,-.2,.9)),e.fillStyle=a,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(n*.5,-i*1.2,n,0),e.quadraticCurveTo(n*.5,i*1.2,0,0),e.fill(),e.strokeStyle=`rgba(40,36,32,0.6)`,e.lineWidth=.7;for(let t=1;t<6;t++){let r=n*t/6;e.beginPath(),e.moveTo(r,-i*.8),e.lineTo(r+2,i*.8),e.stroke()}e.restore()}else if(n===`elk`)for(let t=0;t<80;t++){let t=o-7*c+i()*3,n=l*(.95+.15*i()),a=(i()-.5)*3;e.strokeStyle=gC(r,(i()-.5)*.5,.9),e.lineWidth=.7,e.beginPath(),e.moveTo(t+4*c*i(),p-3*c*i()),e.quadraticCurveTo(t-n*.4,p-5*c+a,t-n,p-2*c+a+u*.3),e.stroke()}else if(n===`sheet`){let t=a.foam?s-u*2.2:p;e.fillStyle=gC(r,0,.72),e.beginPath(),e.ellipse(d+l*.42,t,l*.55,4.5*c,-.06,0,Math.PI*2),e.fill(),e.strokeStyle=gC(r,-.4,.6),e.lineWidth=.6;for(let n=0;n<5;n++)e.beginPath(),e.moveTo(d+l*.9,t),e.lineTo(d-l*.05+n*4,t+(n-2)*1.5*c),e.stroke()}else if(n===`slip`){e.fillStyle=gC(r,-.05,.92),e.beginPath(),e.moveTo(o-6*c,p),e.quadraticCurveTo(d+l*.4,p-12*c,d+l*.05,p-4*c),e.quadraticCurveTo(d+l*.4,p-4*c,o-6*c,p+1),e.fill(),e.strokeStyle=`rgba(255,255,255,0.3)`,e.lineWidth=.5;for(let t=0;t<10;t++){let n=o-8*c-t*l*.07;e.beginPath(),e.moveTo(n,p),e.lineTo(n-3,p-6*c),e.stroke()}}else if(n===`killer`){e.save(),e.translate(o-6*c,s-u*.2),e.rotate(Math.PI+.04);let t=l*1.05,n=u*1.3,a=e.createLinearGradient(0,-n,0,n);a.addColorStop(0,gC(r,-.35,.95)),a.addColorStop(.5,gC(r,.15,.95)),a.addColorStop(1,gC(r,-.35,.95)),e.fillStyle=a,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(t*.45,-n*1.25,t,-n*.2),e.quadraticCurveTo(t*.5,n*1.1,0,0),e.fill(),e.fillStyle=`rgba(20,24,10,0.5)`;for(let r=0;r<28;r++)e.beginPath(),e.ellipse(t*(.1+.85*i()),(i()-.5)*n,1.2,.8,0,0,Math.PI*2),e.fill();e.restore()}}function rw(e,t,n,r){let{x0:i,x1:a,y:o,sz:s,bodyR:c,shank:l}=t,[u,d]=n.foam,f=c*2.2,p=i-3*s,m=a-2*s,h=e.createLinearGradient(0,o-f,0,o+f*.5);h.addColorStop(0,gC(u,.15)),h.addColorStop(.5,gC(u,0)),h.addColorStop(1,gC(u,-.4)),e.fillStyle=gC(d,-.1),e.beginPath(),e.roundRect(p+3,o-1,m-p-5,f*.55,3*s),e.fill(),e.fillStyle=h,e.beginPath(),e.roundRect(p,o-f,m-p,f*1.05,4*s),e.fill(),e.strokeStyle=gC(u,-.55,.7),e.lineWidth=.8;for(let t=1;t<5;t++){let n=p+(m-p)*t/5;e.beginPath(),e.moveTo(n,o-f+1),e.lineTo(n-1,o+.5),e.stroke()}e.strokeStyle=`rgba(255,255,255,0.35)`,e.lineWidth=1,e.beginPath(),e.moveTo(p+3,o-f+2),e.lineTo(m-3,o-f+2),e.stroke();for(let[t,i]of[[p+l*.25,-1],[p+l*.55,1],[p+l*.75,1]]){let a=t+i*8*s,c=o-f-6*s;e.strokeStyle=n.legs,e.lineWidth=1.4*s,e.beginPath(),e.moveTo(t,o-f*.3),e.lineTo(a,c),e.lineTo(a-i*4*s-14*s,o+10*s),e.stroke(),e.fillStyle=`#111`;for(let n=0;n<4;n++){let n=r();e.fillRect(t+(a-t)*n,o-f*.3+(c-o+f*.3)*n,1,1)}}}function iw(e,t,[n,r],i){let{x1:a,y:o,sz:s}=t,c=13*s,l=a-c*.8,u=o+1,d=e.createRadialGradient(l-c*.35,u-c*.4,1,l,u,c*1.1);d.addColorStop(0,gC(n,.45)),d.addColorStop(.6,gC(n,0)),d.addColorStop(1,gC(n,-.35)),e.fillStyle=d,e.beginPath(),e.arc(l,u,c,0,Math.PI*2),e.fill();for(let t=0;t<220;t++){let t=i()*Math.PI*2,r=c*(.85+.2*i());e.strokeStyle=gC(n,(i()-.3)*.5,.55),e.lineWidth=.7,e.beginPath(),e.moveTo(l+Math.cos(t)*r*.8,u+Math.sin(t)*r*.8),e.lineTo(l+Math.cos(t+(i()-.5)*.3)*(r+2.5),u+Math.sin(t)*(r+2.5)),e.stroke()}let f=e.createRadialGradient(l+c*.15,u-c*.25,0,l+c*.15,u-c*.25,c*.42);f.addColorStop(0,gC(r,.1)),f.addColorStop(1,gC(r,-.2,0)),e.fillStyle=f,e.beginPath(),e.arc(l+c*.15,u-c*.25,c*.42,0,Math.PI*2),e.fill()}function aw(e,t,n,r,i){let a=e.createRadialGradient(t-r*.35,n-r*.4,r*.1,t,n,r);a.addColorStop(0,gC(i,.75)),a.addColorStop(.35,gC(i,.1)),a.addColorStop(1,gC(i,-.55)),e.fillStyle=a,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(255,255,255,0.85)`,e.beginPath(),e.ellipse(t-r*.38,n-r*.42,r*.22,r*.14,-.6,0,Math.PI*2),e.fill()}function ow(e,{x1:t,y:n,sz:r}){e.fillStyle=`#1a1714`,e.beginPath(),e.ellipse(t-2.5*r,n,3.2*r,2.4*r,0,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(255,255,255,0.3)`,e.beginPath(),e.ellipse(t-3*r,n-+r,1.4*r,.7*r,0,0,Math.PI*2),e.fill()}var sw=(()=>{let e=new URLSearchParams(location.search).get(`touch`);return e===null?matchMedia(`(hover: none) and (pointer: coarse)`).matches:e!==`0`})(),cw=[[/（[KC] [^）]*）/g,``],[/（(−\/=|E|N|空格)）/g,``],[/（(空格|S)）/g,``],[/按住 E /g,`按住`],[/ ([XEZRTNS]|空格)(?=[，。！、 <）]|$)/g,``],[/ ?\((?:hold |press )?(?:[A-Z]|Space|Shift|Tab|−\/=|\[ \/ \])(?:[:,] [^)]*)?\)/g,``]];function lw(e){if(sw)try{navigator.vibrate?.(e)}catch{}}function uw(e){if(!sw)return e;for(let[t,n]of cw)e=e.replace(t,n);return e}var dw=1.5,fw=.4,pw=class{constructor({el:e,canvas:t,keys:n,mouse:r,press:i,onMenu:a}){this.el=e,this.btn={},this.move={f:0,r:0};let o=document.createElement(`div`);o.id=`stick`,o.innerHTML=`<i></i>`,e.appendChild(o);let s=o.firstChild,c=null,l=0,u=0,d=null,f=0,p=0;t.addEventListener(`pointerdown`,e=>{if(e.pointerType!==`mouse`){if(d===null&&e.clientX<window.innerWidth*fw)d=e.pointerId,f=e.clientX,p=e.clientY,o.style.left=f+`px`,o.style.top=p+`px`,s.style.transform=``,o.classList.add(`on`);else if(c===null)c=e.pointerId,l=e.clientX,u=e.clientY;else return;t.setPointerCapture(e.pointerId)}}),t.addEventListener(`pointermove`,e=>{if(e.pointerId===d){let t=e.clientX-f,n=e.clientY-p,r=Math.hypot(t,n);r>52&&(t*=52/r,n*=52/r),s.style.transform=`translate(${t}px, ${n}px)`;let i=r<9.36?0:1;this.move.f=-n/52*i,this.move.r=t/52*i}else e.pointerId===c&&(r.dx+=(e.clientX-l)*dw,r.dy+=(e.clientY-u)*dw,l=e.clientX,u=e.clientY)});let m=e=>{e.pointerId===c&&(c=null),e.pointerId===d&&(d=null,this.move.f=this.move.r=0,o.classList.remove(`on`))};t.addEventListener(`pointerup`,m),t.addEventListener(`pointercancel`,m);for(let t of e.querySelectorAll(`button[data-key]`)){let e=t.dataset.key,r=`hold`in t.dataset,o=`repeat`in t.dataset;this.btn[e]=t;let s=null,c=0;t.addEventListener(`pointerdown`,l=>{l.preventDefault(),s===null&&(s=l.pointerId,t.setPointerCapture(s),t.classList.add(`on`),e===`Menu`?a():e===`Map`?t.classList.toggle(`sel`,document.body.classList.toggle(`map-on`)):(r&&n.add(e),i(e),o&&(c=setTimeout(function t(){i(e),c=setTimeout(t,80)},380))))});let l=i=>{i.pointerId===s&&(s=null,t.classList.remove(`on`),clearTimeout(c),r&&n.delete(e))};t.addEventListener(`pointerup`,l),t.addEventListener(`pointercancel`,l),t.addEventListener(`lostpointercapture`,l)}document.addEventListener(`gesturestart`,e=>e.preventDefault());let h=n=>{(n.target===t||e.contains(n.target))&&n.preventDefault()};for(let e of[`touchstart`,`touchmove`])document.addEventListener(e,h,{passive:!1});document.addEventListener(`dblclick`,e=>e.preventDefault()),e.addEventListener(`contextmenu`,e=>e.preventDefault())}update({bite:e,fighting:t,drifting:n,holding:r,falseCasts:i=0,rig:a,fishState:o=``,danger:s=!1,drag:c=0,netReady:l=!1,autoLand:u=!1,netBusy:d=!1}){let f=this.el.classList;f.toggle(`bite`,!!e),f.toggle(`fighting`,!!t),f.toggle(`drifting`,!!n),f.toggle(`jump`,!!t&&(o===`jump`||o===`air`)),f.toggle(`tired`,!!t&&o===`tired`),f.toggle(`danger`,!!t&&s),f.toggle(`netready`,!!t&&l),f.toggle(`netting`,d),f.toggle(`autoland`,!!t&&u);let p=this.el.querySelector(`.drag span`),m=`${K(`卸力`,`Drag`)} ${c.toFixed(1)} N`;t&&p.textContent!==m&&(p.textContent=m);let h=(e,t)=>{let n=this.btn[e];n&&n.textContent!==t&&(n.textContent=t)};h(`KeyF`,r?`${K(`假抛`,`False cast`)}
×${i}`:K(`抛投`,`Cast`)),h(`Rig`,a===`dry`?K(`干毛钩`,`Dry`):K(`若虫`,`Nymph`)),h(`KeyN`,u?K(`收网`,`Stop`):K(`抄鱼`,`Net`)),h(`KeyE`,t?K(`摇轮`,`Reel`):K(`收线`,`Strip`))}},mw=`flyfishing.rig`,hw=`flyfishing.rigs`,gw=`flyfishing.flies`,_w=`flyfishing.restockDay`;function vw(e){try{localStorage.setItem(hw,JSON.stringify(e))}catch{}}var yw=class{constructor(){let e={};try{e=JSON.parse(localStorage.getItem(gw)||`{}`)}catch{}this.n={};for(let[t,n]of Object.entries(i3))this.n[t]=Number.isFinite(e[t])?e[t]:n.stock;let t=new Date().toDateString();try{localStorage.getItem(_w)!==t&&(localStorage.setItem(_w,t),this.restock())}catch{}}count(e){return this.n[e]||0}take(e){return this.count(e)<=0?!1:(this.n[e]--,this.save(),!0)}put(e){i3[e]&&(this.n[e]=this.count(e)+1,this.save())}restock(){for(let[e,t]of Object.entries(i3))this.n[e]=Math.max(this.count(e),t.stock);this.save()}save(){try{localStorage.setItem(gw,JSON.stringify(this.n))}catch{}}},bw=e=>`${e.toFixed(e<1?2:1)} m`,xw=(e,t,n)=>`<div class="seg" data-f="${e}">${t.map(([e,t])=>`<button data-v="${e}" class="${String(e)===String(n)?`on`:``}">${t}</button>`).join(``)}</div>`,Sw=class{constructor(e,t,n,r){this.el=e,this.state=t,this.inv=n,this.on=r,this.tab=`box`,this.rigKind=null,e.classList.add(`flybox`),e.innerHTML=`<div class="fb-top"><div class="fb-tabs"><button data-tab="box" class="on">${K(`饵盒`,`Fly box`)}</button><button data-tab="rig">${K(`线组`,`Rig`)}</button></div><button class="fb-x" data-a="close" aria-label="${K(`关闭`,`Close`)}">×</button></div>
      <div class="fb-page" data-page="box"><div class="case"></div><div class="fb-info"></div>
        <div class="row"><button class="main" data-a="close">${sw?K(`好了`,`Done`):K(`好了（I）`,`Done (I)`)}</button></div></div>
      <div class="fb-page hidden" data-page="rig"></div>
      <div class="fb-shop hidden"></div>`,this.caseEl=e.querySelector(`.case`),this.infoEl=e.querySelector(`.fb-info`),this.rigEl=e.querySelector(`[data-page=rig]`),this.shopEl=e.querySelector(`.fb-shop`),e.addEventListener(`click`,e=>this._click(e)),e.addEventListener(`input`,e=>this._input(e)),this._built=!1}_buildCase(){let e=([e,t,n])=>{let r=Object.values(i3).filter(t=>t.cat===e);return`<section class="tray ${e}"><h4><b>${E2?n:t}</b> <small>${E2?``:n}</small></h4><div class="cells">${r.map(e=>`<button class="cell" data-k="${e.key}" title="${a3(e)}"><img alt="${a3(e)}" src="${_C(e)}"><span class="cnt"></span><span class="nm">${o3(e)}</span><span class="tag">${K(`线上`,`On`)}</span></button>`).join(``)}</div></section>`};this.caseEl.innerHTML=`<div class="leaf lid">${e(c3[0])}${e(c3[1])}</div><div class="hinge"></div><div class="leaf foam">${e(c3[2])}${e(c3[3])}</div>`,this._built=!0}_click(e){let t=e.target.closest(`button`);if(!t)return;if(t.dataset.tab){this.show(t.dataset.tab);return}if(t.classList.contains(`cell`)){this.on.choose(t.dataset.k),this.sync();return}let n=t.dataset.a;if(n===`close`){this.shopEl.classList.contains(`hidden`)?this.toggle(!1):this.shopEl.classList.add(`hidden`);return}if(n===`shop-close`){this.shopEl.classList.add(`hidden`);return}if(n===`rk`){this.rigKind=t.dataset.v,this._rig();return}if(n===`fresh-tippet`||n===`fresh-leader`){this.on.fresh?.(n===`fresh-leader`?`leader`:`tippet`),this._rig();return}if(n===`rig-reset`){let e=this._kind();this.on.rig(e,JSON.parse(JSON.stringify(v3[e]))),this._rig();return}let r=t.closest(`.seg`);if(r){let e=r.dataset.f,n=t.dataset.v,i=this._kind(),a={leaderFt:{leaderFt:n},leaderX:{leaderX:+n},tippetX:{tippetX:+n},indType:{ind:{type:n}},indOn:{ind:{on:n===`1`}},shotN:{shot:{n:+n}},shotSize:{shot:{size:n}}}[e];a&&(this.on.rig(i,a),this._rig())}}_input(e){let t=e.target,n=t.dataset.f;if(!n)return;let r=Number(t.value),i=this._kind(),a={tippetLen:{tippetLen:r},indDist:{ind:{dist:r}},shotDist:{shot:{dist:r}}}[n];a&&(this.on.rig(i,a),this._rig(!0))}_kind(){return this.rigKind||(this.state().rig===`dry`?`dry`:`nymph`)}show(e){this.tab=e;for(let t of this.el.querySelectorAll(`.fb-tabs button`))t.classList.toggle(`on`,t.dataset.tab===e);for(let t of this.el.querySelectorAll(`.fb-page`))t.classList.toggle(`hidden`,t.dataset.page!==e);this.sync()}sync(){if(!this.open)return;let e=this.state();if(this.tab===`rig`){this._rig();return}this._built||this._buildCase();let t=e.lost?null:e.tied[e.rig];for(let e of this.caseEl.querySelectorAll(`.cell`)){let n=e.dataset.k,r=this.inv.count(n),i=n===t;e.classList.toggle(`on`,i),e.classList.toggle(`empty`,r<=0&&!i),e.querySelector(`.cnt`).textContent=r>0?`×${r}`:K(`用完`,`none`)}let n=i3[e.tied[e.rig]],r=this.inv.count(n.key),i=`${(n.m*1e3).toFixed(n.m<1e-4?3:2)} g`;this.infoEl.innerHTML=e.lost?K(`<b class="warn">线上没有毛钩了</b> —— 点一只绑上${r>0?`（${o3(n)} 还剩 ${r} 只）`:`（${o3(n)} 用完了）`}`,`<b class="warn">No fly on the line</b> — tap one to tie it on${r>0?` (${r} ${o3(n)} left)`:` (out of ${o3(n)})`}`):K(`<b>线上：${a3(n)}</b>　<span>${s3(n)}</span>　<span class="k">重 ${i} · 盒里还有 ${r} 只</span>`,`<b>On the line: ${a3(n)}</b>　<span>${s3(n)}</span>　<span class="k">${i} · ${r} more in the box</span>`)}_shop(){}_rig(e=!1){let t=this.state(),n=this._kind(),r=t.rigs[n],i=n===`dry`,a=f3[r.leaderFt],o=a+r.tippetLen,s=i?`nylon`:`fluoro`,c=h3(r.tippetX,s),l=h3(r.leaderX,`nylon`),u=m3[s].lb[r.tippetX],d=c*.86,f=Math.min(c,l)*.9,p=Math.min(d,f,l),m=p===d?`fly`:p===f?`joint`:`leader`,h=i3[t.tied[n]],g=!i&&r.shot.n?r.shot.n*_3[r.shot.size].g:0,_=h.m*1e3*.9+g*.91,v=!i&&r.ind.on?g3[r.ind.type]:null,y=v?4/3*Math.PI*v.r**3*1e6-v.m*1e3:0,b=e=>30+e/o*264,x=v?b(o-r.ind.dist):0,S=!i&&r.shot.n?b(o-r.shot.dist):0,C=`<svg viewBox="0 0 320 66" class="rigsvg">
      <line x1="0" y1="30" x2="30" y2="30" stroke="#e3e06a" stroke-width="5" stroke-linecap="round"/>
      <polygon points="30,27.5 ${b(a*.25)},27.5 ${b(a*.8)},29.4 ${b(a)},29.4 ${b(a)},30.6 ${b(a*.8)},30.6 ${b(a*.25)},32.5 30,32.5" fill="#c4cfa0"/>
      <line x1="${b(a)}" y1="30" x2="${b(o)}" y2="30" stroke="#a9bccf" stroke-width="1.1"/>
      <circle cx="30" cy="30" r="2.4" fill="#cfd2c8"/><circle cx="${b(a)}" cy="30" r="2" fill="#cfd2c8"/>
      <image href="${_C(h)}" x="${b(o)-12}" y="16" width="38" height="27"/>
      ${v?`<circle cx="${x}" cy="27" r="${r.ind.type===`bobber`?7:r.ind.type===`yarn`?6.5:6}" fill="${r.ind.type===`bobber`?`#f0e030`:r.ind.type===`yarn`?`#eef6c8`:`#ff5a1f`}" stroke="#333" stroke-width="0.6"/>`:``}
      ${S?[...Array(r.shot.n)].map((e,t)=>`<circle cx="${S+(t-(r.shot.n-1)/2)*4.2}" cy="30" r="2.3" fill="#5c6064"/>`).join(``):``}
      <text x="${(30+b(a))/2}" y="50" text-anchor="middle">${K(`前导线`,`Leader`)} ${r.leaderFt}ft · ${r.leaderX}X</text>
      <text x="${Math.min(270,(b(a)+b(o))/2)}" y="62" text-anchor="middle">${K(`子线`,`Tippet`)} ${Math.round(r.tippetLen*100)}cm · ${r.tippetX}X</text>
      ${v?`<text x="${x}" y="12" text-anchor="middle">${K(`浮标 · 距钩`,`Indicator ·`)} ${bw(r.ind.dist)}</text>`:``}
      ${S?`<text x="${Math.min(280,S)}" y="${v&&Math.abs(S-x)<80?50:12}" text-anchor="middle">${K(`咬铅 · 距钩`,`Shot ·`)} ${Math.round(r.shot.dist*100)}cm</text>`:``}
    </svg>`,w=[];v&&_>y*.85&&w.push(K(`坠子 + 毛钩约 ${_.toFixed(2)} g，${v.name}只托得住约 ${y.toFixed(1)} g——会被拽沉，换大浮标或少挂铅`,`Shot + fly ≈ ${_.toFixed(2)} g; the ${e4(v).toLowerCase()} holds up only ≈ ${y.toFixed(1)} g — it will be pulled under: a bigger indicator or less shot`)),r.tippetX<r.leaderX&&w.push(K(`子线比前导线尖还粗：一般子线同号或细一号`,`The tippet is thicker than the leader tip: usually the same size or one finer`)),g>=1.2&&w.push(K(`坠子很重：抛投要放慢、线环开大，不然容易缠`,`Heavy shot: slow the cast down and open the loop, or it will tangle`));let T=`${C}
      <div class="rk seg">${[[`dry`,K(`干钩线组`,`Dry-fly rig`)],[`nymph`,K(`沉钩线组（湿钩 / 若虫 / 飘带）`,`Sunk-fly rig (wets / nymphs / streamers)`)]].map(([e,t])=>`<button data-a="rk" data-v="${e}" class="${e===n?`on`:``}">${t}</button>`).join(``)}</div>
      ${t.busy?`<p class="warn">${K(`正在搏鱼 / 挂底，先处理完再换线组`,`A fish on or a snag: deal with it before changing the rig`)}</p>`:``}
      <fieldset ${t.busy?`disabled`:``}>
      <div class="fld"><span>${K(`前导线长度`,`Leader length`)}</span>${xw(`leaderFt`,[`7.5`,`9`,`12`].map(e=>[e,`${e} ft`]),r.leaderFt)}</div>
      <div class="fld"><span>${K(`前导线尖`,`Leader tip`)}</span>${xw(`leaderX`,[2,3,4,5,6].map(e=>[e,`${e}X`]),r.leaderX)}</div>
      <div class="fld"><span>${K(`子线长度`,`Tippet length`)} <b>${Math.round(r.tippetLen*100)} cm</b></span><input type="range" data-f="tippetLen" min="0.2" max="2" step="0.05" value="${r.tippetLen}"></div>
      <div class="fld"><span>${K(`子线号数`,`Tippet size`)}</span>${xw(`tippetX`,[3,4,5,6,7].map(e=>[e,`${e}X`]),r.tippetX)}</div>
      <p class="k">${K(`子线：${m3[s].name} ${r.tippetX}X（${(d3[r.tippetX]*1e3).toFixed(3)} mm，标称 ${u} lb）${i?`，抹了浮剂躺在水膜上`:`，比水重，往下沉`}。越细越长：落水越轻、越不容易拖漂，鱼也越不起疑；但越容易断。`,`Tippet: ${m3[s].en} ${r.tippetX}X (${(d3[r.tippetX]*1e3).toFixed(3)} mm, rated ${u} lb)${i?`, greased to lie in the film`:`, heavier than water: it sinks`}. Finer and longer: lands softer, drags less, fools more fish — and breaks more easily.`)}</p>
      ${i?`<p class="k">${K(`干钩自己浮在水面，不挂浮标和咬铅。`,`A dry fly floats by itself: no indicator, no shot.`)}</p>`:`
      <div class="fld"><span>${K(`浮标`,`Indicator`)}</span>${xw(`indOn`,[[`1`,K(`装`,`On`)],[`0`,K(`不装`,`Off`)]],r.ind.on?`1`:`0`)}</div>
      ${r.ind.on?`<div class="fld"><span>${K(`浮标类型`,`Type`)}</span>${xw(`indType`,Object.entries(g3).map(([e,t])=>[e,e4(t)]),r.ind.type)}</div>
      <p class="k">${E2?g3[r.ind.type].enNote:g3[r.ind.type].note}</p>
      <div class="fld"><span>${K(`浮标距毛钩`,`Indicator to fly`)} <b>${bw(r.ind.dist)}</b>${r.ind.dist>r.tippetLen?K(`（在前导线上）`,` (on the leader)`):K(`（在子线上）`,` (on the tippet)`)}</span><input type="range" data-f="indDist" min="0.3" max="${(o-.2).toFixed(2)}" step="0.05" value="${r.ind.dist}"></div>
      <p class="k">${K(`一般设成水深的 1.2–1.5 倍：线在水里是斜的，毛钩到不了浮标正下方那么深。`,`Usually 1.2–1.5 × the depth: the line slants in the current, so the fly never hangs straight under the indicator.`)}</p>`:``}
      <div class="fld"><span>${K(`咬铅数量`,`Split shot`)}</span>${xw(`shotN`,[0,1,2,3,4].map(e=>[e,e?K(`${e} 颗`,`${e}`):K(`不挂`,`None`)]),r.shot.n)}</div>
      ${r.shot.n?`<div class="fld"><span>${K(`铅的大小`,`Shot size`)}</span>${xw(`shotSize`,[`6`,`4`,`BB`,`AAA`].map(e=>[e,`${_3[e].name} ${_3[e].g}g`]),r.shot.size)}</div>
      <div class="fld"><span>${K(`咬铅距毛钩`,`Shot to fly`)} <b>${Math.round(r.shot.dist*100)} cm</b></span><input type="range" data-f="shotDist" min="0.08" max="${Math.min(1.5,o-.2).toFixed(2)}" step="0.02" value="${r.shot.dist}"></div>
      <p class="k">${K(`铅越重、离钩越近，毛钩沉得越快越深；太重会在底上拖着走，容易挂底。`,`More weight, closer to the fly: it sinks faster and deeper. Too much drags along the bottom and snags.`)}</p>`:``}`}
      </fieldset>
      <div class="readout">${K(`子线标称 ${u} lb（${c.toFixed(1)} N），绑好后整组约 <b>${p.toFixed(1)} N</b> 断（最弱处：${{fly:`绑钩的结，平均约为线的 86%`,joint:`子线和前导线的接结，约 90%`,leader:`前导线尖 ${r.leaderX}X`}[m]}）· 线组全长 ${bw(o)}${i?``:` · 下沉重量约 ${_.toFixed(2)} g`}`,`Tippet rated ${u} lb (${c.toFixed(1)} N); tied up, the rig breaks at about <b>${p.toFixed(1)} N</b> (weakest: ${{fly:`the fly knot, ≈ 86 % of the line on average`,joint:`the tippet-to-leader knot, ≈ 90 %`,leader:`the ${r.leaderX}X leader tip`}[m]}) · rig length ${bw(o)}${i?``:` · sinking weight ≈ ${_.toFixed(2)} g`}`)}
        ${t.wear&&n===t.rig?`<br>${K(`现在：`,`Now: `)}${t.wear.tippet<.03&&t.wear.leader<.03?`<b>${K(`完好`,`as new`)}</b>`:`<b class="${Math.max(t.wear.tippet,t.wear.leader)>.2?`warn`:``}">${K(`子线磨损 ${Math.round(t.wear.tippet*100)}% · 前导线磨损 ${Math.round(t.wear.leader*100)}%`,`tippet worn ${Math.round(t.wear.tippet*100)}% · leader worn ${Math.round(t.wear.leader*100)}%`)}</b>`} · ${K(`这次绑的实际强度`,`actual strength as tied`)} ${t.wear.strength.toFixed(1)} N`:``}
        ${w.length?`<br><span class="warn">${w.join(`<br>`)}</span>`:``}</div>
      <div class="row"><button data-a="fresh-tippet" ${t.busy?`disabled`:``}>${K(`换新子线`,`New tippet`)}</button><button data-a="fresh-leader" ${t.busy?`disabled`:``}>${K(`换新前导线`,`New leader`)}</button><button data-a="rig-reset">${K(`恢复默认`,`Defaults`)}</button><button class="main" data-a="close">${sw?K(`好了`,`Done`):K(`好了（L）`,`Done (L)`)}</button></div>`;if(e){let e=document.createElement(`div`);e.innerHTML=T,this.rigEl.querySelector(`.rigsvg`)?.replaceWith(e.querySelector(`.rigsvg`));let t=this.rigEl.querySelectorAll(`.fld > span`),n=e.querySelectorAll(`.fld > span`);t.length===n.length&&t.forEach((e,t)=>{e.innerHTML=n[t].innerHTML}),this.rigEl.querySelector(`.readout`).innerHTML=e.querySelector(`.readout`).innerHTML}else this.rigEl.innerHTML=T}get open(){return!this.el.classList.contains(`hidden`)}toggle(e=!this.open,t){this.el.classList.toggle(`hidden`,!e),e&&(this.rigKind=null,t?this.show(t):this.sync()),this.onToggle?.(e)}},Cw=`modulepreload`,ww=function(e,t){return new URL(e,t).href},Tw={},Ew={},eT=function(e){return e.pathname.endsWith(`.css`)},tT=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},nT=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=ww(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=eT(i);return tT(Tw,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?Ew[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:Cw,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete Ew[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(Ew[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},rT=new B(0,1,0),iT=.3,aT=.29,oT=.46,sT=.47,cT=.98,lT=new B(.19,.45,.02);function uT(e,t,n){let r=new W(new mu(e,Math.max(.01,t-.8*e),4,10),n);return r.castShadow=!0,r.receiveShadow=!0,r.userData.r=e,r.userData.nominal=t+1.2*e,r}function dT(e,t,n){let r=new B().subVectors(n,t),i=r.length();e.position.copy(t).addScaledVector(r,.5),e.quaternion.setFromUnitVectors(rT,r.multiplyScalar(1/Math.max(i,1e-6))),e.scale.set(1,Math.max(.5,(i+1.2*e.userData.r)/e.userData.nominal),1)}function fT(e,t,n,r,i,a){let o=new B().subVectors(t,e),s=o.length(),c=o.multiplyScalar(1/Math.max(s,1e-6));s=q(s,Math.abs(n-r)+.001,n+r-1e-4);let l=(n*n-r*r+s*s)/(2*s),u=Math.sqrt(Math.max(0,n*n-l*l)),d=i.clone().addScaledVector(c,-i.dot(c));return d.lengthSq()<1e-8&&d.set(0,-1,0),d.normalize(),a.copy(e).addScaledVector(c,l).addScaledVector(d,u)}var pT=class{constructor(e,t,n){this.river=t,this.root=new gi,e.add(this.root);let r=(e,t={})=>new bp({color:e,roughness:.85,...t}),i=o5(r(7301973),n,{wet:.5,collar:!0}),a=o5(r(2763046),n,{wet:.6}),o=r(4219002),s=r(9141077),c=r(0xcf9f7c,{roughness:.7}),l=r(3029809),u=r(1315860,{roughness:.3,metalness:.4}),d=r(2302495);this.legs=[0,1].map(()=>({thigh:uT(.075,oT,i),shin:uT(.065,sT,i),boot:new W(new pu(.12,.1,.28),a)}));for(let e of this.legs)e.boot.castShadow=!0,this.root.add(e.thigh,e.shin,e.boot);this.torso=new gi,this.torso.rotation.order=`YXZ`,this.root.add(this.torso);let f=(e,t,n,r,i=1,a=1,o=1)=>(e.position.set(t,n,r),e.scale.set(i,a,o),e.castShadow=!0,this.torso.add(e),e);f(new W(new mu(.15,.3,4,12),o),0,.3,0,1.25,1,.85),f(new W(new gu(.168,.17,.36,14),i),0,.12,0,1.18,1,.9),f(new W(new gu(.175,.175,.05,14),d),0,0,0,1.18,1,.9),f(new W(new pu(.34,.24,.07),s),0,.34,-.12),f(new W(new pu(.28,.2,.03),s),0,.36,.125),f(new W(new gu(.045,.05,.1,8),c),0,.53,0),this.head=new gi,this.head.rotation.order=`YXZ`;let p=new W(new sp(.1,16,12),c);p.scale.set(.95,1.05,1),p.castShadow=!0;let m=new W(new sp(.106,16,8,0,Math.PI*2,0,Math.PI/2),l);m.position.y=.015,m.castShadow=!0;let h=new W(new gu(.075,.075,.012,14,1,!1,-Math.PI/2,Math.PI),l);h.position.set(0,.02,-.07),h.scale.set(1,1,1.3);let g=new W(new pu(.15,.035,.02),u);g.position.set(0,-.005,-.093),this.head.add(p,m,h,g),this.root.add(this.head),this.arms=[0,1].map(()=>({upper:uT(.05,iT,o),fore:uT(.043,aT,o),hand:new W(new pu(.07,.09,.05),c)}));for(let e of this.arms)e.hand.castShadow=!0,this.root.add(e.upper,e.fore,e.hand);this.lineHand=new B,this.stripGuide=new B,this.legYaw=null,this.haul=0,this.stripPhase=0,this.leanLoad=0,this.headYaw=0,this.headPitch=0,this._v=[...Array(12)].map(()=>new B),this._o={x:0,y:0,z:0},this.avatar=null,nT(()=>import(`./avatar-CqLOHiay.js`).then(e=>e.loadAvatar(`./models/angler.lite.glb`,n)),[],import.meta.url).then(e=>{for(let e of this.root.children)e.visible=!1;this.avatar=e,this.root.add(e.root)}).catch(e=>console.info(`angler.glb not available, using the simple body:`,e.message))}set visible(e){this.root.visible=e}get visible(){return this.root.visible}update(e,t,n,r,i){let a=this.river,o=this._v,s=a.bedHeight(t.x,t.z),c=t.heading;this.legYaw===null&&(this.legYaw=t.bodyYaw),this.legYaw+=(t.bodyYaw-this.legYaw)*(1-Math.exp(-e*1.5));let l=o[0].set(-Math.sin(c),0,-Math.cos(c)),u=o[1].set(Math.cos(c),0,-Math.sin(c)),d=o[2].set(n.hand.x,n.hand.y,n.hand.z),f=t.theta,p=n.P[0],m=n.straightTip,h=o[3].set(p.x-m.x,0,p.z-m.z),g=h.lengthSq()>1e-6?h.normalize().dot(l):0,_=q(-.018*n.rodLoad*g,-.1,.1);this.leanLoad+=(_-this.leanLoad)*(1-Math.exp(-e*10));let v=.09*Math.sin(f)+this.leanLoad,y=-.22*Math.max(0,-Math.sin(f)),b=0,x=0,S=.5546,C=o[4].set(t.x,s+cT,t.z),w=(e,t,n,r,i)=>{let a=c+n,o=lT.x,s=lT.y,u=lT.z,d=s*Math.cos(t)+u*Math.sin(t),f=-s*Math.sin(t)+u*Math.cos(t),p=Math.cos(a),m=Math.sin(a);return e.set(C.x+o*p+f*m+l.x*r,C.y-i+d,C.z-o*m+f*p+l.z*r)},T=w(o[5],v,y,0,0),E=o[6].subVectors(d,T),D=E.length();if(D>S){let e=D-S,t=e*E.dot(l)/D,n=e*E.y/D;b=q(.4*t,-.12,.16);let r=t-b,i=q(Math.asin(q(r*.7/.46,-.9,.9)),-.35,.5);v+=i,r-=.46*Math.sin(i),y+=q(Math.asin(q(r/.2,-.95,.95)),-.7,.7),x=q(-n*.7,0,.14)}let O=0,k=0;if(this.net&&this.net.w>.5){O=this.net.water;let e=this.net.grip,n=t.eye(this._ne||={}).y,r=t.x-Math.cos(c)*.19,i=t.z+Math.sin(c)*.19;k=Y(Math.hypot(e.x-r,e.z-i),n-.24-e.y)-.62}let A=1-Math.exp(-e*4);this.netLean=(this.netLean||0)+(O*(.12+q(k*1.2,0,.28))-(this.netLean||0))*A,this.netTwist=(this.netTwist||0)+(.2*O-(this.netTwist||0))*A,v+=this.netLean,y+=this.netTwist,w(T,v,y,b,x);let ee=o[7].copy(C).addScaledVector(l,b);ee.y-=x,this.torso.position.copy(ee),this.torso.rotation.set(-v,c+y,0),this.torso.updateMatrixWorld();let te=o[8].set(n.rodDir.x,n.rodDir.y,n.rodDir.z),j=o[9].copy(d).addScaledVector(te,-.03),M=fT(T,j,iT,aT,new B().copy(u).multiplyScalar(.6).add(new B(0,-1,0)).addScaledVector(l,-.3),new B),ne=this.arms[0];dT(ne.upper,T,M),dT(ne.fore,M,j),ne.hand.position.copy(d),ne.hand.quaternion.setFromUnitVectors(rT,te);let N=this.torso.localToWorld(new B(-.08,.2,-.3)),re=new B().copy(d).addScaledVector(u,-.1);re.y-=.2,re.lerp(N,.5),this.stripGuide.copy(d).addScaledVector(te,.5);let ie=n.stripRate,ae=!!(n.fishOn&&n.fishOn.hooked),oe=!!(this.net&&this.net.w>.3),se=n.reelRate>0||ae&&n.onReel&&!(t.stripT>0)&&!oe;if(this.lineHeld=!se&&!oe,se)sS(d,te,t.heading,this.reelAngle||0,this.lineHand),this.haul=0;else{let r=t.script&&t.script.phase,i=r&&!/prep|tidy|lift/.test(r),a;if(n.pullOff>=0)a=.6*n.pullOff;else if(ie>0&&(i||!r&&ie>2))a=Math.min(.6,this.haul+ie*e);else if(ae&&t.stripT>0)a=t.stripPos;else if(ie>0){this.stripPhase+=Math.min(ie/.4,2.6)*e;let t=this.stripPhase%1;a=.4*(t<.7?t/.7:(1-t)/.3)}else a=Math.max(0,this.haul-(n.shooting?2.5:1)*e);this.haul+=q(a-this.haul,-4*e,7*e)}let ce=new B().subVectors(re,this.stripGuide).normalize();se||this.lineHand.copy(re).addScaledVector(ce,this.haul);let le=this.torso.localToWorld(new B(-lT.x,lT.y,lT.z)),ue=new B().copy(u).multiplyScalar(-.6).add(new B(0,-1,0)).addScaledVector(l,-.2);this.net&&this.net.w>.5&&this.lineHand.copy(this.net.grip);let de=fT(le,this.lineHand,iT,aT,ue,new B),fe=this.arms[1];dT(fe.upper,le,de),dT(fe.fore,de,this.lineHand),fe.hand.position.copy(this.lineHand),fe.hand.quaternion.setFromUnitVectors(rT,ce.clone().negate());let pe=o[10].set(-Math.sin(this.legYaw),0,-Math.cos(this.legYaw)),me=o[11].set(Math.cos(this.legYaw),0,-Math.sin(this.legYaw));[[1,-.12],[-1,.14]].forEach(([e,n],r)=>{let i=this.legs[r],o=new B().copy(ee).addScaledVector(me,e*.1),s=new B(t.x,0,t.z).addScaledVector(me,e*.17).addScaledVector(pe,n);s.y=a.bedHeight(s.x,s.z)+.07;let c=fT(o,s,oT,sT,pe,new B);dT(i.thigh,o,c),dT(i.shin,c,s),i.boot.position.copy(s).addScaledVector(pe,.05),i.boot.position.y-=.02,i.boot.rotation.set(0,this.legYaw,0)});let he=this.torso.localToWorld(new B(0,.68,0));this.head.position.copy(he);let ge=n.fly,_e=this.net&&this.net.look?o[3].copy(this.net.look):n.flyState===`air`?o[3].set(ge.x,ge.y,ge.z):i?o[3].set(i.x,i.y??0,i.z):o[3].set(ge.x,ge.y,ge.z),ve=_e.x-he.x,ye=_e.y-he.y,be=_e.z-he.z,xe=Math.atan2(-ve,-be),Se=Math.atan2(ye,Y(ve,be)),Ce=xe-(c+y);Ce=Math.atan2(Math.sin(Ce),Math.cos(Ce)),xe=c+y+q(Ce,-1.4,1.4),Se=q(Se,-.8,.6);let we=1-Math.exp(-e*8),Te=xe-this.headYaw;Te=Math.atan2(Math.sin(Te),Math.cos(Te)),this.headYaw+=Te*we,this.headPitch+=(Se-this.headPitch)*we,this.head.rotation.set(this.headPitch,this.headYaw,0),this.avatar&&this.avatar.update({dt:e,time:r,angler:t,river:a,psi:c,legYaw:this.legYaw,lean:v,twist:y,shift:b,drop:x,fwd:l,right:u,hand:d,rodDir:te,side:oS(te,c,this._side||=new B),lineHand:this.lineHand,haul:this.haul,fighting:!!(n.fishOn&&n.fishOn.hooked),fightStrip:ae&&t.stripT>0,cranking:se,headYaw:this.headYaw,headPitch:this.headPitch,net:this.net})}legSurfacePoints(){return this.legs.map(e=>e.shin.position).filter(e=>e.y<.3)}},mT=e=>Math.max(0,Math.min(1,e)),hT=`
uniform float uTime;
varying vec3 vWPos;
`,gT=[[0,.3],[.03,.47],[.08,.68],[.16,.86],[.27,.97],[.38,1],[.5,.95],[.62,.84],[.74,.62],[.86,.38],[.94,.31],[1,.34]];function _T(e){let t=0;for(;t<gT.length-2&&e>gT[t+1][0];)t++;let n=e=>gT[Math.max(0,Math.min(gT.length-1,e))],[r,i]=n(t),[a,o]=n(t+1),s=a-r,c=Math.max(0,Math.min(1,(e-r)/s)),l=(e,t)=>t[0]===e[0]?(o-i)/s:(t[1]-e[1])/(t[0]-e[0]),u=l(n(t-1),n(t+1))*s,d=l(n(t),n(t+2))*s,f=c*c,p=f*c;return(2*p-3*f+1)*i+(p-2*f+c)*u+(3*f-2*p)*o+(p-f)*d}var vT=.11,yT=.88;function bT(){let e=e=>e<=7?e/7*.1:.1+(e-7)/33*.9,t=(e,t)=>{let n=vT*_T(e),r=n*(e<.3?.62:.52),i=Math.cos(t);return[r*Math.sin(t),n*i*(i<0?.92:1)-(e<.06?.01*(1-e/.06):0),e*yT]},n=(e,n)=>{let r=.001,i=t(e,n),a=t(e,n+r),o=t(Math.min(1,e+r),n),s=t(Math.max(0,e-r),n),c=new B(a[0]-i[0],a[1]-i[1],a[2]-i[2]),l=new B(o[0]-s[0],o[1]-s[1],o[2]-s[2]),u=c.cross(l).normalize();return u.x*i[0]+u.y*i[1]<0?u.negate():u},r=[],i=[],a=[],o=[],s=[],c=(e,s,c)=>{let l=t(e,s),u=n(e,s);return r.push(...l),i.push(u.x,u.y,u.z),a.push(e,s/(Math.PI*2)),o.push(c),r.length/3-1},l=(t,n,r,i,a,o)=>{let l=null;for(let u=t;u<=n;u++){let t=[];for(let n=0;n<=a;n++)t.push(c(e(u),r+(i-r)*n/a,o));if(l)for(let e=0;e<a;e++)s.push(l[e],t[e],l[e+1],l[e+1],t[e],t[e+1]);l=t}return l},u=1.78;l(7,40,0,Math.PI*2,28,0),l(0,7,u,Math.PI*2-u,12,1),l(0,7,-1.78,u,18,-1);let d=(e,t,n,l)=>{let u=r.length/3;r.push(0,l>0?-.022:0,-.013),i.push(0,l>0?-.5:.3,-.85),a.push(.004,l>0?.5:.02),o.push(l);let d=null;for(let r=0;r<=n;r++){let i=c(0,e+(t-e)*r/n,l);d!==null&&s.push(u,d,i),d=i}};d(u,Math.PI*2-u,12,1),d(-1.78,u,18,-1);{let e=r.length/3;r.push(0,-.01,.15),i.push(0,0,-1),a.push(2,0),o.push(0);let n=null;for(let c=0;c<=28;c++){let l=t(.1,c/28*Math.PI*2);r.push(l[0]*.985,l[1]*.985,l[2]),i.push(0,0,-1),a.push(2,0),o.push(0);let u=r.length/3-1;n!==null&&s.push(e,u,n),n=u}}let f=new yo;f.setAttribute(`position`,new U(r,3)),f.setAttribute(`normal`,new U(i,3)),f.setAttribute(`uv`,new U(a,2)),f.setAttribute(`aJaw`,new U(o,1)),f.setIndex(s);let p=[],m=[],h=(e,t,n)=>{let r=n.length-1,i=n=>e.map((e,i)=>e+(t[i]-e)*n/r);for(let e=0;e<r;e++){let t=i(e),a=i(e+1),o=n[e],s=n[e+1];p.push(...t,...o,...a,...a,...o,...s),m.push(e/r,0,e/r,1,(e+1)/r,0,(e+1)/r,0,e/r,1,(e+1)/r,1)}},g=e=>vT*_T(e),_=(e,t)=>[...Array(e+1)].map((n,r)=>t(r/e));h([0,g(.93)*.9,.84],[0,-g(.93)*.9,.84],_(14,e=>{let t=1-2*e;return[0,t*.125*(1-.12*t*t*t*t),1-.035*(1-t*t)-.02*Math.abs(t)**6]})),h([0,g(.42)*.96,.36],[0,g(.6)*.96,.52],_(10,e=>[0,g(.45)+.08*Math.sin(Math.PI*Math.min(1,.28+e*.75))**.8,.375+e*.17])),h([0,g(.84)*.95,.72],[0,g(.88)*.95,.755],_(5,e=>[0,g(.84)+.024*Math.sin(Math.PI*(.15+.8*e)),.735+e*.045])),h([0,-g(.74)*.86,.64],[0,-g(.84)*.86,.72],_(8,e=>[0,-g(.76)-.065*Math.sin(Math.PI*Math.min(1,.3+e*.72))**.8,.665+e*.085]));for(let e of[-1,1])h([e*.036,-.055,.185],[e*.03,-.07,.205],_(9,t=>[e*(.075+.045*Math.sin(Math.PI*t)),-.075-.05*t,.29+.035*Math.sin(Math.PI*t)-.05*t])),h([e*.024,-.082,.47],[e*.018,-.084,.5],_(7,t=>[e*(.045+.025*Math.sin(Math.PI*t)),-.105-.03*t,.555+.02*Math.sin(Math.PI*t)-.03*t]));let v=new yo;return v.setAttribute(`position`,new U(p,3)),v.setAttribute(`uv`,new U(m,2)),v.computeVertexNormals(),{body:f,fins:v}}function xT(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,10,64,64,64);n.addColorStop(0,`#0b0a08`),n.addColorStop(.5,`#0b0a08`),n.addColorStop(.56,`#e8c766`),n.addColorStop(.8,`#a9803a`),n.addColorStop(.95,`#3a2c18`),n.addColorStop(1,`#1c160e`),t.fillStyle=n,t.fillRect(0,0,128,128),t.fillStyle=`rgba(255,255,255,0.85)`,t.beginPath(),t.arc(50,48,6,0,7),t.fill();let r=new lu(e);return r.colorSpace=mt,r}function ST(){let e=document.createElement(`canvas`);e.width=256,e.height=64;let t=e.getContext(`2d`);t.fillStyle=`#d8d8d8`,t.fillRect(0,0,256,64);for(let e=0;e<22;e++)t.fillStyle=`rgba(40,30,20,0.55)`,t.fillRect((e+.5)*(256/22),0,2.4,64);let n=new lu(e);return n.colorSpace=mt,n}function CT(e,n){let r=document.createElement(`canvas`);r.width=1024,r.height=256;let i=r.getContext(`2d`),a=l4(n);i.scale(2,2);let o=e===`rainbow`,s=i.createLinearGradient(0,0,0,128),c=o?`#3e4a30`:`#3b3520`,l=o?`#b9b8a4`:`#b08a3e`,u=o?`#dcdcd0`:`#d8be72`,d=o?`#f1efe8`:`#efe2bb`;if(s.addColorStop(0,c),s.addColorStop(.16,l),s.addColorStop(.34,u),s.addColorStop(.5,d),s.addColorStop(.66,u),s.addColorStop(.84,l),s.addColorStop(1,c),i.fillStyle=s,i.fillRect(0,0,512,128),o)for(let e of[.25,.75]){let t=i.createLinearGradient(0,(e-.09)*128,0,(e+.09)*128);t.addColorStop(0,`rgba(214,96,120,0)`),t.addColorStop(.5,`rgba(214,96,120,0.75)`),t.addColorStop(1,`rgba(214,96,120,0)`),i.fillStyle=t,i.fillRect(61.44,(e-.09)*128,409.6,23.04)}for(let e=0;e<2600;e++){let e=(.2+a()*.78)*512,t=a()*128;i.fillStyle=a()<.5?`rgba(255,255,240,0.10)`:`rgba(30,25,15,0.10)`,i.fillRect(e,t,1.6,.8)}for(let e of[.27,.73]){let t=79.36,n=e*128;i.strokeStyle=`rgba(35,25,15,0.65)`,i.lineWidth=1.6,i.beginPath(),i.ellipse(t,n,13,17,0,-1.25,1.25),i.stroke(),i.strokeStyle=`rgba(40,30,20,0.35)`,i.lineWidth=1,i.beginPath(),i.ellipse(70.36,n,9,12,0,-1.1,1.1),i.stroke();let r=i.createRadialGradient(t,n,1,t,n,13);r.addColorStop(0,o?`rgba(226,120,140,0.6)`:`rgba(236,200,110,0.55)`),r.addColorStop(1,`rgba(0,0,0,0)`),i.fillStyle=r,i.fillRect(65.36,n-14,28,28)}let f=o?260:170;for(let e=0;e<f;e++){let e=(.12+a()*.8)*512,t=a();if(Math.min(t,1-t)>(o?.24:.3)*(.7+a()*.6))continue;let n=t*128,r=o?1.2+a()*1.6:2+a()*3.2;i.fillStyle=o?`rgba(20,20,18,0.8)`:`rgba(25,18,12,0.85)`,i.beginPath(),i.arc(e,n,r,0,Math.PI*2),i.fill()}if(!o)for(let e=0;e<40;e++){let e=(.25+a()*.6)*512,t=((a()<.5?.25:.75)+(a()-.5)*.12)*128;i.fillStyle=`rgba(240,226,190,0.9)`,i.beginPath(),i.arc(e,t,4.2,0,Math.PI*2),i.fill(),i.fillStyle=`rgba(196,52,36,0.95)`,i.beginPath(),i.arc(e,t,2.6,0,Math.PI*2),i.fill()}let p=new lu(r);return p.colorSpace=mt,p.wrapT=t,p}function wT(e,t,n){let{defines:r,...i}=e,a=new bp(i);return r&&Object.assign(a.defines,r),a.onBeforeCompile=e=>{Object.assign(e.uniforms,n,{uTime:t.uTime}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        uniform float uPhase; uniform float uAmp; uniform float uBend; uniform float uGape;
        #ifdef JAWS
          attribute float aJaw; varying float vFlesh;
        #endif
        varying vec3 vWPos;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        #ifdef JAWS
          // lower jaw drops, snout lifts a little, both about the jaw joint
          float jw = (aJaw > 0.5 ? 0.78 : aJaw < -0.5 ? -0.2 : 0.0) * uGape * (1.0 - smoothstep(0.07, 0.108, transformed.z));
          vec2 jp = transformed.yz - vec2(-0.012, 0.105);
          transformed.yz = vec2(-0.012, 0.105) + vec2(jp.x * cos(jw) + jp.y * sin(jw), -jp.x * sin(jw) + jp.y * cos(jw));
          vFlesh = uv.x > 1.5 ? 1.0 : 0.0;
        #endif
        // travelling body wave: head nearly stiff, tail sweeping (z = 0 mouth … 1 tail)
        float zz = clamp(transformed.z, 0.0, 1.0);
        float w = pow(zz, 1.6);
        transformed.x += uAmp * w * sin(6.5 * zz - uPhase) + uBend * zz * zz;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
#ifdef JAWS
varying float vFlesh;
#endif
`+hT).replace(`#include <color_fragment>`,`#include <color_fragment>
        #ifdef JAWS
          bool inMouth = !gl_FrontFacing || vFlesh > 0.5;
          if (inMouth) diffuseColor.rgb = vFlesh > 0.5 ? vec3(0.05, 0.012, 0.012) : vec3(0.36, 0.15, 0.13);
        #endif
        float uwD = -vWPos.y;
        if (uwD > 0.0) diffuseColor.rgb *= exp(-uwD * vec3(0.42, 0.13, 0.24)) * 0.85;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        #ifdef JAWS
          if (inMouth) roughnessFactor = 1.0;
        #endif`).replace(`#include <opaque_fragment>`,`#ifdef JAWS
          if (vFlesh > 0.5) outgoingLight = diffuseColor.rgb * 0.5;
        #endif
        #include <opaque_fragment>`)},a.customProgramCacheKey=()=>`trout`+(e.defines?`J`:``),a}var TT=class{constructor(e,t){this.scene=e,this.shared=t,this.geo=bT(),this.finTex=ST(),this.skins={},this.eyeGeo=new sp(.0125,18,14),this.eyeMat=new xp({map:xT(),roughness:.15,clearcoat:1}),this.map=new Map,this.maxDrops=400,this.drops=[];let n=new yo;this.dropPos=new Float32Array(this.maxDrops*3),n.setAttribute(`position`,new io(this.dropPos,3).setUsage(bt)),this.dropPts=new ou(n,new tu({color:0xf4f8f8,size:.035,transparent:!0,opacity:.85,depthWrite:!1})),this.dropPts.frustumCulled=!1,this.dropPts.renderOrder=7,e.add(this.dropPts),this.r=l4(5)}_make(e){let t={uPhase:{value:0},uAmp:{value:.05},uBend:{value:0},uGape:{value:0}},n=e.species+Math.abs(Math.floor(e.lie.x*100))%4,r=this.skins[n]||(this.skins[n]=CT(e.species,7+n.charCodeAt(n.length-1)*31)),i=new W(this.geo.body,wT({map:r,roughness:.38,metalness:.15,side:2,defines:{JAWS:1}},this.shared,t)),a=e.species===`rainbow`?7174748:9071166,o=new W(this.geo.fins,wT({color:a,map:this.finTex,roughness:.7,transparent:!0,forceSinglePass:!0,opacity:.86,side:2},this.shared,t));i.castShadow=!0,o.castShadow=!0;let s=new gi;if(s.add(i,o),!this.eyesGeo){let e=[-1,1].map(e=>this.eyeGeo.clone().rotateY(e>0?0:Math.PI).translate(e*.0395,.034,.066));this.eyesGeo=Cx(e)}return s.add(new W(this.eyesGeo,this.eyeMat)),s.scale.setScalar(e.len),this.scene.add(s),{g:s,u:t}}_mouth(e,t,n,r){let i=.06+.05*Math.sin(e.tail.phase*.35),a=9;if(r&&(e.state===`riseFly`||e.state===`intercept`)){let t=d4(r.x-e.pos.x,r.y-e.pos.y,r.z-e.pos.z);i=Math.max(i,mT((.42-t)/.28)),a=16}else e.state===`mouthing`?(i=e.t<.07?1:.1,a=e.t<.07?60:26):(e.state===`air`||e.state===`shake`)&&(i=.45+.35*Math.sin(e.t*30),a=25);t.uGape.value+=(i-t.uGape.value)*(1-Math.exp(-n*a))}splash(e,t,n,r){for(let i=0;i<n;i++){this.drops.length>=this.maxDrops&&this.drops.shift();let n=this.r()*Math.PI*2,i=(.3+this.r())*r*.5;this.drops.push({x:e+Math.cos(n)*.05,y:.02,z:t+Math.sin(n)*.05,vx:Math.cos(n)*i,vy:r*(.6+this.r()*.8),vz:Math.sin(n)*i})}}underwater(e=[]){e.length=0;for(let[t,n]of this.map)t.pos.y<-.06&&e.push(n.g);return e}update(e,t,n=null,r=0){let i=new Set;for(let a of e){if(a.gone)continue;i.add(a);let e=this.map.get(a);e||(e=this._make(a),this.map.set(a,e));let{g:o,u:s}=e;o.position.set(a.pos.x+a.vel.x*r,a.pos.y+a.vel.y*r,a.pos.z+a.vel.z*r),this._mouth(a,s,t,n);let c=a.hd;o.up.set(+(Math.abs(c.y)>.95),Math.abs(c.y)>.95?0:1,0),o.lookAt(a.pos.x-c.x,a.pos.y-c.y,a.pos.z-c.z),o.rotateZ(a.roll),s.uPhase.value=a.tail.phase,s.uAmp.value=a.tail.amp,s.uBend.value=a.bend*.25}for(let[e,t]of this.map)i.has(e)||(this.scene.remove(t.g),t.g.traverse(e=>{e.material&&e.material!==this.eyeMat&&e.material.dispose()}),this.map.delete(e));let a=this.dropPos;this.drops=this.drops.filter(e=>(e.vy-=9.81*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.y>-.01));for(let e=0;e<this.maxDrops;e++){let t=this.drops[e];a[e*3]=t?t.x:0,a[e*3+1]=t?t.y:-10,a[e*3+2]=t?t.z:0}this.dropPts.geometry.attributes.position.needsUpdate=!0}},ET=(e=0,t=0,n=0)=>new B(e,t,n),eE=e=>(e=q(e,0,1))*e*(3-2*e),tE=e=>(e=q(e,0,1)-1,1+2.4*e*e*e+1.4*e*e),nE=new H(.075,.25,.235),rE=150,iE=260,aE=5,oE=.43;function sE(e,t=64){let n=document.createElement(`canvas`);n.width=n.height=t,e(n.getContext(`2d`),t);let r=new lu(n);return r.colorSpace=mt,r}var cE=class{constructor({renderer:e,scene:t,river:n,el:r,hide:i,flies:a}){Object.assign(this,{renderer:e,scene:t,river:n,el:r,hide:i,flies:a}),this.mode=2,this.state=`off`,this.t=0,this.fish=null,this.timeScale=1,this.open=0,this.cam=new bh(46,1.6,.02,14),this.look=ET(),this.pos=ET(),this.side=1,this.hd=ET(1,0,0),this.shake=0,this.punch=0,this.r=l4(4),this.fog=new wi(nE,.5),r.innerHTML=`<div class="lines"></div><div class="flash"></div><div class="tag">● ${K(`水下特写`,`Underwater`)}</div><div class="word"></div>`,this.dom={lines:r.children[0],flash:r.children[1],word:r.children[3]},this._set()}_set(){let e=this.set=new gi;e.visible=!1,this.scene.add(e),this.sky=new vp({side:2,uniforms:{uT:{value:0},uHit:{value:new dr(0,0,-9,0)},uCam:{value:ET()}},vertexShader:`varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float uT; uniform vec4 uHit; uniform vec3 uCam; varying vec3 vP;
        float n(vec2 p){ return sin(p.x*3.1+uT*1.7)*sin(p.y*2.7-uT*1.3) + 0.5*sin(p.x*7.3-p.y*5.1+uT*2.9) + 0.33*sin(p.x*13.0+p.y*11.0-uT*3.7); }
        void main(){
          vec2 q = vP.xz; float w = n(q*1.6), d = length(q-uHit.xy), a = uT-uHit.z;
          float ring = uHit.w * exp(-a*2.2) * sin(d*34.0 - a*26.0) * exp(-abs(d-a*0.75)*6.0);
          vec3 v = normalize(vP-uCam); float c = v.y + 0.055*w + 0.35*ring;
          float win = smoothstep(0.55, 0.78, c);
          vec3 deep = vec3(0.07,0.25,0.23), sky = vec3(1.0,1.35,1.4);
          vec3 col = mix(deep*(1.0+0.45*w), sky*(0.85+0.35*w), win);
          col += vec3(0.6,0.78,0.7)*pow(max(0.0, 0.5+0.42*w), 7.0);                 // glitter
          float foam = uHit.w * smoothstep(0.1+a*0.5, 0.0, d - 0.05*w) * exp(-a*1.7);  // torn surface over the take
          col = mix(col, vec3(1.7,1.85,1.8), clamp(foam*(0.75+0.5*w),0.0,1.0));
          float f = exp(-pow(length(vP-uCam)*0.26, 2.0));
          gl_FragColor = vec4(mix(vec3(0.075,0.25,0.235), col, f), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});let t=this.top=new W(new ap(30,30),this.sky);t.rotation.x=-Math.PI/2,t.position.y=.014,t.frustumCulled=!1,e.add(t);let n=this.dome=new W(new sp(9,24,16),new vp({side:1,depthWrite:!1,vertexShader:`varying float vY; void main(){ vY = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying float vY; void main(){ gl_FragColor = vec4(vec3(0.075,0.25,0.235) * mix(0.45, 1.0, smoothstep(-0.55, 0.0, vY)), 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));n.renderOrder=-10,n.frustumCulled=!1,e.add(n);let r=sE((e,t)=>{let n=e.createLinearGradient(0,0,0,t),r=e.createLinearGradient(0,0,t,0);n.addColorStop(0,`rgba(255,255,255,0.9)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t),e.globalCompositeOperation=`destination-in`,r.addColorStop(0,`rgba(0,0,0,0)`),r.addColorStop(.5,`rgba(0,0,0,1)`),r.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=r,e.fillRect(0,0,t,t)});this.rays=[...Array(aE)].map((t,n)=>{let i=new W(new ap(.22+n%3*.07,1.7),new ws({forceSinglePass:!0,map:r,color:0x9fd8c8,transparent:!0,opacity:.2,blending:2,depthWrite:!1,fog:!1,side:2}));return e.add(i),i}),this.mp=new Float32Array(iE*3);for(let e=0;e<iE*3;e++)this.mp[e]=(this.r()-.5)*3;let i=new yo;i.setAttribute(`position`,new io(this.mp,3)),this.motes=new ou(i,new tu({size:.007,map:sE((e,t)=>{let n=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.4,`rgba(255,255,255,0.6)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)}),color:0xcfe8d8,transparent:!0,opacity:.55,depthWrite:!1})),this.motes.frustumCulled=!1,e.add(this.motes);let a=sE((e,t)=>{let n=e.createRadialGradient(t/2,t/2,t*.12,t/2,t/2,t*.48);n.addColorStop(0,`rgba(220,255,250,0.12)`),n.addColorStop(.72,`rgba(225,255,250,0.35)`),n.addColorStop(.9,`rgba(255,255,255,1)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t),e.fillStyle=`#fff`,e.beginPath(),e.arc(t*.36,t*.34,t*.08,0,7),e.fill()});this.bub=new sl(new ap(1,1),new ws({map:a,transparent:!0,depthWrite:!1,fog:!1}),rE),this.bub.frustumCulled=!1,this.bub.count=0,e.add(this.bub);let o=sE((e,t)=>{let n=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);n.addColorStop(0,`rgba(255,255,255,0.8)`),n.addColorStop(.5,`rgba(225,250,245,0.3)`),n.addColorStop(1,`rgba(200,240,235,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)});this.puffs=[...Array(12)].map(()=>{let t=new _s(new rs({map:o,transparent:!0,depthWrite:!1,fog:!1,opacity:0}));return t.userData={life:0},e.add(t),t}),this.b=[],this._m=new V,this._s=ET()}_start(e){if(this.river.depth(e.pos.x,e.pos.z)<.25)return;this.fish=e,this.state=`approach`,this.t=0,this.shake=0,this.punch=0,this.b.length=0;for(let e of this.puffs)e.userData.life=0;this.hd.set(e.hd.x,0,e.hd.z).normalize();let t=t=>this.river.depth(e.pos.x-this.hd.z*t,e.pos.z+this.hd.x*t);this.side=t(.8)>t(-.8)?1:-1,this.fresh=!0,this.sky.uniforms.uHit.value.w=0,this._word(``)}_word(e,t=``){let n=this.dom.word;n.className=`word `+t,n.textContent=e,e&&(n.offsetWidth,n.classList.add(`go`))}_fx(e,t){let n=this.dom[e];n.style.setProperty(`--s`,t),n.classList.remove(`go`),n.offsetWidth,n.classList.add(`go`)}impact(e,t){if(!this.mode)return;if(this.fish!==e||this.state===`off`){if(this._start(e),this.fish!==e)return;this.open=Math.max(this.open,.6)}let n=q(t,.4,2.6),r=e.pos;this.state=`take`,this.t=0,this.h=n,this.shake=.5+.7*n,this.punch=1,this.sky.uniforms.uHit.value.set(r.x,r.z,this.sky.uniforms.uT.value,r.y>-.2?q(.5+.4*n,0,1.4):0),this._burst(r,Math.round(18+44*n),.5+.5*n),this._fx(`flash`,q(.2+.18*n,0,.55)),this._fx(`lines`,q(.25+.4*n,0,1)),this._word(n>1.35?K(`猛口！！`,`SLAM!!`):n<.75?K(`轻口`,`Sip`):K(`咬口！`,`Take!`),n>1.35?`hot`:``)}hooked(e){e===this.fish&&this.state!==`off`&&(this.state=`end`,this.t=0,this.hold=1.25,this.shake=1.1,this.punch=.7,this._burst(e.pos,34,1.2),this._fx(`flash`,.4),this._fx(`lines`,.8),this._word(K(`刺中！`,`Hooked!`),`gold`))}fail(e,t){e===this.fish&&this.state!==`off`&&(this.state=`end`,this.t=0,this.hold=.9,this._word(t,`dim`))}_burst(e,t,n){for(let r=0;r<t;r++){let t=this.r()*6.283,r=(this.r()-.35)*2.2,i=n*(.25+this.r()*1.1),a=Math.cos(r);this.b.length>=rE&&this.b.shift(),this.b.push({x:e.x,y:Math.min(e.y,-.01),z:e.z,vx:Math.cos(t)*a*i,vy:Math.sin(r)*i,vz:Math.sin(t)*a*i,r:.004+.016*this.r()**2.4,life:.7+this.r()*1.2})}let r=0;for(let t of this.puffs)t.userData.life<=0&&r++<3+2.5*n&&(t.position.set(e.x+(this.r()-.5)*.1,Math.min(e.y,-.03)+(this.r()-.5)*.08,e.z+(this.r()-.5)*.1),t.userData={life:1,v:ET(this.r()-.5,this.r()*.4,this.r()-.5).multiplyScalar(.5*n),s:.1+.12*this.r()})}update(e,t,n,r){if(this.mode&&this.state===`off`&&!n.fishOn){let e=t.fish.find(e=>e.state===`riseFly`||e.state===`intercept`);e&&this._start(e)}!this.mode&&this.state!==`off`&&(this.state=`off`);let i=this.fish;this.t+=e,this.state===`approach`&&i.state!==`riseFly`&&i.state!==`intercept`&&this.fail(i,``),this.state===`take`&&!i.attached&&this.fail(i,``),this.state===`take`&&this.t>5&&(this.state=`end`,this.t=0,this.hold=.3),this.state===`end`&&this.t>this.hold&&(this.state=`closing`);let a=this.state===`off`||this.state===`closing`?0:1;this.open=q(this.open+(a?e/.26:-e/.2),0,1),this.state===`closing`&&this.open===0&&(this.state=`off`,this.fish=null);let o=1;if(this.mode===2&&i&&(this.state===`approach`?o=u4(.42,1,eE((d4(n.fly.x-i.pos.x,n.fly.y-i.pos.y,n.fly.z-i.pos.z)-.12)/.5)):this.state===`take`?o=u4(.24,.6,eE((this.t-.8)/1.2)):this.state===`end`&&i.hooked&&(o=u4(.3,1,eE(this.t/.5)))),this.timeScale+=(o-this.timeScale)*(1-Math.exp(-e*(o<this.timeScale?30:9))),this.el.style.display=this.open>0?`block`:`none`,document.body.classList.toggle(`pip-on`,this.open>0),!i||this.open<=0){this.was&&(document.getElementById(`aim`).style.opacity=``,this._aimHidden=!1,this._anchor=null),this.was=!1;return}this.was=!0;let s=e*this.timeScale,c=t=>1-Math.exp(-e*t),l=i.len,u=ET(i.pos.x+i.vel.x*r,i.pos.y+i.vel.y*r,i.pos.z+i.vel.z*r),d=n.fly,f=ET(i.hd.x,0,i.hd.z);f.lengthSq()>.01&&this.hd.lerp(f.normalize(),c(3.5)).normalize();let p=this.state===`approach`?u.clone().lerp(ET(d.x,d.y,d.z),.36):u.clone().addScaledVector(ET(i.hd.x,i.hd.y,i.hd.z),-.16*l);this.punch*=Math.exp(-e*2.2),this.shake*=Math.exp(-e*4.5);let m=(this.state===`approach`?.34+.95*l:.26+.72*l)*(1-.3*this.punch),h=p.clone().add(ET(-this.hd.z*this.side,0,this.hd.x*this.side).multiplyScalar(m)).addScaledVector(this.hd,.42*m);h.y=p.y-.16-.1*l;let g=this.river.bedHeight(h.x,h.z);h.y=q(h.y,g+.07,-.05),this.fresh&&=(this.pos.copy(h),this.look.copy(p),!1),this.pos.lerp(h,c(this.state===`approach`?5:7)),this.look.lerp(p,c(14)),this.pos.y=Math.min(-.05,Math.max(this.pos.y,this.river.bedHeight(this.pos.x,this.pos.z)+.05));let _=this.cam,v=this.shake*.028,y=performance.now()/1e3;_.position.copy(this.pos).add(ET(Math.sin(y*71)*v,Math.sin(y*83+1)*v*.7,Math.sin(y*67+2)*v)),_.up.set(Math.sin(y*59)*v*1.5,1,0),_.lookAt(this.look);let b=this.sky.uniforms;b.uT.value+=s,b.uCam.value.copy(_.position),this.top.position.x=_.position.x,this.top.position.z=_.position.z,this.dome.position.copy(_.position);let x=Math.atan2(_.position.x-this.look.x,_.position.z-this.look.z);this.rays.forEach((e,t)=>{let n=t*2.4,r=.5+t%3*.45;e.position.set(this.look.x+Math.sin(x+Math.PI)*r+Math.cos(x)*(t-2)*oE,-.72,this.look.z+Math.cos(x+Math.PI)*r-Math.sin(x)*(t-2)*oE),e.rotation.set(0,x,.24+.05*Math.sin(b.uT.value*.5+n)),e.material.opacity=.14+.1*Math.sin(b.uT.value*.9+n*1.7)});for(let e=0;e<iE;e++){let t=e*3,n=this.mp,r=[this.look.x,Math.min(-.45,this.look.y),this.look.z];n[t]+=i.u.x*s,n[t+2]+=i.u.z*s;for(let e=0;e<3;e++){let i=e===1?.9:3,a=n[t+e]-r[e];a=((a+i/2)%i+i)%i-i/2,n[t+e]=r[e]+a}n[t+1]>-.01&&(n[t+1]=-.02),d4(n[t]-this.pos.x,n[t+1]-this.pos.y,n[t+2]-this.pos.z)<.22&&(n[t+1]=-3)}this.motes.geometry.attributes.position.needsUpdate=!0,this.b=this.b.filter(e=>{e.life-=s;let t=Math.exp(-s*5.5);return e.vx=i.u.x*(1-t)+e.vx*t,e.vz=i.u.z*(1-t)+e.vz*t,e.vy=(.16+e.r*14)*(1-t)+e.vy*t,e.x+=e.vx*s,e.y+=e.vy*s,e.z+=e.vz*s,e.y>-.004&&(e.y=-.004,e.life-=s*3),e.life>0}),this.bub.count=this.b.length,this.b.forEach((e,t)=>{let n=e.r*2*Math.min(1,e.life*5);this.bub.setMatrixAt(t,this._m.compose(this._s.set(e.x,e.y,e.z),_.quaternion,ET(n,n,n)))}),this.bub.instanceMatrix.needsUpdate=!0;for(let e of this.puffs){let t=e.userData;t.life>0&&(t.life-=s*1.5,e.position.addScaledVector(t.v,s),t.v.multiplyScalar(Math.exp(-s*4)),e.scale.setScalar(t.s*(1+1.6*(1-t.life)))),e.material.opacity=Math.max(0,t.life)*.5}this._aimHidden||=(document.getElementById(`aim`).style.opacity=`0`,!0);let S=this.renderer.getSize(this._sz||=new z),C=S.x,w=S.y,T=(a?tE(this.open):eE(this.open))*(1+.07*this.punch);if(!this._anchor||this._anchor.W!==C||this._anchor.H!==w){let e=document.getElementById(`panel-left`).getBoundingClientRect(),t=document.getElementById(`panel-drift`).getBoundingClientRect();this._anchor={W:C,H:w,card:{bottom:e.bottom,left:e.left},below:Math.max(e.bottom,t.bottom),reelTop:this.compact?document.querySelector(`#touch .reel`).getBoundingClientRect().top:0}}let E=this._anchor.card,D,O,k;if(this.compact&&w>C){let e=this._anchor.below+8;D=Math.max(120,Math.min(C-2*E.left,(w/2-30-e)*1.6,520)),O=C/2,k=e+D/3.2}else if(this.compact){let e=E.bottom+8,t=this._anchor.reelTop-10;D=Math.max(120,Math.min((t-e)*1.6,C*.44-E.left,520)),O=E.left+D/2,k=e+D/3.2}else{D=Math.min(C*.36,520,(w-330)*1.6);let e=E.bottom+14;O=16+D/2,k=Math.min(e,w*.42)+D/3.2}let A=Math.max(2,D*T),ee=A/1.6;this.rect=[O-A/2,k-ee/2,A,ee];let te=`${this.rect[0].toFixed(1)}|${this.rect[1].toFixed(1)}|${A.toFixed(1)}`;te!==this._css&&(this._css=te,Object.assign(this.el.style,{left:this.rect[0]+`px`,top:this.rect[1]+`px`,width:A+`px`,height:ee+`px`,fontSize:ee*.17+`px`}))}_prepare(){this._skip||(this._skip=[],this._beds=[],this.scene.traverse(e=>{if(e.userData.pipSkip&&this._skip.push(e),e.userData.bedGrid){let t=e.geometry,n=new yo;for(let[e,r]of Object.entries(t.attributes))n.setAttribute(e,r);n.setIndex(new io(new Uint32Array(31104),1));let r=new W(n,e.material);r.receiveShadow=!0,r.frustumCulled=!1,this.set.add(r),this._beds.push({bed:e,patch:r,grid:e.userData.bedGrid,at:null})}}))}_patch(e,t){for(let n of this._beds){if(n.at&&Math.hypot(e-n.at.x,t-n.at.z)<6)continue;n.at={x:e,z:t};let{nx:r,nz:i}=n.grid,a=n.bed.geometry.attributes.position,o=a.getX(0),s=a.getZ(0),c=a.getX(1)-o||1,l=Math.min(36,Math.ceil(16/c)),u=Math.round((e-o)/c),d=Math.round((t-s)/c),f=Math.max(0,u-l),p=Math.min(r-1,u+l),m=Math.max(0,d-l),h=Math.min(i-1,d+l),g=n.patch.geometry.index,_=0;for(let e=m;e<h;e++)for(let t=f;t<p;t++){let n=e*r+t,i=n+1,a=n+r,o=a+1;g.array[_++]=n,g.array[_++]=a,g.array[_++]=i,g.array[_++]=i,g.array[_++]=a,g.array[_++]=o}n.patch.geometry.setDrawRange(0,_),g.needsUpdate=!0}}warm(e){if(this._warmed)return;this._warmed=!0,this._prepare();let t=this.renderer,n=this.scene,r=[...new Set([...this.hide,...this._skip,...this._beds.map(e=>e.bed)])].filter(e=>e.parent).map(e=>({o:e,p:e.parent,i:e.parent.children.indexOf(e)})).sort((e,t)=>e.i-t.i);for(let e of r)e.p.children.splice(e.p.children.indexOf(e.o),1);let i=n.fog,a=t.getRenderTarget();n.fog=this.fog,this.set.visible=!0,t.setRenderTarget(null);try{t.compile(n,this.cam)}catch{}t.setRenderTarget(a),n.fog=i,this.set.visible=!1;for(let e of r)e.p.children.splice(Math.min(e.i,e.p.children.length),0,e.o);e&&(this._warmFish=e)}render(){if(this._warmFish&&this.open<=0){let e=this._warmFish;this._warmFish=null,this.cam.position.set(e.pos.x+.6,Math.min(-.08,e.pos.y),e.pos.z),this.cam.lookAt(e.pos.x,e.pos.y,e.pos.z),this._draw(e,[0,this.renderer.getSize(this._sz||=new z).y-1,1,1])}else this.open<=0||!this.fish||this._draw(this.fish,this.rect)}_draw(e,t){this._prepare(),this._patch(e.pos.x,e.pos.z);let n=this.renderer.getSize(this._sz||=new z),{renderer:r,scene:i}=this,a=n.y,[o,s,c,l]=t,u=this.hide.concat(this._skip,this._beds.map(e=>e.bed)),d=u.map(e=>e.visible),f=i.fog,p=i.background,m=r.toneMappingExposure,h=r.shadowMap.autoUpdate,g=this.flies.map(e=>e.scale.x);u.forEach(e=>e.visible=!1),this.flies.forEach(e=>e.scale.setScalar(2)),this.set.visible=!0,i.fog=this.fog,i.background=null,r.toneMappingExposure=.6,r.shadowMap.autoUpdate=!1,r.setRenderTarget(null),r.setScissorTest(!0),r.setViewport(o,a-s-l,c,l),r.setScissor(o,a-s-l,c,l),r.render(i,this.cam),r.setScissorTest(!1),r.setViewport(0,0,n.x,a),i.fog=f,i.background=p,r.toneMappingExposure=m,r.shadowMap.autoUpdate=h,this.set.visible=!1,u.forEach((e,t)=>e.visible=d[t]),this.flies.forEach((e,t)=>e.scale.setScalar(g[t]))}},lE=(e=0,t=0,n=0)=>new B(e,t,n),uE=40,dE=11,fE=lb.handle,pE=lb.len,mE=lE(0,fE+pE*.53,0);function hE(e,t=0){let n=[],r=fE+pE*.56;for(let i=0;i<e;i++){let a=i/e*Math.PI*2,o=Math.cos(a),s=Math.sin(a),c=1-.62*bb((-o-.15)/.85),l=lE(lb.wid/2*s*c,r+(o>0?pE*.44:pE*.56)*o,0);t&&l.addScaledVector(lE().subVectors(mE,l).normalize(),t),n.push(l)}return n}function gE(){let e=document.createElement(`canvas`);e.width=e.height=64;let n=e.getContext(`2d`);n.fillStyle=`#000`,n.fillRect(0,0,64,64),n.strokeStyle=`#fff`,n.lineWidth=5;for(let[e,t,r,i]of[[0,0,64,64],[64,0,0,64],[-64,0,64,128],[0,-64,128,64],[128,0,0,128],[64,-64,-64,64]])n.beginPath(),n.moveTo(e,t),n.lineTo(r,i),n.stroke();let r=new lu(e);return r.wrapS=r.wrapT=t,r.anisotropy=4,r}var _E=()=>({grip:lE(),axis:lE(0,1,0),normal:lE(0,0,1)}),vE=(e,t=_E())=>(t.grip.set(e.grip.x,e.grip.y,e.grip.z),t.axis.set(e.axis.x,e.axis.y,e.axis.z),t.normal.set(e.normal.x,e.normal.y,e.normal.z),t),yE=(e,t=_E())=>(t.grip.copy(e.grip),t.axis.copy(e.axis),t.normal.copy(e.normal),t);function bE(e,t,n,r=_E()){return r.grip.lerpVectors(e.grip,t.grip,n),r.axis.lerpVectors(e.axis,t.axis,n),r.normal.lerpVectors(e.normal,t.normal,n),r.axis.normalize(),r.normal.addScaledVector(r.axis,-r.normal.dot(r.axis)).normalize(),r}function xE(e,t,n,r,i=_E()){let a=1-r;i.grip.copy(e.grip).multiplyScalar(a*a).addScaledVector(t.grip,2*a*r).addScaledVector(n.grip,r*r);let o=r<.5?bE(e,t,r*2):bE(t,n,r*2-1);return i.axis.copy(o.axis),i.normal.copy(o.normal),i}var SE=class{constructor(e,t){this.group=new gi;let n=e=>(o5(e,t,{wet:.5}),e),r=new lp(new td(hE(72),!0,`centripetal`),144,.0088,8,!0),i=[],a=new H(0xd1ab73),o=new H(6176548);for(let e=0;e<=144;e++)for(let e=0;e<=8;e++){let t=e%4==1?o:a;i.push(t.r,t.g,t.b)}r.setAttribute(`color`,new U(i,3));let s=n(new bp({vertexColors:!0,roughness:.38,metalness:0}));this.group.add(new W(r,s));let c=new gu(.0125,.0158,fE+lb.butt+.02,18);c.translate(0,(fE+.02-lb.butt)/2,0),this.group.add(new W(c,n(new bp({color:7162411,roughness:.42}))));let l=new gu(.019,.019,.013,20);l.translate(0,-lb.butt-.006,0),this.group.add(new W(l,new bp({color:1842206,roughness:.35,metalness:.6}))),this.ring=hE(uE,.006);let u=new yo;this.bagPos=new Float32Array(1476);let d=[],f=[];for(let e=0;e<=dE;e++)for(let t=0;t<=uE;t++)d.push(t/uE*14,e/dE*5);for(let e=0;e<dE;e++)for(let t=0;t<uE;t++){let n=e*41+t,r=n+1,i=n+uE+1,a=i+1;f.push(n,i,r,r,i,a)}u.setAttribute(`position`,new io(this.bagPos,3)),u.setAttribute(`uv`,new U(d,2)),u.setIndex(f),this.bagGeo=u;let p=n(new bp({color:0xa9c1b6,alphaMap:gE(),alphaTest:.5,side:2,roughness:.35,metalness:0}));this.bag=new W(u,p),this.bag.frustumCulled=!1,this.group.add(this.bag),this.group.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.add(this.group),this.B=mE.clone().add(lE(0,-.05,-lb.bag)),this.pose=_E(),this.from=_E(),this.st=`back`,this.hand={grip:lE(),axis:lE(0,1,0),normal:lE(0,0,1),w:0,water:0},this._m=new V,this._q=new bn}pre(e,t,n){let r=e.net,i=r.state,a=ub[i]||1,o=bb(r.t/a);i!==this.st&&(yE(this.pose,this.from),this.st=i);let s=t=>vE(wb(t,e,r)),c=t&&t.mount?yE(t.mount):s(`mount`),l=this.pose,u=1,d=0;switch(i){case`back`:yE(c,l),u=0;break;case`reach`:yE(c,l),u=o;break;case`pull`:xE(c,s(`side`),s(`ready`),o,l);break;case`dip`:bE(this.from,s(`water`),o,l),d=o;break;case`hold`:yE(s(`water`),l),d=1;break;case`lift`:bE(this.from,s(r.fish?`bag`:`lifted`),o,l),d=r.fish?1:1-o;break;case`miss`:bE(this.from,s(`water`),bb(r.t/a-.3),l),d=o;break;case`bag`:yE(s(`bag`),l),d=1;break;case`release`:bE(this.from,s(`release`),bb(r.t/.7),l),d=1;break;case`stow`:xE(this.from,s(`side`),c,o,l);break;case`clip`:yE(c,l),u=1-o}let f=this.hand;f.grip.copy(l.grip),f.axis.copy(l.axis),f.normal.copy(l.normal),f.w=u,f.water=d,f.look=[`dip`,`hold`,`lift`,`miss`,`bag`,`release`].includes(i)?(f._look||=lE()).copy(l.grip).addScaledVector(l.axis,fE+pE/2):null,this.held=u>=.999&&i!==`reach`&&i!==`clip`,this.group.visible=!(n&&(i===`back`||i===`reach`||i===`clip`||i===`stow`&&o>.7))}post(e,t,n,r,i){let a=this.pose,o=t.net;i&&this.held&&a.grip.copy(i);let s=lE().crossVectors(a.axis,a.normal);this._m.makeBasis(s,a.axis,a.normal),this.group.position.copy(a.grip),this.group.quaternion.setFromRotationMatrix(this._m),this.group.updateMatrixWorld();let c=this._q.copy(this.group.quaternion).invert(),l=lE().copy(mE).applyMatrix4(this.group.matrixWorld),u=l.y<.02,d={x:0,y:0,z:0};u&&n.surfaceVel(l.x,l.z,r,d);let f=lE(0,-1,0).applyQuaternion(c),p=lE(d.x,0,d.z).applyQuaternion(c),m=mE.clone().addScaledVector(lE(0,0,-1),lb.bag*.82).addScaledVector(f,(u?.04:.11)+(o.fish?.07:0)).addScaledVector(p,u?.22:0),h=lE().subVectors(m,mE);h.length()>lb.bag*1.1&&m.copy(mE).addScaledVector(h.normalize(),lb.bag*1.1),this.B.lerp(m,1-Math.exp(-e*6));let g=this.bagPos,_=lE();for(let e=0;e<=dE;e++){let t=e/dE,n=(1-t**1.6)*(1+.2*Math.sin(Math.PI*t)),r=lE().lerpVectors(mE,this.B,t);for(let t=0;t<=uE;t++){_.subVectors(this.ring[t%uE],mE).multiplyScalar(n).add(r);let i=(e*41+t)*3;g[i]=_.x,g[i+1]=_.y,g[i+2]=_.z}}if(this.bagGeo.attributes.position.needsUpdate=!0,this.bagGeo.computeVertexNormals(),o.fish){let e=lE().lerpVectors(mE,this.B,.6).applyMatrix4(this.group.matrixWorld),t=a.axis;o.bagDrawn={x:e.x,y:e.y,z:e.z},o.axisDrawn={x:t.x,y:t.y,z:t.z}}else o.bagDrawn=null,o.axisDrawn=null}},CE=e=>document.getElementById(e),wE=e=>Number.isFinite(e)?e.toFixed(1):`–`,TE=e=>Number.isFinite(e)?e.toFixed(2):`–`,EE=class{constructor(e){this.river=e,this.el={aim:CE(`aim`),driftState:CE(`drift-state`),dragBar:CE(`drag-bar`),driftDetail:CE(`drift-detail`),driftLabel:CE(`drift-label`),dragMeter:CE(`drag-meter`),loadBar:CE(`load-bar`),rodAngle:CE(`rod-angle`),toasts:CE(`toasts`),mini:CE(`minimap`),profile:CE(`profile`),profileLabel:CE(`profile-label`)},this.mctx=this.el.mini.getContext(`2d`),this.pctx=this.el.profile.getContext(`2d`),this.history=[],this._buildBaseMap(),this._t=0,this.compact=sw;let t=this.hb={box:CE(`panel-left`),fly:CE(`hb-fly`),ring:CE(`hb-ring`),img:CE(`hb-img`),n:CE(`hb-n`),row1:CE(`hb-row1`),out:CE(`hb-out`),slack:CE(`hb-slack`),ind:CE(`hb-ind`),indv:CE(`hb-indv`),fish:CE(`hb-fish`),bestc:CE(`hb-bestc`),best:CE(`hb-best`),wind:CE(`hb-wind`),detail:CE(`hb-detail`)},n=(e,t)=>{CE(e).title=t};n(`hb-outc`,K(`出线`,`Line out`)),n(`hb-slackc`,K(`手中余线`,`Slack in hand`)),n(`hb-ind`,K(`浮标距毛钩`,`Indicator above the fly`)),n(`hb-fishc`,K(`今天的渔获`,`Fish today`)),n(`hb-bestc`,K(`最大的一条`,`Biggest`)),n(`hb-windc`,K(`风`,`Wind`)),t.fly.setAttribute(`aria-label`,K(`毛钩与线组详情`,`Fly and rig details`)),t.fly.addEventListener(`click`,e=>{e.stopPropagation(),this._tapOpen=!this._tapOpen,this._peekT=0,this._open()}),this._held=!1,this._tapOpen=!1,this._peekT=0,this._isOpen=!1,this._sig=null,this._wl=0}hold(e){this._held=e,this._open()}untap(){this._tapOpen&&(this._tapOpen=!1,this._open())}peek(e=3.5){this._peekT=Math.max(this._peekT,e),this._open()}_open(){let e=this._held||this._tapOpen||this._peekT>0;e!==this._isOpen&&(this._isOpen=e,this.hb.box.classList.toggle(`open`,e),this.hb.fly.setAttribute(`aria-expanded`,String(e)))}flash(e){let t=document.getElementById(`bite`);t.textContent=uw(e),t.classList.remove(`show`),t.offsetWidth,t.classList.add(`show`)}catchCard(e,t){let n=document.getElementById(`catch`),r=t.reduce((e,t)=>Math.max(e,t.len),0);n.innerHTML=K(`<div class="big">上鱼！${e.name} ${(e.len*100).toFixed(0)} cm</div>
      <div>${(e.mass*1e3).toFixed(0)} g · 搏鱼 ${e.time.toFixed(0)} s · 洗腮 ${e.jumps} 次</div>
      <div class="sub">已放生 · 本次第 ${t.length} 条${e.len>=r?` · 今日最大`:``}</div>`,`<div class="big">Landed! ${e.name} ${(e.len*100).toFixed(0)} cm</div>
      <div>${(e.mass*1e3).toFixed(0)} g · fought ${e.time.toFixed(0)} s · ${e.jumps} jump${e.jumps===1?``:`s`}</div>
      <div class="sub">Released · fish no. ${t.length} today${e.len>=r?` · biggest so far`:``}</div>`),n.classList.remove(`hidden`),clearTimeout(this._ct),this._ct=setTimeout(()=>n.classList.add(`hidden`),5200)}toast(e,t=``){let n=document.createElement(`div`);for(n.className=`toast `+t,n.textContent=uw(e),this.el.toasts.appendChild(n),setTimeout(()=>n.remove(),3700);this.el.toasts.children.length>4;)this.el.toasts.firstChild.remove()}_buildBaseMap(){let e=this.river,t=Math.round((e.X1-e.X0)*3),n=Math.round((e.Z1-e.Z0)*3),r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`),a=i.createImageData(t,n),o={x:0,y:0,z:0};for(let r=0;r<n;r++)for(let n=0;n<t;n++){let i=e.X0+n/3,o=e.Z0+r/3,s=e.bedHeight(i,o),c,l,u;if(s>=0){let e=q(s/2,0,1);c=150-70*e,l=140-30*e,u=105-50*e}else{let e=q(-s/2.6,0,1);c=205-190*e,l=200-140*e,u=160-30*e,Math.abs(-s%.5-.25)>.235&&(c*=.75,l*=.75,u*=.8)}let d=(r*t+n)*4;a.data[d]=c,a.data[d+1]=l,a.data[d+2]=u,a.data[d+3]=255}i.putImageData(a,0,0),i.strokeStyle=`rgba(255,255,255,0.55)`,i.fillStyle=`rgba(255,255,255,0.55)`,i.lineWidth=1;for(let t=e.Z0+2;t<e.Z1;t+=3)for(let n=e.X0+2;n<e.X1;n+=3){if(e.depth(n,t)<.1)continue;e.meanVel(n,t,o);let r=Math.hypot(o.x,o.z);if(r<.03)continue;let a=q(r*2.2,.6,2.8)*3,s=o.x/r,c=o.z/r,l=(n-e.X0)*3,u=(t-e.Z0)*3,d=l+s*a,f=u+c*a;i.globalAlpha=q(.25+r*.6,.25,.9),i.beginPath(),i.moveTo(l,u),i.lineTo(d,f),i.stroke(),i.beginPath(),i.moveTo(d,f),i.lineTo(d-s*2.5-c*1.6,f-c*2.5+s*1.6),i.lineTo(d-s*2.5+c*1.6,f-c*2.5-s*1.6),i.fill()}i.globalAlpha=1;for(let t of e.boulders)i.fillStyle=t.protrudes?`#5b5a55`:`rgba(70,70,64,0.7)`,i.beginPath(),i.ellipse((t.x-e.X0)*3,(t.z-e.Z0)*3,t.rx*3,t.rz*3,0,0,Math.PI*2),i.fill();this.base=r,this.ppm=3}drawMap(e,t,n){let r=this.river,i=this.mctx,a=this.ppm,o=this.el.mini.width,s=this.el.mini.height,c=2.1,l=e.x+6,u=e.z-9,d=e=>o/2+(e-l)*c,f=e=>s/2+(e-u)*c;i.fillStyle=`#28331f`,i.fillRect(0,0,o,s);let p=o/c*a,m=s/c*a;i.drawImage(this.base,(l-r.X0)*a-p/2,(u-r.Z0)*a-m/2,p,m,0,0,o,s);let h=t.P;i.lineWidth=1.6,i.strokeStyle=`#f0ea6a`,i.beginPath();for(let e=0;e<h.length;e++){let n=h[e];e===0?i.moveTo(d(n.x),f(n.z)):i.lineTo(d(n.x),f(n.z)),e===t.lineCount()&&(i.stroke(),i.beginPath(),i.moveTo(d(n.x),f(n.z)),i.strokeStyle=`rgba(255,255,255,0.8)`,i.lineWidth=1)}i.stroke();let g=t.fly;i.fillStyle=t.rig===`dry`?`#fff`:`#f2c14e`,i.beginPath(),i.arc(d(g.x),f(g.z),2.6,0,Math.PI*2),i.fill();let _=t.indicator;_&&(i.fillStyle=`#ff6a2a`,i.beginPath(),i.arc(d(_.x),f(_.z),3,0,Math.PI*2),i.fill()),n&&(i.strokeStyle=`rgba(255,255,255,0.9)`,i.lineWidth=1,i.beginPath(),i.arc(d(n.x),f(n.z),4,0,Math.PI*2),i.stroke());let v=e.bodyYaw,y=d(e.x),b=f(e.z),x=-Math.sin(v),S=-Math.cos(v);i.fillStyle=`#ffffff`,i.beginPath(),i.moveTo(y+x*7,b+S*7),i.lineTo(y-S*4-x*3,b+x*4-S*3),i.lineTo(y+S*4-x*3,b-x*4-S*3),i.fill(),i.fillStyle=`rgba(255,255,255,0.75)`,i.font=`10px sans-serif`,i.textAlign=`right`,i.fillText(r.mapLabel||`↓`,o-6,s-6),i.textAlign=`left`}drawProfile(e,t){let n=this.pctx,r=this.el.profile.width,i=this.el.profile.height;n.clearRect(0,0,r,i),e.rig===`nymph`?this._nymphProfile(n,r,i,e,t):this._dragChart(n,r,i,e)}_nymphProfile(e,t,n,r,i){let a=this.river,o=r.P,s=o.findIndex(e=>e.kind===t6.IND),c=s>=0?s:r.lineCount(),l=o[c],u=o[o.length-1];this.el.profileLabel.textContent=s>=0?K(`水下剖面 · 浮标 → 若虫`,`Underwater · indicator → nymph`):K(`水下剖面 · 线尖 → 沉水毛钩`,`Underwater · line tip → sunk fly`);let d=u.x-l.x,f=u.z-l.z,p=Math.hypot(d,f);p<.05?(d=1,f=0):(d/=p,f/=p);let m=Math.max(2.6,p+1.2),h=e=>22+(e+.8)/m*(t-34),g=e=>12+-e/2.6*(n-26);e.fillStyle=`rgba(40,110,120,0.35)`,e.fillRect(0,g(0),t,n),e.fillStyle=`#8a7656`,e.beginPath(),e.moveTo(0,n);for(let n=0;n<=t;n+=4){let r=(n-22)/(t-34)*m-.8,i=a.bedHeight(l.x+d*r,l.z+f*r);e.lineTo(n,g(i))}e.lineTo(t,n),e.fill();let _=a.depth(l.x,l.z),v={x:0,y:0,z:0};e.strokeStyle=`rgba(160,230,255,0.85)`,e.fillStyle=`rgba(160,230,255,0.85)`,e.lineWidth=1;for(let t=1;t<=6;t++){let n=-_*(1-t/6.5);a.velAt(l.x,n,l.z,i,v);let r=(v.x*d+v.z*f)*48;e.beginPath(),e.moveTo(6,g(n)),e.lineTo(6+r,g(n)),e.stroke(),e.beginPath(),e.moveTo(6+r,g(n)),e.lineTo(6+r-Math.sign(r)*4,g(n)-2.5),e.lineTo(6+r-Math.sign(r)*4,g(n)+2.5),e.fill()}e.strokeStyle=`rgba(220,240,255,0.8)`,e.beginPath(),e.moveTo(0,g(0)),e.lineTo(t,g(0)),e.stroke(),e.strokeStyle=`rgba(255,255,255,0.9)`,e.lineWidth=1.2,e.beginPath();for(let t=c;t<o.length;t++){let n=(o[t].x-l.x)*d+(o[t].z-l.z)*f;t===c?e.moveTo(h(n),g(o[t].y)):e.lineTo(h(n),g(o[t].y))}e.stroke(),s>=0&&(e.fillStyle=`#ff6a2a`,e.beginPath(),e.arc(h(0),g(l.y),4.5,0,Math.PI*2),e.fill());let y=r.shot;if(y){let t=(y.x-l.x)*d+(y.z-l.z)*f;e.fillStyle=`#2a2d30`,e.strokeStyle=`rgba(255,255,255,0.7)`,e.lineWidth=1,e.beginPath(),e.arc(h(t),g(y.y),3.4,0,Math.PI*2),e.fill(),e.stroke()}let b=(u.x-l.x)*d+(u.z-l.z)*f;e.fillStyle=`#f2c14e`,e.beginPath(),e.arc(h(b),g(u.y),3.2,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(255,255,255,0.85)`,e.font=`10.5px sans-serif`;let x=u.y-a.bedHeight(u.x,u.z);e.fillText(K(`水深 ${TE(_)} m · 若虫深 ${TE(Math.max(0,-u.y))} m · 离底 ${TE(x)} m`,`depth ${TE(_)} m · fly ${TE(Math.max(0,-u.y))} m down · ${TE(x)} m off the bottom`),6,n-5)}_dragChart(e,t,n,r){this.el.profileLabel.textContent=K(`毛钩相对水流速度 · drag (cm/s)`,`Fly speed against the current · drag (cm/s)`);let i=r.drift;i.active&&i.level>=0?this.history.push(i.rel):this.history.length&&this.history[this.history.length-1]!==null&&this.history.push(null),this.history.length>240&&this.history.shift();let a=e=>n-14-q(e/.3,0,1)*(n-26);e.fillStyle=`rgba(158,228,147,0.12)`,e.fillRect(0,a(.06),t,a(0)-a(.06)),e.fillStyle=`rgba(255,200,80,0.10)`,e.fillRect(0,a(.15),t,a(.06)-a(.15)),e.fillStyle=`rgba(255,120,60,0.10)`,e.fillRect(0,a(.3),t,a(.15)-a(.3)),e.strokeStyle=`rgba(255,255,255,0.25)`,e.lineWidth=1;for(let n of[.06,.15])e.beginPath(),e.moveTo(0,a(n)),e.lineTo(t,a(n)),e.stroke();e.strokeStyle=`#fff`,e.lineWidth=1.5,e.beginPath();let o=!1;this.history.forEach((n,r)=>{let i=r/239*t;n===null?o=!1:o?e.lineTo(i,a(n)):(e.moveTo(i,a(n)),o=!0)}),e.stroke(),e.fillStyle=`rgba(255,255,255,0.75)`,e.font=`10.5px sans-serif`,e.fillText(K(`自然漂流`,`dead drift`),6,a(.03)+4),e.fillText(K(`微拖拽`,`micro-drag`),6,a(.105)+4),e.fillText(K(`拖拽`,`drag`),6,a(.22)+4)}_strip(e,t,n,r,i,a,o,s,c,l){let u=this.hb,d=this.compact,f=e.rig===`nymph`,p=f&&e.useIndicator,m=f?e.gear.nymphFly:e.gear.dryFly,h=e.rigs[e.rig],g=e.gear,_=(e,t)=>{e.textContent!==t&&(e.textContent=t)},v=e.flyLost||!m?``:m.key;v!==this._flyKey&&(this._flyKey=v,v&&(u.img.src=_C(m)),u.img.style.visibility=v?``:`hidden`),_(u.n,`×`+i),u.n.classList.toggle(`zero`,i===0);let y=c>.45?2:+(c>.2),b=Math.round(q(1-c,0,1)*180)*2;b!==this._deg&&(this._deg=b,u.ring.style.setProperty(`--w`,b+`deg`)),y!==this._lvl&&(u.ring.classList.toggle(`l1`,y===1),u.ring.classList.toggle(`l2`,y===2),y>(this._lvl??0)&&this.peek(4.5),this._lvl=y),_(u.out,wE(e.lineOut)),_(u.slack,wE(e.handLine)),!!e.shooting!==this._shoot&&(this._shoot=!!e.shooting,u.row1.classList.toggle(`shoot`,this._shoot)),p!==this._ind&&(this._ind=p,u.ind.style.display=p?``:`none`),p&&_(u.indv,wE(e.indDepth)+` m`),_(u.fish,String(r.length));let x=r.reduce((e,t)=>Math.max(e,t.len),0);!!x!==this._hasBest&&(this._hasBest=!!x,u.bestc.style.display=x?``:`none`),x&&_(u.best,(x*100).toFixed(0)+` cm`),_(u.wind,a>0?a.toFixed(1):`0`);let S=m6(e),C=K(S.name.split(` `)[0],S.name),w=[`${g.rodFt}′ · ${g.rodWt}wt`,`WF-${g.lineWt}-F`,`${h.leaderFt}ft ${h.leaderX}X`,`${Math.round(h.tippetLen*100)}cm ${h.tippetX}X ${f?K(`氟碳`,`fluoro`):K(`尼龙`,`nylon`)}`];f&&h.shot.n>0&&w.push(`${h.shot.n}×${_3[h.shot.size].name} ${K(`咬铅`,`shot`)}`);let T=[C,v,w.join(`|`),p].join(`/`);T!==this._sig&&(this._sig!==null&&this.peek(3.5),this._sig=T);let E=c<.03?`<div class="hd-str"><span class="k">${K(`线组强度`,`Rig strength`)}</span><div class="hd-bar"><i style="width:100%;background:var(--ok)"></i></div><b>${wE(s.strength)} N</b></div>`:`<div class="hd-str"><span class="k">${K(`线组强度`,`Rig strength`)}</span><div class="hd-bar"><i style="width:${Math.round((1-c)*100)}%;background:${l}"></i></div><b style="color:${l}">${wE(s.strength)} / ${wE(s.base)} N</b></div><div class="hd-warn">${s.tippet>=s.leader?K(`子线`,`Tippet`):K(`前导线`,`Leader`)}${K(`磨损`,` worn`)} ${Math.round(c*100)}%${y?d?K(` · 收上来在饵盒里换新子线`,` · fresh tippet from the fly box once it is in`):K(` · 收上来换新子线（L）`,` · fresh tippet once it is in (L)`):``}</div>`,D=t.depth(n.x,n.z),O=`<div class="hd-h"><span class="hd-kind">${C}</span><span class="hd-name">${v?a3(m):K(`线上没有毛钩`,`No fly on the line`)}</span></div><div class="hd-chips">${w.map(e=>`<span>${e}</span>`).join(``)}${p?`<span class="ind">${K(`浮标距钩`,`indicator`)} ${wE(e.indDepth)} m</span>`:``}</div>`+E+`<div class="hd-env"><span>${K(`站的水深`,`Wading`)} ${TE(D)} m</span>${d?``:`<span>${K(`视角`,`View`)} ${o}</span>`}</div>`+(d?``:`<div class="hd-keys"><span><kbd>I</kbd>${K(`饵盒`,`flies`)}</span><span><kbd>L</kbd>${K(`线组`,`rig`)}</span><span><kbd>K</kbd>${K(`装备`,`gear`)}</span><span><kbd>B</kbd>${K(`风`,`wind`)}</span><span><kbd>C</kbd>${K(`视角`,`view`)}</span></div>`);O!==this._html&&(this._html=O,u.detail.innerHTML=O)}update(e,{angler:t,tackle:n,aim:r,time:i,river:a,windName:o,paused:s,castInfo:c=``,viewName:l=``,fight:u=null,catches:d=[],flyCount:f=0,wind:p=0}){this._t+=e;let m=n.drift,h=q(m.rel/.25,0,1);if(this.el.dragBar.style.width=(m.active&&m.level>=0?h*100:0)+`%`,this.el.dragBar.style.background=m.level===0?`var(--ok)`:m.level===1?`#e8c95a`:`var(--warn)`,this.el.loadBar.style.width=q(n.rodLoad/4,0,1)*100+`%`,this._peekT>0&&(this._peekT-=e,this._peekT<=0&&this._open()),this._t<.1)return;this._t=0;let g=n.wearState(),_=Math.max(g.tippet,g.leader),v=_>.45?`var(--warn)`:_>.2?`#e8c95a`:`var(--ok)`,y=this.compact;if(this._strip(n,a,t,d,f,p,l,g,_,v),r){let e={x:0,y:0,z:0};a.meanVel(r.x,r.z,e);let t=a.depth(r.x,r.z);this.el.aim.textContent=(t>.02?K(`${wE(r.dist)} m · 水深 ${TE(t)} m · 流速 ${TE(Math.hypot(e.x,e.z))} m/s`,`${wE(r.dist)} m · depth ${TE(t)} m · current ${TE(Math.hypot(e.x,e.z))} m/s`):K(`${wE(r.dist)} m · 岸上`,`${wE(r.dist)} m · on the bank`))+(r.edge?K(` · 最远`,` · max`):``)}else this.el.aim.textContent=``;let b=t.theta*180/Math.PI,x=``;if(n.flyState===`air`){let e=t.heading,r=n.endState(-Math.sin(e),-Math.cos(e)),i=Math.round(q(r.straight,0,1)*100);x=r.along<0?`<br>${K(`线在身后 · 展开`,`Line behind · unrolled`)} <b style="color:${i>84?`var(--ok)`:`inherit`}">${i}%</b>${i>84?K(` → 前抛！`,` → forward now!`):``}`:`<br>${K(`线在身前 · 展开`,`Line in front · unrolled`)} ${i}%`}c&&(x+=`<br><b style="color:var(--accent)">${c}</b>`),this.el.rodAngle.innerHTML=`${K(`竿角`,`Rod`)} ${b.toFixed(0)}° ${b<-5?K(`(后)`,`(back)`):b>60?K(`(放低)`,`(low)`):``} · ${K(`负载`,`load`)} ${TE(n.rodLoad)} N${x}`;let S=!!u;S!==this._fighting&&(this._fighting=S,this.el.driftLabel.textContent=S?K(`搏鱼 Fight`,`Fight`):a.still?K(`静水 Still water`,`Still water`):K(`漂流 Drift`,`Drift`),this.el.dragMeter.style.display=S?`none`:``,document.getElementById(`profilebox`).style.display=S?`none`:``);let C=e=>{e=uw(e),this.el.driftState.textContent!==e&&(this.el.driftState.textContent=e)},w=e=>{e=uw(e),this._detail!==e&&(this._detail=e,this.el.driftDetail.innerHTML=e)};if(u){let e=u.fish;if(!u.hooked){C(K(`咬口！快扬竿 X`,`Take! Strike (X)`)),w(y?K(`线要够紧才刺得住`,`The line must be tight to set the hook`):K(`鱼正含着毛钩——线要够紧才刺得住`,`The fish has the fly in its mouth — the line must be tight to set the hook`));return}let t=Math.min(1,u.T/u.Tbreak),r=e.stamina,i=Math.max(0,e.hookHold),a=t>.75?`var(--warn)`:t>.45?`#e8c95a`:`var(--ok)`,o=u.net&&u.net.over,s=(u.highStick?K(`竿太高太后了！够不着就后退一步，别再抬竿`,`Rod too high and too far back! Step back instead of lifting more`):{reel:u.how===`reel`?K(`抄鱼 · 摇轮收线到前导线接头靠近竿梢`,`Netting · reel until the leader knot nears the tip-top`):K(`抄鱼 · 手收线到前导线接头靠近竿梢（线落进余线）`,`Netting · strip until the leader knot nears the tip-top`),net:K(`抄鱼 · 取网，放进鱼要过来的路上`,`Netting · net out, in the path the fish will come`),lift:K(`抄鱼 · 抬网！`,`Netting · lift!`),run:K(`抄鱼 · 鱼在窜，网不动，竿放低，等它停下`,`Netting · it is running: keep the net still, rod low, wait`),lead:o&&o.frac>0?K(`抄鱼 · 鱼头进网口了，再带一点`,`Netting · head over the net — a little more`):K(`抄鱼 · 网放稳不动，带竿牵鱼头`,`Netting · net still, lead its head with the rod`)}[u.land]||null)||{run:K(`冲刺！让它跑（卸力会出线）`,`Run! Let it go (the drag gives line)`),shake:K(`甩头 — 保持张力`,`Head shakes — keep the tension`),sulk:K(`沉底赖着 — 侧压竿遛它`,`Sulking deep — side strain`),jump:K(`要跳了！`,`It is going to jump!`),air:K(`洗腮！别松线也别硬拽`,`Jump! No slack, no hard pull`),tired:K(`侧翻浮上来了 — 没劲了，可以抄（N）`,`On its side — beaten: net it (N)`)}[e.state]||``;C(`${K(`搏鱼中`,`Fighting`)} · ${u.name}`);let c=u.tangle?`<b style="color:var(--warn)">${K(`余线缠住了！线卡死`,`Slack tangled! The line is locked`)}</b>`:u.handStrip?`<b style="color:var(--warn)">${K(`手收线：攥着线比卸力紧得多，鱼冲要松手`,`Hand-stripping: your grip is far tighter than the drag — let go when it runs`)}</b> · ${K(`余线`,`slack`)} ${wE(u.slack)} m`:u.onReel?`<b>${K(`在轮上`,`On the reel`)}</b>`:`${K(`余线`,`slack`)} ${wE(u.slack)} m · ${K(`手指压线`,`line under the finger`)}${u.slack>4?K(`（<b style="color:#e8c95a">余线多，鱼冲时易缠</b>）`,` (<b style="color:#e8c95a">lots of slack: it can tangle on a run</b>)`):``}`;w(`${K(`子线张力`,`Tippet tension`)} ${u.T.toFixed(1)} / ${u.Tbreak} N${_>=.03?` <b style="color:${v}">${K(`（磨损 −${Math.round(_*100)}%）`,`(worn −${Math.round(_*100)}%)`)}</b>`:``}${n.rub.rate>.012?` <b style="color:var(--warn)">${K(`线在蹭石头！`,`Line rubbing on rock!`)}</b>`:``}<div class="bar"><i style="width:${t*100}%;background:${a}"></i><span class="mark" style="left:${u.drag/u.Tbreak*100}%"></span></div>${K(`鱼的体力`,`Fish stamina`)}<div class="bar"><i style="width:${r*100}%;background:#7fb7e8"></i></div>${K(`钩子`,`Hook hold`)} ${i>.6?K(`牢`,`firm`):i>.3?K(`有点松`,`loosening`):K(`快脱了！`,`about to pull out!`)}<div class="bar"><i style="width:${i*100}%;background:${i>.3?`#9ee493`:`var(--warn)`}"></i></div><b>${s}</b><br>${c} · ${K(`卸力`,`drag`)} ${u.drag.toFixed(1)} N${K(`（−/=）`,` (−/=)`)} · ${K(`距离`,`distance`)} ${u.dist.toFixed(1)} m${y?``:` · ${K(`出线`,`line out`)} ${n.lineOut.toFixed(1)} m`}`)}else if(n.snag){let e=n.snag,t=n.breakStrength(),r=Math.min(1,e.T/t);C(e.t<1.2?K(`浮标停住了……`,`The indicator stopped…`):K(`挂底了`,`Snagged on the bottom`)),w(`${K(`子线张力`,`Tippet tension`)} ${e.T.toFixed(1)} / ${t.toFixed(1)} N<div class="bar"><i style="width:${r*100}%;background:${r>.75?`var(--warn)`:r>.45?`#e8c95a`:`var(--ok)`}"></i></div>`+(y?K(`从下游方向拉；拉不动收线拉断`,`Pull from downstream; if it will not come, pull until it breaks`):K(`从挂住的下游一侧拉（往下游走几步）、或放线让水把线带过去再拉，常常能脱开<br>逆着来的方向硬拽多半拉不脱——收线 E 拉断，丢一只毛钩`,`Pull from downstream of the snag (walk a few steps down), or feed line so the current carries it below — it often pops free<br>Hauling back the way it came rarely works — strip in (E) to break it off and lose the fly`)))}else if(n.flyLost)C(K(`线上没有毛钩`,`No fly on the line`)),w(K(`正在重新绑……（饵盒 I）`,`Tying on a new one… (fly box: I)`));else if(!m.active)C(n.flyState===`air`?K(`线在空中`,`Line in the air`):`—`),w(``);else if(a.still){let e=m.rel*100,t=n.slack(),r=t>3.5?` <b style="color:var(--warn)">${K(`线太松，收一点`,`too much slack: take some in`)}</b>`:``,i=n.rig===`nymph`,a=i&&n.gear.nymphFly.streamer;C(m.level<0?K(`落水…`,`Landing…`):i?a?e<8?K(`停着（飘带要拉起来）`,`Stopped (strip a streamer)`):e<80?K(`一伸一缩地游 ✓`,`Swimming in pulses ✓`):K(`拉得太快`,`Too fast`):e<3?K(`悬着不动`,`Hanging still`):e<20?K(`慢慢游 ✓`,`Creeping ✓`):e<40?K(`有点快`,`A bit fast`):K(`太快了`,`Too fast`):e<5?K(`静静停着 ✓`,`Sitting still ✓`):e<12?K(`轻轻挪动（逗鱼）`,`Twitching (teasing)`):K(`在水面上拖着走！`,`Skating across the surface!`));let o=i?K(` · 毛钩深 ${TE(m.nymphDepth)} m · 离底 ${TE(m.nymphAbove)} m`,` · fly ${TE(m.nymphDepth)} m deep · ${TE(m.nymphAbove)} m off the bottom`):``;w(y?`${K(`毛钩速度`,`Fly speed`)} ${wE(e)} cm/s${o}${r?`<br>`+r:``}`:K(`毛钩在水里的速度 ${wE(e)} cm/s${o}<br>在水里 ${wE(m.time)} s · 线的松弛 ${wE(t)} m${r}<br><span class="k">静水：鱼游过来找毛钩。${i?a?`连着点 E，一把一把拉`:`隔一会儿轻点一下 E，慢慢收`:`放着别动，偶尔轻点 E 挪一下`}</span>`,`Fly speed through the water ${wE(e)} cm/s${o}<br>In the water ${wE(m.time)} s · slack ${wE(t)} m${r}<br><span class="k">Still water: the fish cruise to the fly. ${i?a?`Tap E again and again: pull by pull (E)`:`A gentle tap now and then, slowly (E)`:`Leave it still, an occasional tiny twitch (E)`}</span>`))}else if(n.rig===`dry`){C(m.level<0?K(`落水…`,`Landing…`):m.level===0?K(`自然漂流 ✓`,`Dead drift ✓`):m.level===1?K(`微拖拽`,`Micro-drag`):K(`拖拽！`,`Drag!`));let e=n.slack(),t=e>3.5?` <b style="color:var(--warn)">${K(`太松：刺不住鱼，收一点线 E`,`too slack to set the hook: strip some in (E)`)}</b>`:``;w(y?`${K(`相对水流`,`vs current`)} ${wE(m.rel*100)} cm/s · ${K(`自然漂流`,`dead drift`)} ${wE(m.dead)} s${t?`<br>${K(`线`,`Line`)}`+t:``}`:`${K(`相对水流`,`Speed against the current`)} ${wE(m.rel*100)} cm/s<br>${K(`漂流`,`Drift`)} ${wE(m.time)} s · ${K(`自然漂流`,`dead drift`)} ${wE(m.dead)} s<br>${K(`线的松弛`,`Slack`)} ${wE(e)} m${t}`)}else{C(m.nymphAbove<.25?K(`若虫贴底 ✓`,`Nymph near the bottom ✓`):m.nymphDepth<.3?K(`若虫太浅`,`Nymph too shallow`):K(`若虫下沉中`,`Nymph sinking`));let e=n.slack(),t=e>3.5?` <b style="color:var(--warn)">${K(`太松`,`too slack`)}</b>`:``,r=K(`若虫深 ${TE(m.nymphDepth)} m · 离底 ${TE(m.nymphAbove)} m`,`Nymph ${TE(m.nymphDepth)} m deep · ${TE(m.nymphAbove)} m off the bottom`);w(y?`${r}${t?`<br>${K(`线`,`Line`)}`+t:``}`:`${r}<br>${K(`若虫相对水柱流速`,`Nymph vs the water around it`)} ${wE(m.nymphRel*100)} cm/s · ${K(`浮标`,`indicator`)} ${wE(m.indRel*100)} cm/s<br>${K(`漂流`,`Drift`)} ${wE(m.time)} s · ${K(`线的松弛`,`slack`)} ${wE(e)} m${t}`)}}},eD=.2,tD=class{constructor(){this.ctx=null}start(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,n=t.sampleRate,r=n*3,i=t.createBuffer(1,r,n),a=i.getChannelData(0),o=0;for(let e=0;e<r;e++){let t=Math.random()*2-1;o=(o+.02*t)/1.02,a[e]=o*3.5+t*.12}let s=t.createBuffer(1,r,n),c=s.getChannelData(0);for(let e=0;e<r;e++)c[e]=Math.random()*2-1;this.white=s;let l=e=>{let n=t.createBufferSource();return n.buffer=e,n.loop=!0,n.start(),n};this.master=t.createGain(),this.master.gain.value=.8,this.master.connect(t.destination);let u=l(i),d=t.createBiquadFilter();d.type=`lowpass`,d.frequency.value=700,this.riverGain=t.createGain(),this.riverGain.gain.value=.22,u.connect(d).connect(this.riverGain).connect(this.master);let f=l(s),p=t.createBiquadFilter();p.type=`bandpass`,p.frequency.value=2400,p.Q.value=.6,this.riffleGain=t.createGain(),this.riffleGain.gain.value=.02,f.connect(p).connect(this.riffleGain).connect(this.master);let m=l(s),h=t.createBiquadFilter();h.type=`bandpass`,h.frequency.value=900,h.Q.value=1.4,this.jump=null,fetch(`./sounds/jump-splash.mp3`).then(e=>{if(!e.ok)throw Error(e.status);return e.arrayBuffer()}).then(e=>t.decodeAudioData(e)).then(e=>{this.jump=e}).catch(e=>console.info(`jump-splash.mp3 not available, using the synthetic splash:`,e.message)),this.swishFilter=h,this.swishGain=t.createGain(),this.swishGain.gain.value=0,m.connect(h).connect(this.swishGain).connect(this.master);let g=l(s),_=t.createBiquadFilter();_.type=`bandpass`,_.frequency.value=3200,_.Q.value=2.2,this.zipFilter=_,this.zipGain=t.createGain(),this.zipGain.gain.value=0,g.connect(_).connect(this.zipGain).connect(this.master)}shoot(e){if(!this.ctx)return;let t=this.ctx.currentTime,n=Math.min(.16,Math.max(0,e-1.5)/18*.16);this.zipGain.gain.setTargetAtTime(n,t,n>this._zg?.01:.06),this._zg=n,this.zipFilter.frequency.setTargetAtTime(2200+e*90,t,.03)}update(e,t,n){if(!this.ctx)return;let r=this.ctx.currentTime,i=Math.min(.5,(Math.max(0,e-3)/20)**2*.6+(Math.max(0,t-6)/30)**2*.25);this.swishGain.gain.setTargetAtTime(i,r,.03),this.swishFilter.frequency.setTargetAtTime(500+e*45,r,.05),this.riffleGain.gain.setTargetAtTime(.015+.05*n,r,.5)}plop(e=1){if(!this.ctx)return;let t=this.ctx,n=t.currentTime,r=t.createBufferSource();r.buffer=this.white;let i=t.createBiquadFilter();i.type=`bandpass`,i.frequency.value=650+Math.random()*400,i.Q.value=2.5;let a=t.createGain(),o=Math.min(.35,.05+e*.12);a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(o,n+.008),a.gain.exponentialRampToValueAtTime(5e-4,n+.18),r.connect(i).connect(a).connect(this.master),r.start(n,Math.random()*2,.25)}jumpSplash(e){if(!this.ctx)return;if(!this.jump){this.splash(e===`in`?1.3:1);return}let t=this.ctx,n=t.currentTime,r=t.createBufferSource(),i=t.createGain(),a=e===`in`;r.buffer=this.jump,r.playbackRate.value=(a?.92:1.06)*(.97+Math.random()*.06);let o=a?3.2:1.6;i.gain.setValueAtTime(a?1:.8,n),i.gain.setValueAtTime(a?1:.8,n+o*.55),i.gain.linearRampToValueAtTime(0,n+o),r.connect(i).connect(this.master),r.start(n,eD),r.stop(n+o+.05)}bite(e=1){if(!this.ctx)return;let t=this.ctx,n=t.currentTime,r=t.createOscillator(),i=t.createGain(),a=Math.min(.6,.16+.22*e);r.type=`sine`,r.frequency.setValueAtTime(150,n),r.frequency.exponentialRampToValueAtTime(38,n+.32),i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(a,n+.008),i.gain.exponentialRampToValueAtTime(5e-4,n+.55),r.connect(i).connect(this.master),r.start(n),r.stop(n+.6)}splash(e=1){if(!this.ctx)return;let t=this.ctx,n=t.currentTime,r=t.createBufferSource();r.buffer=this.white;let i=t.createBiquadFilter();i.type=`lowpass`,i.frequency.value=1800+Math.random()*600;let a=t.createGain(),o=Math.min(.5,.18+e*.2);a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(o,n+.015),a.gain.exponentialRampToValueAtTime(5e-4,n+.5),r.connect(i).connect(a).connect(this.master),r.start(n,Math.random()*2,.6)}reel(e,t){if(this.ctx)for(this._rp=(this._rp||0)+e*Math.min(60,t*22);this._rp>=1;){--this._rp;let e=this.ctx,t=e.currentTime,n=e.createBufferSource();n.buffer=this.white;let r=e.createBiquadFilter();r.type=`highpass`,r.frequency.value=2500;let i=e.createGain();i.gain.setValueAtTime(.12,t),i.gain.exponentialRampToValueAtTime(5e-4,t+.02),n.connect(r).connect(i).connect(this.master),n.start(t,Math.random()*2,.03)}}setPaused(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}},nD=location.protocol===`file:`||/(^localhost$|^127\.|^10\.|^172\.(1[6-9]|2\d|3[01])\.|^192\.168\.|^0\.0\.0\.0$|^\[?::1\]?$)/.test(location.hostname),rD=new Set;function iD(e,t){try{let t=window.goatcounter;if(t&&typeof t.count==`function`){t.count({path:e,event:!0});return}}catch{return}t>0&&setTimeout(()=>iD(e,t-1),3e3)}function aD(e,{once:t=!1}={}){if(!nD){if(t){if(rD.has(e))return;rD.add(e)}iD(`event-`+e,5)}}var oD=`
  <h2>Controls</h2>
  <div class="cols">
    <div>
      <h3>Casting</h3>
      <p><b>Hold the left button + move the mouse up/down</b> to work the rod yourself: pull back = back cast, push forward = forward cast. Accelerate to a crisp stop, wait for the line to unroll behind you, then come forward.</p>
      <p><b>F</b> Assisted cast to the crosshair (real physics — only the arm is driven for you; steadiest at 8–18 m). The line hand first pulls enough line off the reel to lie at your feet; on the last stroke it lets go and the line shoots out through the guides.</p>
      <p><b>Hold F</b> to keep false casting (the line unrolls in the air without touching the water; steer with the mouse); <b>release F</b> and the next forward cast delivers.</p>
      <p><b>G</b> Roll cast</p>
      <p><b>Space (hold)</b> Let go of the slack in your line hand → shoot line: release after the forward stop and the line is pulled out from your feet</p>
      <p><b>Shift (hold)</b> Haul (a fast pull on the line for more line speed)</p>
      <p><b>Wheel</b> Raise / lower the rod tip</p>
      <p><b>I</b> Fly box: change flies (dries, wets, nymphs, streamers) · <b>L</b> Rig: leader, tippet, indicator, split shot</p>
      <p><b>K</b> Gear: rod length, rod weight, action, line weight (the casting adapts)</p>
      <p><b>O (hold)</b> Gear details in the top-left corner: fly, rig, rig strength, wading depth (the ring round the fly = rig durability; yellow or red means the tippet is worn)</p>
      <h3>Fish</h3>
      <p><b>X</b> Strike (the moment a fish takes the fly or the indicator twitches; with too much slack the hook won't set)</p>
      <p>Two ways to bring line in during a fight: <b>Shift (hold)</b> hand-stripping — pull by pull, the line falls on the water as slack; when the fish runs the slack slips out under your rod-hand finger first. <b>E (hold)</b> reel — the slack is wound up first; then the fish is "on the reel" and runs go against the drag. Lots of loose slack can tangle on a run.</p>
      <p><b>Z (hold)</b> Bow the rod: tip low, the fish jumps less · <b>− / =</b> drag setting</p>
      <p><b>N</b> Net it (automatic): once the fish is within 6 m, press N. The angler keeps bringing line in your way (stripping or reeling) until the leader knot nears the tip-top, takes the net off the back, sets it low in the fish's path, leads its head in with the rod back and up, lifts when it is all in, and unhooks it in the water. A fish with strength left may bolt at the net — then the net goes back; play it longer (until it rolls on its side). N again cancels.</p>
      <p>Rod low and pulling to the side (<b>Z</b> + turn) is side strain: it turns the fish's head and tires it faster.</p>
    </div>
    <div>
      <h3>Drift & line control</h3>
      <p><b>R / T</b> Mend upstream / downstream</p>
      <p><b>E (hold)</b> Strip line in</p>
      <p><b>Q (hold)</b> Pull line off the reel into your hand</p>
      <p><b>Tab (hold)</b> Reel: the slack in hand first, then the line on the water</p>
      <p><b>1 / 2</b> Dry fly / indicator nymph</p>
      <p><b>[ / ]</b> Indicator-to-fly distance −/+</p>
      <h3>Other</h3>
      <p><b>C</b> First / third person (third person shows the angler and the loops)</p>
      <p><b>Mouse</b> look around · <b>right button</b> zoom · <b>WASD</b> wade</p>
      <p><b>V</b> Water-reading layer (contours + current) · <b>B</b> wind · <b>P</b> pause · <b>H</b> help</p>
    </div>
  </div>
  <p class="tip">Reading water: look for the <i>seams</i> where fast meets slow, the <i>soft pockets</i> behind rocks, and foam lines — the dry fly should drift exactly like the foam. When the fly drags, try an upstream mend.</p>
  <button id="help-close">Continue</button>`,sD={KeyC:`View`,Map:`Map`,KeyI:`Flies`,KeyK:`Gear`,Menu:`Pause`,KeyR:`Mend up`,KeyT:`Mend down`,KeyE:`Strip`,Space:`Shoot`,KeyX:`Strike`,KeyF:`Cast`,ShiftLeft:`Strip in`,KeyZ:`Bow`,KeyN:`Net`},cD=`flyfishing.learned`,lD=(e,t,n=e,r=t)=>sw?K(n,r):K(e,t),uD=[{id:`strike`,when:e=>e.take,text:()=>lD(`鱼咬了！马上按 <b>X</b> 扬竿——线要绷紧才刺得住`,`A take! Strike now with <b>X</b> — the line must be tight to set the hook`,`鱼咬了！马上点<b>扬竿</b>`,`A take! Tap <b>Strike</b> now`)},{id:`net`,when:e=>e.hooked&&e.tired&&!e.netting,text:()=>lD(`鱼侧翻、没劲了：按 <b>N</b> 抄鱼，人会把它牵进网里`,`It is on its side, beaten: press <b>N</b> and the angler leads it into the net`,`鱼侧翻没劲了：点<b>抄鱼</b>`,`It is beaten: tap <b>Net</b>`)},{id:`fight`,when:e=>e.hooked&&!e.tired,text:()=>lD(`上鱼了！鱼冲时让它跑（卸力出线），张力条发红就按 <b>−</b> 松卸力；它停下就<b>按住 E</b> 摇轮收线；跳出水时<b>按住 Z</b> 压竿`,`Fish on! When it runs, let it go (the drag gives line); if the tension bar goes red, ease the drag (<b>−</b>). When it stops, <b>hold E</b> to reel. When it jumps, <b>hold Z</b> to bow`,`上鱼了！鱼冲时让它跑，张力条发红点 <b>−</b>；它停下<b>按住摇轮</b>收线；跳出水<b>按住压竿</b>`,`Fish on! Let it run; if the tension bar goes red tap <b>−</b>. When it stops, <b>hold Reel</b>; when it jumps, <b>hold Bow</b>`)},{id:`mend`,when:e=>!e.still&&e.drag&&e.casts>=1,text:()=>lD(`毛钩被线拖着走——这叫<b>拖拽</b>，鱼不吃。按 <b>R</b> 把线往上游甩（修线），毛钩就又自然漂了；水往另一边拖时用 <b>T</b>`,`The line is pulling the fly along — <b>drag</b>, and fish refuse it. Press <b>R</b> to flip the line upstream (a mend) and the fly drifts free again; <b>T</b> mends the other way`,`毛钩被线拖着走（<b>拖拽</b>），鱼不吃：点<b>上游修线</b>把线甩回上游`,`The line is dragging the fly and fish refuse it: tap <b>Mend up</b>`)},{id:`retrieve`,when:e=>e.still&&e.drifting&&e.driftT>5&&e.casts>=1,text:()=>lD(`静水里毛钩不会自己动：<b>点一下 E</b> 收一小段线，让它像小虫一样挪一下；飘带就连着拉`,`In still water the fly will not move by itself: <b>tap E</b> to strip a little so it creeps like a bug; strip a streamer steadily`,`静水里毛钩不会自己动：<b>点一下收线</b>让它挪一下`,`Still water: <b>tap Strip</b> to make the fly creep`)},{id:`cast`,when:e=>e.onWater&&e.idle&&e.t>4||e.casting,mark:!0,text:()=>lD(`准星对准水面按 <b>F</b> 抛投。黄圈那里有鱼：落在它上游一点，让毛钩漂过去`,`Aim at the water and press <b>F</b> to cast. There is a fish at the yellow ring: land the fly a little upstream of it and let it drift down`,`把准星对准水面，点<b>抛投</b>。黄圈那里有鱼：落在它上游一点`,`Aim at the water and tap <b>Cast</b>. A fish is at the yellow ring: land just upstream of it`)},{id:`tongariro`,when:e=>e.venue===`tongariro`&&e.casts>=1&&e.dry&&e.idle,text:()=>lD(`这条河的鳟鱼贴在深槽底，干毛钩够不着：按 <b>2</b> 换若虫，<b>L</b> 里挂浮标、夹咬铅，把它送到底`,`The trout here lie on the bottom of deep slots, out of reach of a dry fly: press <b>2</b> for a nymph and add an indicator and split shot in the rig (<b>L</b>) to get it down`,`这条河的鱼贴底：点<b>干毛钩</b>按钮换若虫，在<b>饵盒 → 线组</b>里挂浮标、夹咬铅`,`Fish here lie deep: switch to a nymph and add indicator and split shot in <b>Flies → Rig</b>`)},{id:`shoot`,when:e=>e.casts>=2&&e.idle&&e.aimFar,text:()=>lD(`抛远一点：<b>按住 F</b> 在空中连续假抛（线不落水，可以边抛边换方向），左手会先从轮上拉线堆在脚边；<b>松开</b>后最后一竿停住，线从脚边射出去`,`Casting further: <b>hold F</b> to keep false casting (the line stays in the air; you can change direction as you go) while the line hand pulls line off the reel onto the water at your feet; <b>let go</b> and on the last stop that line shoots out`,`抛远一点：<b>按住抛投</b>连续假抛，左手从轮上拉线堆在脚边；<b>松开</b>时线从脚边射出去`,`Casting further: <b>hold Cast</b> to false cast while line is pulled off the reel; <b>let go</b> and it shoots out`)},{id:`gear`,when:e=>e.landed>=1&&e.idle,info:14,text:()=>lD(`<b>I</b> 饵盒换毛钩 · <b>L</b> 线组（前导线、子线、浮标、咬铅）· <b>K</b> 换竿和线 · <b>C</b> 第三人称看线环 · <b>H</b> 全部操作`,`<b>I</b> fly box · <b>L</b> rig (leader, tippet, indicator, split shot) · <b>K</b> rod and line · <b>C</b> third person to watch the loops · <b>H</b> all controls`,`<b>饵盒</b>里换毛钩、调线组，<b>装备</b>换竿和线，<b>视角</b>切到第三人称看线环`,`<b>Flies</b>: flies and rig · <b>Gear</b>: rod and line · <b>View</b>: watch the loops`)},{id:`look`,when:e=>e.t>1.5,info:9,text:()=>lD(`移动鼠标环顾四周，<b>WASD</b> 涉水走动`,`Move the mouse to look around; <b>WASD</b> to wade`,`右半边拖动看方向，左半边拖动涉水`,`Drag on the right to look, on the left to wade`)}],dD=class{constructor(e,{fishy:t}){this.el=e,this.fishy=t,this.cur=null,this.t=0,this.gap=0,this.off=0,this.note=null,this.stat={casts:0,landed:0,look:0};let n=[];try{new URLSearchParams(location.search).get(`newbie`)===`1`&&localStorage.removeItem(cD),n=JSON.parse(localStorage.getItem(cD)||`[]`)}catch{}this.known=new Set(Array.isArray(n)?n:[]),e.addEventListener(`click`,e=>{e.target.closest(`[data-a=x]`)&&this.dismiss()})}learned(e){return this.known.has(e)}learn(e){if(!this.known.has(e)){this.known.add(e);try{localStorage.setItem(cD,JSON.stringify([...this.known]))}catch{}this.cur&&this.cur.id===e&&(this._show(this.cur,!0),this.off=1.3),e===`strike`&&this.fishy(!1)}}get firstFish(){return!this.known.has(`strike`)}get wantMark(){return!!this.started&&this.firstFish}begin(){this.started||(this.started=!0,this.firstFish&&this.fishy(!0))}dismiss(){this.cur&&this.off<=0?this.learn(this.cur.id):this.note&&(this.note.t=0)}get showing(){return!!(this.cur||this.note)}_show(e,t=!1){this.el.innerHTML=`<span class="g-i">${t?`✓`:`💡`}</span><p>${typeof e==`string`?e:e.text()}</p>${sw&&!t?`<button class="g-x" data-a="x" aria-label="OK">×</button>`:``}`,this.el.classList.toggle(`done`,t),this.el.classList.remove(`hidden`),document.body.classList.add(`guide-on`)}_hide(){this.el.classList.add(`hidden`),this.el.classList.remove(`note`),document.body.classList.remove(`guide-on`)}update(e,t){if(!this.started)return;if(this.t+=e,t.t=this.t,t.casts=this.stat.casts,t.landed=this.stat.landed,this.known.has(`look`)||(this.y0!==void 0&&(this.stat.look+=Math.abs(t.yaw-this.y0)+Math.abs(t.pitch-this.p0)),this.y0=t.yaw,this.p0=t.pitch,this.w0||={x:t.x,z:t.z},(this.stat.look>1.4||Math.hypot(t.x-this.w0.x,t.z-this.w0.z)>1.5)&&this.learn(`look`)),this.off>0){this.off-=e,this.off<=0&&(this.cur=null,this._hide(),this.gap=1.2);return}if(this.note){if(this.note.t-=e,this.note.t<=0)this.note=null,this._hide(),this.gap=.8;else return}let n=uD.find(e=>!this.known.has(e.id)&&e.when(t))||null;if(this.cur){if(this.shown+=e,this.cur.info&&this.shown>this.cur.info){this.learn(this.cur.id);return}this.stale=this.cur.when(t)?0:this.stale+e;let r=n&&n!==this.cur&&uD.indexOf(n)<uD.indexOf(this.cur);(r||this.stale>.8)&&(this.cur=null,this._hide(),this.gap=r?0:.8)}else(this.gap-=e)>0||!n||(this.cur=n,this.shown=0,this.stale=0,this._show(n))}event(e,t={}){e===`cast`?(this.stat.casts++,this.learn(`cast`),this.learn(`look`),t.held&&this.learn(`shoot`)):e===`mend`?this.learn(`mend`):e===`strip`?this.learn(`retrieve`):e===`hooked`?this.learn(`strike`):e===`tired`?this.learn(`fight`):e===`landed`?(this.stat.landed++,this.learn(`fight`),this.learn(`net`)):e===`box`?this.learn(`gear`):e===`nymph`?this.learn(`tongariro`):(e===`early`||e===`spit`)&&this.started&&this.firstFish?this._say(e===`early`?K(`刺早了：等毛钩真的被吞下去（浮标沉下去）再扬竿`,`Too early: wait until the fly is really gone (the indicator goes under)`):K(`扬竿慢了，鱼把毛钩吐了。一有动静就刺！`,`Too late — it spat the fly. Strike at the first sign!`)):e===`lost`&&this.started&&this.stat.landed===0&&this._say(t.why===`break`?K(`断线跑鱼了——真实钓鱼也常有。下次鱼冲时松一点（−），让竿子弯着缓冲`,`Broke off — it happens to everyone. Next time ease the drag (−) when it runs and let the rod bend`):K(`脱钩了——线别松，也别猛拽。再抛一竿！`,`The hook pulled out — keep the line tight but don't yank. Cast again!`))}_say(e){this.cur=null,this.off=0,this.note={t:5},this._show(e),this.el.classList.add(`note`)}};(function(){if(!E2)return;let e=e=>document.querySelector(e);e(`#hb-shoot`).textContent=`shooting`,e(`#drift-label`).textContent=`Drift`,e(`#panel-rod .label`).textContent=`Rod load`,e(`#maps .mapbox .label`).textContent=`Riverbed & current`,e(`#profile-label`).textContent=`Underwater profile`,e(`#hint`).innerHTML=`Press <b>H</b> for the controls`;for(let e of document.querySelectorAll(`#touch [data-key]`))sD[e.dataset.key]&&(e.textContent=sD[e.dataset.key]);let t=e(`#touch .drag span`);t&&(t.textContent=`Drag`),e(`#help .card`).innerHTML=oD,e(`#start h1`).textContent=t4.en,e(`#start-btn`).textContent=`Start`;let n=document.querySelectorAll(`#start .small`);n[0]&&(n[0].textContent=`F assisted cast · hold the left button to cast with the mouse · H all controls · Esc frees the mouse`),n[1]&&(n[1].textContent=`Drag on the right to look · drag on the left to wade · tap Cast · tap Strike on a take`),document.querySelector(`meta[name="apple-mobile-web-app-title"]`)?.setAttribute(`content`,t4.en)})();var fD=1/120,pD=[{name:K(`无风`,`calm`),v:0},{name:K(`微风 1.2 m/s`,`light 1.2 m/s`),v:1.2},{name:K(`中风 3 m/s`,`moderate 3 m/s`),v:3}],mD=T4[function(){let e=new URLSearchParams(location.search).get(`venue`);if(e&&T4[e])return e;try{let e=localStorage.getItem(E4);if(e&&T4[e])return e}catch{}return`stream`}()],X=mD.make();document.body.classList.toggle(`still`,!!X.still);var{renderer:hD,composer:gD,scene:_D,camera:vD,sun:yD,sky:bD,skyCube:xD,size:SD,fit:CD,onFit:wD}=function(e){let t=new C2({antialias:!0,powerPreference:`high-performance`});t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.setSize(window.innerWidth,window.innerHeight),t.toneMapping=4,t.toneMappingExposure=.5,t.outputColorSpace=mt,t.shadowMap.enabled=!0,t.shadowMap.type=1,e.appendChild(t.domElement);let n=new Ti,r=new H(.62,.7,.74);n.fog=new wi(r,.0024);let i=new bh(70,window.innerWidth/window.innerHeight,.03,3e3);i.rotation.order=`YXZ`;let a=new x8;a.scale.setScalar(4e3);let o=a.material.uniforms;o.turbidity.value=3.2,o.rayleigh.value=1.1,o.mieCoefficient.value=.004,o.mieDirectionalG.value=.82,o.sunPosition.value.copy(sx).multiplyScalar(4e3),o.cloudCoverage&&(o.cloudCoverage.value=.38,o.cloudDensity.value=.45,o.cloudScale.value=28e-5),n.add(a);let s=new Ti,c=new x8;c.scale.setScalar(4e3),c.material.uniforms=hp.clone(a.material.uniforms),c.material.uniforms.sunPosition.value.copy(sx).multiplyScalar(4e3),s.add(c),n.environment=new h_(t).fromScene(s,0,.1,5e3).texture,n.environmentIntensity=.7;let u=new o_(256,{type:_,generateMipmaps:!0,minFilter:l}),d=new og(1,6e3,u);s.add(d),d.update(t,s);let f=new eg(0xfff1dc,3.6);f.position.copy(sx).multiplyScalar(120),f.castShadow=!0,f.shadow.mapSize.set(2048,2048);let p=f.shadow.camera;p.left=-45,p.right=45,p.top=45,p.bottom=-45,p.near=10,p.far=300,f.shadow.bias=-4e-4,f.shadow.normalBias=.04,n.add(f),n.add(f.target);let m=new ch(0xbfd8ef,4867634,.7);n.add(m);let h=new rx(t,new pr(window.innerWidth,window.innerHeight,{type:_,samples:4}));h.addPass(new ix(n,i)),h.addPass(new ox);let g={w:0,h:0},v=[],y=new z,b=()=>{let n=e.clientWidth||window.innerWidth,r=e.clientHeight||window.innerHeight;if(t.getSize(y),n===g.w&&r===g.h&&y.x===n&&y.y===r)return!1;g.w=n,g.h=r,i.aspect=n/r,i.updateProjectionMatrix(),t.setSize(n,r),h.setSize(n,r);for(let e of v)e(n,r);return!0};return b(),window.addEventListener(`resize`,b),window.addEventListener(`orientationchange`,()=>{b(),setTimeout(b,350)}),window.visualViewport?.addEventListener(`resize`,b),{renderer:t,composer:h,scene:n,camera:i,sun:f,sky:a,skyCube:u.texture,fogColor:r,size:g,fit:b,onFit:v}}(document.getElementById(`app`)),TD={uTime:{value:0}};X.still&&(_D.fog.density=.002),_D.add(X.still?function(e,t){let n=new gi,r=o5(new bp({vertexColors:!0,map:s5(),roughness:.95,metalness:0}),t);{let{nx:t,nz:i,cell:a,X0:o,Z0:s}=e,c=t*i,l=new Float32Array(c*3),u=new Float32Array(c*2),d=new Float32Array(c*3);for(let n=0;n<i;n++)for(let r=0;r<t;r++){let i=n*t+r,c=o+r*a,d=s+n*a;l[i*3]=c,l[i*3+1]=e.bed[i],l[i*3+2]=d,u[i*2]=c*.42,u[i*2+1]=d*.42}let f=new Uint32Array((t-1)*(i-1)*6),p=0;for(let e=0;e<i-1;e++)for(let n=0;n<t-1;n++){let r=e*t+n,i=r+1,a=r+t,o=a+1;f[p++]=r,f[p++]=a,f[p++]=i,f[p++]=i,f[p++]=a,f[p++]=o}let m=new yo;m.setAttribute(`position`,new io(l,3)),m.setAttribute(`uv`,new io(u,2)),m.setIndex(new io(f,1)),m.computeVertexNormals();let h=m.attributes.normal.array;for(let t=0;t<c;t++){let n=b5(S7(e,l[t*3],l[t*3+2],l[t*3+1],(1-h[t*3+1])*4));d.set(n,t*3)}m.setAttribute(`color`,new io(d,3));let g=new W(m,r);g.receiveShadow=!0,g.userData.bedGrid={nx:t,nz:i},n.add(g)}{let t=new ap(1400,1200,1400/6,200);t.rotateX(-Math.PI/2),t.translate(0,0,0);let i=t.attributes.position,a=t.attributes.uv,o=new Float32Array(i.count*3);for(let t=0;t<i.count;t++){let n=i.getX(t),r=i.getZ(t),o=x7(e,n,r);e.inside(n,r)&&n>e.X0+1&&n<e.X1-1&&r>e.Z0+1&&r<e.Z1-1&&(o-=1.2),i.setY(t,o),a.setXY(t,n*.42,r*.42)}t.computeVertexNormals();let s=t.attributes.normal.array;for(let t=0;t<i.count;t++){let n=b5(S7(e,i.getX(t),i.getZ(t),i.getY(t),(1-s[t*3+1])*3));o.set(n,t*3)}t.setAttribute(`color`,new io(o,3));let c=t.index.array,l=[],u=[];for(let t=0;t<c.length;t+=3){let n=c[t];(w7(e,i.getX(n),i.getZ(n),i.getY(n))?u:l).push(c[t],c[t+1],c[t+2])}t.setIndex([...l,...u]),t.clearGroups(),t.addGroup(0,l.length,0),t.addGroup(l.length,u.length,1);let d=new Float32Array(i.count*2);for(let e=0;e<i.count;e++)d[e*2]=i.getX(e)/55,d[e*2+1]=(Math.abs(i.getZ(e)+15)+i.getY(e))/70;t.setAttribute(`uv1`,new io(d,2));let f=new bp({vertexColors:!0,map:C7(),roughness:1,metalness:0});f.map.channel=1;let p=new W(t,[r,f]);p.receiveShadow=!0,p.userData.pipSkip=!0,n.add(p)}let i=e=>(e.userData.pipSkip=!0,e);return n.add(i(T7(e))),n.add(i(E7(e))),n.add(i(e9(e))),n.add(i(n7({seed:4.3,peak:440,low:.38,snowline:470,treeline:210}))),n}(X,TD):X.id===`tongariro`?function(e,t){return S5(e,t,{groundColor:p9,far:t9(46,64,38),trees:e=>_9(e),backdrop:v9,rock:[.72,.72,.74],slopeTree:`bush`,cobbles:[-150,160,-50,20]})}(X,TD):S5(X,TD));var ED=function(e,t,n,r){let i=e.waterBounds||{},a=i.XA??-260,o=i.XB??270,s=i.ZA??-60,c=i.ZB??50,l=i.C??.75,u=Math.round((o-a)/l)+1,d=Math.round((c-s)/l)+1,f=new ap(o-a,c-s,u-1,d-1);f.rotateX(-Math.PI/2),f.translate((a+o)/2,0,(s+c)/2);let p=f.attributes.position,m=new Float32Array(p.count),h=new Float32Array(p.count*2),g=new Float32Array(p.count),_={x:0,y:0,z:0};for(let t=0;t<p.count;t++){let n=p.getX(t),r=p.getZ(t),i=-e.groundHeight(n,r);m[t]=i,e.meanVel(n,r,_);let a=Math.log(Math.max(i,.03)/e.z0),o=i>0?a/Math.max(a-1,1.5):0;h[t*2]=_.x*o,h[t*2+1]=_.z*o,g[t]=e.turb?e.sample(e.turb,n,r):.03}f.setAttribute(`aDepth`,new io(m,1)),f.setAttribute(`aFlow`,new io(h,2)),f.setAttribute(`aTurb`,new io(g,1));let v=hp.merge([G.fog,{uTime:{value:0},uEnv:{value:null},uNoise:{value:null},uSunDir:{value:n.clone()},uSunColor:{value:new H(1,.93,.8)},uOverlay:{value:0},uWind:{value:new z(0,0)},uRefl:{value:null},uTexMat:{value:new V},uHasRefl:{value:0}}]);v.uEnv.value=t,v.uNoise.value=y9(),v.uTime=r.uTime;let y=new W(f,new vp({uniforms:v,vertexShader:b9,fragmentShader:x9,transparent:!0,depthWrite:!1,fog:!0,blending:5,blendSrc:201,blendDst:205}));return y.renderOrder=2,{mesh:y,uniforms:v}}(X,xD,sx,TD);_D.add(ED.mesh);var eO=X.still?function(e,t,n,r){let i=new gi,a=-260,o=b4.x-b4.half+.3,s=new W(new ap(o-a,56).rotateX(-Math.PI/2).translate((a+o)/2,x4.level,-12),new bp({color:2901058,roughness:.06,metalness:.15,envMap:t,envMapIntensity:.85,transparent:!0,opacity:.94}));s.renderOrder=2,i.add(s);let c=[];for(let t=0;t<=90;t++){let n=e.X1-4+t*4,r=e.outlet.z+3*Math.sin((n-48)*.06)+6*Math.sin((n-80)*.012);c.push(new B(n,Math.min(0,-.2-Math.max(0,n-80)*.035)+.08,r))}let l=[],u=[];for(let e=0;e<=90;e++){let t=c[e],n=1.1+.4*Math.sin(e*.7);if(l.push(t.x,t.y,t.z-n,t.x,t.y,t.z+n),e<90){let t=e*2;u.push(t,t+1,t+2,t+1,t+3,t+2)}}let d=new yo;d.setAttribute(`position`,new U(l,3)),d.setIndex(u),d.computeVertexNormals();let f=new bp({color:5205874,roughness:.15,metalness:.2,transparent:!0,opacity:.85});return i.add(new W(d,f)),{group:i,water:s}}(X,xD,sx,TD):null;eO&&_D.add(eO.group);var tO=new w9(X,X.still?140:X.id===`tongariro`?700:350);_D.add(tO.points);var nO=new T9(X);_D.add(nO.mesh);var rO=new S9(ED.uniforms,.5);rO.setSize(SD.w*hD.getPixelRatio(),SD.h*hD.getPixelRatio()),wD.push((e,t)=>rO.setSize(e*hD.getPixelRatio(),t*hD.getPixelRatio()));var Z=new i8(X);X.spawn&&(Z.x=X.spawn.x,Z.z=X.spawn.z,Z.camYaw=Z.bodyYaw=X.spawn.yaw),X.still&&(Z.theta=Z.thetaTarget=76*Math.PI/180);var Q=new h6(X),iO=new dC(document.getElementById(`gear`),e=>gO(e));Q.setGear(iO.gear),hO(iO.gear);var aO=new iC(_D,Q.rodLen);rO.hide.push(ED.mesh,tO.points,nO.mesh,aO.flyHalo,aO.indHalo,aO.nymphHalo,aO.rod.root,aO.slack.tube.mesh);var $=new EE(X),oO=new tD,sO=new b8(X,11);sO.autoNet=!1;var cO=new TT(_D,TD),lO=new SE(_D,TD),uO=new pT(_D,X,TD);uO.visible=!1;var dO=new W(new op(.8,1,48).rotateX(-Math.PI/2),new ws({color:0xffffff,transparent:!0,opacity:.85,depthWrite:!1}));dO.renderOrder=6,dO.visible=!1,_D.add(dO),rO.hide.push(dO);var fO=new W(new op(.75,1,48).rotateX(-Math.PI/2),new ws({color:0xffd23c,transparent:!0,opacity:.8,depthWrite:!1}));fO.renderOrder=6,fO.visible=!1,_D.add(fO),rO.hide.push(fO);var pO=[];rO.extraHide=()=>cO.underwater(pO);var mO=new cE({renderer:hD,scene:_D,river:X,el:document.getElementById(`pip`),hide:[ED.mesh,tO.points,nO.mesh,aO.flyHalo,aO.indHalo,aO.nymphHalo,dO,fO,bD,uO.root,aO.rod.root,lO.group,...eO?[eO.group]:[]],flies:[aO.dry,aO.nymph]});rO.hide.push(mO.set),mO.mode=iO.gear.pip,mO.compact=sw,setTimeout(()=>mO.warm(sO.fish[0]),2500);function hO(e){h8.take=e.take,h8.bite=e.bite}function gO(e){if(hO(e),mO.mode=e.pip,Q.fishOn){$.toast(K(`正在搏鱼，先把鱼遛上来再换装备`,`A fish is on — land it before changing gear`),`warn`);return}Z.script?.finish?.(Z,Q),Z.script=null,Q.setGear(e);let t=rO.hide.indexOf(aO.rod.root);aO.setRod(Q.rodLen),rO.hide[t]=aO.rod.root,sj=0}var _O=function(){try{return{rig:`dry`,ind:!0,...JSON.parse(localStorage.getItem(mw)||`{}`)}}catch{return{rig:`dry`,ind:!0}}}();Q.rigs=function(){let e={};try{e=JSON.parse(localStorage.getItem(hw)||`{}`)}catch{}return{dry:y3(`dry`,e.dry),nymph:y3(`nymph`,e.nymph)}}();try{localStorage.getItem(`flyfishing.rigs`)||(Q.rigs.nymph.ind.on=_O.ind!==!1)}catch{}Q.rig=_O.rig===`nymph`?`nymph`:`dry`;var vO=new yw,yO=(e=Q.rig)=>String(iO.gear[e]),bO=e=>i3[e]?o3(i3[e]):e;aO.setFlies(yO(`dry`),yO(`nymph`));var xO=0,SO=0;function CO(e){if(Q.fishOn||Q.snag)return $.toast(Q.fishOn?K(`鱼还在线上，遛完再换毛钩`,`A fish is still on — land it first`):K(`还挂着底，先弄下来（或拉断）再换`,`Still snagged — free it (or break it off) first`),`warn`),!1;let t=i3[e];if(!t)return!1;let n=t.cat===`dry`?`dry`:`nymph`;return n===Q.rig&&e===yO()&&!Q.flyLost?!0:vO.take(e)?(Q.flyLost||vO.put(yO()),iO.gear[n]=e,iO._apply(),Q.rig===n?Q.flyLost&&Q.setRig(n):Q.setRig(n),Q.newTie(!0),TO=0,aO.setFlies(yO(`dry`),yO(`nymph`)),function(e){try{localStorage.setItem(mw,JSON.stringify(e))}catch{}}({rig:Q.rig}),xO=0,$.toast(K(`绑上 ${t.name}${n===`nymph`?Q.useIndicator?` · 挂浮标`:` · 不装飘`:``}（盒里还剩 ${vO.count(e)} 只）`,`Tied on ${a3(t)}${n===`nymph`?Q.useIndicator?` · indicator`:` · no indicator`:``} (${vO.count(e)} left in the box)`)),!0):($.toast(K(`${bO(e)} 用完了——换一种`,`Out of ${bO(e)} — pick another`),`warn`),!1)}function wO(e,t){let n=t?`${t.toFixed(1)} N`:``;return K({close:`切线了！近距离线短没有缓冲，鱼一冲就断（卸力太紧 / 手捏着线 / 竿太高）`,abrade:`磨断了！线在石头上蹭毛了，${n} 就断了`,knot:`结节断了！绑钩的结没打好，${n} 就松脱了`,joint:`接结断了！子线和前导线的接结在 ${n} 先断了`,pull:`拉断了！张力超过了线组的极限 ${n}`}[e]||`切线了！子线断了`,{close:`Broke off! Short line, no stretch to cushion it: one lunge and it parted (drag too tight / line gripped / rod too high)`,abrade:`Frayed through! The line was chafed on rock and parted at ${n}`,knot:`The knot gave! The fly knot was not tied well and slipped at ${n}`,joint:`The tippet knot gave! The tippet-to-leader knot broke at ${n}`,pull:`Snapped! More tension than the rig holds: ${n}`}[e]||`Broke off! The tippet parted`)}var TO=0,EO=-9;function ek(){let e=Q.wearState(),t=Math.max(e.tippet,e.leader),n=t>.45?2:+(t>.2),r=e.tippet>=e.leader?K(`子线`,`Tippet`):K(`前导线`,`Leader`);n>TO&&(n===1?$.toast(K(`${r}蹭到石头，起毛了——强度只剩 ${e.strength.toFixed(1)} N（新线 ${e.base.toFixed(1)} N）`,`${r} chafed on rock — down to ${e.strength.toFixed(1)} N (new: ${e.base.toFixed(1)} N)`),`warn`):$.toast(K(`${r}磨得很厉害，只剩 ${e.strength.toFixed(1)} N！松点线、换个角度把鱼带离石头；收上来换新子线（L）`,`${r} badly frayed: only ${e.strength.toFixed(1)} N! Ease off, change the angle to lead the fish off the rock; then a new tippet (L)`),`warn`),lw(n===2?[40,40,40,40,80]:[30,40,30])),TO=n;let i=Q.rub;i.rate>.012&&(Q.fishOn||Q.snag)&&Q.time-EO>2.5&&(EO=Q.time,lw([12,25,12,25,12]),oO.plop?.(.15),$.toast(K(`线在石头上蹭！（每秒磨掉 ${(i.rate*100).toFixed(0)}%）松一点，或者换个角度`,`Line rubbing on rock! (${(i.rate*100).toFixed(0)}% a second) Ease off or change the angle`),`warn`))}function tk(){Q.flyLost=!0,xO=1.6,rk.sync()}function nk(){let e=yO();vO.take(e)?(Q.newTie(!0),Q.setRig(Q.rig),TO=0,$.toast(K(`重新绑了一只 ${bO(e)}（盒里还剩 ${vO.count(e)} 只，子线也换了新的）`,`Tied on another ${bO(e)} (${vO.count(e)} left, fresh tippet too)`))):($.toast(K(`${bO(e)} 用完了——打开饵盒换一只`,`Out of ${bO(e)} — pick another from the fly box`),`warn`),rk.open||rk.toggle(!0,`box`)),rk.sync()}var rk=new Sw(document.getElementById(`flybox`),()=>({rig:Q.rig,tied:{dry:yO(`dry`),nymph:yO(`nymph`)},rigs:Q.rigs,lost:Q.flyLost,busy:!!(Q.fishOn||Q.snag),wear:Q.wearState()}),vO,{choose(e){CO(e)},rig(e,t){Q.fishOn||Q.snag||(Q.setRigCfg(e,t),vw(Q.rigs),e===Q.rig&&(Z.script?.finish?.(Z,Q),Z.script=null))},restock(){$.toast(K(`补满了（测试，不收费）`,`Restocked (test, free)`),`good`),Q.flyLost&&(xO=0,nk())},fresh(e){Q.fishOn||Q.snag||(e===`leader`?(Q.newLeader(),Q.newTie(!0),$.toast(K(`换了新前导线和子线，重新绑了钩`,`New leader and tippet, fly re-tied`))):(Q.newTie(!0),$.toast(K(`剪掉磨毛的子线，换了一段新的，重新绑了钩`,`Cut off the frayed tippet, tied on fresh, fly re-tied`))),TO=0)}});rk.onToggle=e=>iO.onToggle(e),iO.onToggle=e=>{document.body.classList.toggle(`gear-open`,e),e?(ik=yk,yk=!0,document.exitPointerLock?.()):(yk=ik,Tk()),oO.setPaused(yk)};var ik=!1,ak=!1,ok={},sk=new dD(document.getElementById(`guide`),{fishy:function(e){e!==ak&&(ak=e,e?(Object.assign(ok,{range:h8.range,alert:h8.alert}),h8.bite=Math.max(h8.bite,3),h8.range*=1.4,h8.alert*=.3):(h8.bite=iO.gear.bite,h8.range=ok.range,h8.alert=ok.alert))}}),ck=0;function lk(){let e=Z.eye(),t=-Math.sin(Z.bodyYaw),n=-Math.cos(Z.bodyYaw),r=null,i=1e9;for(let a of sO.fish){if(a.hooked||/flee|hide|leave/.test(a.state))continue;let o=X.still?a.pos:a.lie,s=Math.hypot(o.x-e.x,o.z-e.z);if(s<7||s>16||X.depth(o.x,o.z)<.25)continue;let c=Math.abs(s-11)+(1-((o.x-e.x)*t+(o.z-e.z)*n)/s)*6;c<i&&(i=c,r=o)}if(!r)return null;let a={x:0,y:0,z:0};X.surfaceVel(r.x,r.z,Q.time,a);let o=Math.hypot(a.x,a.z),s=X.still||o<.05?0:1.6;return{x:r.x-a.x/(o||1)*s,z:r.z-a.z/(o||1)*s}}var uk=0,dk=document.getElementById(`crosshair`),fk=document.getElementById(`aim`);function pk(e){uk=e,uO.visible=e===1,dk.style.display=e===1?`none`:``,e===0&&(fk.style.left=``,fk.style.top=``,dO.visible=!1),hA.ready=!1}var mk=1;X.windSpeed=pD[mk].v;{let e=Z.pose(),t=-Math.sin(Z.bodyYaw),n=-Math.cos(Z.bodyYaw),r=X.still?t:t*.9+.4,i=X.still?n:n*.9;Q.reset(e.hand,e.dir,{x:r,z:i},8)}var hk=function(e){return{hand:{...e.hand},dir:{...e.dir}}}(Z.pose()),gk=new Set,_k={dx:0,dy:0,wheel:0,lmb:!1,rmb:!1},vk=!1,yk=!1,bk=!1,xk=!1,Sk=hD.domElement,Ck=document.getElementById(`start`),wk=document.getElementById(`help`);function Tk(){sw||Sk.requestPointerLock?.()}function Ek(){Ck.classList.remove(`hidden`),Ck.querySelector(`h1`).textContent=K(`已暂停`,`Paused`),Ck.querySelector(`#start-btn`).textContent=K(`点击继续`,`Continue`)}{let e=Ck.querySelector(`.venues`);e.innerHTML=Object.values(T4).map(e=>`<button data-v="${e.id}" class="${e.id===mD.id?`sel`:``}"><b>${e.name}</b><small>${e.sub}</small></button>`).join(``),e.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&t.dataset.v!==mD.id&&e3(t.dataset.v)}),Ck.querySelector(`.venue-desc`).textContent=mD.desc;for(let e of Ck.querySelectorAll(`.lang button`))e.classList.toggle(`sel`,e.dataset.lang===T2),e.addEventListener(`click`,()=>{e.dataset.lang!==T2&&r4(e.dataset.lang)});X.still&&(document.querySelector(`#maps .mapbox .label`).textContent=K(`水底与水流 · Lake bed & drift`,`Lake bed & drift`)),document.title=`${n4()} · ${mD.short}`}document.getElementById(`start-btn`).addEventListener(`click`,()=>{let e=!bk;bk||aD(`start`),bk=!0,oO.start(),Tk(),sw&&(Ck.classList.add(`hidden`),yk=!1,oO.setPaused(!1),aA()),mO.warm(sO.fish[0]),e&&sk.begin()}),document.getElementById(`help-close`).addEventListener(`click`,()=>{wk.classList.add(`hidden`),Tk()}),Sk.addEventListener(`click`,()=>{!vk&&bk&&Tk()}),document.addEventListener(`pointerlockchange`,()=>{(vk=document.pointerLockElement===Sk)?(Ck.classList.add(`hidden`),oO.setPaused(yk)):wk.classList.contains(`hidden`)&&!iO.open&&!rk.open&&(Ek(),_k.lmb=_k.rmb=!1)}),document.addEventListener(`mousemove`,e=>{vk&&(_k.dx+=e.movementX,_k.dy+=e.movementY)}),document.addEventListener(`mousedown`,e=>{vk&&(e.button===0&&(_k.lmb=!0),e.button===2&&(_k.rmb=!0))}),document.addEventListener(`mouseup`,e=>{e.button===0&&(_k.lmb=!1),e.button===2&&(_k.rmb=!1)}),document.addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`wheel`,e=>{vk&&(_k.wheel+=e.deltaY)},{passive:!0}),document.addEventListener(`keydown`,e=>{e.code===`Tab`&&e.preventDefault(),e.repeat||(e.code===`KeyO`?$.hold(!0):e.code===`Enter`&&sk.showing&&bk?sk.dismiss():(gk.add(e.code),eA(e.code)))});function eA(e){e===`Rig`&&(e=Q.rig===`dry`?`Digit2`:`Digit1`);let t=!!(Q.fishOn&&Q.fishOn.hooked);if(t&&[`KeyF`,`KeyG`,`KeyR`,`KeyT`,`Digit1`,`Digit2`,`BracketLeft`,`BracketRight`].includes(e))$.toast(K(`正在搏鱼——先把鱼遛上来`,`Fighting a fish — land it first`));else if(!t&&Z.net.busy&&[`KeyF`,`KeyG`,`KeyR`,`KeyT`,`Digit1`,`Digit2`].includes(e))$.toast(K(`手里拿着抄网——等它挂回背上`,`The net is in your hand — wait until it is back on your vest`));else if((e===`KeyF`||e===`KeyG`)&&!lA)$.toast(sw?K(`先拖动画面，把准星对准水面`,`Drag the view to put the aim on the water first`):K(`先把准星对准水面`,`Put the crosshair on the water first`),`warn`);else switch(e){case`KeyX`:{let e=Q.fishOn;mO.mode===2&&e&&!e.hooked&&e.t<e.closeT?SA=e:Z.startStrike(Q);break}case`Minus`:Q.reelDrag=Math.max(1,Q.reelDrag-.5),sw||$.toast(`${K(`卸力（drag）`,`Drag `)}${Q.reelDrag.toFixed(1)} N`);break;case`Equal`:Q.reelDrag=Math.min(100,Q.reelDrag+.5),sw||$.toast(`${K(`卸力（drag）`,`Drag `)}${Q.reelDrag.toFixed(1)} N`);break;case`KeyF`:lA&&(Z.startAutoCast(lA,Q,{hold:()=>gk.has(`KeyF`),getAim:()=>lA}),uA={...lA},ij=0,lA.dist>cb.MAXD?$.toast(sw?K(`辅助抛投最远 ${cb.MAXD} m：朝这个方向抛 ${cb.MAXD} m`,`The assisted cast reaches ${cb.MAXD} m: casting ${cb.MAXD} m that way`):K(`辅助抛投最远 ${cb.MAXD} m：朝这个方向抛 ${cb.MAXD} m（更远请手动抛 + 射线）`,`The assisted cast reaches ${cb.MAXD} m: casting ${cb.MAXD} m that way (further: cast by hand and shoot line)`),`warn`):lA.dist>18?$.toast(K(`18 m 以上辅助抛投不太稳`,`Past 18 m the assisted cast gets less steady`),`warn`):lA.dist<5&&$.toast(K(`目标太近了，线会堆在一起`,`Too close: the line will pile up`),`warn`));break;case`KeyN`:{let e=Z.startNet(Q),t=sw?K(`（点收网取消）`,` (tap Stop to cancel)`):K(`（再按 N 取消）`,` (N again: cancel)`),n={cancel:[K(`不抄了，抄网挂回背上`,`Not netting: the net goes back on your vest`),``],nofish:[K(`还没有鱼上钩`,`No fish on yet`),``],far:[K(`鱼还远——先收线（摇轮 E 或手收线 Shift）把鱼带到 6 m 以内，再抄鱼 N`,`Still too far — bring it within 6 m (reel: E, strip: Shift), then net it (N)`),`warn`],fresh:[K(`抄鱼——鱼还有劲，一见网可能还要冲`,`Netting — it still has strength and may bolt at the sight of the net`)+t,`warn`],ok:[(Z.landHow===`reel`?K(`抄鱼：鱼在轮上，摇轮收线`,`Netting: on the reel, winding in`):K(`抄鱼：手收线，线落进余线里`,`Netting: stripping in by hand`))+K(` → 抄网放进鱼要过来的路上 → 带竿牵鱼头进网 → 抬网`,` → net in its path → lead the head over it → lift`)+t,`good`]}[e];n&&$.toast(n[0],n[1]);break}case`KeyG`:lA&&(Z.startRollCast(lA,Q),uA={...lA});break;case`KeyR`:Z.startMend(1,Q),sk.event(`mend`);break;case`KeyT`:Z.startMend(-1,Q),sk.event(`mend`);break;case`KeyE`:X.still&&!t&&Q.drift.active&&sk.event(`strip`);break;case`Digit1`:Q.rig!==`dry`&&CO(yO(`dry`));break;case`Digit2`:Q.rig!==`nymph`&&CO(yO(`nymph`));break;case`BracketLeft`:case`BracketRight`:!Q.fishOn&&!Q.snag&&(Q.setIndicatorDepth(Q.indDepth+(e===`BracketLeft`?-.1:.1)),vw(Q.rigs),$.toast(K(`浮标距毛钩 ${Q.indDepth.toFixed(1)} m`,`Indicator ${Q.indDepth.toFixed(1)} m above the fly`)));break;case`KeyV`:xk=!xk,ED.uniforms.uOverlay.value=+!!xk,$.toast(xk?K(`读水图层：等深线(25cm) + 流速（蓝慢 → 红快）`,`Water-reading layer: depth contours (25 cm) + current (blue slow → red fast)`):K(`读水图层关闭`,`Water-reading layer off`));break;case`KeyB`:mk=(mk+1)%pD.length,X.windSpeed=pD[mk].v,$.toast(K(`风：`,`Wind: `)+pD[mk].name);break;case`KeyP`:yk=!yk,oO.setPaused(yk);break;case`KeyK`:sk.event(`box`),rk.open&&rk.toggle(!1),iO.toggle();break;case`KeyI`:sk.event(`box`),iO.open&&iO.toggle(!1),rk.open&&rk.tab===`box`?rk.toggle(!1):rk.toggle(!0,`box`);break;case`KeyL`:sk.event(`box`),iO.open&&iO.toggle(!1),rk.open&&rk.tab===`rig`?rk.toggle(!1):rk.toggle(!0,`rig`);break;case`KeyC`:pk(+!uk),$.toast(uk?K(`第三人称视角（C 切回第一人称）`,`Third person (C: back to first person)`):K(`第一人称视角`,`First person`));break;case`KeyH`:{let e=wk.classList.contains(`hidden`);wk.classList.toggle(`hidden`,!e),e?document.exitPointerLock?.():Tk()}}}document.addEventListener(`keyup`,e=>{gk.delete(e.code),e.code===`KeyO`&&$.hold(!1)}),window.addEventListener(`blur`,()=>$.hold(!1)),window.addEventListener(`blur`,()=>{gk.clear(),_k.lmb=_k.rmb=!1}),document.body.classList.toggle(`touch`,sw);var tA=matchMedia(`(display-mode: fullscreen), (display-mode: standalone)`).matches||navigator.standalone===!0,nA=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1,rA=!!document.documentElement.requestFullscreen&&document.fullscreenEnabled!==!1&&!tA;function iA(){return Math.max(70,2*Math.atan(Math.tan(28*Math.PI/180)/vD.aspect)*180/Math.PI)}function aA(){rA&&!document.fullscreenElement&&document.documentElement.requestFullscreen({navigationUI:`hide`}).catch(()=>{})}document.getElementById(`fs-hint`).textContent=tA?``:rA?K(`点开始后进入全屏`,`Goes full screen when you start`):nA?K(`iPhone 全屏：Safari“分享”→“添加到主屏幕”，从图标打开`,`Full screen on iPhone: Safari Share → Add to Home Screen, then open it from the icon`):``;var oA=document.getElementById(`touch`);function sA(){bk&&(yk=!0,oO.setPaused(!0),gk.clear(),Ek())}var cA=sw?new pw({el:oA,canvas:Sk,keys:gk,mouse:_k,press:eA,onMenu:sA}):null;sw&&(document.addEventListener(`visibilitychange`,()=>{document.hidden&&sA()}),Sk.addEventListener(`pointerdown`,()=>{$.untap(),iO.open&&iO.toggle(!1),rk.open&&rk.toggle(!1)}),Sk.addEventListener(`pointerup`,()=>{bk&&!yk&&aA()}));var lA=null,uA=null,dA=null,fA={near:3,far:25},pA={};function mA(){let e=Z.eye(pA),t=Math.cos(Z.camPitch),n=-Math.sin(Z.camYaw)*t,r=Math.sin(Z.camPitch),i=-Math.cos(Z.camYaw)*t;if(r>-.01)return null;for(let t=.5;t<70;t+=.2){let a=e.x+n*t,o=e.y+r*t,s=e.z+i*t,c=Math.max(0,X.groundHeight(a,s));if(o<=c)return{x:a,z:s,y:c,dist:Math.hypot(a-Z.x,s-Z.z)}}return null}var hA={pos:new B,look:new B,dist:8,ready:!1,af:0},gA=58*Math.PI/180,_A=12*Math.PI/180,vA=new B(0,1,0),yA={look:new B,toCam:new B,vd:new B,cr:new B,cu:new B,pos:new B};function bA(e){let t=Z.eye(eM),n=Z.camYaw,r=-Math.sin(n),i=-Math.cos(n),a=Math.cos(n),o=-Math.sin(n),s=yA.look.set(t.x+r*2.4+a*1.1,t.y+.1,t.z+i*2.4+o*1.1),c=Q.fishOn;c&&c.hooked&&(s.x+=(c.pos.x-s.x)*.4,s.z+=(c.pos.z-s.z)*.4);let l=!(c&&c.hooked)&&lA?q((lA.dist-5)/15,0,1):0;hA.af+=(l-hA.af)*(1-Math.exp(-e*3)),lA&&(s.x+=(lA.x-s.x)*.12*hA.af,s.z+=(lA.z-s.z)*.12*hA.af);let u=gA-34*Math.PI/180*hA.af,d=Math.cos(u),f=Math.sin(u),p=Math.cos(_A),m=yA.toCam.set((-r*d-a*f)*p,Math.sin(_A),(-i*d-o*f)*p),h=yA.vd.copy(m).negate(),g=yA.cr.crossVectors(h,vA).normalize(),_=yA.cu.crossVectors(g,h),v=Math.tan(vD.fov*Math.PI/360)*.8,y=v*vD.aspect,b=6.5,x=(e,t,n)=>{let r=e-s.x,i=t-s.y,a=n-s.z,o=r*h.x+i*h.y+a*h.z;b=Math.max(b,Math.abs(r*g.x+i*g.y+a*g.z)/y-o,Math.abs(r*_.x+i*_.y+a*_.z)/v-o)};x(t.x,t.y+.25,t.z),x(Z.x,t.y-1.75,Z.z);let S=Q.P;for(let e=0;e<S.length;e+=2)S[e].y>.08&&x(S[e].x,S[e].y,S[e].z);let C=Q.fly;Math.hypot(C.x-t.x,C.z-t.z)<22&&x(C.x,C.y,C.z),lA&&x(lA.x,lA.y,lA.z),b=Math.min(b,17),hA.dist+=(b-hA.dist)*(1-Math.exp(-e*(b>hA.dist?3:.7)));let w=yA.pos.copy(s).addScaledVector(m,hA.dist);w.y=Math.max(w.y,Math.max(0,X.groundHeight(w.x,w.z))+.8),hA.ready||(hA.pos.copy(w),hA.look.copy(s),hA.ready=!0,hA.dist=b);let T=1-Math.exp(-e*6);hA.pos.lerp(w,T),hA.look.lerp(s,T),vD.position.copy(hA.pos),vD.lookAt(hA.look)}var xA={hand:{},dir:{}},SA=null,CA=4,wA=!1;function TA(e){SA&&(Q.fishOn!==SA||SA.t>=SA.closeT)&&(Q.fishOn===SA&&Z.startStrike(Q),SA=null);let t=Z.script instanceof cb||Z.script instanceof l8||Z.script instanceof d8,n=gk.has(`ShiftLeft`)||gk.has(`ShiftRight`),r=Q.fishOn;r&&r.hooked?(Q.dragOn=!0,Q.shooting=!1,Q.feedRate=0,Z.net.busy||Z.autoLand?(Q.stripRate=0,Q.reelRate=0,Q.handHold=!1):t||(Q.stripRate=Z.stripFish(fD,n),Q.handHold=n&&Z.stripPull,Q.reelRate=!n&&gk.has(`KeyE`)?1:0)):(t?Q.feedRate=0:(Q.stripRate=n?4.5:gk.has(`KeyE`)?1.1:0,Q.shooting=gk.has(`Space`)||!!(Z.script instanceof u8&&Z.script.wantsShoot),Q.feedRate=gk.has(`KeyQ`)?1.5:0),Q.reelRate=!r&&!Z.script&&gk.has(`Tab`)?1.3:0,!r&&!Z.script&&Q.drift.active&&!Q.snag&&Q.handLine>5&&!n&&![`Tab`,`KeyE`,`KeyQ`,`Space`].some(e=>gk.has(e))&&(wA=!0),wA&&(r||Z.script||!Q.drift.active||Q.handLine<=CA||n||[`KeyE`,`KeyQ`,`Space`].some(e=>gk.has(e)))&&(wA=!1),wA&&(Q.reelRate=1)),e.bow=gk.has(`KeyZ`),Z.update(fD,e,Q),!r&&!t&&gk.has(`Space`)&&Q.drift.active&&(Q.shakeRate=Math.max(Q.shakeRate,.9)),Z.pose(xA),Q.step(fD,hk.hand,hk.dir,xA.hand,xA.dir),hk.hand={...xA.hand},hk.dir={...xA.dir};for(let e of Q.events)e.type===`land`&&!Q.fishOn&&!(Z.script instanceof cb&&Z.script.phase!==`present`&&Z.script.phase!==`tidy`)&&(sO.newDrift(),sO.onLanding(Q,e.speed||0));sO.update(fD,Q,Z)}for(let e=0;e<90;e++)TA({});Q.events.length=0;var EA=!1,ej=0,tj=-99,nj=0,rj=0,ij=0;function aj(){for(let e of Q.events)if(e.type===`splash`){let t=e.kind===t6.DRY||e.kind===t6.IND||e.kind===t6.NYMPH;nO.add(e.x,e.z,q(e.speed/(t?2.5:5),.15,1.3),t?{}:{life:1,speed:.25}),(t||e.speed>3)&&oO.plop(q(e.speed/4,.2,1.2))}else if(e.type===`land`){let t=Z.script;if(t instanceof cb&&t.phase!==`present`&&t.phase!==`tidy`){/Fwd|fwd|ack/.test(t.phase)&&Q.time-tj>3&&(tj=Q.time,$.toast(K(`假抛时线碰到了水面`,`The line touched the water while false casting`),`warn`));continue}let n=Math.hypot(e.fly.x-Z.x,e.fly.z-Z.z),r=Q.P[Q.lineCount()],i=Q.fly,a=q(Math.hypot(i.x-r.x,i.z-r.z)/Q.tailLength(),0,1),o=e.speed<1.3?K(`落水轻柔`,`soft landing`):e.speed<2.6?K(`落水正常`,`normal landing`):K(`拍水了`,`slapped down`),s=a>.8?K(`前导线展开 ${Math.round(a*100)}%`,`leader turned over ${Math.round(a*100)}%`):a>.5?K(`前导线半展开 ${Math.round(a*100)}%`,`leader half over ${Math.round(a*100)}%`):K(`前导线堆叠 ${Math.round(a*100)}%`,`leader piled up ${Math.round(a*100)}%`);aD(`cast`,{once:!0}),sk.event(`cast`,{held:t instanceof cb&&t.holdMode&&t.holdCount>=1});let c=`${K(`落点`,`Landed at`)} ${n.toFixed(1)} m · ${s} · ${o}`;uA&&Z.script instanceof cb&&(c+=` · ${K(`偏差`,`off by`)} ${Math.hypot(e.fly.x-uA.x,e.fly.z-uA.z).toFixed(1)} m`);let l=t instanceof cb&&t.shot0!==void 0?Q.lineOut-t.shot0:ij;l>.4&&(c+=` · ${K(`射线`,`shot`)} ${l.toFixed(1)} m`),ij=0,$.toast(c,a>.8&&e.speed<2.6?`good`:a<.5?`warn`:``),EA=!1}else if(e.type===`snag`)SO=1.2,lw(40);else if(e.type===`snagfree`)$.toast(K(`脱开了！毛钩还在`,`Free! The fly is still on`),`good`),SO=0;else if(e.type===`snagbreak`)lw([90,40,90]),$.toast(K(`挂底拉断了（${e.T.toFixed(0)} N${e.cause&&e.cause.why===`abrade`?`，在石头上磨毛的地方断的`:e.cause&&e.cause.why===`knot`?`，绑钩的结先松了`:``}）——毛钩留在了石头缝里`,`Broke off the snag (${e.T.toFixed(0)} N${e.cause&&e.cause.why===`abrade`?`, where it was frayed on the rock`:e.cause&&e.cause.why===`knot`?`, the fly knot gave first`:``}) — the fly stays in the rocks`),`warn`),SO=0,tk();else if(e.type===`onreel`)$.toast(e.by===`reel`?K(`余线收完了，鱼上轮了——再冲就由轮的卸力出线`,`Slack wound in: the fish is on the reel — runs now go against the drag`):K(`鱼把余线全拉走了，上轮了——卸力接手`,`The fish took all the slack: on the reel — the drag takes over`),`good`);else if(e.type===`tangle`)$.toast(K(`余线缠住了！松线挂在轮把/竿尾/靴子上，线一下卡死——鱼再冲就要切线`,`Slack tangled! Loose line caught on the reel / rod butt / a boot — the line is locked; another run will break it`),`warn`),lw([60,30,60]);else if(e.type===`untangle`)Q.fishOn&&$.toast(K(`缠线理开了`,`Tangle cleared`));else if(e.type===`lift`&&e.time>1.5&&!X.still){let t=Math.round(e.dead/e.time*100);$.toast(K(`漂流 ${e.time.toFixed(1)} s · 自然漂流 ${e.dead.toFixed(1)} s (${t}%)`,`Drift ${e.time.toFixed(1)} s · dead drift ${e.dead.toFixed(1)} s (${t}%)`),t>70?`good`:``)}Q.events.length=0}function oj(e){let t=Q.drift;t.active&&Q.rig===`dry`&&t.level===2&&((ej-=e)<=0&&(ej=.14,nO.add(Q.fly.x,Q.fly.z,.35,{life:.9,speed:.22})),!EA&&t.dragTime>.5&&sk.stat.casts>0&&(EA=!0,$.toast(X.still?K(`毛钩在水面上拖着走——静水里干毛钩要放着别动`,`The fly is skating — on still water leave a dry fly still`):K(`毛钩出现拖拽（Drag）— 试试上游修线 R，或放线 空格`,`The fly is dragging — mend upstream (R) or feed slack (Space)`),`warn`)))}var sj=0;function cj(e){Q.dragOn=!1,Q.handHold=!1,e&&(sj=1.2)}function lj(){for(let e of sO.events){let t=e.fish,n=e4(g8[t.species]);switch(e.type){case`rise`:nO.add(e.x,e.z,1.1,{life:3,speed:.3,r0:.04}),setTimeout(()=>nO.add(e.x+.05,e.z,.7,{life:2.4,speed:.25,r0:.02}),260),oO.plop(.45);break;case`take`:mO.impact(t,e.hit),mO.mode&&oO.bite(e.hit),nO.add(e.x,e.z,q(.9+.6*e.hit,1,2.4),{life:2.6,speed:.26+.1*e.hit,r0:.05}),e.rig===`dry`?(cO.splash(e.x,e.z,Math.round(q(6+22*e.hit*e.hit,6,90)),q(.9+.8*e.hit,1,3)),e.hit>.9?(nO.add(e.x,e.z,1.6,{life:1.8,speed:.5}),oO.splash(q(e.hit*.6,.4,1.3))):oO.plop(.8)):oO.plop(q(.4+.4*e.hit,.4,1.2)),lw(Math.round(q(40+70*e.hit,40,160))),$.flash(K((e.hit>1.35?`猛口！`:e.hit<.75?`轻口！`:e.rig===`dry`?`咬口！`:`浮标黑漂！`)+`扬竿 X`,(e.hit>1.35?`Slammed it! `:e.hit<.75?`A sip! `:e.rig===`dry`?`Take! `:`Indicator down! `)+`Strike (X)`));break;case`refuse`:mO.fail(t,K(`拒口`,`Refused`)),e.why===`drag`?$.toast(K(`鱼起来看了一眼——毛钩拖拽，拒口了`,`A fish came up for a look — the fly dragged and it refused`),`warn`):e.why===`look`&&(nO.add(e.x,e.z,.6,{life:1.6,speed:.25}),$.toast(K(`鱼凑上来看了看，没吃（拒口）`,`A fish came close, looked, and refused`)));break;case`spook`:e.why&&$.toast(e.why,`warn`),nO.add(e.x,e.z,.6,{life:1.4,speed:.4});break;case`hooked`:sk.event(`hooked`),aD(`hook`),lw([30,50,30]),mO.hooked(t),$.toast(K(`刺鱼成功！${n}上钩了`,`Hooked! A ${n.toLowerCase()} is on`),`good`),oO.plop(1);break;case`spit`:sk.event(`spit`),mO.fail(t,K(`吐钩了`,`Spat it`)),$.toast(K(`鱼吐钩了——扬竿太晚，或者线太松`,`It spat the fly — struck too late, or too much slack`),`warn`);break;case`early`:sk.event(`early`),mO.fail(t,K(`刺早了`,`Too early`)),$.toast(K(`刺早了——鱼还没把毛钩含住，被你拽出了嘴`,`Too early — you pulled the fly out before it closed its mouth`),`warn`);break;case`jump`:cO.splash(e.x,e.z,45,2.6),nO.add(e.x,e.z,1.5,{life:2.4,speed:.45}),oO.jumpSplash(`out`),lw(90),$.toast(K(`洗腮！别让线松，也别硬拽 — 压竿 Z 让鱼少跳`,`It jumps! No slack, no hard pull — bow the rod (Z) to keep it down`),`warn`);break;case`reentry`:cO.splash(e.x,e.z,55,2),nO.add(e.x,e.z,1.6,{life:2.6,speed:.45}),oO.jumpSplash(`in`);break;case`tired`:sk.event(`tired`),$.toast(K(`鱼侧翻了、浮在水面——没劲了。收线到前导线接头靠近竿梢，再抄鱼 N`,`On its side at the surface — beaten. Bring the leader knot near the tip-top, then net it (N)`),`good`);break;case`sidepressure`:$.toast(K(`侧压奏效：竿低、往侧面拉，鱼头被转过来了`,`Side strain works: rod low and to the side turns its head`),`good`);break;case`netshy`:$.toast(K(`鱼还有劲，一见网又冲了！`,`Still strong: it saw the net and bolted!`),`warn`),lw(70),cO.splash(e.x,e.z,18,1.4);break;case`netchase`:$.toast(K(`拿网追着鱼尾巴——它只会往前窜，跑出网的范围了。网要先放好、别动`,`Chasing its tail with the net only drives it forward, out of reach. Set the net first and keep it still`),`warn`),lw(70),cO.splash(e.x,e.z,22,1.5);break;case`netmiss`:{let t={early:K(`抬早了——鱼还没整条进网，滑出去冲走了`,`Lifted too early — it was not all in and slid out`),tail:K(`从鱼尾后面抄——鱼往前一窜跑了。要牵着鱼头先进网`,`Netted from behind — it shot forward. Lead it in head first`),empty:K(`空网——鱼还没到网口上方`,`Empty net — the fish was not over it yet`)}[e.why];t&&$.toast(t,`warn`),e.why!==`empty`&&(lw(60),cO.splash(e.x,e.z,20,1.4));break}case`revive`:$.toast(K(`摘了钩，网放低——鱼头朝着上游，在水里缓一缓`,`Hook out, net low — head into the current while it recovers`),`good`);break;case`released`:aD(`release`),$.toast(K(`缓过来了，它自己游回了深水`,`Recovered — it swims back to deep water`),`good`),nO.add(e.x,e.z,.8,{life:1.8,speed:.3});break;case`unhooked`:sk.event(`lost`,{why:`unhooked`}),$.toast(K(`脱钩了……`,`The hook pulled out…`),`warn`),cj(!1);break;case`break`:sk.event(`lost`,{why:`break`}),lw([120,60,120]),$.toast(wO(t.breakWhy,t.breakN)+K(`——毛钩被鱼带走了`,` — the fish kept the fly`),`warn`),cj(!1),tk();break;case`landed`:sk.event(`landed`),aD(`land`),lw([25,40,25,40,70]),$.catchCard(e.catch,sO.catches),$.toast(K(`抄到了！网兜留在水里，就在水里摘钩`,`In the net! Keep the bag in the water and unhook it there`),`good`),oO.plop(.8),cO.splash(e.x,e.z,24,1.5),nO.add(e.x,e.z,1.2,{life:2,speed:.4}),cj(!0)}}sO.events.length=0}var uj=0,dj={x:0,y:0,z:0};function fj(e){if(!((uj-=e)>0)){uj=.35;for(let e of uO.legSurfacePoints()){X.surfaceVel(e.x,e.z,Q.time,dj);let t=Math.hypot(dj.x,dj.z);t<.05||X.depth(e.x,e.z)<.05||nO.add(e.x+dj.x/t*.12,e.z+dj.z/t*.12,q(t*.5,.1,.4),{life:1.3,speed:.18,r0:.06})}}}var pj=-9,mj=-9,hj=-9,gj=-9,_j=null;function vj(e){let t=Q.time,n=Z.autoLand&&Z.autoLand.phase;if(n!==_j){let e={net:K(`前导线接头到竿梢了——取下抄网，低低放进鱼要过来的路上，别动它`,`Leader knot at the tip-top — net out, low, in the path of the fish, and keep it still`),lead:K(`竿往后上方带，牵着鱼头往网口走`,`Rod back and up: lead its head toward the net`)}[n];e&&$.toast(e),_j=n}if(Z.landNote&&=(Z.landNote===`run`&&$.toast(K(`鱼又窜了——网留在水里别动，竿放低让它跑，停下再牵回来`,`It ran again — keep the net still in the water, rod low, let it go and lead it back when it stops`),`warn`),null),Z.landEnd){let e={abort:``,lost:``,bolt:K(`鱼冲远了、拉走了线——抄网收回，再遛一会儿再抄`,`It ran off with line — net back; play it a little longer`),slow:K(`鱼还有劲，牵不进网——抄网收回，再遛一会儿`,`Too strong to lead in — net back; play it a little longer`),green:K(`鱼还太有劲，一次次地窜——抄网收回，再遛一会儿再抄`,`Still too green, bolting again and again — net back; play it longer`),retry:K(`这次没牵进网——抄网收回，`,`Missed it this time — net back; `)+(sw?K(`再点抄鱼试一次`,`tap Net to try again`):K(`再按 N 试一次`,`try again (N)`))}[Z.landEnd];e&&$.toast(e,`warn`),Z.landEnd=null}if(!e||!e.hooked)return;e.highStick&&t-pj>2.5&&(pj=t,$.toast(K(`竿抬得太高太后了！竿梢弯过头，最容易折——够不着就收线或后退一步（S），别再抬竿`,`Rod too high and too far back! The tip is overbent — that is how rods break. Reel in or step back (S) instead`),`warn`),lw([40,40,40])),e.knot&&t-mj>3&&(mj=t,$.toast(K(`前导线接头到竿梢了——别再收，再收线结就进导环`,`Leader knot at the tip-top — stop, or it goes into the guides`),`warn`)),e.leadShort&&!e.highStick&&t-hj>3&&(hj=t,$.toast(K(`竿已经到安全角度的极限了——鱼还过不来：把网挪到鱼要过来的路上，或者后退一步`,`The rod is as far back as is safe and the fish still will not come — move the net into its path or step back`),`warn`));let r=e.fish;r.state===`tired`&&r.pos.y>-.15&&t-gj>1.4&&(gj=t,nO.add(r.pos.x-r.hd.x*r.len*.7,r.pos.z-r.hd.z*r.len*.7,.45,{life:2.2,speed:.16,r0:.03}))}var yj=performance.now(),bj=0,xj=0,Sj=-9,Cj=`back`,wj=new URLSearchParams(location.search).get(`fps`)===`1`?Object.assign(document.body.appendChild(document.createElement(`div`)),{id:`fpsmeter`}):null;wj&&Object.assign(wj.style,{position:`fixed`,right:`8px`,bottom:`6px`,zIndex:40,font:`12px/1.2 ui-monospace, monospace`,color:`#cfe`,background:`rgba(0,0,0,0.45)`,padding:`2px 6px`,borderRadius:`6px`,pointerEvents:`none`});var Tj=0,Ej=performance.now(),eM={};function tM(e){CD();let t=Math.min(.1,(e-yj)/1e3),n=t*mO.timeScale;if(yj=e,!yk&&bk){bj+=n;let e=Math.floor(bj/fD);e>12?(e=12,bj=0):bj-=e*fD;let r=vD.fov/iA(),i=_k.dx/Math.max(1,e),a=_k.dy/Math.max(1,e),o=_k.wheel;for(let t=0;t<e;t++)TA({look:_k.lmb?null:{dx:i*r,dy:a*r},rod:_k.lmb?{dx:i,dy:a}:null,wheel:t===0?o:0,move:{f:+!!gk.has(`KeyW`)-!!gk.has(`KeyS`)+(cA?cA.move.f:0),r:+!!gk.has(`KeyD`)-!!gk.has(`KeyA`)+(cA?cA.move.r:0)}}),nj+=Q.shotThisTick,aj(),lj(),oj(fD);e>0&&(_k.dx=0,_k.dy=0,_k.wheel=0),rj+=((e?nj/(e*fD):0)-rj)*Math.min(1,n*20),ij+=nj,nj=0,tO.update(n,Q.time),sj>0&&(sj-=n)<=0&&Q.setRig(Q.rig),xO>0&&!Q.fishOn&&(xO-=n)<=0&&nk(),ek(),SO>0&&(SO-=n)<=0&&Q.snag&&$.toast(K(`挂底了！从下游方向拉（往下游走几步）、或放线让水把线带到下游再拉；拉不动就收线拉断（E）`,`Snagged! Pull from downstream (walk a few steps down) or feed line so the current takes it below; if it will not come, break it off (E)`),`warn`),nO.update(n,Q.time);{let e=Q.fishOn,n=Z.script,r=Q.drift;sk.update(t,{yaw:Z.camYaw,pitch:Z.camPitch,x:Z.x,z:Z.z,still:!!X.still,venue:mD.id,dry:Q.rig===`dry`,take:!(!e||e.hooked),hooked:!!(e&&e.hooked),tired:!!(e&&e.hooked&&(e.state===`tired`||e.stamina<.2&&Math.hypot(e.pos.x-Z.x,e.pos.z-Z.z)<6)),netting:Z.net.busy||!!Z.autoLand,drag:!!(r.active&&r.level===2&&r.dragTime>.4&&!e),drifting:!(!r.active||e),driftT:r.time,idle:!n&&!e&&!Q.snag&&!iO.open&&!rk.open,onWater:!!(lA&&X.depth(lA.x,lA.z)>.1),casting:n instanceof cb||n instanceof l8,aimFar:!!(lA&&lA.dist>13&&lA.dist>Q.lineOut+Q.tailLength()+2)})}if(Q.rig===`nymph`&&sk.event(`nymph`),sk.wantMark&&!Q.fishOn){if((ck-=n)<=0||!fO.visible){ck=5;let e=lk();fO.visible=!!e,e&&fO.position.set(e.x,.02,e.z)}if(fO.visible){let e=q(vD.position.distanceTo(fO.position)*.05,.6,1.6);fO.scale.setScalar(e*(1+.12*Math.sin(Q.time*3))),fO.material.opacity=.55+.3*Math.sin(Q.time*3)}}else fO.visible=!1}else bk||(_k.dx=_k.dy=0);Z.eye(eM);let r=_k.rmb?26:iA();Math.abs(vD.fov-r)>.1&&(vD.fov+=(r-vD.fov)*Math.min(1,n*10),vD.updateProjectionMatrix()),uk===0?(vD.position.set(eM.x,eM.y,eM.z),vD.rotation.set(Z.camPitch,Z.camYaw,0)):bA(n),dA&&dA(vD,n);let i=!1;if(uk===1){let e=-Math.atan(eM.y/fA.near),t=-Math.atan(eM.y/fA.far);Z.camPitch>=t?(Z.camPitch=t,i=!0):Z.camPitch<e&&(Z.camPitch=e)}(lA=mA())&&(lA.edge=i);let a=yk||!bk?0:n,o={river:X,time:Q.time,x:Z.x,z:Z.z};if(lO.pre(Z,uk===1?uO.avatar:null,uk===0),uO.net=lO.hand,Z.net.state!==Cj){if(Z.net.state===`hold`&&Z.net.pose){let e=Sb(Z.net.pose);nO.add(e.x,e.z,.9,{life:1.6,speed:.3}),oO.plop(.5)}Cj=Z.net.state}if(uk===1){if(uO.reelAngle=aO.rod.angle,uO.update(n,Z,Q,Q.time,lA),!yk&&bk&&fj(n),dO.visible=!!lA,lA){dO.position.set(lA.x,lA.y+.01,lA.z),dO.scale.setScalar(q(vD.position.distanceTo(dO.position)*.026,.2,1));let e=dO.position.clone().project(vD);fk.style.left=(e.x+1)/2*SD.w+`px`,fk.style.top=(1-e.y)/2*SD.h+16+`px`}aO.update(Q,Q.hand,Q.rodDir,Z.heading,vD,a,uO.lineHeld?uO.lineHand:null,o,uO.avatar&&(Q.fishOn||!(Z.script instanceof cb||Z.script instanceof l8))?uO.avatar.rodPin:null)}else aO.update(Q,Q.hand,Q.rodDir,Z.heading,vD,a,null,o);lO.post(a,Z,X,Q.time,uk===1&&uO.avatar?uO.avatar.netGrip:null);let s=Math.min(bj,fD);cO.update(sO.fish,a,Q.fly,s),mO.update(yk||!bk?0:t,sO,Q,s),TD.uTime.value=Q.time,bD.material.uniforms.time&&(bD.material.uniforms.time.value=Q.time);let c={x:0,y:0,z:0};X.windAt(eM.x,2,eM.z,Q.time,c),ED.uniforms.uWind.value.set(c.x,c.z),function(e,t,n){e.target.position.set(t,0,n-8),e.position.copy(sx).multiplyScalar(120).add(e.target.position)}(yD,eM.x,eM.z);let l=Q.P[0],u=Q.fly,d=q(1-Math.min(...(X.riffles||[-36]).map(e=>Math.abs(Z.x-e)))/40,0,1);oO.update(Math.hypot(l.vx,l.vy,l.vz),Math.hypot(u.vx,u.vy,u.vz),d),oO.reel(n,Q.fishOn&&Q.fishOn.hooked?Q.payout/fD:Q.reelRate*.5+Q.feedRate*.8),oO.shoot(rj);let f=Z.script,p=f instanceof cb&&f.holdMode?`${K(`假抛`,`False casts`)} ×${f.holdCount}${gk.has(`KeyF`)?K(`（松开 F 出线）`,` (release F to deliver)`):K(` → 出线`,` → delivering`)}`:``,m=Q.fishOn,h=m?{fish:m,hooked:m.hooked,T:Q.tension.fish,Tbreak:Math.round(Q.breakStrength()*10)/10,drag:Q.reelDrag,handStrip:!Z.autoLand&&!Z.net.busy&&(gk.has(`ShiftLeft`)||gk.has(`ShiftRight`)),slack:Q.handLine,onReel:Q.onReel,tangle:Q.tangle>0,how:Z.autoLand&&Z.autoLand.how,dist:Math.hypot(m.pos.x-Z.x,m.pos.z-Z.z),name:e4(g8[m.species]),netting:Z.net.ready,net:Z.net,land:Z.autoLand&&(Z.autoLand.run?`run`:Z.autoLand.phase),highStick:Z.highStick,leadShort:Z.leadShort,knot:!Z.autoLand&&Q.knotAtTip&&(Q.stripRate>0||Q.reelRate>0)}:null;vj(h);let g=!!(h&&h.hooked&&h.T>.8*h.Tbreak);g&&!yk&&Q.time-Sj>.5&&(Sj=Q.time,lw(18));let _=m&&m.hooked?Math.hypot(m.pos.x-Z.x,m.pos.z-Z.z):99;cA?.update({netReady:!!(m&&m.hooked&&_<6),autoLand:!!Z.autoLand,netBusy:Z.net.busy,fishState:m?.state,danger:g,drag:Q.reelDrag,bite:m&&!m.hooked,fighting:m&&m.hooked,drifting:!m&&Q.drift.active&&!(f instanceof cb&&f.phase!==`present`&&f.phase!==`tidy`),holding:f instanceof cb&&f.holdMode&&gk.has(`KeyF`),falseCasts:f?.holdCount,rig:Q.rig}),$.update(n,{angler:Z,tackle:Q,aim:lA,time:Q.time,river:X,windName:pD[mk].name,paused:yk,castInfo:p,viewName:uk?K(`第三人称`,`third person`):K(`第一人称`,`first person`),fight:h,catches:sO.catches,flyCount:vO.count(yO()),wind:pD[mk].v}),(xj+=n)>1/15&&(xj=0,$.drawMap(Z,Q,lA),$.drawProfile(Q,Q.time)),rO.render(hD,_D,vD),gD.render(),mO.render(),wj&&(Tj++,e-Ej>500)&&(wj.textContent=`${Math.round(Tj*1e3/(e-Ej))} fps${mO.open>0?` · 特写`:``}`,Tj=0,Ej=e),requestAnimationFrame(tM)}requestAnimationFrame(tM),window.__ff={river:X,tackle:Q,angler:Z,camera:vD,scene:_D,renderer:hD,Mend:u8,hud:$,start(){bk=!0,Ck.classList.add(`hidden`)},cast(){let e=mA();return e&&(Z.startAutoCast(e,Q),uA={...e}),e},castHold(e){let t=mA();if(!t)return null;let n;return Z.startAutoCast(t,Q,{hold:()=>n.holdCount<e,getAim:()=>lA}),n=Z.script,uA={...t},t},setView:pk,character:uO,mouse:_k,school:sO,press:eA,TOUCH:sw,netView:lO,troutView:cO,biteCam:mO,sound:oO,view:aO,coach:sk,guideMark:fO,setCam(e){dA=e},hookFish(e=!1){let t=Q.fly,n=sO.fish.filter(e=>!e.gone&&!e.attached).sort((e,n)=>Math.hypot(e.pos.x-t.x,e.pos.z-t.z)-Math.hypot(n.pos.x-t.x,n.pos.z-t.z))[0];return n?(t.y=Math.min(t.y,-.05),n.pos={x:t.x,y:t.y,z:t.z},n.vel={x:t.vx,y:0,z:t.vz},sO._take(n,Q,9),Object.assign(n,{hooked:!0,state:e?`jump`:`run`,burst:!1,t:0,tState:1.5,pickRun:!e,stamina:1,hookHold:.9,fightT:0}),Q.dragOn=!0,{species:n.species,len:n.len}):null},key(e,t=!0){t?(gk.add(e),document.dispatchEvent(new KeyboardEvent(`keydown`,{code:e}))):gk.delete(e)}};export{gm as $,ct as A,eh as B,gi as C,bo as D,sl as E,El as F,W as G,ns as H,s as I,bp as J,ws as K,l as L,Sl as M,ml as N,Co as O,eu as P,a as Q,c as R,U as S,Ec as T,yn as U,tg as V,V as W,i as X,r as Y,o as Z,H as _,z as _t,lb as a,tu as at,Tr as b,Y as c,vm as ct,xc as d,Tc as dt,hi as et,pa as f,bc as ft,n as g,oh as gt,lu as h,ur as ht,Tx as i,ou as it,P as j,rm as k,l4 as l,t as lt,yo as m,Sh as mt,t5 as n,bh as nt,bb as o,vg as ot,io as p,uo as pt,xp as q,n5 as r,wh as rt,q as s,bn as st,o5 as t,Th as tt,xm as u,mt as ut,er as v,B as vt,rg as w,rh as x,eg as y,bm as yt,ht as z};