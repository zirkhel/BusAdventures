(()=>{var zy=Object.defineProperty;var Zd=(n,e)=>{for(var t in e)zy(n,t,{get:e[t],enumerable:!0})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var jb=0,Dp=1,Yb=2;var La=1,Jb=2,qo=3,Qi=0,ui=1,At=2,Pa=0,Kr=1,es=2,Fp=3,Op=4,Fu=5;var Ia=100,Zb=101,$b=102,Qb=103,ex=104,tx=200,Ou=201,nx=202,ix=203,Up=204,dc=205,sx=206,rx=207,ax=208,ox=209,lx=210,cx=211,hx=212,ux=213,fx=214,cu=0,hu=1,uu=2,To=3,fu=4,du=5,pu=6,mu=7,kp=0,dx=1,px=2,Os=0,Bp=1,zp=2,Gp=3,pc=4,Hp=5,Vp=6,Wp=7,Tp="attached",mx="detached",qp=300,_r=301,jr=302,mc=303,gc=304,Br=1e3,Ji=1001,Ao=1002,Nt=1003,Xo=1004;var bc=1005;var en=1006,Uu=1007;var Us=1008;var Mi=1009,Xp=1010,Kp=1011,Ko=1012,ku=1013,_s=1014,fi=1015,Si=1016,Bu=1017,zu=1018,Na=1020,jp=35902,Yp=35899,Jp=1021,Zp=1022,ts=1023,Is=1026,ks=1027,Gu=1028,Hu=1029,Yr=1030,Vu=1031;var Wu=1033,xc=33776,vc=33777,_c=33778,yc=33779,qu=35840,Xu=35841,Ku=35842,ju=35843,Yu=36196,Ju=37492,Zu=37496,$u=37488,Qu=37489,Mc=37490,ef=37491,tf=37808,nf=37809,sf=37810,rf=37811,af=37812,of=37813,lf=37814,cf=37815,hf=37816,uf=37817,ff=37818,df=37819,pf=37820,mf=37821,gf=36492,bf=36494,xf=36495,vf=36283,_f=36284,Sc=36285,yf=36286,Mf=2200,Sf=2201,gx=2202,ya=2300,Ma=2301,ou=2302,Ap=2303,va=2400,_a=2401,Vl=2402,wf=2500,bx=2501,$p=0,wc=1,jo=2,xx=3200;var Tf=0,vx=1,yr="",It="srgb",oi="srgb-linear",Wl="linear",Mt="srgb";var lu=7680;var _x=519,yx=512,Mx=513,Sx=514,Qp=515,wx=516,Tx=517,em=518,tm=519,nm=35044;var im="300 es",Zi=2e3,Eo=2001;function Gy(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Hy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hy.Float16Array=Float16Array);function Vy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ax(){let n=Ro("canvas");return n.style.display="block",n}var ib={},Co=null;function ql(...n){let e="THREE."+n.shift();Co?Co("log",e,...n):console.log(e,...n)}function Ex(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Fe(...n){n=Ex(n);let e="THREE."+n.shift();if(Co)Co("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function We(...n){n=Ex(n);let e="THREE."+n.shift();if(Co)Co("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function $i(...n){let e=n.join(" ");e in ib||(ib[e]=!0,Fe(...n))}function Rx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Cx={[cu]:cu,[uu]:pu,[fu]:fu,[To]:du,[hu]:hu,[pu]:uu,[mu]:mu,[du]:To},bs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sb=1234567,Gl=Math.PI/180,Sa=180/Math.PI;function Bs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[t&63|128]+Kn[t>>8&255]+"-"+Kn[t>>16&255]+Kn[t>>24&255]+Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function sm(n,e){return(n%e+e)%e}function Wy(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function qy(n,e,t){return n!==e?(t-n)/(e-n):0}function Hl(n,e,t){return(1-t)*n+t*e}function Xy(n,e,t,i){return Hl(n,e,1-Math.exp(-t*i))}function Ky(n,e=1){return e-Math.abs(sm(n,e*2)-e)}function jy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Yy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Jy(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Zy(n,e){return n+Math.random()*(e-n)}function $y(n){return n*(.5-Math.random())}function Qy(n){n!==void 0&&(sb=n);let e=sb+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function e1(n){return n*Gl}function t1(n){return n*Sa}function n1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function i1(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Tc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function s1(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),d=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*d,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*d,o*c);break;case"ZYZ":n.set(l*d,l*p,o*h,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Af(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Af(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function am(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Af(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ef={DEG2RAD:Gl,RAD2DEG:Sa,generateUUID:Bs,clamp:ct,euclideanModulo:sm,mapLinear:Wy,inverseLerp:qy,lerp:Hl,damp:Xy,pingpong:Ky,smoothstep:jy,smootherstep:Yy,randInt:Jy,randFloat:Zy,randFloatSpread:$y,seededRandom:Qy,degToRad:e1,radToDeg:t1,isPowerOfTwo:n1,ceilPowerOfTwo:i1,floorPowerOfTwo:Tc,setQuaternionFromProperEuler:s1,normalize:am,denormalize:rm},um=class um{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};um.prototype.isVector2=!0;var Oe=um,it=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],p=r[a+1],d=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==p||h!==d){let g=l*f+c*p+h*d+u*v;g<0&&(f=-f,p=-p,d=-d,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),M=Math.sin(_);m=Math.sin(m*_)/M,o=Math.sin(o*_)/M,l=l*m+f*o,c=c*m+p*o,h=h*m+d*o,u=u*m+v*o}else{l=l*m+f*o,c=c*m+p*o,h=h*m+d*o,u=u*m+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],p=r[a+2],d=r[a+3];return e[t]=o*d+h*u+l*p-c*f,e[t+1]=l*d+h*f+c*u-o*p,e[t+2]=c*d+h*p+o*f-l*u,e[t+3]=h*d-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),p=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fm=class fm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rb.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rb.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $d.copy(this).projectOnVector(e),this.sub($d)}reflect(e){return this.sub($d.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fm.prototype.isVector3=!0;var N=fm,$d=new N,rb=new it,dm=class dm{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],d=i[8],v=s[0],g=s[3],m=s[6],_=s[1],M=s[4],S=s[7],R=s[2],w=s[5],x=s[8];return r[0]=a*v+o*_+l*R,r[3]=a*g+o*M+l*w,r[6]=a*m+o*S+l*x,r[1]=c*v+h*_+u*R,r[4]=c*g+h*M+u*w,r[7]=c*m+h*S+u*x,r[2]=f*v+p*_+d*R,r[5]=f*g+p*M+d*w,r[8]=f*m+p*S+d*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,d=t*u+i*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qd.makeScale(e,t)),this}rotate(e){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qd.makeRotation(-e)),this}translate(e,t){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};dm.prototype.isMatrix3=!0;var Ze=dm,Qd=new Ze,ab=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ob=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function r1(){let n={enabled:!0,workingColorSpace:oi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=wo(s.r),s.g=wo(s.g),s.b=wo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yr?Wl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[oi]:{primaries:e,whitePoint:i,transfer:Wl,toXYZ:ab,fromXYZ:ob,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:ab,fromXYZ:ob,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),n}var rt=r1();function fr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ro,gu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ro===void 0&&(ro=Ro("canvas")),ro.width=e.width,ro.height=e.height;let s=ro.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ro}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ro("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fr(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fr(t[i]/255)*255):t[i]=fr(t[i]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},a1=0,Lo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ep(s[a].image)):r.push(ep(s[a]))}else r=ep(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ep(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var o1=0,tp=new N,Tn=class n extends bs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ji,s=Ji,r=en,a=Us,o=ts,l=Mi,c=n.DEFAULT_ANISOTROPY,h=yr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Bs(),this.name="",this.source=new Lo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tp).x}get height(){return this.source.getSize(tp).y}get depth(){return this.source.getSize(tp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Br:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case Ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Br:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case Ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=qp;Tn.DEFAULT_ANISOTROPY=1;var pm=class pm{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,S=(p+1)/2,R=(m+1)/2,w=(h+f)/4,x=(u+v)/4,E=(d+g)/4;return M>S&&M>R?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=x/i):S>R?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=w/s,r=E/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=x/r,s=E/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-d)*(g-d)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-d)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pm.prototype.isVector4=!0;var dt=pm,bu=class extends bs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Lo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends bu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xl=class extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xu=class extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Du=class Du{constructor(e,t,i,s,r,a,o,l,c,h,u,f,p,d,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,f,p,d,v,g)}set(e,t,i,s,r,a,o,l,c,h,u,f,p,d,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=d,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Du().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ao.setFromMatrixColumn(e,0).length(),r=1/ao.setFromMatrixColumn(e,1).length(),a=1/ao.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,d=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+d*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=d+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f+v*o,t[4]=d*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-d,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=d+p*o,t[1]=p+d*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*u,d=o*h,v=o*u;t[0]=l*h,t[4]=d*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-d,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,d=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=d*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+d,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,p=a*c,d=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=p*u-d,t[2]=d*u-p,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(l1,e,c1)}lookAt(e,t,i){let s=this.elements;return Fi.subVectors(e,t),Fi.lengthSq()===0&&(Fi.z=1),Fi.normalize(),Dr.crossVectors(i,Fi),Dr.lengthSq()===0&&(Math.abs(i.z)===1?Fi.x+=1e-4:Fi.z+=1e-4,Fi.normalize(),Dr.crossVectors(i,Fi)),Dr.normalize(),Rh.crossVectors(Fi,Dr),s[0]=Dr.x,s[4]=Rh.x,s[8]=Fi.x,s[1]=Dr.y,s[5]=Rh.y,s[9]=Fi.y,s[2]=Dr.z,s[6]=Rh.z,s[10]=Fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],d=i[2],v=i[6],g=i[10],m=i[14],_=i[3],M=i[7],S=i[11],R=i[15],w=s[0],x=s[4],E=s[8],P=s[12],L=s[1],O=s[5],k=s[9],F=s[13],G=s[2],q=s[6],$=s[10],W=s[14],te=s[3],X=s[7],ne=s[11],Se=s[15];return r[0]=a*w+o*L+l*G+c*te,r[4]=a*x+o*O+l*q+c*X,r[8]=a*E+o*k+l*$+c*ne,r[12]=a*P+o*F+l*W+c*Se,r[1]=h*w+u*L+f*G+p*te,r[5]=h*x+u*O+f*q+p*X,r[9]=h*E+u*k+f*$+p*ne,r[13]=h*P+u*F+f*W+p*Se,r[2]=d*w+v*L+g*G+m*te,r[6]=d*x+v*O+g*q+m*X,r[10]=d*E+v*k+g*$+m*ne,r[14]=d*P+v*F+g*W+m*Se,r[3]=_*w+M*L+S*G+R*te,r[7]=_*x+M*O+S*q+R*X,r[11]=_*E+M*k+S*$+R*ne,r[15]=_*P+M*F+S*W+R*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],d=e[3],v=e[7],g=e[11],m=e[15],_=l*p-c*f,M=o*p-c*u,S=o*f-l*u,R=a*p-c*h,w=a*f-l*h,x=a*u-o*h;return t*(v*_-g*M+m*S)-i*(d*_-g*R+m*w)+s*(d*M-v*R+m*x)-r*(d*S-v*w+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],d=e[12],v=e[13],g=e[14],m=e[15],_=t*o-i*a,M=t*l-s*a,S=t*c-r*a,R=i*l-s*o,w=i*c-r*o,x=s*c-r*l,E=h*v-u*d,P=h*g-f*d,L=h*m-p*d,O=u*g-f*v,k=u*m-p*v,F=f*m-p*g,G=_*F-M*k+S*O+R*L-w*P+x*E;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/G;return e[0]=(o*F-l*k+c*O)*q,e[1]=(s*k-i*F-r*O)*q,e[2]=(v*x-g*w+m*R)*q,e[3]=(f*w-u*x-p*R)*q,e[4]=(l*L-a*F-c*P)*q,e[5]=(t*F-s*L+r*P)*q,e[6]=(g*S-d*x-m*M)*q,e[7]=(h*x-f*S+p*M)*q,e[8]=(a*k-o*L+c*E)*q,e[9]=(i*L-t*k-r*E)*q,e[10]=(d*w-v*S+m*_)*q,e[11]=(u*S-h*w-p*_)*q,e[12]=(o*P-a*O-l*E)*q,e[13]=(t*O-i*P+s*E)*q,e[14]=(v*M-d*R-g*_)*q,e[15]=(h*R-u*M+f*_)*q,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,d=r*u,v=a*h,g=a*u,m=o*u,_=l*c,M=l*h,S=l*u,R=i.x,w=i.y,x=i.z;return s[0]=(1-(v+m))*R,s[1]=(p+S)*R,s[2]=(d-M)*R,s[3]=0,s[4]=(p-S)*w,s[5]=(1-(f+m))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(d+M)*x,s[9]=(g-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ao.set(s[0],s[1],s[2]).length(),o=ao.set(s[4],s[5],s[6]).length(),l=ao.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fs.copy(this);let c=1/a,h=1/o,u=1/l;return fs.elements[0]*=c,fs.elements[1]*=c,fs.elements[2]*=c,fs.elements[4]*=h,fs.elements[5]*=h,fs.elements[6]*=h,fs.elements[8]*=u,fs.elements[9]*=u,fs.elements[10]*=u,t.setFromRotationMatrix(fs),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Zi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),d,v;if(l)d=r/(a-r),v=a*r/(a-r);else if(o===Zi)d=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Eo)d=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Zi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s),d,v;if(l)d=1/(a-r),v=a/(a-r);else if(o===Zi)d=-2/(a-r),v=-(a+r)/(a-r);else if(o===Eo)d=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Du.prototype.isMatrix4=!0;var Be=Du,ao=new N,fs=new Be,l1=new N(0,0,0),c1=new N(1,1,1),Dr=new N,Rh=new N,Fi=new N,lb=new Be,cb=new it,dr=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lb.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lb,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cb.setFromEuler(this),this.setFromQuaternion(cb,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dr.DEFAULT_ORDER="XYZ";var Kl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},h1=0,hb=new N,oo=new it,ar=new Be,Ch=new N,Rl=new N,u1=new N,f1=new it,ub=new N(1,0,0),fb=new N(0,1,0),db=new N(0,0,1),pb={type:"added"},d1={type:"removed"},lo={type:"childadded",child:null},np={type:"childremoved",child:null},ip=!0,sp=!0,Yt=class n extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new dr,i=new it,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ze}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=ip,this.matrixWorldAutoUpdate=sp,this.matrixWorldNeedsUpdate=!1,this.layers=new Kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.multiply(oo),this}rotateOnWorldAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.premultiply(oo),this}rotateX(e){return this.rotateOnAxis(ub,e)}rotateY(e){return this.rotateOnAxis(fb,e)}rotateZ(e){return this.rotateOnAxis(db,e)}translateOnAxis(e,t){return hb.copy(e).applyQuaternion(this.quaternion),this.position.add(hb.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ub,e)}translateY(e){return this.translateOnAxis(fb,e)}translateZ(e){return this.translateOnAxis(db,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ar.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ch.copy(e):Ch.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ar.lookAt(Rl,Ch,this.up):ar.lookAt(Ch,Rl,this.up),this.quaternion.setFromRotationMatrix(ar),s&&(ar.extractRotation(s.matrixWorld),oo.setFromRotationMatrix(ar),this.quaternion.premultiply(oo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pb),lo.child=e,this.dispatchEvent(lo),lo.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(d1),np.child=e,this.dispatchEvent(np),np.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ar.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ar.multiply(e.parent.matrixWorld)),e.applyMatrix4(ar),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pb),lo.child=e,this.dispatchEvent(lo),lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rl,e,u1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rl,f1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),d=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ip}static set DEFAULT_MATRIX_AUTO_UPDATE(e){$i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ip=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){$i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sp=e}};Yt.DEFAULT_UP=new N(0,1,0);var qt=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},p1={type:"move"},Po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Lx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},pa={h:0,s:0,l:0};function rp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var we=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=rt.workingColorSpace){if(e=sm(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=rp(a,r,e+1/3),this.g=rp(a,r,e),this.b=rp(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function i(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let i=Lx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=wo(e.r),this.g=wo(e.g),this.b=wo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return rt.workingToColorSpace(jn.copy(this),e),Math.round(ct(jn.r*255,0,255))*65536+Math.round(ct(jn.g*255,0,255))*256+Math.round(ct(jn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(jn.copy(this),t);let i=jn.r,s=jn.g,r=jn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=It){rt.workingToColorSpace(jn.copy(this),e);let t=jn.r,i=jn.g,s=jn.b;return e!==It?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(pa),ds.s===0&&(ds.h=pa.h),pa.s===0&&(pa.h=ds.h);let i=Hl(ds.h,pa.h,t),s=Hl(ds.s,pa.s,t),r=Hl(ds.l,pa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new we;we.NAMES=Lx;var jl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new we(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zr=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dr,this.environmentIntensity=1,this.environmentRotation=new dr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ps=new N,or=new N,ap=new N,lr=new N,co=new N,ho=new N,mb=new N,op=new N,lp=new N,cp=new N,hp=new dt,up=new dt,fp=new dt,Io=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ps.subVectors(e,t),s.cross(ps);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ps.subVectors(s,t),or.subVectors(i,t),ap.subVectors(e,t);let a=ps.dot(ps),o=ps.dot(or),l=ps.dot(ap),c=or.dot(or),h=or.dot(ap),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,d=(a*h-o*l)*f;return r.set(1-p-d,d,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,lr)===null?!1:lr.x>=0&&lr.y>=0&&lr.x+lr.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,lr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,lr.x),l.addScaledVector(a,lr.y),l.addScaledVector(o,lr.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return hp.setScalar(0),up.setScalar(0),fp.setScalar(0),hp.fromBufferAttribute(e,t),up.fromBufferAttribute(e,i),fp.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hp,r.x),a.addScaledVector(up,r.y),a.addScaledVector(fp,r.z),a}static isFrontFacing(e,t,i,s){return ps.subVectors(i,t),or.subVectors(e,t),ps.cross(or).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ps.subVectors(this.c,this.b),or.subVectors(this.a,this.b),ps.cross(or).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;co.subVectors(s,i),ho.subVectors(r,i),op.subVectors(e,i);let l=co.dot(op),c=ho.dot(op);if(l<=0&&c<=0)return t.copy(i);lp.subVectors(e,s);let h=co.dot(lp),u=ho.dot(lp);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(co,a);cp.subVectors(e,r);let p=co.dot(cp),d=ho.dot(cp);if(d>=0&&p<=d)return t.copy(r);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(ho,o);let g=h*d-p*u;if(g<=0&&u-h>=0&&p-d>=0)return mb.subVectors(r,s),o=(u-h)/(u-h+(p-d)),t.copy(s).addScaledVector(mb,o);let m=1/(g+v+f);return a=v*m,o=f*m,t.copy(i).addScaledVector(co,a).addScaledVector(ho,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ms.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ms.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ms.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ms):ms.fromBufferAttribute(r,a),ms.applyMatrix4(e.matrixWorld),this.expandByPoint(ms);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lh.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lh.copy(i.boundingBox)),Lh.applyMatrix4(e.matrixWorld),this.union(Lh)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ms),ms.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Cl),Ph.subVectors(this.max,Cl),uo.subVectors(e.a,Cl),fo.subVectors(e.b,Cl),po.subVectors(e.c,Cl),!dp(m1,uo,fo,po,Ph)))return!1;Fr.subVectors(fo,uo),Or.subVectors(po,fo),ma.subVectors(uo,po);let t=[0,-Fr.z,Fr.y,0,-Or.z,Or.y,0,-ma.z,ma.y,Fr.z,0,-Fr.x,Or.z,0,-Or.x,ma.z,0,-ma.x,-Fr.y,Fr.x,0,-Or.y,Or.x,0,-ma.y,ma.x,0];return dp(t,uo,fo,po,Ph)?(Ih.crossVectors(Fr,Or),t=[Ih.x,Ih.y,Ih.z],dp(t,uo,fo,po,Ph)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ms).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ms).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cr=[new N,new N,new N,new N,new N,new N,new N,new N],ms=new N,Lh=new Gn,uo=new N,fo=new N,po=new N,Fr=new N,Or=new N,ma=new N,Cl=new N,Ph=new N,Ih=new N,ga=new N,m1=[1,0,0,0,1,0,0,0,1];function dp(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ga.fromArray(n,r);let o=s.x*Math.abs(ga.x)+s.y*Math.abs(ga.y)+s.z*Math.abs(ga.z),l=e.dot(ga),c=t.dot(ga),h=i.dot(ga);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fn=new N,Nh=new Oe,g1=0,dn=class extends bs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=nm,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=e!==void 0?Af(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Nh.fromBufferAttribute(this,t),Nh.applyMatrix3(e),this.setXY(t,Nh.x,Nh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):am(e,this.array)}};var No=class extends dn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Do=class extends dn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Xt=class extends dn{constructor(e,t,i){super(new Float32Array(e),t,i)}},b1=new Gn,Ll=new N,pp=new N,_i=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):b1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ll.subVectors(e,this.center);let t=Ll.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ll,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ll.copy(e.center).add(pp)),this.expandByPoint(Ll.copy(e.center).sub(pp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},x1=0,Yi=new Be,mp=new Yt,mo=new N,Oi=new Gn,Pl=new Gn,Cs=new N,Dh=new N,Fh=new N,on=class n extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gy(e)?Do:No)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yi.makeRotationFromQuaternion(e),this.applyMatrix4(Yi),this}rotateX(e){return Yi.makeRotationX(e),this.applyMatrix4(Yi),this}rotateY(e){return Yi.makeRotationY(e),this.applyMatrix4(Yi),this}rotateZ(e){return Yi.makeRotationZ(e),this.applyMatrix4(Yi),this}translate(e,t,i){return Yi.makeTranslation(e,t,i),this.applyMatrix4(Yi),this}scale(e,t,i){return Yi.makeScale(e,t,i),this.applyMatrix4(Yi),this}lookAt(e){return mp.lookAt(e),mp.updateMatrix(),this.applyMatrix4(mp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Oi.setFromBufferAttribute(r),this.morphTargetsRelative?(Dh.addVectors(this.boundingBox.min,Oi.min),Fh.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint(Dh),this.boundingBox.expandByPoint(Fh)):(this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Oi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Pl.setFromBufferAttribute(o),this.morphTargetsRelative?(Dh.addVectors(Oi.min,Pl.min),Fh.addVectors(Oi.max,Pl.max),Oi.expandByPoint(Dh),Oi.expandByPoint(Fh)):(Oi.expandByPoint(Pl.min),Oi.expandByPoint(Pl.max))}Oi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Cs.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Cs));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Cs.fromBufferAttribute(o,c),l&&(mo.fromBufferAttribute(e,c),Cs.add(mo)),s=Math.max(s,i.distanceToSquared(Cs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new dn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new N,l[P]=new N;let h=new N,u=new N,f=new N,p=new Oe,d=new Oe,v=new Oe,g=new N,m=new N;function _(P,L,O){c[P]=c[L]=c[O]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,L),f.fromBufferAttribute(i,O),p.fromBufferAttribute(r,P),d.fromBufferAttribute(r,L),v.fromBufferAttribute(r,O),u.sub(h),f.sub(h),d.sub(p),v.sub(p);let k=1/(d.x*v.y-v.x*d.y);isFinite(k)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(k),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(k),o[P].add(g),o[L].add(g),o[O].add(g),l[P].add(m),l[L].add(m),l[O].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,L=M.length;P<L;++P){let O=M[P],k=O.start,F=O.count;for(let G=k,q=Math.min(e.count,k+F);G<q;G+=3)_(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let S=new N,R=new N,w=new N,x=new N;function E(P){w.fromBufferAttribute(s,P),x.copy(w);let L=o[P];S.copy(L),S.sub(w.multiplyScalar(w.dot(L))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),R.crossVectors(x,L);let k=R.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,k)}for(let P=0,L=i.count;P<L;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,p=e.count;f<p;f+=3){let d=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Cs.fromBufferAttribute(e,t),Cs.normalize(),e.setXYZ(t,Cs.x,Cs.y,Cs.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let m=0;m<h;m++)f[d++]=c[p++]}return new dn(f,h,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nm,this.updateRanges=[],this.version=0,this.uuid=Bs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gb(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gb(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function gb(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Bs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ai=new N,Gr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Af(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.applyMatrix4(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.applyNormalMatrix(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.transformDirection(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ql("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new dn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ql("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):am(e,this.data.array)}},gp=new N,v1=new N,_1=new Ze,gs=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=gp.subVectors(i,t).cross(v1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(gp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||_1.getNormalMatrix(e),s=this.coplanarPoint(gp).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},y1=0,li=class extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=Kr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Up,this.blendDst=dc,this.blendEquation=Ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=To,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_x,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lu,this.stencilZFail=lu,this.stencilZPass=lu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new we().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new gs().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ui=class extends li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},go,Il=new N,bo=new N,xo=new N,vo=new Oe,Nl=new Oe,Px=new Be,Oh=new N,Dl=new N,Uh=new N,bb=new Oe,bp=new Oe,xb=new Oe,pn=class extends Yt{constructor(e=new Ui){if(super(),this.isSprite=!0,this.type="Sprite",go===void 0){go=new on;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new wa(t,5);go.setIndex([0,1,2,0,2,3]),go.setAttribute("position",new Gr(i,3,0,!1)),go.setAttribute("uv",new Gr(i,2,3,!1))}this.geometry=go,this.material=e,this.center=new Oe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bo.setFromMatrixScale(this.matrixWorld),Px.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bo.multiplyScalar(-xo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;kh(Oh.set(-.5,-.5,0),xo,a,bo,s,r),kh(Dl.set(.5,-.5,0),xo,a,bo,s,r),kh(Uh.set(.5,.5,0),xo,a,bo,s,r),bb.set(0,0),bp.set(1,0),xb.set(1,1);let o=e.ray.intersectTriangle(Oh,Dl,Uh,!1,Il);if(o===null&&(kh(Dl.set(-.5,.5,0),xo,a,bo,s,r),bp.set(0,1),o=e.ray.intersectTriangle(Oh,Uh,Dl,!1,Il),o===null))return;let l=e.ray.origin.distanceTo(Il);l<e.near||l>e.far||t.push({distance:l,point:Il.clone(),uv:Io.getInterpolation(Il,Oh,Dl,Uh,bb,bp,xb,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function kh(n,e,t,i,s,r){vo.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Nl.x=r*vo.x-s*vo.y,Nl.y=s*vo.x+r*vo.y):Nl.copy(vo),n.copy(e),n.x+=Nl.x,n.y+=Nl.y,n.applyMatrix4(Px)}var hr=new N,xp=new N,Bh=new N,zh=new N,Ta=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hr.copy(this.origin).addScaledVector(this.direction,t),hr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){xp.copy(e).add(t).multiplyScalar(.5),Bh.copy(t).sub(e).normalize(),zh.copy(this.origin).sub(xp);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Bh),o=zh.dot(this.direction),l=-zh.dot(Bh),c=zh.lengthSq(),h=Math.abs(1-a*a),u,f,p,d;if(h>0)if(u=a*l-o,f=a*o-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xp).addScaledVector(Bh,f),p}intersectSphere(e,t){if(e.radius<0)return null;hr.subVectors(e.center,this.origin);let i=hr.dot(this.direction),s=hr.dot(hr)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,hr)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,p=e.z-a.z,d=t.x-a.x,v=t.y-a.y,g=t.z-a.z,m=i.x-a.x,_=i.y-a.y,M=i.z-a.z,S=Math.abs(l),R=Math.abs(c),w=Math.abs(h),x,E,P,L,O,k,F,G,q,$,W,te;if(S>=R&&S>=w?(P=l,k=u,q=d,te=m,l>=0?(x=c,E=h,L=f,O=p,F=v,G=g,$=_,W=M):(x=h,E=c,L=p,O=f,F=g,G=v,$=M,W=_)):R>=w?(P=c,k=f,q=v,te=_,c>=0?(x=h,E=l,L=p,O=u,F=g,G=d,$=M,W=m):(x=l,E=h,L=u,O=p,F=d,G=g,$=m,W=M)):(P=h,k=p,q=g,te=M,h>=0?(x=l,E=c,L=u,O=f,F=d,G=v,$=m,W=_):(x=c,E=l,L=f,O=u,F=v,G=d,$=_,W=m)),P===0)return null;let X=x/P,ne=E/P,Se=1/P,Ae=L-X*k,ft=O-ne*k,Z=F-X*q,ve=G-ne*q,Ce=$-X*te,Ve=W-ne*te,_e=Ce*ve-Ve*Z,et=Ae*Ve-ft*Ce,hn=Z*ft-ve*Ae;if(s){if(_e<0||et<0||hn<0)return null}else if((_e<0||et<0||hn<0)&&(_e>0||et>0||hn>0))return null;let qe=_e+et+hn;if(qe===0)return null;let wt=Se*(_e*k+et*q+hn*te);return(qe>0?wt<0:wt>0)?null:this.at(wt/qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=kp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vb=new Be,ba=new Ta,Gh=new _i,_b=new N,Hh=new N,Vh=new N,Wh=new N,yb=new N,Mb=new N,Sb=new N,qh=new Oe,Xh=new Oe,Kh=new Oe,vp=new dt,jh=new dt,wb=new N,Yh=new N,ht=class extends Yt{constructor(e=new on,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){jh.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(vp.fromBufferAttribute(a[c],t),o?jh.addScaledVector(vp,u):jh.addScaledVector(vp.sub(i),u))}i.add(jh)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gh.copy(i.boundingSphere),Gh.applyMatrix4(r),ba.copy(e.ray).recast(e.near),!(Gh.containsPoint(ba.origin)===!1&&(ba.intersectSphere(Gh,_b)===null||ba.origin.distanceToSquared(_b)>(e.far-e.near)**2))&&(vb.copy(r).invert(),ba.copy(e.ray).applyMatrix4(vb),!(i.boundingBox!==null&&ba.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ba)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,v=f.length;d<v;d++){let g=f[d],m=a[g.materialIndex],_=Math.max(g.start,p.start),M=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let S=_,R=M;S<R;S+=3){let w=o.getX(S),x=o.getX(S+1),E=o.getX(S+2);s=Jh(this,m,e,i,c,h,u,w,x,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=d,m=v;g<m;g+=3){let _=o.getX(g),M=o.getX(g+1),S=o.getX(g+2);s=Jh(this,a,e,i,c,h,u,_,M,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,v=f.length;d<v;d++){let g=f[d],m=a[g.materialIndex],_=Math.max(g.start,p.start),M=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let S=_,R=M;S<R;S+=3){let w=S,x=S+1,E=S+2;s=Jh(this,m,e,i,c,h,u,w,x,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=d,m=v;g<m;g+=3){let _=g,M=g+1,S=g+2;s=Jh(this,a,e,i,c,h,u,_,M,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function M1(n,e,t,i,s,r,a,o){let l;if(e.side===ui?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Qi,o),l===null)return null;Yh.copy(o),Yh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Yh);return c<t.near||c>t.far?null:{distance:c,point:Yh.clone(),object:n}}function Jh(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Hh),n.getVertexAttribute("position",l,Vh),n.getVertexAttribute("position",c,Wh);let h=M1(n,e,t,i,Hh,Vh,Wh,wb);if(h){let u=new N;Io.getBarycoord(wb,Hh,Vh,Wh,u),s&&(n.getVertexAttribute("uv",o,qh),n.getVertexAttribute("uv",l,Xh),n.getVertexAttribute("uv",c,Kh),h.uv=new Oe().addScaledVector(qh,u.x).addScaledVector(Xh,u.y).addScaledVector(Kh,u.z)),r&&(n.getVertexAttribute("uv1",o,qh),n.getVertexAttribute("uv1",l,Xh),n.getVertexAttribute("uv1",c,Kh),h.uv1=new Oe().addScaledVector(qh,u.x).addScaledVector(Xh,u.y).addScaledVector(Kh,u.z)),a&&(n.getVertexAttribute("normal",o,yb),n.getVertexAttribute("normal",l,Mb),n.getVertexAttribute("normal",c,Sb),h.normal=new N().addScaledVector(yb,u.x).addScaledVector(Mb,u.y).addScaledVector(Sb,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new N,materialIndex:0};Io.getNormal(Hh,Vh,Wh,f.normal),h.face=f,h.barycoord=u}return h}var Fl=new dt,Tb=new dt,Ab=new dt,Eb=new dt,Ol=new dt,Zh=new N,_p=new _i,Rb=new Be,yp=new Ta,Yl=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tp,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Zh),this.boundingBox.expandByPoint(Zh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _i),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Zh),this.boundingSphere.expandByPoint(Zh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_p.copy(this.boundingSphere),_p.applyMatrix4(s),e.ray.intersectsSphere(_p)!==!1&&(Rb.copy(s).invert(),yp.copy(e.ray).applyMatrix4(Rb),!(this.boundingBox!==null&&yp.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yp)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Ol.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Ol),i.x=Ol.x,i.y=Ol.y,i.z=Ol.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===mx?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Tb.fromBufferAttribute(s.attributes.skinIndex,e),Ab.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Fl.copy(t),t.set(0,0,0,0)):(Fl.set(t.x,t.y,t.z,1),t.set(0,0,0)),Fl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Ab.getComponent(r);if(a!==0){let o=Tb.getComponent(r);Eb.copy(Fl).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(Eb,a)}}return t.isVector4&&(t.w=Fl.w),t.applyMatrix4(this.bindMatrixInverse)}},Fo=class extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Oo=class extends Tn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Nt,h=Nt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cb=new Be,S1=new Be,Jl=class n{constructor(e=[],t=[]){this.uuid=Bs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Be;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:S1;Cb.multiplyMatrices(o,t[r]),Cb.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Oo(t,e,e,ts,fi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Fe("Skeleton: No bone found with UUID:",r),a=new Fo),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},ci=class extends dn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_o=new Be,Lb=new Be,$h=[],Pb=new Gn,w1=new Be,Ul=new ht,kl=new _i,Yn=class extends ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,w1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_o),Pb.copy(e.boundingBox).applyMatrix4(_o),this.boundingBox.union(Pb)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_o),kl.copy(e.boundingSphere).applyMatrix4(_o),this.boundingSphere.union(kl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ul.geometry=this.geometry,Ul.material=this.material,Ul.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kl.copy(this.boundingSphere),kl.applyMatrix4(i),e.ray.intersectsSphere(kl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_o),Lb.multiplyMatrices(i,_o),Ul.matrixWorld=Lb,Ul.raycast(e,$h);for(let a=0,o=$h.length;a<o;a++){let l=$h[a];l.instanceId=r,l.object=this,t.push(l)}$h.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oo(new Float32Array(s*this.count),s,this.count,Gu,fi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xa=new _i,T1=new Oe(.5,.5),Qh=new N,Hr=class{constructor(e=new gs,t=new gs,i=new gs,s=new gs,r=new gs,a=new gs){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],v=r[9],g=r[10],m=r[11],_=r[12],M=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,p-h,m-d,R-_).normalize(),s[1].setComponents(c+a,p+h,m+d,R+_).normalize(),s[2].setComponents(c+o,p+u,m+v,R+M).normalize(),s[3].setComponents(c-o,p-u,m-v,R-M).normalize(),i)s[4].setComponents(l,f,g,S).normalize(),s[5].setComponents(c-l,p-f,m-g,R-S).normalize();else if(s[4].setComponents(c-l,p-f,m-g,R-S).normalize(),t===Zi)s[5].setComponents(c+l,p+f,m+g,R+S).normalize();else if(t===Eo)s[5].setComponents(l,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xa)}intersectsSprite(e){xa.center.set(0,0,0);let t=T1.distanceTo(e.center);return xa.radius=.7071067811865476+t,xa.applyMatrix4(e.matrixWorld),this.intersectsSphere(xa)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Qh.x=s.normal.x>0?e.max.x:e.min.x,Qh.y=s.normal.y>0?e.max.y:e.min.y,Qh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ib=new Be,vu=class n{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ib.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Hr),i[s].setFromProjectionMatrix(Ib,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Uo=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_u=new N,yu=new N,Nb=new Be,Bl=new Ta,eu=new _i,Mp=new N,Db=new N,Aa=class extends Yt{constructor(e=new on,t=new Uo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)_u.fromBufferAttribute(t,s-1),yu.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=_u.distanceTo(yu);e.setAttribute("lineDistance",new Xt(i,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eu.copy(i.boundingSphere),eu.applyMatrix4(s),eu.radius+=r,e.ray.intersectsSphere(eu)===!1)return;Nb.copy(s).invert(),Bl.copy(e.ray).applyMatrix4(Nb);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let v=p,g=d-1;v<g;v+=c){let m=h.getX(v),_=h.getX(v+1),M=tu(this,e,Bl,l,m,_,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(d-1),g=h.getX(p),m=tu(this,e,Bl,l,v,g,d-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let v=p,g=d-1;v<g;v+=c){let m=tu(this,e,Bl,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=tu(this,e,Bl,l,d-1,p,d-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function tu(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(_u.fromBufferAttribute(o,s),yu.fromBufferAttribute(o,r),t.distanceSqToSegment(_u,yu,Mp,Db)>i)return;Mp.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Mp);if(!(c<e.near||c>e.far))return{distance:c,point:Db.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Fb=new N,Ob=new N,Zl=class extends Aa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Fb.fromBufferAttribute(t,s),Ob.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Fb.distanceTo(Ob);e.setAttribute("lineDistance",new Xt(i,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},$l=class extends Aa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ko=class extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ub=new Be,Ep=new Ta,nu=new _i,iu=new N,Ql=class extends Yt{constructor(e=new on,t=new ko){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nu.copy(i.boundingSphere),nu.applyMatrix4(s),nu.radius+=r,e.ray.intersectsSphere(nu)===!1)return;Ub.copy(s).invert(),Ep.copy(e.ray).applyMatrix4(Ub);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=f,v=p;d<v;d++){let g=c.getX(d);iu.fromBufferAttribute(u,g),kb(iu,g,l,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let d=f,v=p;d<v;d++)iu.fromBufferAttribute(u,d),kb(iu,d,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kb(n,e,t,i,s,r,a){let o=Ep.distanceSqToPoint(n);if(o<t){let l=new N;Ep.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ec=class extends Tn{constructor(e=[],t=_r,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vr=class extends Tn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pr=class extends Tn{constructor(e,t,i=_s,s,r,a,o=Nt,l=Nt,c,h=Is,u=1){if(h!==Is&&h!==ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tc=class extends pr{constructor(e,t=_s,i=_r,s,r,a=Nt,o=Nt,l,c=Is){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nc=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bo=class n extends on{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,i,t,e,a,r,0),d("z","y","x",1,-1,i,t,-e,a,r,1),d("x","z","y",1,1,e,i,t,s,a,2),d("x","z","y",1,-1,e,i,-t,s,a,3),d("x","y","z",1,-1,e,t,i,s,r,4),d("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function d(v,g,m,_,M,S,R,w,x,E,P){let L=S/x,O=R/E,k=S/2,F=R/2,G=w/2,q=x+1,$=E+1,W=0,te=0,X=new N;for(let ne=0;ne<$;ne++){let Se=ne*O-F;for(let Ae=0;Ae<q;Ae++){let ft=Ae*L-k;X[v]=ft*_,X[g]=Se*M,X[m]=G,c.push(X.x,X.y,X.z),X[v]=0,X[g]=0,X[m]=w>0?1:-1,h.push(X.x,X.y,X.z),u.push(Ae/x),u.push(1-ne/E),W+=1}}for(let ne=0;ne<E;ne++)for(let Se=0;Se<x;Se++){let Ae=f+Se+q*ne,ft=f+Se+q*(ne+1),Z=f+(Se+1)+q*(ne+1),ve=f+(Se+1)+q*ne;l.push(Ae,ft,ve),l.push(ft,Z,ve),te+=6}o.addGroup(p,te,P),p+=te,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ic=class n extends on{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,h=new Oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(o,3)),this.setAttribute("uv",new Xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zo=class n extends on{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,v=[],g=i/2,m=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(p,2));function _(){let S=new N,R=new N,w=0,x=(t-e)/i;for(let E=0;E<=r;E++){let P=[],L=E/r,O=L*(t-e)+e;for(let k=0;k<=s;k++){let F=k/s,G=F*l+o,q=Math.sin(G),$=Math.cos(G);R.x=O*q,R.y=-L*i+g,R.z=O*$,u.push(R.x,R.y,R.z),S.set(q,x,$).normalize(),f.push(S.x,S.y,S.z),p.push(F,1-L),P.push(d++)}v.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let L=v[P][E],O=v[P+1][E],k=v[P+1][E+1],F=v[P][E+1];(e>0||P!==0)&&(h.push(L,O,F),w+=3),(t>0||P!==r-1)&&(h.push(O,k,F),w+=3)}c.addGroup(m,w,0),m+=w}function M(S){let R=d,w=new Oe,x=new N,E=0,P=S===!0?e:t,L=S===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*L,0),f.push(0,L,0),p.push(.5,.5),d++;let O=d;for(let k=0;k<=s;k++){let G=k/s*l+o,q=Math.cos(G),$=Math.sin(G);x.x=P*$,x.y=g*L,x.z=P*q,u.push(x.x,x.y,x.z),f.push(0,L,0),w.x=q*.5+.5,w.y=$*.5*L+.5,p.push(w.x,w.y),d++}for(let k=0;k<s;k++){let F=R+k,G=O+k;S===!0?h.push(G,G+1,F):h.push(G+1,G,F),E+=3}c.addGroup(m,E,S===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Go=class n extends zo{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sc=class n extends on{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new N,S=new N,R=new N;for(let w=0;w<t.length;w+=3)p(t[w+0],M),p(t[w+1],S),p(t[w+2],R),l(M,S,R,_)}function l(_,M,S,R){let w=R+1,x=[];for(let E=0;E<=w;E++){x[E]=[];let P=_.clone().lerp(S,E/w),L=M.clone().lerp(S,E/w),O=w-E;for(let k=0;k<=O;k++)k===0&&E===w?x[E][k]=P:x[E][k]=P.clone().lerp(L,k/O)}for(let E=0;E<w;E++)for(let P=0;P<2*(w-E)-1;P++){let L=Math.floor(P/2);P%2===0?(f(x[E][L+1]),f(x[E+1][L]),f(x[E][L])):(f(x[E][L+1]),f(x[E+1][L+1]),f(x[E+1][L]))}}function c(_){let M=new N;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(_),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function h(){let _=new N;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let S=g(_)/2/Math.PI+.5,R=m(_)/Math.PI+.5;a.push(S,1-R)}d(),u()}function u(){for(let _=0;_<a.length;_+=6){let M=a[_+0],S=a[_+2],R=a[_+4],w=Math.max(M,S,R),x=Math.min(M,S,R);w>.9&&x<.1&&(M<.2&&(a[_+0]+=1),S<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,M){let S=_*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function d(){let _=new N,M=new N,S=new N,R=new N,w=new Oe,x=new Oe,E=new Oe;for(let P=0,L=0;P<r.length;P+=9,L+=6){_.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),S.set(r[P+6],r[P+7],r[P+8]),w.set(a[L+0],a[L+1]),x.set(a[L+2],a[L+3]),E.set(a[L+4],a[L+5]),R.copy(_).add(M).add(S).divideScalar(3);let O=g(R);v(w,L+0,_,O),v(x,L+2,M,O),v(E,L+4,S,O)}}function v(_,M,S,R){R<0&&_.x===1&&(a[M]=_.x-1),S.x===0&&S.z===0&&(a[M]=R/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},rc=class n extends sc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ea=class n extends sc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Dn=class n extends on{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,p=[],d=[],v=[],g=[];for(let m=0;m<h;m++){let _=m*f-a;for(let M=0;M<c;M++){let S=M*u-r;d.push(S,-_,0),v.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let M=_+c*m,S=_+c*(m+1),R=_+1+c*(m+1),w=_+1+c*m;p.push(M,S,w),p.push(S,R,w)}this.setIndex(p),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Da(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Bb(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Bb(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Jn(n){let e={};for(let t=0;t<n.length;t++){let i=Da(n[t]);for(let s in i)e[s]=i[s]}return e}function Bb(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function A1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function om(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Ix={clone:Da,merge:Jn},E1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E1,this.fragmentShader=R1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Da(e.uniforms),this.uniformsGroups=A1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new we().setHex(s.value);break;case"v2":this.uniforms[i].value=new Oe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Be().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mu=class extends nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fn=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tf,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hi=class extends Fn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return $i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){$i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Su=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wu=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function kr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function zl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function C1(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function zb(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=n[o+l]}return s}function L1(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var Ns=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tu=class extends Ns{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:va,endingEnd:va}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _a:r=e,o=2*t-i;break;case Vl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _a:a=e,l=2*i-t;break;case Vl:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(i-t)/(s-t),v=d*d,g=v*d,m=-f*g+2*f*v-f*d,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*d+1,M=(-1-p)*g+(1.5+p)*v+.5*d,S=p*g-p*v;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+_*a[c+R]+M*a[l+R]+S*a[u+R];return r}},ac=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Au=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Eu=class extends Ns{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(i-t)/(s-t),v=1-d;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*d;return r}let f=o*2,p=e-1;for(let d=0;d!==o;++d){let v=a[c+d],g=a[l+d],m=p*f+d*2,_=u[m],M=u[m+1],S=e*f+d*2,R=h[S],w=h[S+1],x=I1(i,t,_,R,s);r[d]=Nx(x,v,M,w,g)}return r}};function Nx(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function P1(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function I1(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Nx(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=P1(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=kr(t,this.TimeBufferType),this.values=kr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:kr(e.times,Array),values:kr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),zl(e.settings)&&(i.settings={inTangents:kr(e.settings.inTangents,Array),outTangents:kr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Au(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Eu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case Ma:t=this.InterpolantFactoryMethodLinear;break;case ou:t=this.InterpolantFactoryMethodSmooth;break;case Ap:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Fe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return ou;case this.InterpolantFactoryMethodBezier:return Ap}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;zl(this.settings)&&(Gb(this.settings.inTangents,e),Gb(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;zl(this.settings)&&(Hb(this.settings.inTangents,e),Hb(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Vy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ou,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,f=u-i,p=u+i;for(let d=0;d!==i;++d){let v=t[u+d];if(v!==t[f+d]||v!==t[p+d]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,zl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gb(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Hb(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Ma;var mr=class extends yi{constructor(e,t,i){super(e,t,i)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=ya;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};oc.prototype.ValueTypeName="color";var gr=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};gr.prototype.ValueTypeName="number";var Ru=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)it.slerpFlat(r,0,a,c-o,a,c,l);return r}},xs=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ru(this.times,this.values,this.getValueSize(),e)}};xs.prototype.ValueTypeName="quaternion";xs.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends yi{constructor(e,t,i){super(e,t,i)}};br.prototype.ValueTypeName="string";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=ya;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};Ds.prototype.ValueTypeName="vector";var vs=class{constructor(e="",t=-1,i=[],s=wf){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Bs(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(D1(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(yi.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=C1(l);l=zb(l,1,h),c=zb(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new gr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function N1(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gr;case"vector":case"vector2":case"vector3":case"vector4":return Ds;case"color":return oc;case"quaternion":return xs;case"bool":case"boolean":return mr;case"string":return br}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function D1(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=N1(n.type);if(n.times===void 0){let i=[],s=[];L1(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),zl(n.settings)&&(t.settings={inTangents:kr(n.settings.inTangents,Float32Array),outTangents:kr(n.settings.outTangents,Float32Array)}),t}var Ps={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Vb(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Vb(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Vb(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Cu=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dx=new Cu,Fs=class{constructor(e){this.manager=e!==void 0?e:Dx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur={},Rp=class extends Error{constructor(e,t){super(e),this.response=t}},Ho=class extends Fs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ps.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ur[e]!==void 0){ur[e].push({onLoad:t,onProgress:i,onError:s});return}ur[e]=[],ur[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ur[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,d=p!==0,v=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:M,value:S})=>{if(M)m.close();else{v+=S.byteLength;let R=new ProgressEvent("progress",{lengthComputable:d,loaded:v,total:p});for(let w=0,x=h.length;w<x;w++){let E=h[w];E.onProgress&&E.onProgress(R)}m.enqueue(S),_()}},M=>{m.error(M)})}}});return new Response(g)}else throw new Rp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(d=>p.decode(d))}}}).then(c=>{Ps.add(`file:${e}`,c);let h=ur[e];delete ur[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=ur[e];if(h===void 0)throw this.manager.itemError(e),c;delete ur[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yo=new WeakMap,Lu=class extends Fs{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ps.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=yo.get(a);u===void 0&&(u=[],yo.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Ro("img");function l(){h(),t&&t(this);let u=yo.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}yo.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ps.remove(`image:${e}`);let f=yo.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}yo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ps.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Wr=class extends Fs{constructor(e){super(e)}load(e,t,i,s){let r=new Tn,a=new Lu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ra=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},lc=class extends Ra{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sp=new Be,Wb=new N,qb=new N,Vo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wb.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wb),qb.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qb),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Sp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Sp,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Eo||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},su=new N,ru=new it,Ls=new N,cc=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(su,ru,Ls),Ls.x===1&&Ls.y===1&&Ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(su,ru,Ls.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(su,ru,Ls),Ls.x===1&&Ls.y===1&&Ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(su,ru,Ls.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ur=new N,Xb=new Oe,Kb=new Oe,wn=class extends cc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z),Ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z)}getViewSize(e,t){return this.getViewBounds(e,Xb,Kb),t.subVectors(Kb,Xb)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cp=class extends Vo{constructor(){super(new wn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Sa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ca=class extends Ra{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Cp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Lp=class extends Vo{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0}},qr=class extends Ra{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Lp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xr=class extends cc{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pp=class extends Vo{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xr=class extends Ra{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new Pp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var vr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},hc=class extends on{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var wp=new WeakMap,uc=class extends Fs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ps.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{wp.has(a)===!0?(s&&s(wp.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ps.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),wp.set(l,c),Ps.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ps.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Mo=-90,So=1,Wo=class extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Mo,So,e,t);s.layers=this.layers,this.add(s);let r=new wn(Mo,So,e,t);r.layers=this.layers,this.add(r);let a=new wn(Mo,So,e,t);a.layers=this.layers,this.add(a);let o=new wn(Mo,So,e,t);o.layers=this.layers,this.add(o);let l=new wn(Mo,So,e,t);l.layers=this.layers,this.add(l);let c=new wn(Mo,So,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Pu=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Iu=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){it.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let a=this._workIndex*r;it.multiplyQuaternionsFlat(e,a,e,t,e,i),it.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[i+o]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[i+a]*s}}},lm="\\[\\]\\.:\\/",F1=new RegExp("["+lm+"]","g"),cm="[^"+lm+"]",O1="[^"+lm.replace("\\.","")+"]",U1=/((?:WC+[\/:])*)/.source.replace("WC",cm),k1=/(WCOD+)?/.source.replace("WCOD",O1),B1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cm),z1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cm),G1=new RegExp("^"+U1+k1+B1+z1+"$"),H1=["material","materials","bones","map"],au=["__proto__","constructor","prototype"],Ip=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F1,"")}static parseTrackName(e){let t=G1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);H1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(au.includes(i)||au.includes(t.objectIndex)||au.includes(s)||au.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Ip;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nu=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:va,endingEnd:va};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Sf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case bx:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case wf:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,a=i===gx;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===Mf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(i?(s.endingStart=_a,s.endingEnd=_a):(e?s.endingStart=this.zeroSlopeAtStart?_a:va:s.endingStart=Vl,t?s.endingEnd=this.zeroSlopeAtEnd?_a:va:s.endingEnd=Vl),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=i,this}},V1=new Float32Array(1),fc=class extends bs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let f=s[u],p=f.name,d=h.get(p);if(d!==void 0)++d.referenceCount,a[u]=d;else{if(d=a[u],d!==void 0){d._cacheIndex===null&&(++d.referenceCount,this._addInactiveBinding(d,l,p));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;d=new Iu(Tt.create(i,p,v),f.ValueTypeName,f.getValueSize()),++d.referenceCount,this._addInactiveBinding(d,l,p),a[u]=d}o[u].resultBuffer=d.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(i,e)}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,f=(e._localRoot||this._root).uuid;u.delete(f),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(i,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new ac(new Float32Array(2),new Float32Array(2),1,V1),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,a=typeof e=="string"?vs.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=wf),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Nu(this,a,t,i);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?vs.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s.get(i);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(i)}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a of i.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var mm=class mm{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};mm.prototype.isMatrix2=!0;var Np=mm;function hm(n,e,t,i){let s=W1(i);switch(t){case Jp:return n*e;case Gu:return n*e/s.components*s.byteLength;case Hu:return n*e/s.components*s.byteLength;case Yr:return n*e*2/s.components*s.byteLength;case Vu:return n*e*2/s.components*s.byteLength;case Zp:return n*e*3/s.components*s.byteLength;case ts:return n*e*4/s.components*s.byteLength;case Wu:return n*e*4/s.components*s.byteLength;case xc:case vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _c:case yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xu:case ju:return Math.max(n,16)*Math.max(e,8)/4;case qu:case Ku:return Math.max(n,8)*Math.max(e,8)/2;case Yu:case Ju:case $u:case Qu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zu:case Mc:case ef:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nf:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case sf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case af:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case of:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case lf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case uf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ff:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case df:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case pf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case mf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case gf:case bf:case xf:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vf:case _f:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Sc:case yf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function W1(n){switch(n){case Mi:case Xp:return{byteLength:1,components:1};case Ko:case Kp:case Si:return{byteLength:2,components:1};case Bu:case zu:return{byteLength:2,components:4};case _s:case ku:case fi:return{byteLength:4,components:1};case jp:case Yp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nv(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function X1(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,u),l.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let p=0;for(let d=1;d<f.length;d++){let v=f[p],g=f[d];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++p,f[p]=g)}f.length=p+1;for(let d=0,v=f.length;d<v;d++){let g=f[d];n.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var K1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j1=`#ifdef USE_ALPHAHASH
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
#endif`,Y1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,eM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tM=`#ifdef USE_BATCHING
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
#endif`,nM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,aM=`#ifdef USE_IRIDESCENCE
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
#endif`,oM=`#ifdef USE_BUMPMAP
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
#endif`,lM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gM=`#define PI 3.141592653589793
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
} // validated`,bM=`vec3 transformedNormal = objectNormal;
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
#endif`,xM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_M=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,MM="gl_FragColor = linearToOutputTexel( gl_FragColor );",SM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wM=`#ifdef USE_ENVMAP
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
#endif`,TM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,AM=`#ifdef USE_ENVMAP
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
#endif`,EM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,RM=`#ifdef USE_ENVMAP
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
#endif`,CM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,LM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,PM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,IM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,NM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,DM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,FM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,OM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,UM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,kM=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,BM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,GM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,HM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,VM=`PhysicalMaterial material;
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
#endif`,WM=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,qM=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,XM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,KM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jM=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,YM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,JM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$M=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,QM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nS=`#if defined( USE_POINTS_UV )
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
#endif`,iS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aS=`#if defined( USE_MORPHCOLORS )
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
#endif`,oS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lS=`#ifdef USE_MORPHTARGETS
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
#endif`,cS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mS=`#ifdef USE_NORMALMAP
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
#endif`,gS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_S=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,MS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,SS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,TS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ES=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,CS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,PS=`float getShadowMask() {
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
}`,IS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,NS=`#ifdef USE_SKINNING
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
#endif`,DS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FS=`#ifdef USE_SKINNING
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
#endif`,OS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,US=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,BS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zS=`#ifdef USE_TRANSMISSION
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
#endif`,GS=`#ifdef USE_TRANSMISSION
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
#endif`,HS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,XS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,KS=`uniform sampler2D t2D;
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
}`,jS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YS=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$S=`#include <common>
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
}`,QS=`#if DEPTH_PACKING == 3200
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
}`,ew=`#define DISTANCE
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
}`,tw=`#define DISTANCE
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
}`,nw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sw=`uniform float scale;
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
}`,rw=`uniform vec3 diffuse;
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
}`,aw=`#include <common>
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
}`,ow=`uniform vec3 diffuse;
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
}`,lw=`#define LAMBERT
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
}`,cw=`#define LAMBERT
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
}`,hw=`#define MATCAP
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
}`,uw=`#define MATCAP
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
}`,fw=`#define NORMAL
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
}`,dw=`#define NORMAL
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
}`,pw=`#define PHONG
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
}`,mw=`#define PHONG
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
}`,gw=`#define STANDARD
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
}`,bw=`#define STANDARD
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
}`,xw=`#define TOON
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
}`,vw=`#define TOON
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
}`,_w=`uniform float size;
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
}`,yw=`uniform vec3 diffuse;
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
}`,Mw=`#include <common>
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
}`,Sw=`uniform vec3 color;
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
}`,ww=`uniform float rotation;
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
}`,Tw=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:K1,alphahash_pars_fragment:j1,alphamap_fragment:Y1,alphamap_pars_fragment:J1,alphatest_fragment:Z1,alphatest_pars_fragment:$1,aomap_fragment:Q1,aomap_pars_fragment:eM,batching_pars_vertex:tM,batching_vertex:nM,begin_vertex:iM,beginnormal_vertex:sM,bsdfs:rM,iridescence_fragment:aM,bumpmap_pars_fragment:oM,clipping_planes_fragment:lM,clipping_planes_pars_fragment:cM,clipping_planes_pars_vertex:hM,clipping_planes_vertex:uM,color_fragment:fM,color_pars_fragment:dM,color_pars_vertex:pM,color_vertex:mM,common:gM,defaultnormal_vertex:bM,displacementmap_pars_vertex:xM,displacementmap_vertex:vM,emissivemap_fragment:_M,emissivemap_pars_fragment:yM,colorspace_fragment:MM,colorspace_pars_fragment:SM,envmap_fragment:wM,envmap_common_pars_fragment:TM,envmap_pars_fragment:AM,envmap_pars_vertex:EM,envmap_physical_pars_fragment:kM,envmap_vertex:RM,fog_vertex:CM,fog_pars_vertex:LM,fog_fragment:PM,fog_pars_fragment:IM,gradientmap_pars_fragment:NM,lightmap_pars_fragment:DM,lights_lambert_fragment:FM,lights_lambert_pars_fragment:OM,lights_pars_begin:UM,lights_toon_fragment:BM,lights_toon_pars_fragment:zM,lights_phong_fragment:GM,lights_phong_pars_fragment:HM,lights_physical_fragment:VM,lights_physical_pars_fragment:WM,lights_fragment_begin:qM,lights_fragment_maps:XM,lights_fragment_end:KM,lightprobes_pars_fragment:jM,logdepthbuf_fragment:YM,logdepthbuf_pars_fragment:JM,logdepthbuf_pars_vertex:ZM,logdepthbuf_vertex:$M,map_fragment:QM,map_pars_fragment:eS,map_particle_fragment:tS,map_particle_pars_fragment:nS,metalnessmap_fragment:iS,metalnessmap_pars_fragment:sS,morphinstance_vertex:rS,morphcolor_vertex:aS,morphnormal_vertex:oS,morphtarget_pars_vertex:lS,morphtarget_vertex:cS,normal_fragment_begin:hS,normal_fragment_maps:uS,normal_pars_fragment:fS,normal_pars_vertex:dS,normal_vertex:pS,normalmap_pars_fragment:mS,clearcoat_normal_fragment_begin:gS,clearcoat_normal_fragment_maps:bS,clearcoat_pars_fragment:xS,iridescence_pars_fragment:vS,opaque_fragment:_S,packing:yS,premultiplied_alpha_fragment:MS,project_vertex:SS,dithering_fragment:wS,dithering_pars_fragment:TS,roughnessmap_fragment:AS,roughnessmap_pars_fragment:ES,shadowmap_pars_fragment:RS,shadowmap_pars_vertex:CS,shadowmap_vertex:LS,shadowmask_pars_fragment:PS,skinbase_vertex:IS,skinning_pars_vertex:NS,skinning_vertex:DS,skinnormal_vertex:FS,specularmap_fragment:OS,specularmap_pars_fragment:US,tonemapping_fragment:kS,tonemapping_pars_fragment:BS,transmission_fragment:zS,transmission_pars_fragment:GS,uv_pars_fragment:HS,uv_pars_vertex:VS,uv_vertex:WS,worldpos_vertex:qS,background_vert:XS,background_frag:KS,backgroundCube_vert:jS,backgroundCube_frag:YS,cube_vert:JS,cube_frag:ZS,depth_vert:$S,depth_frag:QS,distance_vert:ew,distance_frag:tw,equirect_vert:nw,equirect_frag:iw,linedashed_vert:sw,linedashed_frag:rw,meshbasic_vert:aw,meshbasic_frag:ow,meshlambert_vert:lw,meshlambert_frag:cw,meshmatcap_vert:hw,meshmatcap_frag:uw,meshnormal_vert:fw,meshnormal_frag:dw,meshphong_vert:pw,meshphong_frag:mw,meshphysical_vert:gw,meshphysical_frag:bw,meshtoon_vert:xw,meshtoon_frag:vw,points_vert:_w,points_frag:yw,shadow_vert:Mw,shadow_frag:Sw,sprite_vert:ww,sprite_frag:Tw},Rc=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ec(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bo(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Da(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ui,blending:Pa});r.uniforms.tEquirect.value=t;let a=new ht(s,r),o=t.minFilter;return t.minFilter===Us&&(t.minFilter=en),new Wo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Lf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Wo(1,10,null),this._boxMesh=new ht(new Bo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===_r||e.mapping===jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ox(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ox(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pf(n,e,t){return new Rc(n,{minFilter:Us,generateMipmaps:e,type:Si,colorSpace:oi,depthBuffer:t})}function Zo(n,e,t){return new nn({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:ui,blending:Pa,depthTest:!1,depthWrite:!1})}function Fx(n){return Zo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ox(n){return Zo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Aw=256,Ux=256,Ew=512,xm=class{constructor(e){this._cubeMapGenerator=new Lf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Tc(6/r),16),Aw),o=Math.min(2*a,Ux),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Pf(a,!1,!1),i.texture.minFilter=en);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Rw());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===_r||e.mapping===jr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Tc(s),Ux),Ew);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Rw(){return Zo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var xe={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Gs={basic:{uniforms:Jn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Jn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Jn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Jn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Jn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new we(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Jn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Jn([xe.points,xe.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Jn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Jn([xe.common,xe.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Jn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Jn([xe.sprite,xe.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Jn([xe.common,xe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Jn([xe.lights,xe.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Gs.physical={uniforms:Jn([Gs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Rf={r:0,b:0,g:0},Cw=new Be,iv=new Ze;iv.set(-1,0,0,0,1,0,0,0,1);function Lw(n,e,t,i,s,r){let a=new we(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,p=new WeakMap,d=null;function v(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let x=w.mapping;(x===_r||x===jr||x===mc||x===gc)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(R):w=e.get(w)}return w}function g(R){let w=R.background,x=p.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(R,x));let E=R.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==E){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;d===null&&(d=new xm(n)),x.renderTarget=d.fromTexture(w,E,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function m(R){let w=!1,x=v(R);x===null?M(a,o):x&&x.isColor&&(M(x,1),w=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(R,w){let x=v(w);x&&x.isCubeTexture?(c===void 0&&(c=new ht(new Bo(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Da(Gs.backgroundCube.uniforms),vertexShader:Gs.backgroundCube.vertexShader,fragmentShader:Gs.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cw.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(iv),c.material.toneMapped=rt.getTransfer(x.colorSpace)!==Mt,(h!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ht(new Dn(2,2),new nn({name:"BackgroundMaterial",uniforms:Da(Gs.background.uniforms),vertexShader:Gs.background.vertexShader,fragmentShader:Gs.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=rt.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function M(R,w){R.getRGB(Rf,om(n)),t.buffers.color.setClear(Rf.r,Rf.g,Rf.b,w,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,M(a,o)},render:m,addToRenderList:_,dispose:S}}function Pw(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(O,k,F,G,q){let $=!1,W=u(O,G,F,k);r!==W&&(r=W,c(r.object)),$=p(O,G,F,q),$&&d(O,G,F,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,S(O,k,F,G),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function u(O,k,F,G){let q=G.wireframe===!0,$=i[k.id];$===void 0&&($={},i[k.id]=$);let W=O.isInstancedMesh===!0?O.id:0,te=$[W];te===void 0&&(te={},$[W]=te);let X=te[F.id];X===void 0&&(X={},te[F.id]=X);let ne=X[q];return ne===void 0&&(ne=f(l()),X[q]=ne),ne}function f(O){let k=[],F=[],G=[];for(let q=0;q<t;q++)k[q]=0,F[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:G,object:O,attributes:{},index:null}}function p(O,k,F,G){let q=r.attributes,$=k.attributes,W=0,te=F.getAttributes();for(let X in te)if(te[X].location>=0){let Se=q[X],Ae=$[X];if(Ae===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(Ae=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(Ae=O.instanceColor)),Se===void 0||Se.attribute!==Ae||Ae&&Se.data!==Ae.data)return!0;W++}return r.attributesNum!==W||r.index!==G}function d(O,k,F,G){let q={},$=k.attributes,W=0,te=F.getAttributes();for(let X in te)if(te[X].location>=0){let Se=$[X];Se===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(Se=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(Se=O.instanceColor));let Ae={};Ae.attribute=Se,Se&&Se.data&&(Ae.data=Se.data),q[X]=Ae,W++}r.attributes=q,r.attributesNum=W,r.index=G}function v(){let O=r.newAttributes;for(let k=0,F=O.length;k<F;k++)O[k]=0}function g(O){m(O,0)}function m(O,k){let F=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;F[O]=1,G[O]===0&&(n.enableVertexAttribArray(O),G[O]=1),q[O]!==k&&(n.vertexAttribDivisor(O,k),q[O]=k)}function _(){let O=r.newAttributes,k=r.enabledAttributes;for(let F=0,G=k.length;F<G;F++)k[F]!==O[F]&&(n.disableVertexAttribArray(F),k[F]=0)}function M(O,k,F,G,q,$,W){W===!0?n.vertexAttribIPointer(O,k,F,q,$):n.vertexAttribPointer(O,k,F,G,q,$)}function S(O,k,F,G){v();let q=G.attributes,$=F.getAttributes(),W=k.defaultAttributeValues;for(let te in $){let X=$[te];if(X.location>=0){let ne=q[te];if(ne===void 0&&(te==="instanceMatrix"&&O.instanceMatrix&&(ne=O.instanceMatrix),te==="instanceColor"&&O.instanceColor&&(ne=O.instanceColor)),ne!==void 0){let Se=ne.normalized,Ae=ne.itemSize,ft=e.get(ne);if(ft===void 0)continue;let Z=ft.buffer,ve=ft.type,Ce=ft.bytesPerElement,Ve=ve===n.INT||ve===n.UNSIGNED_INT||ne.gpuType===ku;if(ne.isInterleavedBufferAttribute){let _e=ne.data,et=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,hn=ne.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let qe=0;qe<X.locationSize;qe++)m(X.location+qe,_e.meshPerAttribute);O.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let qe=0;qe<X.locationSize;qe++)g(X.location+qe);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let qe=0;qe<X.locationSize;qe++)M(X.location+qe,Ae/X.locationSize,ve,Se,et*Ce,(hn+Ae/X.locationSize*qe)*Ce,Ve)}else{if(ne.isInstancedBufferAttribute){for(let _e=0;_e<X.locationSize;_e++)m(X.location+_e,ne.meshPerAttribute);O.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let _e=0;_e<X.locationSize;_e++)g(X.location+_e);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let _e=0;_e<X.locationSize;_e++)M(X.location+_e,Ae/X.locationSize,ve,Se,Ae*Ce,Ae/X.locationSize*_e*Ce,Ve)}}else if(W!==void 0){let Se=W[te];if(Se!==void 0)switch(Se.length){case 2:n.vertexAttrib2fv(X.location,Se);break;case 3:n.vertexAttrib3fv(X.location,Se);break;case 4:n.vertexAttrib4fv(X.location,Se);break;default:n.vertexAttrib1fv(X.location,Se)}}}}_()}function R(){P();for(let O in i){let k=i[O];for(let F in k){let G=k[F];for(let q in G){let $=G[q];for(let W in $)h($[W].object),delete $[W];delete G[q]}}delete i[O]}}function w(O){if(i[O.id]===void 0)return;let k=i[O.id];for(let F in k){let G=k[F];for(let q in G){let $=G[q];for(let W in $)h($[W].object),delete $[W];delete G[q]}}delete i[O.id]}function x(O){for(let k in i){let F=i[k];for(let G in F){let q=F[G];if(q[O.id]===void 0)continue;let $=q[O.id];for(let W in $)h($[W].object),delete $[W];delete q[O.id]}}}function E(O){for(let k in i){let F=i[k],G=O.isInstancedMesh===!0?O.id:0,q=F[G];if(q!==void 0){for(let $ in q){let W=q[$];for(let te in W)h(W[te].object),delete W[te];delete q[$]}delete F[G],Object.keys(F).length===0&&delete i[k]}}}function P(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function Iw(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Nw(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ts&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Mi&&x!==fi&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Fe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:S,maxSamples:R,samples:w}}function Dw(n){let e=this,t=null,i=0,s=!1,r=!1,a=new gs,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||d===null||d.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,M=_*4,S=m.clippingState||null;l.value=S,S=h(d,f,M,p);for(let R=0;R!==M;++R)S[R]=t[R];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,p,d){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,d!==!0||g===null){let m=p+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,S=p;M!==v;++M,S+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var kx=256,Fw=3,Ow=20,sv=256,rv=16,Uw=3,kw=new N,Bw=new we,Jo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=kw}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Bw));let g=new Wo(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kx,Tc(e))}_fromTexture(e,t){e.mapping===_r||e.mapping===jr?this._setSize(e.image.length===0?kx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Pf(e,!1,!1),i=Math.log2(e)-Fw;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Pf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zw(),this._integrationMaterial=Gw());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/rv);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Uw)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(sv*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Hw());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function zw(){return Zo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sv}u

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
	`)}function Gw(){return Zo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rv}},`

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
	`)}function Hw(){return Zo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ow}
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
	`)}function Vw(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===mc||p===gc)if(e.has(f)){let d=e.get(f).texture;return o(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let v=new Rc(d.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===mc||p===gc,v=p===_r||p===jr;if(d||v){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Jo(n)),g=d?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return d&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new Jo(n)),g=d?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,p){return p===mc?f.mapping=_r:p===gc&&(f.mapping=jr),f}function l(f){let p=0,d=6;for(let v=0;v<d;v++)f[v]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Ww(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&$i("WebGLRenderer: "+i+" extension not supported."),s}}}function qw(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let v=r.get(d);v&&(e.remove(v),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(d){let v=d.attributes;for(let g in v)e.update(v[g],n.ARRAY_BUFFER)}function u(d){let v=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,M=g.count>=65535?Do:No,S=new M(Math.ceil(_/3)*6,1),R=S.array;if(v!==null){let x=v.array;m=v.version;for(let E=0,P=0;E<_;E+=3){let L=x[E+0],O=x[E+1],k=x[E+2];R[P++]=L,R[P++]=O,R[P++]=O,R[P++]=k,R[P++]=k,R[P++]=L}}else{m=g.version;for(let x=0,E=0;x<_;x+=3){let P=x+0,L=x+1,O=x+2;R[E++]=P,R[E++]=L,R[E++]=L,R[E++]=O,R[E++]=O,R[E++]=P}}S.version=m;let w=r.get(d);w&&e.remove(w),r.set(d,S)}function f(d){let v=r.get(d);if(v){let g=d.index;g!==null&&v.version<g.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in s){let v=s[d].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function Xw(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),t.update(f,i,1)}function c(u,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,u*a,p),t.update(f,i,p))}function h(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,p);let v=0;for(let g=0;g<p;g++)v+=f[g];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Kw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function jw(n,e,t){let i=new WeakMap,s=new dt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;p===!0&&(M=1),d===!0&&(M=2),v===!0&&(M=3);let S=o.attributes.position.count*M,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*R*4*u),x=new Xl(w,S,R,u);x.type=fi,x.needsUpdate=!0;let E=M*4;for(let L=0;L<u;L++){let O=g[L],k=m[L],F=_[L],G=S*R*4*L;for(let q=0;q<O.count;q++){let $=q*E;p===!0&&(s.fromBufferAttribute(O,q),w[G+$+0]=s.x,w[G+$+1]=s.y,w[G+$+2]=s.z,w[G+$+3]=0),d===!0&&(s.fromBufferAttribute(k,q),w[G+$+4]=s.x,w[G+$+5]=s.y,w[G+$+6]=s.z,w[G+$+7]=0),v===!0&&(s.fromBufferAttribute(F,q),w[G+$+8]=s.x,w[G+$+9]=s.y,w[G+$+10]=s.z,w[G+$+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Oe(S,R)},i.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Yw(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Jw={[Bp]:"LINEAR_TONE_MAPPING",[zp]:"REINHARD_TONE_MAPPING",[Gp]:"CINEON_TONE_MAPPING",[pc]:"ACES_FILMIC_TONE_MAPPING",[Vp]:"AGX_TONE_MAPPING",[Wp]:"NEUTRAL_TONE_MAPPING",[Hp]:"CUSTOM_TONE_MAPPING"};function Zw(n,e,t,i,s,r){let a=new zn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new on;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let u=new Mu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ht(h,u),p=new xr(-1,1,1,-1,0,1),d=null,v=null,g=!1,m,_=null,M=[],S=!1,R=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let E=0;E<M.length;E++){let P=M[E];P.setSize&&P.setSize(w,x)}},this.setEffects=function(w){M=w,S=M.length>0&&M[0].isRenderPass===!0;let x=a.width,E=a.height;M.length>0&&o===null&&(o=new zn(x,E,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new zn(x,E,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&M.some(L=>L.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new pr(x,E),r===!0&&(c.format=ks,c.type=Na)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let L=0;L<M.length;L++){let O=M[L];O.setSize&&O.setSize(x,E),P&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(w,x){if(g||w.toneMapping===Os&&M.length===0)return!1;if(_=x,x!==null){let E=x.width,P=x.height;(a.width!==E||a.height!==P)&&this.setSize(E,P)}return S===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Os,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=m,g=!0;let x=performance.now(),E=(x-R)/1e3;R=x;let P=a,L=o;for(let O=0;O<M.length;O++){let k=M[O];k.enabled!==!1&&(k.render(w,L,P,E),k.needsSwap!==!1&&(P=L,L=L===o?l:o))}if(d!==w.outputColorSpace||v!==w.toneMapping){d=w.outputColorSpace,v=w.toneMapping,u.defines={},rt.getTransfer(d)===Mt&&(u.defines.SRGB_TRANSFER="");let O=Jw[v];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(_),w.render(f,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var av=new Tn,ov=new pr(1,1),lv=new tc(1),cv=new Xl,hv=new xu,uv=new ec,Bx=[],zx=[],Gx=new Float32Array(16),Hx=new Float32Array(9),Vx=new Float32Array(4);function $o(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Bx[s];if(r===void 0&&(r=new Float32Array(s),Bx[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function An(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function En(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Nf(n,e){let t=zx[e];t===void 0&&(t=new Int32Array(e),zx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $w(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Qw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2fv(this.addr,e),En(t,e)}}function eT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;n.uniform3fv(this.addr,e),En(t,e)}}function tT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4fv(this.addr,e),En(t,e)}}function nT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(An(t,i))return;Vx.set(i),n.uniformMatrix2fv(this.addr,!1,Vx),En(t,i)}}function iT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(An(t,i))return;Hx.set(i),n.uniformMatrix3fv(this.addr,!1,Hx),En(t,i)}}function sT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(An(t,i))return;Gx.set(i),n.uniformMatrix4fv(this.addr,!1,Gx),En(t,i)}}function rT(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function aT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2iv(this.addr,e),En(t,e)}}function oT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3iv(this.addr,e),En(t,e)}}function lT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4iv(this.addr,e),En(t,e)}}function cT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function hT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2uiv(this.addr,e),En(t,e)}}function uT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3uiv(this.addr,e),En(t,e)}}function fT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4uiv(this.addr,e),En(t,e)}}function Df(n){return n.version===0&&(n.compareFunction=tm,n.needsUpdate=!0),n}function dT(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Df(ov):r=av,t.setTexture2D(e||r,s)}function pT(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||hv,s)}function mT(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Df(lv):r=uv,t.setTextureCube(e||r,s)}function gT(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||cv,s)}function bT(n){switch(n){case 5126:return $w;case 35664:return Qw;case 35665:return eT;case 35666:return tT;case 35674:return nT;case 35675:return iT;case 35676:return sT;case 5124:case 35670:return rT;case 35667:case 35671:return aT;case 35668:case 35672:return oT;case 35669:case 35673:return lT;case 5125:return cT;case 36294:return hT;case 36295:return uT;case 36296:return fT;case 35678:case 36198:case 36298:case 36306:case 35682:return dT;case 35679:case 36299:case 36307:return pT;case 35680:case 36300:case 36308:case 36293:return mT;case 36289:case 36303:case 36311:case 36292:return gT}}function xT(n,e){n.uniform1fv(this.addr,e)}function vT(n,e){let t=$o(e,this.size,2);n.uniform2fv(this.addr,t)}function _T(n,e){let t=$o(e,this.size,3);n.uniform3fv(this.addr,t)}function yT(n,e){let t=$o(e,this.size,4);n.uniform4fv(this.addr,t)}function MT(n,e){let t=$o(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ST(n,e){let t=$o(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wT(n,e){let t=$o(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function TT(n,e){n.uniform1iv(this.addr,e)}function AT(n,e){n.uniform2iv(this.addr,e)}function ET(n,e){n.uniform3iv(this.addr,e)}function RT(n,e){n.uniform4iv(this.addr,e)}function CT(n,e){n.uniform1uiv(this.addr,e)}function LT(n,e){n.uniform2uiv(this.addr,e)}function PT(n,e){n.uniform3uiv(this.addr,e)}function IT(n,e){n.uniform4uiv(this.addr,e)}function NT(n,e,t){let i=this.cache,s=e.length,r=Nf(t,s);An(i,r)||(n.uniform1iv(this.addr,r),En(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Df(ov):a=av;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function DT(n,e,t){let i=this.cache,s=e.length,r=Nf(t,s);An(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||hv,r[a])}function FT(n,e,t){let i=this.cache,s=e.length,r=Nf(t,s);An(i,r)||(n.uniform1iv(this.addr,r),En(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Df(lv):a=uv;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function OT(n,e,t){let i=this.cache,s=e.length,r=Nf(t,s);An(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||cv,r[a])}function UT(n){switch(n){case 5126:return xT;case 35664:return vT;case 35665:return _T;case 35666:return yT;case 35674:return MT;case 35675:return ST;case 35676:return wT;case 5124:case 35670:return TT;case 35667:case 35671:return AT;case 35668:case 35672:return ET;case 35669:case 35673:return RT;case 5125:return CT;case 36294:return LT;case 36295:return PT;case 36296:return IT;case 35678:case 36198:case 36298:case 36306:case 35682:return NT;case 35679:case 36299:case 36307:return DT;case 35680:case 36300:case 36308:case 36293:return FT;case 36289:case 36303:case 36311:case 36292:return OT}}var vm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=bT(t.type)}},_m=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=UT(t.type)}},ym=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},gm=/(\w+)(\])?(\[|\.)?/g;function Wx(n,e){n.seq.push(e),n.map[e.id]=e}function kT(n,e,t){let i=n.name,s=i.length;for(gm.lastIndex=0;;){let r=gm.exec(i),a=gm.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wx(t,c===void 0?new vm(o,n,e):new _m(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new ym(o),Wx(t,u)),t=u}}}var Yo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);kT(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function qx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var BT=37297,zT=0;function GT(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Xx=new Ze;function HT(n){rt._getMatrix(Xx,rt.workingColorSpace,n);let e=`mat3( ${Xx.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case Wl:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Kx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+GT(n.getShaderSource(e),o)}else return r}function VT(n,e){let t=HT(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var WT={[Bp]:"Linear",[zp]:"Reinhard",[Gp]:"Cineon",[pc]:"ACESFilmic",[Vp]:"AgX",[Wp]:"Neutral",[Hp]:"Custom"};function qT(n,e){let t=WT[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cf=new N;function XT(){rt.getLuminanceCoefficients(Cf);let n=Cf.x.toFixed(4),e=Cf.y.toFixed(4),t=Cf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ec).join(`
`)}function jT(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function YT(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ec(n){return n!==""}function jx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var JT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mm(n){return n.replace(JT,ZT)}function ZT(n,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mm(t)}var $T=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jx(n){return n.replace($T,QT)}function QT(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zx(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var eA={[La]:"SHADOWMAP_TYPE_PCF",[qo]:"SHADOWMAP_TYPE_VSM"};function tA(n){return eA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nA={[jr]:"ENVMAP_MODE_REFRACTION"};function iA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":nA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sA={[kp]:"ENVMAP_BLENDING_MULTIPLY",[dx]:"ENVMAP_BLENDING_MIX",[px]:"ENVMAP_BLENDING_ADD"};function rA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sA[n.combine]||"ENVMAP_BLENDING_NONE"}function aA(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=tA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=iA(t),u=rA(t),f=KT(t),p=jT(r),d=s.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ec).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ec).join(`
`),g.length>0&&(g+=`
`)):(v=[Zx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ec).join(`
`),g=[Zx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Os?"#define TONE_MAPPING":"",t.toneMapping!==Os?st.tonemapping_pars_fragment:"",t.toneMapping!==Os?qT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,VT("linearToOutputTexel",t.outputColorSpace),XT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ec).join(`
`)),a=Mm(a),a=jx(a,t),a=Yx(a,t),o=Mm(o),o=jx(o,t),o=Yx(o,t),a=Jx(a),o=Jx(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===im?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===im?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+a,M=m+g+o,S=qx(s,s.VERTEX_SHADER,_),R=qx(s,s.FRAGMENT_SHADER,M);s.attachShader(d,S),s.attachShader(d,R),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function w(L){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(d)||"",k=s.getShaderInfoLog(S)||"",F=s.getShaderInfoLog(R)||"",G=O.trim(),q=k.trim(),$=F.trim(),W=!0,te=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,S,R);else{let X=Kx(s,S,"vertex"),ne=Kx(s,R,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+X+`
`+ne)}else G!==""?Fe("WebGLProgram: Program Info Log:",G):(q===""||$==="")&&(te=!1);te&&(L.diagnostics={runnable:W,programLog:G,vertexShader:{log:q,prefix:v},fragmentShader:{log:$,prefix:g}})}s.deleteShader(S),s.deleteShader(R),x=new Yo(s,d),E=YT(s,d)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(d,BT)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zT++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=S,this.fragmentShader=R,this}var oA=0,Sm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wm(e),t.set(e,i)),i}},wm=class{constructor(e){this.id=oA++,this.code=e,this.usedTimes=0}};function lA(n){return n===Yr||n===Mc||n===Sc}function cA(n,e,t,i,s,r){let a=new Kl,o=new Sm,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,E,P,L,O,k){let F=L.fog,G=O.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||q,$),te=f[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&Fe("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let ne=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Se=ne!==void 0?ne.length:0,Ae=0;G.morphAttributes.position!==void 0&&(Ae=1),G.morphAttributes.normal!==void 0&&(Ae=2),G.morphAttributes.color!==void 0&&(Ae=3);let ft,Z,ve,Ce;if(te){let be=Gs[te];ft=be.vertexShader,Z=be.fragmentShader}else{ft=x.vertexShader,Z=x.fragmentShader;let be=o.getVertexShaderStage(x),nt=o.getFragmentShaderStage(x);o.update(x,be,nt),ve=be.id,Ce=nt.id}let Ve=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),et=O.isInstancedMesh===!0,hn=O.isBatchedMesh===!0,qe=!!x.map,wt=!!x.matcap,Gt=!!W,pt=Gt&&W.isPMREMTexture===!0,kn=!!x.aoMap,$t=!!x.lightMap,qi=!!x.bumpMap&&x.wireframe===!1,Ht=!!x.normalMap,cs=!!x.displacementMap,Bn=!!x.emissiveMap,Di=!!x.metalnessMap,Xi=!!x.roughnessMap,Ki=x.anisotropy>0,U=x.clearcoat>0,ji=x.diffuseRoughness>0,Vt=x.dispersion>0,Wt=x.retroreflectivity>0,ue=x.iridescence>0,Mn=x.sheen>0,Xe=x.transmission>0,$e=Ki&&!!x.anisotropyMap,C=U&&!!x.clearcoatMap,T=U&&!!x.clearcoatNormalMap,B=U&&!!x.clearcoatRoughnessMap,se=ji&&!!x.diffuseRoughnessMap,Q=ue&&!!x.iridescenceMap,ce=ue&&!!x.iridescenceThicknessMap,fe=Mn&&!!x.sheenColorMap,j=Mn&&!!x.sheenRoughnessMap,J=!!x.specularMap,he=!!x.specularColorMap,Ee=!!x.specularIntensityMap,I=Xe&&!!x.transmissionMap,K=Xe&&!!x.thicknessMap,re=!!x.gradientMap,oe=!!x.alphaMap,me=x.alphaTest>0,ge=!!x.alphaHash,Ke=!!x.extensions,ae=Os;x.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(ae=n.toneMapping);let tt=pt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,De={shaderID:te,shaderType:x.type,shaderName:x.name,vertexShader:ft,fragmentShader:Z,defines:x.defines,customVertexShaderID:ve,customFragmentShaderID:Ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:hn,batchingColor:hn&&O._colorsTexture!==null,instancing:et,instancingColor:et&&O.instanceColor!==null,instancingMorph:et&&O.morphTexture!==null,outputColorSpace:Ve===null?n.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:qe,matcap:wt,envMap:Gt,envMapMode:Gt&&W.mapping,envMapPMREM:pt,envMapMaxLod:pt?tt.length-1:null,envMapSize:pt?tt[0].width:null,aoMap:kn,lightMap:$t,bumpMap:qi,normalMap:Ht,displacementMap:cs,emissiveMap:Bn,normalMapObjectSpace:Ht&&x.normalMapType===vx,normalMapTangentSpace:Ht&&x.normalMapType===Tf,packedNormalMap:Ht&&x.normalMapType===Tf&&lA(x.normalMap.format),metalnessMap:Di,roughnessMap:Xi,anisotropy:Ki,anisotropyMap:$e,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:B,diffuseRoughness:ji,diffuseRoughnessMap:se,dispersion:Vt,retroreflection:Wt,iridescence:ue,iridescenceMap:Q,iridescenceThicknessMap:ce,sheen:Mn,sheenColorMap:fe,sheenRoughnessMap:j,specularMap:J,specularColorMap:he,specularIntensityMap:Ee,transmission:Xe,transmissionMap:I,thicknessMap:K,gradientMap:re,opaque:x.transparent===!1&&x.blending===Kr&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:me,alphaHash:ge,combine:x.combine,mapUv:qe&&p(x.map.channel),aoMapUv:kn&&p(x.aoMap.channel),lightMapUv:$t&&p(x.lightMap.channel),bumpMapUv:qi&&p(x.bumpMap.channel),normalMapUv:Ht&&p(x.normalMap.channel),displacementMapUv:cs&&p(x.displacementMap.channel),emissiveMapUv:Bn&&p(x.emissiveMap.channel),metalnessMapUv:Di&&p(x.metalnessMap.channel),roughnessMapUv:Xi&&p(x.roughnessMap.channel),anisotropyMapUv:$e&&p(x.anisotropyMap.channel),clearcoatMapUv:C&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(x.sheenRoughnessMap.channel),specularMapUv:J&&p(x.specularMap.channel),specularColorMapUv:he&&p(x.specularColorMap.channel),specularIntensityMapUv:Ee&&p(x.specularIntensityMap.channel),transmissionMapUv:I&&p(x.transmissionMap.channel),thicknessMapUv:K&&p(x.thicknessMap.channel),alphaMapUv:oe&&p(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ht||Ki),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(qe||oe),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&Ht===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ae,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:qe&&x.map.isVideoTexture===!0&&rt.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:Bn&&x.emissiveMap.isVideoTexture===!0&&rt.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===At,flipSided:x.side===ui,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ke&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&x.extensions.multiDraw===!0||hn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function v(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)E.push(P),E.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(E,x),m(E,x)),E.push(x.customProgramCacheKey),E.join()}function g(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function m(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let E=f[x.type],P;if(E){let L=Gs[E];P=Ix.clone(L.uniforms)}else P=x.uniforms;return P}function M(x,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new aA(n,E,x,s),c.push(P),h.set(E,P)),P}function S(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function w(){o.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:w}}function hA(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function uA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function $x(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Qx(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,d,v,g,m){let _=n[e];return _===void 0?(_={id:f.id,object:f,geometry:p,material:d,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},n[e]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=d,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=g,_.group=m),e++,_}function l(f,p,d,v,g,m,_){_.reversedDepth===!0&&(g=-g);let M=o(f,p,d,v,g,m);d.transmission>0?i.push(M):d.transparent===!0?s.push(M):t.push(M)}function c(f,p,d,v,g,m){let _=o(f,p,d,v,g,m);d.transmission>0?i.unshift(_):d.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,p){t.length>1&&t.sort(f||uA),i.length>1&&i.sort(p||$x),s.length>1&&s.sort(p||$x)}function u(){for(let f=e,p=n.length;f<p;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function fA(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Qx,n.set(i,[a])):s>=r.length?(a=new Qx,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function dA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new we};break;case"SpotLight":t={position:new N,direction:new N,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function pA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var mA=0;function gA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function bA(n){let e=new dA,t=pA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Be,a=new Be;function o(c){let h=0,u=0,f=0,p=0,d=0,v=0,g=0,m=0,_=0,M=0,S=0,R=0,w=0,x=0,E=0,P=0;c.sort(gA);for(let O=0,k=c.length;O<k;O++){let F=c[O],G=F.color,q=F.intensity,$=F.distance,W=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Yr?W=F.shadow.map.texture:W=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=G.r*q,u+=G.g*q,f+=G.b*q;else if(F.isSunLight){let te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let X=F.shadow,ne=t.get(F);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[d]=ne,i.sunShadowMap[d]=W;let Se=X.getViewportCount();for(let Ae=0;Ae<Se;Ae++)i.sunShadowMatrix[v+Ae]=X.getMatrix(Ae),i.sunShadowCascade[v+Ae]=X._cascadeData[Ae];v+=Se,d++}i.sun[p]=te,p++}else if(F.isDirectionalLight){let te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let X=F.shadow,ne=t.get(F);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,i.directionalShadow[g]=ne,i.directionalShadowMap[g]=W,i.directionalShadowMatrix[g]=F.shadow.matrix,R++}i.directional[g]=te,g++}else if(F.isSpotLight){let te=e.get(F);te.position.setFromMatrixPosition(F.matrixWorld),te.color.copy(G).multiplyScalar(q),te.distance=$,te.coneCos=Math.cos(F.angle),te.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),te.decay=F.decay,i.spot[_]=te;let X=F.shadow;if(F.map&&(i.spotLightMap[E]=F.map,E++,X.updateMatrices(F),F.castShadow&&P++),i.spotLightMatrix[_]=X.matrix,F.castShadow){let ne=t.get(F);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,i.spotShadow[_]=ne,i.spotShadowMap[_]=W,x++}_++}else if(F.isRectAreaLight){let te=e.get(F);te.color.copy(G).multiplyScalar(q),te.halfWidth.set(F.width*.5,0,0),te.halfHeight.set(0,F.height*.5,0),i.rectArea[M]=te,M++}else if(F.isPointLight){let te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),te.distance=F.distance,te.decay=F.decay,F.castShadow){let X=F.shadow,ne=t.get(F);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,ne.shadowCameraNear=X.camera.near,ne.shadowCameraFar=X.camera.far,i.pointShadow[m]=ne,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=F.shadow.matrix,w++}i.point[m]=te,m++}else if(F.isHemisphereLight){let te=e.get(F);te.skyColor.copy(F.color).multiplyScalar(q),te.groundColor.copy(F.groundColor).multiplyScalar(q),i.hemi[S]=te,S++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let L=i.hash;(L.sunLength!==p||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==M||L.hemiLength!==S||L.numSunShadows!==d||L.numDirectionalShadows!==R||L.numPointShadows!==w||L.numSpotShadows!==x||L.numSpotMaps!==E)&&(i.sun.length=p,i.directional.length=g,i.spot.length=_,i.rectArea.length=M,i.point.length=m,i.hemi.length=S,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-P,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=P,L.sunLength=p,L.directionalLength=g,L.pointLength=m,L.spotLength=_,L.rectAreaLength=M,L.hemiLength=S,L.numSunShadows=d,L.numDirectionalShadows=R,L.numPointShadows=w,L.numSpotShadows=x,L.numSpotMaps=E,i.version=mA++)}function l(c,h){let u=0,f=0,p=0,d=0,v=0,g=0,m=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let S=c[_];if(S.isSunLight){let R=i.sun[u];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let R=i.directional[f];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),f++}else if(S.isSpotLight){let R=i.spot[d];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let R=i.rectArea[v];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let R=i.point[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let R=i.hemi[g];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function ev(n){let e=new bA(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xA(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ev(n),e.set(s,[o])):r>=a.length?(o=new ev(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var vA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_A=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yA=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],MA=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],tv=new Be,Ac=new N,bm=new N;function SA(n,e,t){let i=new Hr,s=new Oe,r=new Oe,a=new dt,o=new Su,l=new wu,c={},h=t.maxTextureSize,u={[Qi]:ui,[ui]:Qi,[At]:At},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:vA,fragmentShader:_A}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new on;d.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ht(d,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=La;let m=this.type;this.render=function(w,x,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Jb&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=La);let P=n.getRenderTarget(),L=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Pa),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=m!==this.type;F&&x.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(q=>q.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,q=w.length;G<q;G++){let $=w[G],W=$.shadow;if(W===void 0){Fe("WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let te=W.getFrameExtents();s.multiply(te),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,W.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=X,W.map===null||F===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===qo){if($.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new zn(s.x,s.y,{format:Yr,type:Si,minFilter:en,magFilter:en,generateMipmaps:!1}),W.map.texture.name=$.name+".shadowMap",W.map.depthTexture=new pr(s.x,s.y,fi),W.map.depthTexture.name=$.name+".shadowMapDepth",W.map.depthTexture.format=Is,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Nt,W.map.depthTexture.magFilter=Nt}else $.isPointLight?(W.map=new Rc(s.x),W.map.depthTexture=new tc(s.x,_s)):(W.map=new zn(s.x,s.y),W.map.depthTexture=new pr(s.x,s.y,_s)),W.map.depthTexture.name=$.name+".shadowMap",W.map.depthTexture.format=Is,this.type===La?(W.map.depthTexture.compareFunction=X?em:Qp,W.map.depthTexture.minFilter=en,W.map.depthTexture.magFilter=en):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Nt,W.map.depthTexture.magFilter=Nt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let ne=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();$.isPointLight!==!0&&W.updateMatrices($,E);let Se=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:E.layers;for(let Ae=0;Ae<ne;Ae++){let ft=W.getCamera(Ae);if($.isPointLight){let Z=W.camera,ve=W.matrix,Ce=$.distance||Z.far;Ce!==Z.far&&(Z.far=Ce,Z.updateProjectionMatrix()),Ac.setFromMatrixPosition($.matrixWorld),Z.position.copy(Ac),bm.copy(Z.position),bm.add(yA[Ae]),Z.up.copy(MA[Ae]),Z.lookAt(bm),Z.updateMatrixWorld(),ve.makeTranslation(-Ac.x,-Ac.y,-Ac.z),tv.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),W._frustum.setFromProjectionMatrix(tv,Z.coordinateSystem,Z.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,Ae),n.clear();else{Ae===0&&(n.setRenderTarget(W.map),n.clear());let Z=W.getViewport(Ae);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),k.viewport(a)}i=W.getFrustum(Ae),S(x,E,ft,$,Se,this.type)}W.isPointLightShadow!==!0&&this.type===qo&&_(W,E),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(P,L,O)};function _(w,x){let E=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new zn(s.x,s.y,{format:Yr,type:Si}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,E,f,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,E,p,v,null)}function M(w,x,E,P){let L=null,O=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)L=O;else if(L=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=L.uuid,F=x.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let q=G[F];q===void 0&&(q=L.clone(),G[F]=q,x.addEventListener("dispose",R)),L=q}if(L.visible=x.visible,L.wireframe=x.wireframe,P===qo?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:u[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,E.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let k=n.properties.get(L);k.light=E}return L}function S(w,x,E,P,L,O){if(w.visible===!1)return;if(w.layers.test(L)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===qo)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let G=e.update(w),q=w.material;if(Array.isArray(q)){let $=G.groups;for(let W=0,te=$.length;W<te;W++){let X=$[W],ne=q[X.materialIndex];if(ne&&ne.visible){let Se=M(w,ne,P,O);w.onBeforeShadow(n,w,x,E,G,Se,X),n.renderBufferDirect(E,null,G,Se,w,X),w.onAfterShadow(n,w,x,E,G,Se,X)}}}else if(q.visible){let $=M(w,q,P,O);w.onBeforeShadow(n,w,x,E,G,$,null),n.renderBufferDirect(E,null,G,$,w,null),w.onAfterShadow(n,w,x,E,G,$,null)}}let F=w.children;for(let G=0,q=F.length;G<q;G++)S(F[G],x,E,P,L,O)}function R(w){w.target.removeEventListener("dispose",R);for(let E in c){let P=c[E],L=w.target.uuid;L in P&&(P[L].dispose(),delete P[L])}}}function wA(n,e){function t(){let I=!1,K=new dt,re=null,oe=new dt(0,0,0,0);return{setMask:function(me){re!==me&&!I&&(n.colorMask(me,me,me,me),re=me)},setLocked:function(me){I=me},setClear:function(me,ge,Ke,ae,tt){tt===!0&&(me*=ae,ge*=ae,Ke*=ae),K.set(me,ge,Ke,ae),oe.equals(K)===!1&&(n.clearColor(me,ge,Ke,ae),oe.copy(K))},reset:function(){I=!1,re=null,oe.set(-1,0,0,0)}}}function i(){let I=!1,K=!1,re=null,oe=null,me=null;return{setReversed:function(ge){if(K!==ge){let Ke=e.get("EXT_clip_control");ge?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),K=ge;let ae=me;me=null,this.setClear(ae)}},getReversed:function(){return K},setTest:function(ge){ge?_e(n.DEPTH_TEST):et(n.DEPTH_TEST)},setMask:function(ge){re!==ge&&!I&&(n.depthMask(ge),re=ge)},setFunc:function(ge){if(K&&(ge=Cx[ge]),oe!==ge){switch(ge){case cu:n.depthFunc(n.NEVER);break;case hu:n.depthFunc(n.ALWAYS);break;case uu:n.depthFunc(n.LESS);break;case To:n.depthFunc(n.LEQUAL);break;case fu:n.depthFunc(n.EQUAL);break;case du:n.depthFunc(n.GEQUAL);break;case pu:n.depthFunc(n.GREATER);break;case mu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}oe=ge}},setLocked:function(ge){I=ge},setClear:function(ge){me!==ge&&(me=ge,K&&(ge=1-ge),n.clearDepth(ge))},reset:function(){I=!1,re=null,oe=null,me=null,K=!1}}}function s(){let I=!1,K=null,re=null,oe=null,me=null,ge=null,Ke=null,ae=null,tt=null;return{setTest:function(De){I||(De?_e(n.STENCIL_TEST):et(n.STENCIL_TEST))},setMask:function(De){K!==De&&!I&&(n.stencilMask(De),K=De)},setFunc:function(De,be,nt){(re!==De||oe!==be||me!==nt)&&(n.stencilFunc(De,be,nt),re=De,oe=be,me=nt)},setOp:function(De,be,nt){(ge!==De||Ke!==be||ae!==nt)&&(n.stencilOp(De,be,nt),ge=De,Ke=be,ae=nt)},setLocked:function(De){I=De},setClear:function(De){tt!==De&&(n.clearStencil(De),tt=De)},reset:function(){I=!1,K=null,re=null,oe=null,me=null,ge=null,Ke=null,ae=null,tt=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],v=null,g=!1,m=null,_=null,M=null,S=null,R=null,w=null,x=null,E=new we(0,0,0),P=0,L=!1,O=null,k=null,F=null,G=null,q=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,te=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=te>=1):X.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=te>=2);let ne=null,Se={},Ae=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),Z=new dt().fromArray(Ae),ve=new dt().fromArray(ft);function Ce(I,K,re,oe){let me=new Uint8Array(4),ge=n.createTexture();n.bindTexture(I,ge),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<re;Ke++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,oe,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(K+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return ge}let Ve={};Ve[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),Ve[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ve[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(n.DEPTH_TEST),a.setFunc(To),Ht(!1),cs(Dp),_e(n.CULL_FACE),$t(Pa);function _e(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function et(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function hn(I,K){return I===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===K&&f[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),f[n.DRAW_FRAMEBUFFER]=K,f[n.READ_FRAMEBUFFER]=K,!0):f[I]===K?!1:(n.bindFramebuffer(I,K),f[I]=K,!0)}function qe(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),f[I]||null}function wt(I,K){let re=d,oe=!1;if(I){re=p.get(K),re===void 0&&(re=[],p.set(K,re));let me=I.textures;if(re.length!==me.length||re[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Ke=me.length;ge<Ke;ge++)re[ge]=n.COLOR_ATTACHMENT0+ge;re.length=me.length,oe=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,oe=!0);oe&&n.drawBuffers(re)}function Gt(I){return v!==I?(n.useProgram(I),v=I,!0):!1}let pt={[Ia]:n.FUNC_ADD,[Zb]:n.FUNC_SUBTRACT,[$b]:n.FUNC_REVERSE_SUBTRACT};pt[Qb]=n.MIN,pt[ex]=n.MAX;let kn={[tx]:n.ZERO,[Ou]:n.ONE,[nx]:n.SRC_COLOR,[Up]:n.SRC_ALPHA,[lx]:n.SRC_ALPHA_SATURATE,[ax]:n.DST_COLOR,[sx]:n.DST_ALPHA,[ix]:n.ONE_MINUS_SRC_COLOR,[dc]:n.ONE_MINUS_SRC_ALPHA,[ox]:n.ONE_MINUS_DST_COLOR,[rx]:n.ONE_MINUS_DST_ALPHA,[cx]:n.CONSTANT_COLOR,[hx]:n.ONE_MINUS_CONSTANT_COLOR,[ux]:n.CONSTANT_ALPHA,[fx]:n.ONE_MINUS_CONSTANT_ALPHA};function $t(I,K,re,oe,me,ge,Ke,ae,tt,De){if(I===Pa){g===!0&&(et(n.BLEND),g=!1);return}if(g===!1&&(_e(n.BLEND),g=!0),I!==Fu){if(I!==m||De!==L){if((_!==Ia||R!==Ia)&&(n.blendEquation(n.FUNC_ADD),_=Ia,R=Ia),De)switch(I){case Kr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case es:n.blendFunc(n.ONE,n.ONE);break;case Fp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Op:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:We("WebGLState: Invalid blending: ",I);break}else switch(I){case Kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fp:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Op:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",I);break}M=null,S=null,w=null,x=null,E.set(0,0,0),P=0,m=I,L=De}return}me=me||K,ge=ge||re,Ke=Ke||oe,(K!==_||me!==R)&&(n.blendEquationSeparate(pt[K],pt[me]),_=K,R=me),(re!==M||oe!==S||ge!==w||Ke!==x)&&(n.blendFuncSeparate(kn[re],kn[oe],kn[ge],kn[Ke]),M=re,S=oe,w=ge,x=Ke),(ae.equals(E)===!1||tt!==P)&&(n.blendColor(ae.r,ae.g,ae.b,tt),E.copy(ae),P=tt),m=I,L=!1}function qi(I,K){I.side===At?et(n.CULL_FACE):_e(n.CULL_FACE);let re=I.side===ui;K&&(re=!re),Ht(re),I.blending===Kr&&I.transparent===!1?$t(Pa):$t(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let oe=I.stencilWrite;o.setTest(oe),oe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Di(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(I){O!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),O=I)}function cs(I){I!==jb?(_e(n.CULL_FACE),I!==k&&(I===Dp?n.cullFace(n.BACK):I===Yb?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):et(n.CULL_FACE),k=I}function Bn(I){I!==F&&(W&&n.lineWidth(I),F=I)}function Di(I,K,re){I?(_e(n.POLYGON_OFFSET_FILL),(G!==K||q!==re)&&(G=K,q=re,a.getReversed()&&(K=-K,re=-re),n.polygonOffset(K,re))):et(n.POLYGON_OFFSET_FILL)}function Xi(I){I?_e(n.SCISSOR_TEST):et(n.SCISSOR_TEST)}function Ki(I){I===void 0&&(I=n.TEXTURE0+$-1),ne!==I&&(n.activeTexture(I),ne=I)}function U(I,K,re){re===void 0&&(ne===null?re=n.TEXTURE0+$-1:re=ne);let oe=Se[re];oe===void 0&&(oe={type:void 0,texture:void 0},Se[re]=oe),(oe.type!==I||oe.texture!==K)&&(ne!==re&&(n.activeTexture(re),ne=re),n.bindTexture(I,K||Ve[I]),oe.type=I,oe.texture=K)}function ji(){let I=Se[ne];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Vt(){try{n.compressedTexImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function Wt(){try{n.compressedTexImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function ue(){try{n.texSubImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function Mn(){try{n.texSubImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function Xe(){try{n.compressedTexSubImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function $e(){try{n.compressedTexSubImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function C(){try{n.texStorage2D(...arguments)}catch(I){We("WebGLState:",I)}}function T(){try{n.texStorage3D(...arguments)}catch(I){We("WebGLState:",I)}}function B(){try{n.texImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function se(){try{n.texImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function Q(I){return u[I]!==void 0?u[I]:n.getParameter(I)}function ce(I,K){u[I]!==K&&(n.pixelStorei(I,K),u[I]=K)}function fe(I){Z.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function j(I){ve.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),ve.copy(I))}function J(I,K){let re=c.get(K);re===void 0&&(re=new WeakMap,c.set(K,re));let oe=re.get(I);oe===void 0&&(oe=n.getUniformBlockIndex(K,I.name),n.uniformBlockBinding(K,oe,oe),re.set(I,oe))}function he(I,K,re){let me=c.get(K).get(I);l[me]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,me,re),l[me]=re)}function Ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},ne=null,Se={},f={},l={},p=new WeakMap,d=[],v=null,g=!1,m=null,_=null,M=null,S=null,R=null,w=null,x=null,E=new we(0,0,0),P=0,L=!1,O=null,k=null,F=null,G=null,q=null,Z.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:et,bindFramebuffer:hn,getBoundFramebuffer:qe,drawBuffers:wt,useProgram:Gt,setBlending:$t,setMaterial:qi,setFlipSided:Ht,setCullFace:cs,setLineWidth:Bn,setPolygonOffset:Di,setScissorTest:Xi,activeTexture:Ki,bindTexture:U,unbindTexture:ji,compressedTexImage2D:Vt,compressedTexImage3D:Wt,texImage2D:B,texImage3D:se,pixelStorei:ce,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:he,texStorage2D:C,texStorage3D:T,texSubImage2D:ue,texSubImage3D:Mn,compressedTexSubImage2D:Xe,compressedTexSubImage3D:$e,scissor:fe,viewport:j,reset:Ee}}function TA(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,v=new FinalizationRegistry(C=>d.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return g?new OffscreenCanvas(C,T):Ro("canvas")}function _(C,T,B){let se=1,Q=$e(C);if((Q.width>B||Q.height>B)&&(se=B/Math.max(Q.width,Q.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ce=Math.floor(se*Q.width),fe=Math.floor(se*Q.height);f===void 0&&(f=m(ce,fe));let j=T?m(ce,fe):f;return j.width=ce,j.height=fe,j.getContext("2d").drawImage(C,0,0,ce,fe),Fe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ce+"x"+fe+")."),j}else return"data"in C&&Fe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function M(C){return C.type===fi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){n.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(C,T,B,se,Q,ce=!1){if(C!==null){if(n[C]!==void 0)return n[C];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let fe;se&&(fe=e.get("EXT_texture_norm16"),fe||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===n.RED&&(B===n.FLOAT&&(j=n.R32F),B===n.HALF_FLOAT&&(j=n.R16F),B===n.UNSIGNED_BYTE&&(j=n.R8),B===n.UNSIGNED_SHORT&&fe&&(j=fe.R16_EXT),B===n.SHORT&&fe&&(j=fe.R16_SNORM_EXT)),T===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.R8UI),B===n.UNSIGNED_SHORT&&(j=n.R16UI),B===n.UNSIGNED_INT&&(j=n.R32UI),B===n.BYTE&&(j=n.R8I),B===n.SHORT&&(j=n.R16I),B===n.INT&&(j=n.R32I)),T===n.RG&&(B===n.FLOAT&&(j=n.RG32F),B===n.HALF_FLOAT&&(j=n.RG16F),B===n.UNSIGNED_BYTE&&(j=n.RG8),B===n.UNSIGNED_SHORT&&fe&&(j=fe.RG16_EXT),B===n.SHORT&&fe&&(j=fe.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RG8UI),B===n.UNSIGNED_SHORT&&(j=n.RG16UI),B===n.UNSIGNED_INT&&(j=n.RG32UI),B===n.BYTE&&(j=n.RG8I),B===n.SHORT&&(j=n.RG16I),B===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGB8UI),B===n.UNSIGNED_SHORT&&(j=n.RGB16UI),B===n.UNSIGNED_INT&&(j=n.RGB32UI),B===n.BYTE&&(j=n.RGB8I),B===n.SHORT&&(j=n.RGB16I),B===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),B===n.UNSIGNED_INT&&(j=n.RGBA32UI),B===n.BYTE&&(j=n.RGBA8I),B===n.SHORT&&(j=n.RGBA16I),B===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(B===n.UNSIGNED_SHORT&&fe&&(j=fe.RGB16_EXT),B===n.SHORT&&fe&&(j=fe.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){let J=ce?Wl:rt.getTransfer(Q);B===n.FLOAT&&(j=n.RGBA32F),B===n.HALF_FLOAT&&(j=n.RGBA16F),B===n.UNSIGNED_BYTE&&(j=J===Mt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&fe&&(j=fe.RGBA16_EXT),B===n.SHORT&&fe&&(j=fe.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(C,T){let B;return C?T===null||T===_s||T===Na?B=n.DEPTH24_STENCIL8:T===fi?B=n.DEPTH32F_STENCIL8:T===Ko&&(B=n.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===_s||T===Na?B=n.DEPTH_COMPONENT24:T===fi?B=n.DEPTH_COMPONENT32F:T===Ko&&(B=n.DEPTH_COMPONENT16),B}function E(C,T){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==Nt&&C.minFilter!==en?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function P(C){let T=new WeakRef(C);i.get(C).__ref=T,d.add(T),v.register(C,T,T)}function L(C){let T=i.get(C).__ref;T!==void 0&&(d.delete(T),v.unregister(T))}function O(C){F(C.target)}function k(C){G(C.target)}function F(C){C.removeEventListener("dispose",O),L(C),$(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function G(C){C.removeEventListener("dispose",k),L(C),te(C)}function q(){for(let C of d){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?G(T):F(T))}d.clear(),u.clear()}function $(C){let T=i.get(C);if(T.__webglInit===void 0)return;let B=C.source,se=p.get(B);if(se){let Q=se[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&W(C),Object.keys(se).length===0&&p.delete(B)}i.remove(C)}function W(C){let T=i.get(C);n.deleteTexture(T.__webglTexture);let B=C.source,se=p.get(B);delete se[T.__cacheKey],a.memory.textures--}function te(C){let T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let B=C.depthTexture;if(B&&B.renderTarget===C&&F(B),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ce=0;ce<T.__webglFramebuffer[Q].length;ce++)n.deleteFramebuffer(T.__webglFramebuffer[Q][ce]);else n.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)n.deleteFramebuffer(T.__webglFramebuffer[Q]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let se=C.textures;for(let Q=0,ce=se.length;Q<ce;Q++){let fe=i.get(se[Q]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(se[Q])}i.remove(C)}let X=0;function ne(){X=0}function Se(){return X}function Ae(C){X=C}function ft(){let C=X;return C>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function Z(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ve(C,T){let B=i.get(C);if(C.isVideoTexture&&Mn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let se=C.image;if(se===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(B,C,T);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+T)}function Ce(C,T){let B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){$t(B,C,T);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+T)}function Ve(C,T){let B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){$t(B,C,T);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+T)}function _e(C,T){let B=i.get(C);if(C.version>0&&B.__version!==C.version){qi(B,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+T)}let et={[Br]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[Ao]:n.MIRRORED_REPEAT},hn={[Nt]:n.NEAREST,[Xo]:n.NEAREST_MIPMAP_NEAREST,[bc]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[Uu]:n.LINEAR_MIPMAP_NEAREST,[Us]:n.LINEAR_MIPMAP_LINEAR},qe={[yx]:n.NEVER,[tm]:n.ALWAYS,[Mx]:n.LESS,[Qp]:n.LEQUAL,[Sx]:n.EQUAL,[em]:n.GEQUAL,[wx]:n.GREATER,[Tx]:n.NOTEQUAL};function wt(C,T){let B=T.magFilter,se=T.minFilter;if(T.type===fi&&T.format!==Is&&T.format!==ks&&e.has("OES_texture_float_linear")===!1&&((B!==Nt||se!==Nt&&se!==Xo)&&$i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Nt,se=se!==Nt&&se!==en&&T.mipmaps.length>0?Xo:Nt),n.texParameteri(C,n.TEXTURE_WRAP_S,et[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,et[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,et[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,hn[B]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,hn[se]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,qe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Nt||T.minFilter!==bc&&T.minFilter!==Us||T.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Gt(C,T){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",O),P(T));let se=T.source,Q=p.get(se);Q===void 0&&(Q={},p.set(se,Q));let ce=Z(T);if(ce!==C.__cacheKey){Q[ce]===void 0&&(Q[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[ce].usedTimes++;let fe=Q[C.__cacheKey];fe!==void 0&&(Q[C.__cacheKey].usedTimes--,fe.usedTimes===0&&W(T)),C.__cacheKey=ce,C.__webglTexture=Q[ce].texture}return B}function pt(C,T,B){return Math.floor(Math.floor(C/B)/T)}function kn(C,T,B,se){let ce=C.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,B,se,T.data);else{ce.sort((Ee,I)=>Ee.start-I.start);let fe=0;for(let Ee=1;Ee<ce.length;Ee++){let I=ce[fe],K=ce[Ee],re=I.start+I.count,oe=pt(K.start,T.width,4),me=pt(I.start,T.width,4);K.start<=re+1&&oe===me&&pt(K.start+K.count-1,T.width,4)===oe?I.count=Math.max(I.count,K.start+K.count-I.start):(++fe,ce[fe]=K)}ce.length=fe+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),he=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ee=0,I=ce.length;Ee<I;Ee++){let K=ce[Ee],re=Math.floor(K.start/4),oe=Math.ceil(K.count/4),me=re%T.width,ge=Math.floor(re/T.width),Ke=oe,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(n.TEXTURE_2D,0,me,ge,Ke,ae,B,se,T.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,he)}}function $t(C,T,B){let se=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=n.TEXTURE_3D);let Q=Gt(C,T),ce=T.source;t.bindTexture(se,C.__webglTexture,n.TEXTURE0+B);let fe=i.get(ce);if(ce.version!==fe.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ae=rt.getPrimaries(rt.workingColorSpace),tt=T.colorSpace===yr?null:rt.getPrimaries(T.colorSpace),De=T.colorSpace===yr||ae===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let J=_(T.image,!1,s.maxTextureSize);J=Xe(T,J);let he=r.convert(T.format,T.colorSpace),Ee=r.convert(T.type),I=w(T.internalFormat,he,Ee,T.normalized,T.colorSpace,T.isVideoTexture);wt(se,T);let K,re=T.mipmaps,oe=T.isVideoTexture!==!0,me=fe.__version===void 0||Q===!0,ge=ce.dataReady,Ke=E(T,J);if(T.isDepthTexture)I=x(T.format===ks,T.type),me&&(oe?t.texStorage2D(n.TEXTURE_2D,1,I,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,I,J.width,J.height,0,he,Ee,null));else if(T.isDataTexture)if(re.length>0){oe&&me&&t.texStorage2D(n.TEXTURE_2D,Ke,I,re[0].width,re[0].height);for(let ae=0,tt=re.length;ae<tt;ae++)K=re[ae],oe?ge&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,K.width,K.height,he,Ee,K.data):t.texImage2D(n.TEXTURE_2D,ae,I,K.width,K.height,0,he,Ee,K.data);T.generateMipmaps=!1}else oe?(me&&t.texStorage2D(n.TEXTURE_2D,Ke,I,J.width,J.height),ge&&kn(T,J,he,Ee)):t.texImage2D(n.TEXTURE_2D,0,I,J.width,J.height,0,he,Ee,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){oe&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,I,re[0].width,re[0].height,J.depth);for(let ae=0,tt=re.length;ae<tt;ae++)if(K=re[ae],T.format!==ts)if(he!==null)if(oe){if(ge)if(T.layerUpdates.size>0){let De=hm(K.width,K.height,T.format,T.type);for(let be of T.layerUpdates){let nt=K.data.subarray(be*De/K.data.BYTES_PER_ELEMENT,(be+1)*De/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,be,K.width,K.height,1,he,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,K.width,K.height,J.depth,he,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,I,K.width,K.height,J.depth,0,K.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,K.width,K.height,J.depth,he,Ee,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,I,K.width,K.height,J.depth,0,he,Ee,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{oe&&me&&t.texStorage2D(n.TEXTURE_2D,Ke,I,re[0].width,re[0].height);for(let ae=0,tt=re.length;ae<tt;ae++)K=re[ae],T.format!==ts?he!==null?oe?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,K.width,K.height,he,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,I,K.width,K.height,0,K.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ge&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,K.width,K.height,he,Ee,K.data):t.texImage2D(n.TEXTURE_2D,ae,I,K.width,K.height,0,he,Ee,K.data)}else if(T.isDataArrayTexture)if(oe){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,I,J.width,J.height,J.depth),ge)if(T.layerUpdates.size>0){let ae=hm(J.width,J.height,T.format,T.type);for(let tt of T.layerUpdates){let De=J.data.subarray(tt*ae/J.data.BYTES_PER_ELEMENT,(tt+1)*ae/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,J.width,J.height,1,he,Ee,De)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,he,Ee,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,he,Ee,J.data);else if(T.isData3DTexture)oe?(me&&t.texStorage3D(n.TEXTURE_3D,Ke,I,J.width,J.height,J.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,he,Ee,J.data)):t.texImage3D(n.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,he,Ee,J.data);else if(T.isFramebufferTexture){if(me)if(oe)t.texStorage2D(n.TEXTURE_2D,Ke,I,J.width,J.height);else{let ae=J.width,tt=J.height;for(let De=0;De<Ke;De++)t.texImage2D(n.TEXTURE_2D,De,I,ae,tt,0,he,Ee,null),ae>>=1,tt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ae=n.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ae){ae.appendChild(J),u.add(T),ae.onpaint=nt=>{let un=nt.changedElements;for(let hs of u)un.includes(hs.image)&&(hs.needsUpdate=!0)},ae.requestPaint();return}let tt;try{tt=ae.getElementImageDefaultSize(J)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;ae.requestPaint();return}let De=Math.ceil(tt.width),be=Math.ceil(tt.height);if(De===0||be===0)return;(me||C.__width!==De||C.__height!==be)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,De,be,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=De,C.__height=be),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:De,height:be}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(re.length>0){if(oe&&me){let ae=$e(re[0]);t.texStorage2D(n.TEXTURE_2D,Ke,I,ae.width,ae.height)}for(let ae=0,tt=re.length;ae<tt;ae++)K=re[ae],oe?ge&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,he,Ee,K):t.texImage2D(n.TEXTURE_2D,ae,I,he,Ee,K);T.generateMipmaps=!1}else if(oe){if(me){let ae=$e(J);t.texStorage2D(n.TEXTURE_2D,Ke,I,ae.width,ae.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,Ee,J)}else t.texImage2D(n.TEXTURE_2D,0,I,he,Ee,J);M(T)&&T.mipmapsAutoUpdate===!0&&S(se),fe.__version=ce.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function qi(C,T,B){if(T.image.length!==6)return;let se=Gt(C,T),Q=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+B);let ce=i.get(Q);if(Q.version!==ce.__version||se===!0){t.activeTexture(n.TEXTURE0+B);let fe=rt.getPrimaries(rt.workingColorSpace),j=T.colorSpace===yr?null:rt.getPrimaries(T.colorSpace),J=T.colorSpace===yr||fe===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let he=T.isCompressedTexture||T.image[0].isCompressedTexture,Ee=T.image[0]&&T.image[0].isDataTexture,I=[];for(let be=0;be<6;be++)!he&&!Ee?I[be]=_(T.image[be],!0,s.maxCubemapSize):I[be]=Ee?T.image[be].image:T.image[be],I[be]=Xe(T,I[be]);let K=I[0],re=r.convert(T.format,T.colorSpace),oe=r.convert(T.type),me=w(T.internalFormat,re,oe,T.normalized,T.colorSpace),ge=T.isVideoTexture!==!0,Ke=ce.__version===void 0||se===!0,ae=Q.dataReady,tt=E(T,K);wt(n.TEXTURE_CUBE_MAP,T);let De;if(T.isDepthTexture){if(me=x(T.format===ks,T.type),Ke)if(ge)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,me,K.width,K.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,K.width,K.height,0,re,oe,null)}else if(he){ge&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,me,K.width,K.height);for(let be=0;be<6;be++){De=I[be].mipmaps;for(let nt=0;nt<De.length;nt++){let un=De[nt];T.format!==ts?re!==null?ge?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,0,0,un.width,un.height,re,un.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,me,un.width,un.height,0,un.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,0,0,un.width,un.height,re,oe,un.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,me,un.width,un.height,0,re,oe,un.data)}}}else{if(De=T.mipmaps,ge&&Ke){De.length>0&&tt++;let be=$e(I[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,me,be.width,be.height)}for(let be=0;be<6;be++)if(Ee){ge?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,I[be].width,I[be].height,re,oe,I[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,I[be].width,I[be].height,0,re,oe,I[be].data);for(let nt=0;nt<De.length;nt++){let hs=De[nt].image[be].image;ge?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,0,0,hs.width,hs.height,re,oe,hs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,me,hs.width,hs.height,0,re,oe,hs.data)}}else{ge?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,re,oe,I[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,re,oe,I[be]);for(let nt=0;nt<De.length;nt++){let un=De[nt];ge?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,0,0,re,oe,un.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,me,re,oe,un.image[be])}}}M(T)&&T.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ce.__version=Q.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ht(C,T,B,se,Q,ce){let fe=r.convert(B.format,B.colorSpace),j=r.convert(B.type),J=w(B.internalFormat,fe,j,B.normalized,B.colorSpace),he=i.get(T),Ee=i.get(B);if(Ee.__renderTarget=T,!he.__hasExternalTextures){let I=Math.max(1,T.width>>ce),K=Math.max(1,T.height>>ce);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,ce,J,I,K,T.depth,0,fe,j,null):t.texImage2D(Q,ce,J,I,K,0,fe,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ue(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,Q,Ee.__webglTexture,0,Wt(T)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,Q,Ee.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function cs(C,T,B){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){let se=T.depthTexture,Q=se&&se.isDepthTexture?se.type:null,ce=x(T.stencilBuffer,Q),fe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ue(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt(T),ce,T.width,T.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt(T),ce,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ce,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,C)}else{let se=T.textures;for(let Q=0;Q<se.length;Q++){let ce=se[Q],fe=r.convert(ce.format,ce.colorSpace),j=r.convert(ce.type),J=w(ce.internalFormat,fe,j,ce.normalized,ce.colorSpace);ue(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt(T),J,T.width,T.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt(T),J,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,J,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bn(C,T,B){let se=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(T.depthTexture);Q.__renderTarget=T;let ce=se?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||ce.width!==T.width||ce.height!==T.height)&&(ce.width=T.width,ce.height=T.height,T.depthTexture.needsUpdate=!0),se?_e(T.depthTexture,0):ve(T.depthTexture,0);let fe=Q.__webglTexture,j=Wt(T),J=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,he=T.depthTexture.format===ks?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Is)ue(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,J,fe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,he,J,fe,0);else if(T.depthTexture.format===ks)ue(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,J,fe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,he,J,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Di(C){let T=i.get(C),B=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let se=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",Q)};se.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=se}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(B)for(let se=0;se<6;se++)Bn(T.__webglFramebuffer[se],C,se);else C.texture.mipmaps.length>0?Bn(T.__webglFramebuffer[0],C,0):Bn(T.__webglFramebuffer,C,0);else if(B){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=n.createRenderbuffer(),cs(T.__webglDepthbuffer[se],C,!1);else{let Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ce)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),cs(T.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xi(C,T,B){let se=i.get(C);T!==void 0&&Ht(se.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Di(C)}function Ki(C){let T=C.texture,B=i.get(C),se=i.get(T);C.addEventListener("dispose",k),P(C);let Q=C.textures,ce=C.isWebGLCubeRenderTarget===!0,fe=Q.length>1;if(fe||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=T.version,a.memory.textures++),ce){B.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){B.__webglFramebuffer[j]=[];for(let J=0;J<T.mipmaps.length;J++)B.__webglFramebuffer[j][J]=n.createFramebuffer()}else B.__webglFramebuffer[j]=n.createFramebuffer()}else{if(T.mipmaps.length>0){B.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)B.__webglFramebuffer[j]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(fe)for(let j=0,J=Q.length;j<J;j++){let he=i.get(Q[j]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ue(C)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let j=0;j<Q.length;j++){let J=Q[j];B.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[j]);let he=r.convert(J.format,J.colorSpace),Ee=r.convert(J.type),I=w(J.internalFormat,he,Ee,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),K=Wt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,I,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,B.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),cs(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),wt(n.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)Ht(B.__webglFramebuffer[j][J],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,J);else Ht(B.__webglFramebuffer[j],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(T)?S(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let j=0,J=Q.length;j<J;j++){let he=Q[j],Ee=i.get(he),I=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,Ee.__webglTexture),wt(I,he),Ht(B.__webglFramebuffer,C,he,n.COLOR_ATTACHMENT0+j,I,0),M(he)&&S(I)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,se.__webglTexture),wt(j,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)Ht(B.__webglFramebuffer[J],C,T,n.COLOR_ATTACHMENT0,j,J);else Ht(B.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,j,0);M(T)?S(j):T.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Di(C)}function U(C){let T=C.textures;for(let B=0,se=T.length;B<se;B++){let Q=T[B];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let ce=R(C),fe=i.get(Q).__webglTexture;t.bindTexture(ce,fe),S(ce),t.unbindTexture()}}}let ji=[];function Vt(C){if(C.samples>0){if(ue(C)===!1){let T=C.textures,B=C.width,se=C.height,Q=n.COLOR_BUFFER_BIT,ce=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(C),j=T.length>1;if(j)for(let he=0;he<T.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let he=0;he<T.length;he++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let Ee=i.get(T[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ee,0)}n.blitFramebuffer(0,0,B,se,0,0,B,se,Q,n.NEAREST),l===!0&&(ji.length=0,ji.push(n.COLOR_ATTACHMENT0+he),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ji.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ji))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let he=0;he<T.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let Ee=i.get(T[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,Ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Wt(C){return Math.min(s.maxSamples,C.samples)}function ue(C){let T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Mn(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Xe(C,T){let B=C.colorSpace,se=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==oi&&B!==yr&&(rt.getTransfer(B)===Mt?(se!==ts||Q!==Mi)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",B)),T}function $e(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ft,this.resetTextureUnits=ne,this.getTextureUnits=Se,this.setTextureUnits=Ae,this.setTexture2D=ve,this.setTexture2DArray=Ce,this.setTexture3D=Ve,this.setTextureCube=_e,this.rebindTextures=Xi,this.setupRenderTarget=Ki,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Di,this.setupFrameBufferTexture=Ht,this.useMultisampledRTT=ue,this.dispose=q}function AA(n,e){function t(i,s=yr){let r,a=rt.getTransfer(s);if(i===Mi)return n.UNSIGNED_BYTE;if(i===Bu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xp)return n.BYTE;if(i===Kp)return n.SHORT;if(i===Ko)return n.UNSIGNED_SHORT;if(i===ku)return n.INT;if(i===_s)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===Si)return n.HALF_FLOAT;if(i===Jp)return n.ALPHA;if(i===Zp)return n.RGB;if(i===ts)return n.RGBA;if(i===Is)return n.DEPTH_COMPONENT;if(i===ks)return n.DEPTH_STENCIL;if(i===Gu)return n.RED;if(i===Hu)return n.RED_INTEGER;if(i===Yr)return n.RG;if(i===Vu)return n.RG_INTEGER;if(i===Wu)return n.RGBA_INTEGER;if(i===xc||i===vc||i===_c||i===yc)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_c)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qu||i===Xu||i===Ku||i===ju)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ku)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ju)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yu||i===Ju||i===Zu||i===$u||i===Qu||i===Mc||i===ef)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yu||i===Ju)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===$u)return r.COMPRESSED_R11_EAC;if(i===Qu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Mc)return r.COMPRESSED_RG11_EAC;if(i===ef)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===tf||i===nf||i===sf||i===rf||i===af||i===of||i===lf||i===cf||i===hf||i===uf||i===ff||i===df||i===pf||i===mf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tf)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nf)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sf)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rf)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===af)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===of)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lf)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cf)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hf)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uf)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ff)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===df)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pf)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mf)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gf||i===bf||i===xf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===gf)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vf||i===_f||i===Sc||i===yf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===vf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_f)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Na?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var EA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RA=`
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

}`,Tm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new nc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new nn({vertexShader:EA,fragmentShader:RA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Am=class extends bs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,v=typeof XRWebGLBinding<"u",g=new Tm,m={},_=t.getContextAttributes(),M=null,S=null,R=[],w=[],x=new Oe,E=null,P=null,L=new wn;L.viewport=new dt;let O=new wn;O.viewport=new dt;let k=[L,O],F=new Pu,G=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ve=R[Z];return ve===void 0&&(ve=new Po,R[Z]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(Z){let ve=R[Z];return ve===void 0&&(ve=new Po,R[Z]=ve),ve.getGripSpace()},this.getHand=function(Z){let ve=R[Z];return ve===void 0&&(ve=new Po,R[Z]=ve),ve.getHandSpace()};function $(Z){let ve=w.indexOf(Z.inputSource);if(ve===-1)return;let Ce=R[ve];Ce!==void 0&&(Ce.update(Z.inputSource,Z.frame,c||a),Ce.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",te);for(let Z=0;Z<R.length;Z++){let ve=w[Z];ve!==null&&(w[Z]=null,R[Z].disconnect(ve))}G=null,q=null,g.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(M),p=null,f=null,u=null,s=null,S=null,ft.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",W),s.addEventListener("inputsourceschange",te),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Ve=null,_e=null;_.depth&&(_e=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=_.stencil?ks:Is,Ve=_.stencil?Na:_s);let et={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(et),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new zn(f.textureWidth,f.textureHeight,{format:ts,type:Mi,depthTexture:new pr(f.textureWidth,f.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ce={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new zn(p.framebufferWidth,p.framebufferHeight,{format:ts,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ft.setContext(s),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(Z){for(let ve=0;ve<Z.removed.length;ve++){let Ce=Z.removed[ve],Ve=w.indexOf(Ce);Ve>=0&&(w[Ve]=null,R[Ve].disconnect(Ce))}for(let ve=0;ve<Z.added.length;ve++){let Ce=Z.added[ve],Ve=w.indexOf(Ce);if(Ve===-1){for(let et=0;et<R.length;et++)if(et>=w.length){w.push(Ce),Ve=et;break}else if(w[et]===null){w[et]=Ce,Ve=et;break}if(Ve===-1)break}let _e=R[Ve];_e&&_e.connect(Ce)}}function X(Z,ve){ve===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ve.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ve=Z.near,Ce=Z.far;g.texture!==null&&(g.depthNear>0&&(ve=g.depthNear),g.depthFar>0&&(Ce=g.depthFar)),F.near=O.near=L.near=ve,F.far=O.far=L.far=Ce,(G!==F.near||q!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),G=F.near,q=F.far),F.layers.mask=Z.layers.mask|6,L.layers.mask=F.layers.mask&-5,O.layers.mask=F.layers.mask&-3;let Ve=Z.parent,_e=F.cameras;X(F,Ve);for(let et=0;et<_e.length;et++)X(_e[et],Ve);F.projectionMatrix.copy(L.projectionMatrix),F.projectionMatrixInverse.copy(L.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),ne(Z,F,Ve)};function ne(Z,ve,Ce){Ce===null?Z.matrix.copy(ve.matrixWorld):(Z.matrix.copy(Ce.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ve.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ve.projectionMatrix),Z.projectionMatrixInverse.copy(ve.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Sa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Z){return m[Z]};let Se=null;function Ae(Z,ve){if(h=ve.getViewerPose(c||a),d=ve,h!==null){let Ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let Ve=!1;Ce.length!==F.cameras.length&&(F.cameras.length=0,Ve=!0);for(let qe=0;qe<Ce.length;qe++){let wt=Ce[qe],Gt=null;if(p!==null)Gt=p.getViewport(wt);else{let kn=u.getViewSubImage(f,wt);Gt=kn.viewport,qe===0&&(e.setRenderTargetTextures(S,kn.colorTexture,kn.depthStencilTexture),e.setRenderTarget(S))}let pt=k[qe];pt===void 0&&(pt=new wn,pt.layers.enable(qe),pt.viewport=new dt,k[qe]=pt),pt.matrix.fromArray(wt.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(wt.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),qe===0&&(F.matrix.copy(pt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ve===!0&&F.cameras.push(pt)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let qe=u.getDepthInformation(Ce[0]);qe&&qe.isValid&&qe.texture&&g.init(qe,s.renderState)}if(_e&&_e.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let qe=0;qe<Ce.length;qe++){let wt=Ce[qe].camera;if(wt){let Gt=m[wt];Gt||(Gt=new nc,m[wt]=Gt);let pt=u.getCameraImage(wt);Gt.sourceTexture=pt}}}}for(let Ce=0;Ce<R.length;Ce++){let Ve=w[Ce],_e=R[Ce];Ve!==null&&_e!==void 0&&_e.update(Ve,ve,c||a)}Se&&Se(Z,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),d=null}let ft=new nv;ft.setAnimationLoop(Ae),this.setAnimationLoop=function(Z){Se=Z},this.dispose=function(){}}},CA=new Be,fv=new Ze;fv.set(-1,0,0,0,1,0,0,0,1);function LA(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,om(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,M,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ui&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ui&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),M=_.envMap,S=_.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(CA.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(fv),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ui&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function PA(n,e,t,i){let s={},r={};function a(_,M){let S=M.program;i.uniformBlockBinding(_,S,s[_.id])}function o(_,M){let S=s[_.id];S===void 0&&(d(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",g));let R=M.program;i.updateUBOMapping(_,R);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let M=n.createBuffer(),S=_.__size,R=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,R),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],S=_.uniforms,R=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,x=S.length;w<x;w++){let E=S[w];if(Array.isArray(E))for(let P=0,L=E.length;P<L;P++)h(E[P],w,P,R);else h(E,w,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,M,S,R){if(f(_,M,S,R)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let E=0;for(let P=0;P<x.length;P++){let L=x[P],O=v(L,!0);u(L,_.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function u(_,M,S){typeof _=="number"||typeof _=="boolean"?M[S]=_:_.isMatrix3?(M[S]=_.elements[0],M[S+1]=_.elements[1],M[S+2]=_.elements[2],M[S+3]=0,M[S+4]=_.elements[3],M[S+5]=_.elements[4],M[S+6]=_.elements[5],M[S+7]=0,M[S+8]=_.elements[6],M[S+9]=_.elements[7],M[S+10]=_.elements[8],M[S+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-S),S):_.toArray(M,S)}function f(_,M,S,R){let w=_.value,x=M+"_"+S;if(Array.isArray(w)){R[x]===void 0&&(R[x]=[]);let E=R[x],P=!1;for(let L=0;L<w.length;L++)p(w[L],E,L)===!0&&(P=!0);return P}return p(w,R,x)}function p(_,M,S){if(M[S]===void 0)return typeof _=="number"||typeof _=="boolean"?M[S]=_:ArrayBuffer.isView(_)?M[S]=_.slice():M[S]=_.clone(),!0;{let R=M[S];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return M[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function d(_){let M=_.uniforms,S=0,R=16;for(let x=0,E=M.length;x<E;x++){let P=Array.isArray(M[x])?M[x]:[M[x]];for(let L=0,O=P.length;L<O;L++){let k=P[L],F=Array.isArray(k.value)?k.value:[k.value],G=Array.isArray(M[x])||Array.isArray(k.value),q=S;for(let W=0,te=F.length;W<te;W++){let X=F[W],ne=v(X,G),Se=S%R,Ae=Se%ne.boundary,ft=Se+Ae;S+=Ae,ft!==0&&R-ft<ne.storage&&(S+=R-ft),W===0&&(q=S),S+=ne.storage}let $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((S-q)/Float32Array.BYTES_PER_ELEMENT),k.__offset=q}}let w=S%R;return w>0&&(S+=R-w),_.__size=S,_.__cache={},this}function v(_,M){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(_){let M=_.target;M.removeEventListener("dispose",g),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var IA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zs=null;function NA(){return zs===null&&(zs=new Oo(IA,16,16,Yr,Si),zs.name="DFG_LUT",zs.minFilter=en,zs.magFilter=en,zs.wrapS=Ji,zs.wrapT=Ji,zs.generateMipmaps=!1,zs.needsUpdate=!0),zs}var If=class{constructor(e={}){let{canvas:t=Ax(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Mi}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let v=p,g=new Set([Wu,Vu,Hu]),m=new Set([Mi,_s,Ko,Na,Bu,zu]),_=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,x=[],E=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,O=!1,k=null,F=null,G=null,q=null;this._outputColorSpace=It;let $=0,W=0,te=null,X=-1,ne=null,Se=new dt,Ae=new dt,ft=null,Z=new we(0),ve=0,Ce=t.width,Ve=t.height,_e=1,et=null,hn=null,qe=new dt(0,0,Ce,Ve),wt=new dt(0,0,Ce,Ve),Gt=!1,pt=new Hr,kn=new vu,$t=!1,qi=!1,Ht=new Be,cs=new N,Bn=new dt,Di={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xi=!1;function Ki(){return te===null?_e:1}let U=i;function ji(A,D){return t.getContext(A,D)}let Vt,Wt,ue,Mn,Xe,$e,C,T,B,se,Q,ce,fe,j,J,he,Ee,I,K,re,oe,me,ge;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",be,!1),U===null){let D="webgl2";if(U=ji(D,A),U===null)throw ji(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(A){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",be,!1),We("WebGLRenderer: "+A.message),A}function Ke(){Vt=new Ww(U),Vt.init(),oe=new AA(U,Vt),Wt=new Nw(U,Vt,e,oe),ue=new wA(U,Vt),Wt.reversedDepthBuffer&&f&&ue.buffers.depth.setReversed(!0),F=U.createFramebuffer(),G=U.createFramebuffer(),q=U.createFramebuffer(),Mn=new Kw(U),Xe=new hA,$e=new TA(U,Vt,ue,Xe,Wt,oe,Mn),C=new Vw(L),T=new X1(U),me=new Pw(U,T),B=new qw(U,T,Mn,me),se=new Yw(U,B,T,me,Mn),I=new jw(U,Wt,$e),J=new Dw(Xe),Q=new cA(L,C,Vt,Wt,me,J),ce=new LA(L,Xe),fe=new fA,j=new xA(Vt),Ee=new Lw(L,C,ue,se,d,l),he=new SA(L,se,Wt),ge=new PA(U,Mn,Wt,ue),K=new Iw(U,Vt,Mn),re=new Xw(U,Vt,Mn),Mn.programs=Q.programs,L.capabilities=Wt,L.extensions=Vt,L.properties=Xe,L.renderLists=fe,L.shadowMap=he,L.state=ue,L.info=Mn}v!==Mi&&(P=new Zw(v,t.width,t.height,o,s,r));let ae=new Am(L,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=Vt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Vt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(A){A===void 0||A===_e||(_e=A,this.setSize(Ce,Ve,!1))},this.getSize=function(A){return A.set(Ce,Ve)},this.setSize=function(A,D,V=!0){if(ae.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=A,Ve=D,t.width=Math.floor(A*_e),t.height=Math.floor(D*_e),V===!0&&(t.style.width=A+"px",t.style.height=D+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,D)},this.getDrawingBufferSize=function(A){return A.set(Ce*_e,Ve*_e).floor()},this.setDrawingBufferSize=function(A,D,V){Ce=A,Ve=D,_e=V,t.width=Math.floor(A*V),t.height=Math.floor(D*V),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,D)},this.setEffects=function(A){if(v===Mi){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let D=0;D<A.length;D++)if(A[D].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Se)},this.getViewport=function(A){return A.copy(qe)},this.setViewport=function(A,D,V,z){A.isVector4?qe.set(A.x,A.y,A.z,A.w):qe.set(A,D,V,z),ue.viewport(Se.copy(qe).multiplyScalar(Ki()).round())},this.getScissor=function(A){return A.copy(wt)},this.setScissor=function(A,D,V,z){A.isVector4?wt.set(A.x,A.y,A.z,A.w):wt.set(A,D,V,z),ue.scissor(Ae.copy(wt).multiplyScalar(Ki()).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(A){ue.setScissorTest(Gt=A)},this.setOpaqueSort=function(A){et=A},this.setTransparentSort=function(A){hn=A},this.getClearColor=function(A){return A.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(A=!0,D=!0,V=!0){let z=0;if(A){let H=!1;if(te!==null){let de=te.texture.format;H=g.has(de)}if(H){let de=te.texture.type,Le=m.has(de),pe=Ee.getClearColor(),Me=Ee.getClearAlpha(),Ge=pe.r,Ye=pe.g,mt=pe.b;Le?(_[0]=Ge,_[1]=Ye,_[2]=mt,_[3]=Me,U.clearBufferuiv(U.COLOR,0,_)):(M[0]=Ge,M[1]=Ye,M[2]=mt,M[3]=Me,U.clearBufferiv(U.COLOR,0,M))}else z|=U.COLOR_BUFFER_BIT}D&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",be,!1),P!==null&&P.dispose(),Ee.dispose(),fe.dispose(),j.dispose(),$e.dispose(),Xe.dispose(),C.dispose(),se.dispose(),B.dispose(),me.dispose(),ge.dispose(),Q.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",K0),ae.removeEventListener("sessionend",j0),ua.stop()};function tt(A){A.preventDefault(),ql("WebGLRenderer: Context Lost."),O=!0}function De(){ql("WebGLRenderer: Context Restored."),O=!1;let A=Mn.autoReset,D=he.enabled,V=he.autoUpdate,z=he.needsUpdate,H=he.type;Ke(),Mn.autoReset=A,he.enabled=D,he.autoUpdate=V,he.needsUpdate=z,he.type=H}function be(A){We("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function nt(A){let D=A.target;D.removeEventListener("dispose",nt),un(D)}function un(A){hs(A),Xe.remove(A)}function hs(A){let D=Xe.get(A).programs;D!==void 0&&(D.forEach(function(V){Q.releaseProgram(V)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,D,V,z,H,de){D===null&&(D=Di);let Le=H.isMesh&&H.matrixWorld.determinantAffine()<0,pe=Uy(A,D,V,z,H);ue.setMaterial(z,Le);let Me=V.index,Ge=1;if(z.wireframe===!0){if(Me=B.getWireframeAttribute(V),Me===void 0)return;Ge=2}let Ye=V.drawRange,mt=V.attributes.position,Ne=Ye.start*Ge,lt=(Ye.start+Ye.count)*Ge;de!==null&&(Ne=Math.max(Ne,de.start*Ge),lt=Math.min(lt,(de.start+de.count)*Ge)),Me!==null?(Ne=Math.max(Ne,0),lt=Math.min(lt,Me.count)):mt!=null&&(Ne=Math.max(Ne,0),lt=Math.min(lt,mt.count));let Qt=lt-Ne;if(Qt<0||Qt===1/0)return;me.setup(H,z,pe,V,Me);let Pt,Ct=K;if(Me!==null&&(Pt=T.get(Me),Ct=re,Ct.setIndex(Pt)),H.isMesh)z.wireframe===!0?(ue.setLineWidth(z.wireframeLinewidth*Ki()),Ct.setMode(U.LINES)):Ct.setMode(U.TRIANGLES);else if(H.isLine){let qn=z.linewidth;qn===void 0&&(qn=1),ue.setLineWidth(qn*Ki()),H.isLineSegments?Ct.setMode(U.LINES):H.isLineLoop?Ct.setMode(U.LINE_LOOP):Ct.setMode(U.LINE_STRIP)}else H.isPoints?Ct.setMode(U.POINTS):H.isSprite&&Ct.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let qn=H._multiDrawStarts,Pe=H._multiDrawCounts,ri=H._multiDrawCount,yt=Me?T.get(Me).bytesPerElement:1,fa=Xe.get(z).currentProgram.getUniforms();for(let Xn=0;Xn<ri;Xn++)fa.setValue(U,"_gl_DrawID",Xn),Ct.render(qn[Xn]/yt,Pe[Xn])}else if(H.isInstancedMesh)Ct.renderInstances(Ne,Qt,H.count);else if(V.isInstancedBufferGeometry){let qn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Pe=Math.min(V.instanceCount,qn);Ct.renderInstances(Ne,Qt,Pe)}else Ct.render(Ne,Qt)};function X0(A,D,V,z){k!==null&&A.isNodeMaterial&&k.setObject(z,A),$t===!0&&J.setState(A,V,!1),A.transparent===!0&&A.side===At&&A.forceSinglePass===!1?(A.side=ui,A.needsUpdate=!0,El(A,D,z),A.side=Qi,A.needsUpdate=!0,El(A,D,z),A.side=At):El(A,D,z)}this.compile=function(A,D,V=null){V===null&&(V=A),k!==null&&k.renderStart(A,D,V),w=j.get(V),w.init(D),E.push(w),V.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),A!==V&&A.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),qi=this.localClippingEnabled,$t=J.init(this.clippingPlanes,qi),$t===!0&&J.setGlobalState(this.clippingPlanes,D),k!==null&&he.render(w.state.shadowsArray,V,D);let z=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let de=H.material;if(de)if(Array.isArray(de))for(let Le=0;Le<de.length;Le++){let pe=de[Le];X0(pe,V,D,H),z.add(pe)}else X0(de,V,D,H),z.add(de)}),w=E.pop(),k!==null&&k.renderEnd(),z},this.compileAsync=function(A,D,V=null){let z=this.compile(A,D,V);return new Promise(H=>{function de(){if(z.forEach(function(Le){let Me=Xe.get(Le).currentProgram;(Me===void 0||Me.isReady())&&z.delete(Le)}),z.size===0){H(A);return}setTimeout(de,10)}Vt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Yd=null;function Fy(A){Yd&&Yd(A)}function K0(){ua.stop()}function j0(){ua.start()}let ua=new nv;ua.setAnimationLoop(Fy),typeof self<"u"&&ua.setContext(self),this.setAnimationLoop=function(A){Yd=A,ae.setAnimationLoop(A),A===null?ua.stop():ua.start()},ae.addEventListener("sessionstart",K0),ae.addEventListener("sessionend",j0),this.render=function(A,D){if(D!==void 0&&D.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;k!==null&&k.renderStart(A,D);let V=ae.enabled===!0&&ae.isPresenting===!0,z=P!==null&&(te===null||V)&&P.begin(L,te);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(D),D=ae.getCamera()),A.isScene===!0&&A.onBeforeRender(L,A,D,te),w=j.get(A,E.length),w.init(D),w.state.textureUnits=$e.getTextureUnits(),E.push(w),Ht.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?kn.setFromArrayCamera(D):pt.setFromProjectionMatrix(Ht,Zi,D.reversedDepth),qi=this.localClippingEnabled,$t=J.init(this.clippingPlanes,qi),R=fe.get(A,x.length),R.init(),x.push(R),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Le=L.xr.getDepthSensingMesh();Le!==null&&Jd(Le,D,-1/0,L.sortObjects)}Jd(A,D,0,L.sortObjects),R.finish(),k!==null&&k.updateLights(w.state.lightsArray),L.sortObjects===!0&&R.sort(et,hn),Xi=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Xi&&Ee.addToRenderList(R,A),this.info.autoReset===!0&&this.info.reset(),$t===!0&&J.beginShadows();let H=w.state.shadowsArray;if(he.render(H,A,D),$t===!0&&J.endShadows(),(z&&P.hasRenderPass())===!1){let Le=R.opaque,pe=R.transmissive;if(w.setupLights(),D.isArrayCamera){let Me=D.cameras;if(pe.length>0)for(let Ge=0,Ye=Me.length;Ge<Ye;Ge++){let mt=Me[Ge];J0(Le,pe,A,mt)}Xi&&Ee.render(A);for(let Ge=0,Ye=Me.length;Ge<Ye;Ge++){let mt=Me[Ge];Y0(R,A,mt,mt.viewport)}}else pe.length>0&&J0(Le,pe,A,D),Xi&&Ee.render(A),Y0(R,A,D)}te!==null&&W===0&&($e.updateMultisampleRenderTarget(te),$e.updateRenderTargetMipmap(te)),z&&P.end(L),A.isScene===!0&&A.onAfterRender(L,A,D),me.resetDefaultState(),X=-1,ne=null,E.pop(),E.length>0?(w=E[E.length-1],$e.setTextureUnits(w.state.textureUnits),$t===!0&&J.setGlobalState(L.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,k!==null&&k.renderEnd()};function Jd(A,D,V,z){if(A.visible===!1)return;if(A.layers.test(D.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(D);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Le=D.isArrayCamera?kn:pt;if(!A.frustumCulled||A.intersectsFrustum(Le)){z&&Bn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ht);let pe=se.update(A),Me=A.material;Me.visible&&R.push(A,pe,Me,V,Bn.z,null,D)}}else if(A.isMesh||A.isLine||A.isPoints){let Le=D.isArrayCamera?kn:pt;if(!A.frustumCulled||A.intersectsFrustum(Le)){let pe=se.update(A),Me=A.material;if(z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Bn.copy(A.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Bn.copy(pe.boundingSphere.center)),Bn.applyMatrix4(A.matrixWorld).applyMatrix4(Ht)),Array.isArray(Me)){let Ge=pe.groups;for(let Ye=0,mt=Ge.length;Ye<mt;Ye++){let Ne=Ge[Ye],lt=Me[Ne.materialIndex];lt&&lt.visible&&R.push(A,pe,lt,V,Bn.z,Ne,D)}}else Me.visible&&R.push(A,pe,Me,V,Bn.z,null,D)}}}let de=A.children;for(let Le=0,pe=de.length;Le<pe;Le++)Jd(de[Le],D,V,z)}function Y0(A,D,V,z){let{opaque:H,transmissive:de,transparent:Le}=A;w.setupLightsView(V),$t===!0&&J.setGlobalState(L.clippingPlanes,V),z&&ue.viewport(Se.copy(z)),H.length>0&&Ah(H,D,V),de.length>0&&Ah(de,D,V),Le.length>0&&Ah(Le,D,V),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function J0(A,D,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){let Ne=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new zn(1,1,{generateMipmaps:!0,type:Ne?Si:Mi,minFilter:Us,samples:Math.max(4,Wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let de=w.state.transmissionRenderTarget[z.id],Le=z.viewport||Se;de.setSize(Le.z*L.transmissionResolutionScale,Le.w*L.transmissionResolutionScale);let pe=L.getRenderTarget(),Me=L.getActiveCubeFace(),Ge=L.getActiveMipmapLevel();L.setRenderTarget(de),L.getClearColor(Z),ve=L.getClearAlpha(),ve<1&&L.setClearColor(16777215,.5),L.clear(),Xi&&Ee.render(V);let Ye=L.toneMapping;L.toneMapping=Os;let mt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),$t===!0&&J.setGlobalState(L.clippingPlanes,z),Ah(A,V,z),$e.updateMultisampleRenderTarget(de),$e.updateRenderTargetMipmap(de),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let lt=0,Qt=D.length;lt<Qt;lt++){let Pt=D[lt],{object:Ct,geometry:qn,material:Pe,group:ri}=Pt;if(Pe.side===At&&Ct.layers.test(z.layers)){let yt=Pe.side;Pe.side=ui,Pe.needsUpdate=!0,Z0(Ct,V,z,qn,Pe,ri),Pe.side=yt,Pe.needsUpdate=!0,Ne=!0}}Ne===!0&&($e.updateMultisampleRenderTarget(de),$e.updateRenderTargetMipmap(de))}L.setRenderTarget(pe,Me,Ge),L.setClearColor(Z,ve),mt!==void 0&&(z.viewport=mt),L.toneMapping=Ye}function Ah(A,D,V){let z=D.isScene===!0?D.overrideMaterial:null;for(let H=0,de=A.length;H<de;H++){let Le=A[H],{object:pe,geometry:Me,group:Ge}=Le,Ye=Le.material;Ye.allowOverride===!0&&z!==null&&(Ye=z),pe.layers.test(V.layers)&&Z0(pe,D,V,Me,Ye,Ge)}}function Z0(A,D,V,z,H,de){k!==null&&H.isNodeMaterial&&k.setObject(A,H),A.onBeforeRender(L,D,V,z,H,de),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(L,D,V,z,A,de),H.transparent===!0&&H.side===At&&H.forceSinglePass===!1?(H.side=ui,H.needsUpdate=!0,L.renderBufferDirect(V,D,z,H,A,de),H.side=Qi,H.needsUpdate=!0,L.renderBufferDirect(V,D,z,H,A,de),H.side=At):L.renderBufferDirect(V,D,z,H,A,de),A.onAfterRender(L,D,V,z,H,de)}function $0(A){let D=0;for(let V of A)V.texture!==null&&D++;return D}function El(A,D,V){D.isScene!==!0&&(D=Di);let z=Xe.get(A),H=w.state.lights,de=w.state.shadowsArray,Le=H.state.version,pe=Q.getParameters(A,H.state,de,D,V,w.state.lightProbeGridArray),Me=Q.getProgramCacheKey(pe),Ge=z.programs;z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let Ye=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;z.envMap=C.get(A.envMap||z.environment,Ye),z.envMapRotation=z.environment!==null&&A.envMap===null?D.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",nt),Ge=new Map,z.programs=Ge,z.programVariants=new Map);let mt=Ge.get(Me);if(mt!==void 0){if(z.currentProgram===mt&&z.lightsStateVersion===Le)return eb(A,pe),mt}else pe.uniforms=Q.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,V,pe),A.onBeforeCompile(pe,L),mt=Q.acquireProgram(pe,Me),Ge.set(Me,mt),z.uniforms=pe.uniforms;let Ne=z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=J.uniform),eb(A,pe),z.needsLights=By(A),z.lightsStateVersion=Le,z.needsLights&&(Ne.ambientLightColor.value=H.state.ambient,Ne.sunLights.value=H.state.sun,Ne.sunLightShadows.value=H.state.sunShadow,Ne.directionalLights.value=H.state.directional,Ne.directionalLightShadows.value=H.state.directionalShadow,Ne.spotLights.value=H.state.spot,Ne.spotLightShadows.value=H.state.spotShadow,Ne.rectAreaLights.value=H.state.rectArea,Ne.ltc_1.value=H.state.rectAreaLTC1,Ne.ltc_2.value=H.state.rectAreaLTC2,Ne.pointLights.value=H.state.point,Ne.pointLightShadows.value=H.state.pointShadow,Ne.hemisphereLights.value=H.state.hemi,Ne.sunShadowMatrix.value=H.state.sunShadowMatrix,Ne.sunShadowCascade.value=H.state.sunShadowCascade,Ne.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ne.spotLightMatrix.value=H.state.spotLightMatrix,Ne.spotLightMap.value=H.state.spotLightMap,Ne.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=$0(w.state.lightProbeGridArray),z.currentProgram=mt,z.uniformsList=null,mt}function Oy(A,D,V,z,H){let de=Xe.get(A),Le=de.currentProgram.id+","+z+","+H,pe=de.programVariants.get(Le);return pe===void 0?(pe=El(A,D,V),de.programVariants.set(Le,pe)):(de.currentProgram=pe,de.uniformsList=null,de.outputColorSpace=z,de.toneMapping=H),pe}function Q0(A){if(A.uniformsList===null){let D=A.currentProgram.getUniforms();A.uniformsList=Yo.seqWithValue(D.seq,A.uniforms)}return A.uniformsList}function eb(A,D){let V=Xe.get(A);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function Uy(A,D,V,z,H){D.isScene!==!0&&(D=Di),$e.resetTextureUnits();let de=D.fog,Le=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,pe=te===null?L.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:rt.workingColorSpace,Me=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ge=C.get(z.envMap||Le,Me),Ye=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,mt=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ne=!!V.morphAttributes.position,lt=!!V.morphAttributes.normal,Qt=!!V.morphAttributes.color,Pt=Os;z.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Pt=L.toneMapping);let Ct=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,qn=Ct!==void 0?Ct.length:0,Pe=Xe.get(z),ri=w.state.lights;if($t===!0&&(qi===!0||A!==ne)){let kt=A===ne&&z.id===X;J.setState(z,A,kt)}let yt=!1,fa=!1;z.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==ri.state.version||H.isBatchedMesh&&Pe.batching===!1||!H.isBatchedMesh&&Pe.batching===!0||H.isBatchedMesh&&Pe.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Pe.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Pe.instancing===!1||!H.isInstancedMesh&&Pe.instancing===!0||H.isSkinnedMesh&&Pe.skinning===!1||!H.isSkinnedMesh&&Pe.skinning===!0||H.isInstancedMesh&&Pe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Pe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Pe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Pe.instancingMorph===!1&&H.morphTexture!==null||Pe.envMap!==Ge||z.fog===!0&&Pe.fog!==de||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==J.numPlanes||Pe.numIntersection!==J.numIntersection)||Pe.vertexAlphas!==Ye||Pe.vertexTangents!==mt||Pe.morphTargets!==Ne||Pe.morphNormals!==lt||Pe.morphColors!==Qt||Pe.morphTargetsCount!==qn||Pe.numLightProbeGrids!==$0(w.state.lightProbeGridArray)?yt=!0:(Pe.outputColorSpace!==pe||Pe.toneMapping!==Pt)&&(fa=!0):(yt=!0,Pe.__version=z.version);let Xn=Pe.currentProgram;(yt===!0||fa===!0)&&(Xn=fa===!0?Oy(z,D,H,pe,Pt):El(z,D,H),k&&z.isNodeMaterial&&k.onUpdateProgram(z,Xn,Pe));let Eh=!1,Nr=!1,da=!1,vt=Xn.getUniforms(),Nn=Pe.uniforms;if(ue.useProgram(Xn.program)&&(Eh=!0,Nr=!0,da=!0),z.id!==X&&(X=z.id,Nr=!0),Eh||ne!==A){ue.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),vt.setValue(U,"projectionMatrix",A.projectionMatrix),vt.setValue(U,"viewMatrix",A.matrixWorldInverse);let Sn=vt.map.cameraPosition;Sn!==void 0&&Sn.setValue(U,cs.setFromMatrixPosition(A.matrixWorld)),Wt.logarithmicDepthBuffer&&vt.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&vt.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),ne!==A&&(ne=A,Nr=!0,da=!0)}if(Pe.needsLights&&(ri.state.sunShadowMap.length>0&&vt.setValue(U,"sunShadowMap",ri.state.sunShadowMap,$e),ri.state.directionalShadowMap.length>0&&vt.setValue(U,"directionalShadowMap",ri.state.directionalShadowMap,$e),ri.state.spotShadowMap.length>0&&vt.setValue(U,"spotShadowMap",ri.state.spotShadowMap,$e),ri.state.pointShadowMap.length>0&&vt.setValue(U,"pointShadowMap",ri.state.pointShadowMap,$e)),H.isSkinnedMesh){vt.setOptional(U,H,"bindMatrix"),vt.setOptional(U,H,"bindMatrixInverse");let kt=H.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),vt.setValue(U,"boneTexture",kt.boneTexture,$e))}H.isBatchedMesh&&(vt.setOptional(U,H,"batchingTexture"),vt.setValue(U,"batchingTexture",H._matricesTexture,$e),vt.setOptional(U,H,"batchingIdTexture"),vt.setValue(U,"batchingIdTexture",H._indirectTexture,$e),vt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&vt.setValue(U,"batchingColorTexture",H._colorsTexture,$e));let us=V.morphAttributes;if((us.position!==void 0||us.normal!==void 0||us.color!==void 0)&&I.update(H,V,Xn),(Nr||Pe.receiveShadow!==H.receiveShadow)&&(Pe.receiveShadow=H.receiveShadow,vt.setValue(U,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(Nn.envMapIntensity.value=D.environmentIntensity),Nn.dfgLUT!==void 0&&(Nn.dfgLUT.value=NA()),Nr){if(vt.setValue(U,"toneMappingExposure",L.toneMappingExposure),Pe.needsLights&&ky(Nn,da),de&&z.fog===!0&&ce.refreshFogUniforms(Nn,de),ce.refreshMaterialUniforms(Nn,z,_e,Ve,w.state.transmissionRenderTarget[A.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let kt=S,Sn=0;for(let Rs of w.state.lightProbeGridArray)Rs.texture!==null&&(kt.textures[Sn]=Rs.texture,kt.min[Sn]=Rs.boundingBox.min,kt.max[Sn]=Rs.boundingBox.max,kt.resolution[Sn]=Rs.resolution,kt.intensity[Sn]=Rs.intensity,Sn++);for(let Rs in kt)kt[Rs].length=Sn;Nn.probesSH.value=kt.textures,Nn.probesMin.value=kt.min,Nn.probesMax.value=kt.max,Nn.probesResolution.value=kt.resolution,Nn.probesIntensity.value=kt.intensity}Yo.upload(U,Q0(Pe),Nn,$e)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Yo.upload(U,Q0(Pe),Nn,$e),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&vt.setValue(U,"center",H.center),vt.setValue(U,"modelViewMatrix",H.modelViewMatrix),vt.setValue(U,"normalMatrix",H.normalMatrix),vt.setValue(U,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let kt=z.uniformsGroups;for(let Sn=0,Rs=kt.length;Sn<Rs;Sn++){let nb=kt[Sn];ge.update(nb,Xn),ge.bind(nb,Xn)}}return Xn}function ky(A,D){A.ambientLightColor.needsUpdate=D,A.sunLights.needsUpdate=D,A.sunLightShadows.needsUpdate=D,A.directionalLights.needsUpdate=D,A.directionalLightShadows.needsUpdate=D,A.pointLights.needsUpdate=D,A.pointLightShadows.needsUpdate=D,A.spotLights.needsUpdate=D,A.spotLightShadows.needsUpdate=D,A.rectAreaLights.needsUpdate=D,A.hemisphereLights.needsUpdate=D}function By(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(A,D,V){let z=Xe.get(A);z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Xe.get(A.texture).__webglTexture=D,Xe.get(A.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,D){let V=Xe.get(A);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(A,D=0,V=0){te=A,$=D,W=V;let z=null,H=!1,de=!1;if(A){let pe=Xe.get(A);if(pe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(U.FRAMEBUFFER,pe.__webglFramebuffer),Se.copy(A.viewport),Ae.copy(A.scissor),ft=A.scissorTest,ue.viewport(Se),ue.scissor(Ae),ue.setScissorTest(ft),X=-1;return}else if(pe.__webglFramebuffer===void 0)$e.setupRenderTarget(A);else if(pe.__hasExternalTextures)$e.rebindTextures(A,Xe.get(A.texture).__webglTexture,Xe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ye=A.depthTexture;if(pe.__boundDepthTexture!==Ye){if(Ye!==null&&Xe.has(Ye)&&(A.width!==Ye.image.width||A.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(A)}}let Me=A.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(de=!0);let Ge=Xe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[D])?z=Ge[D][V]:z=Ge[D],H=!0):A.samples>0&&$e.useMultisampledRTT(A)===!1?z=Xe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?z=Ge[V]:z=Ge,Se.copy(A.viewport),Ae.copy(A.scissor),ft=A.scissorTest}else Se.copy(qe).multiplyScalar(_e).round(),Ae.copy(wt).multiplyScalar(_e).round(),ft=Gt;if(V!==0&&(z=F),ue.bindFramebuffer(U.FRAMEBUFFER,z)&&ue.drawBuffers(A,z),ue.viewport(Se),ue.scissor(Ae),ue.setScissorTest(ft),H){let pe=Xe.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,pe.__webglTexture,V)}else if(de){let pe=D;for(let Me=0;Me<A.textures.length;Me++){let Ge=Xe.get(A.textures[Me]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Me,Ge.__webglTexture,V,pe)}}else if(A!==null&&V!==0){let pe=Xe.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pe.__webglTexture,V)}X=-1};function tb(A){let D=Xe.get(A);return(D.__readFormat!==A.format||D.__readType!==A.type)&&(D.__readFormat=A.format,D.__readType=A.type,D.__formatReadable=Wt.textureFormatReadable(A.format),D.__typeReadable=Wt.textureTypeReadable(A.type)),D}this.readRenderTargetPixels=function(A,D,V,z,H,de,Le,pe=0){if(!(A&&A.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Me=Me[Le]),Array.isArray(Me)&&(Me=Me[0]),Me){let Ge=ue.getBoundFramebuffer(U.READ_FRAMEBUFFER);ue.bindFramebuffer(U.READ_FRAMEBUFFER,Me);try{let Ye=A.textures[pe],mt=Ye.format,Ne=Ye.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pe);let lt=tb(Ye);if(lt.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=A.width-z&&V>=0&&V<=A.height-H&&U.readPixels(D,V,z,H,oe.convert(mt),oe.convert(Ne),de)}finally{ue.bindFramebuffer(U.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,D,V,z,H,de,Le,pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Me=Me[Le]),Array.isArray(Me)&&(Me=Me[0]),Me)if(D>=0&&D<=A.width-z&&V>=0&&V<=A.height-H){let Ge=ue.getBoundFramebuffer(U.READ_FRAMEBUFFER);ue.bindFramebuffer(U.READ_FRAMEBUFFER,Me);let Ye=A.textures[pe],mt=Ye.format,Ne=Ye.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pe);let lt=tb(Ye);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.bufferData(U.PIXEL_PACK_BUFFER,de.byteLength,U.STREAM_READ),U.readPixels(D,V,z,H,oe.convert(mt),oe.convert(Ne),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(U.READ_FRAMEBUFFER,Ge);let Pt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Rx(U,Pt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,de),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Qt),U.deleteSync(Pt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,D=null,V=0){let z=Math.pow(2,-V),H=Math.floor(A.image.width*z),de=Math.floor(A.image.height*z),Le=D!==null?D.x:0,pe=D!==null?D.y:0;$e.setTexture2D(A,0),ue.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,Le,pe,H,de),ue.unbindTexture()},this.copyTextureToTexture=function(A,D,V=null,z=null,H=0,de=0){let Le,pe,Me,Ge,Ye,mt,Ne,lt,Qt,Pt=A.isCompressedTexture?A.mipmaps[de]:A.image;if(V!==null)Le=V.max.x-V.min.x,pe=V.max.y-V.min.y,Me=V.isBox3?V.max.z-V.min.z:1,Ge=V.min.x,Ye=V.min.y,mt=V.isBox3?V.min.z:0;else{let vt=Math.pow(2,-H);Le=Math.floor(A.width*vt),pe=Math.floor(A.height*vt),A.isDataArrayTexture?Me=Pt.depth:A.isData3DTexture?Me=Math.floor(Pt.depth*vt):Me=1,Ge=0,Ye=0,mt=0}z!==null?(Ne=z.x,lt=z.y,Qt=z.z):(Ne=0,lt=0,Qt=0);let Ct=oe.convert(D.format),qn=oe.convert(D.type),Pe;D.isData3DTexture?($e.setTexture3D(D,0),Pe=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?($e.setTexture2DArray(D,0),Pe=U.TEXTURE_2D_ARRAY):($e.setTexture2D(D,0),Pe=U.TEXTURE_2D),ue.activeTexture(U.TEXTURE0),ue.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),ue.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ue.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let ri=ue.getParameter(U.UNPACK_ROW_LENGTH),yt=ue.getParameter(U.UNPACK_IMAGE_HEIGHT),fa=ue.getParameter(U.UNPACK_SKIP_PIXELS),Xn=ue.getParameter(U.UNPACK_SKIP_ROWS),Eh=ue.getParameter(U.UNPACK_SKIP_IMAGES);ue.pixelStorei(U.UNPACK_ROW_LENGTH,Pt.width),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pt.height),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,Ge),ue.pixelStorei(U.UNPACK_SKIP_ROWS,Ye),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,mt);let Nr=A.isDataArrayTexture||A.isData3DTexture,da=D.isDataArrayTexture||D.isData3DTexture;if(A.isDepthTexture){let vt=Xe.get(A),Nn=Xe.get(D),us=Xe.get(vt.__renderTarget),kt=Xe.get(Nn.__renderTarget);ue.bindFramebuffer(U.READ_FRAMEBUFFER,us.__webglFramebuffer),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Sn=0;Sn<Me;Sn++)Nr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(A).__webglTexture,H,mt+Sn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(D).__webglTexture,de,Qt+Sn)),U.blitFramebuffer(Ge,Ye,Ge+Le,Ye+pe,Ne,lt,Ne+Le,lt+pe,U.DEPTH_BUFFER_BIT,U.NEAREST);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||Xe.has(A)){let vt=Xe.get(A),Nn=Xe.get(D);ue.bindFramebuffer(U.READ_FRAMEBUFFER,G),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,q);for(let us=0;us<Me;us++)Nr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,vt.__webglTexture,H,mt+us):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vt.__webglTexture,H),da?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nn.__webglTexture,de,Qt+us):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Nn.__webglTexture,de),H!==0?U.blitFramebuffer(Ge,Ye,Ge+Le,Ye+pe,Ne,lt,Ne+Le,lt+pe,U.COLOR_BUFFER_BIT,U.NEAREST):da?U.copyTexSubImage3D(Pe,de,Ne,lt,Qt+us,Ge,Ye,Le,pe):U.copyTexSubImage2D(Pe,de,Ne,lt,Ge,Ye,Le,pe);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else da?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Pe,de,Ne,lt,Qt,Le,pe,Me,Ct,qn,Pt.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Pe,de,Ne,lt,Qt,Pt.width,Pt.height,Me,Ct,Pt.data):U.texSubImage3D(Pe,de,Ne,lt,Qt,Le,pe,Me,Ct,qn,Pt):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,de,Ne,lt,Le,pe,Ct,qn,Pt.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,de,Ne,lt,Pt.width,Pt.height,Ct,Pt.data):U.texSubImage2D(U.TEXTURE_2D,de,Ne,lt,Le,pe,Ct,qn,Pt);ue.pixelStorei(U.UNPACK_ROW_LENGTH,ri),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,fa),ue.pixelStorei(U.UNPACK_SKIP_ROWS,Xn),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,Eh),de===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Pe),ue.unbindTexture()},this.initRenderTarget=function(A){Xe.get(A).__webglFramebuffer===void 0&&$e.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$e.setTextureCube(A,0):A.isData3DTexture?$e.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$e.setTexture2DArray(A,0):$e.setTexture2D(A,0),ue.unbindTexture()},this.resetState=function(){$=0,W=0,te=null,ue.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var DA=new Float64Array(1),dL=new Int32Array(DA.buffer);function Em(n,e){if(e===$p)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===jo||e===wc){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===jo)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Ff(n){let e=new Map,t=new Map,i=n.clone();return dv(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function dv(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)dv(n.children[i],e.children[i],t)}var Oa=class extends Fs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Dm(t)}),this.register(function(t){return new Fm(t)}),this.register(function(t){return new Om(t)}),this.register(function(t){return new qm(t)}),this.register(function(t){return new Xm(t)}),this.register(function(t){return new Km(t)}),this.register(function(t){return new km(t)}),this.register(function(t){return new Bm(t)}),this.register(function(t){return new zm(t)}),this.register(function(t){return new Gm(t)}),this.register(function(t){return new Nm(t)}),this.register(function(t){return new Hm(t)}),this.register(function(t){return new Um(t)}),this.register(function(t){return new Wm(t)}),this.register(function(t){return new Vm(t)}),this.register(function(t){return new Pm(t)}),this.register(function(t){return new Of(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Of(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new jm(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=vr.extractUrlBase(e);a=vr.resolveURL(c,this.path)}else a=vr.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ho(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===xv){try{a[at.KHR_BINARY_GLTF]=new Ym(e)}catch(u){s&&s(u);return}r=JSON.parse(a[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ng(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case at.KHR_MATERIALS_UNLIT:a[u]=new Im;break;case at.KHR_DRACO_MESH_COMPRESSION:a[u]=new Jm(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:a[u]=new Zm;break;case at.KHR_MESH_QUANTIZATION:a[u]=new $m;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function FA(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Jt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Pm=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new we(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],oi);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Xr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new qr(h),c.distance=u;break;case"spot":c=new Ca(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Hs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},Im=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(e,t,i){let s=[];e.color=new we(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],oi),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(s)}},Nm=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Jt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Dm=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Jt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Oe(r,r)}return Promise.all(s)}},Fm=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Jt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},Om=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Jt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Um=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Jt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},km=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Jt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],oi)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,It)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Bm=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Jt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},zm=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Jt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(r[0],r[1],r[2],oi),Promise.all(s)}},Gm=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Jt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Hm=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Jt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(r[0],r[1],r[2],oi),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,It)),Promise.all(s)}},Vm=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Jt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},Wm=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?hi:null}extendMaterialParams(e,t){let i=Jt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},qm=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Xm=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Km=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Of=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,f,s.mode,s.filter),p})})}else return null}},jm=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==ns.TRIANGLES&&c.mode!==ns.TRIANGLE_STRIP&&c.mode!==ns.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,p=[];for(let d of u){let v=new Be,g=new N,m=new it,_=new N(1,1,1),M=new Yn(d.geometry,d.material,f);for(let R=0;R<f;R++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,R),l.SCALE&&_.fromBufferAttribute(l.SCALE,R),M.setMatrixAt(R,v.compose(g,m,_));let S=null;for(let R in l)if(R==="_COLOR_0"){let w=l[R];M.instanceColor=new ci(w.array,w.itemSize,w.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(S===null){let x=M.geometry;S=new on,S.name=x.name;for(let E in x.attributes)S.setAttribute(E,x.attributes[E]);for(let E in x.morphAttributes)S.morphAttributes[E]=x.morphAttributes[E];x.index!==null&&S.setIndex(x.index),S.morphTargetsRelative=x.morphTargetsRelative;for(let E of x.groups)S.addGroup(E.start,E.count,E.materialIndex);x.boundingBox!==null&&(S.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(S.boundingSphere=x.boundingSphere.clone()),S.drawRange.start=x.drawRange.start,S.drawRange.count=x.drawRange.count,S.userData=Object.assign({},x.userData),M.geometry=S}let w=l[R];S.setAttribute(R,new ci(w.array,w.itemSize,w.normalized))}Yt.prototype.copy.call(M,d),this.parser.assignFinalMaterial(M),p.push(M)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},xv="glTF",Cc=12,pv={JSON:1313821514,BIN:5130562},Ym=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Cc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==xv)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Cc,r=new DataView(e,Cc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===pv.JSON){let c=new Uint8Array(e,Cc+a,o);this.content=i.decode(c)}else if(l===pv.BIN){let c=Cc+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Jm=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=eg[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=eg[h]||h.toLowerCase();if(a[h]!==void 0){let f=i.accessors[e.attributes[h]],p=el[f.componentType];c[u]=p.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(p){for(let d in p.attributes){let v=p.attributes[d],g=l[d];g!==void 0&&(v.normalized=g)}u(p)},o,c,oi,f)})})}},Zm=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},$m=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},Uf=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(i-t)/h,f=u*u,p=f*u,d=e*c,v=d-c,g=-2*p+3*f,m=p-f,_=1-g,M=m-f+u;for(let S=0;S!==o;S++){let R=a[v+S+o],w=a[v+S+l]*h,x=a[d+S+o],E=a[d+S]*h;r[S]=_*R+M*w+g*x+m*E}return r}},OA=new it,Qm=class extends Uf{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return OA.fromArray(r).normalize().toArray(r),r}},ns={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},el={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},mv={9728:Nt,9729:en,9984:Xo,9985:Uu,9986:bc,9987:Us},gv={33071:Ji,33648:Ao,10497:Br},Rm={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},eg={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Jr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},UA={CUBICSPLINE:void 0,LINEAR:Ma,STEP:ya},Cm={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function kA(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Fn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qi})),n.DefaultMaterial}function Fa(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Hs(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function BA(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function zA(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function GA(n){let e,t=n.extensions&&n.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lm(t.attributes):e=n.indices+":"+Lm(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Lm(n.targets[i]);return e}function Lm(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function tg(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function HA(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var VA=new Be,ng=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new FA,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new Wr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new uc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ho(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Fa(r,o,s),Hs(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(vr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Rm[s.type],o=el[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new dn(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Rm[s.type],c=el[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,p=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,d=s.normalized===!0,v,g;if(p&&p!==u){let m=Math.floor(f/p),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,M=t.cache.get(_);M||(v=new c(o,m*p,s.count*p/h),M=new wa(v,p/h),t.cache.add(_,M)),g=new Gr(M,l,f%p/h,d)}else o===null?v=new c(s.count*l):v=new c(o,f,s.count*l),g=new dn(v,l,d);if(s.sparse!==void 0){let m=Rm.SCALAR,_=el[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,R=new _(a[1],M,s.sparse.count*m),w=new c(a[2],S,s.sparse.count*l);o!==null&&(g=new dn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,E=R.length;x<E;x++){let P=R[x];if(g.setX(P,w[x*l]),l>=2&&g.setY(P,w[x*l+1]),l>=3&&g.setZ(P,w[x*l+2]),l>=4&&g.setW(P,w[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=d}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=mv[f.magFilter]||en,h.minFilter=mv[f.minFilter]||Us,h.wrapS=gv[f.wrapS]||Br,h.wrapT=gv[f.wrapT]||Br,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Nt&&h.minFilter!==en,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(p,d){t.parse(f,p,d)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let p=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(p,d){let v=p;t.isImageBitmapLoader===!0&&(v=function(g){let m=new Tn(g);m.needsUpdate=!0,p(m)}),t.load(vr.resolveURL(f,r.path),v,void 0,d)})})}let u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),Hs(f,a),f.userData.mimeType=a.mimeType||HA(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new ko,li.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Uo,li.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Fn}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},l=r.extensions||{},c=[];if(l[at.KHR_MATERIALS_UNLIT]){let u=s[at.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new we(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],oi),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,It)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=At);let h=r.alphaMode||Cm.OPAQUE;if(h===Cm.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Cm.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==tn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Oe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==tn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==tn){let u=r.emissiveFactor;o.emissive=new we().setRGB(u[0],u[1],u[2],oi)}return r.emissiveTexture!==void 0&&a!==tn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,It)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Hs(u,r),t.associations.set(u,{materials:e}),r.extensions&&Fa(s,u,r),u})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return bv(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=GA(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=bv(new on,c,t),c.mode===ns.TRIANGLE_STRIP?f=f.then(p=>Em(p,wc)):c.mode===ns.TRIANGLE_FAN&&(f=f.then(p=>Em(p,jo))),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?kA(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,d=h.length;p<d;p++){let v=h[p],g=a[p],m,_=c[p];if(g.mode===ns.TRIANGLES||g.mode===ns.TRIANGLE_STRIP||g.mode===ns.TRIANGLE_FAN||g.mode===void 0){let M=r.isSkinnedMesh===!0,S=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");M&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=M&&S?new Yl(v,_):new ht(v,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===ns.LINES)m=new Zl(v,_);else if(g.mode===ns.LINE_STRIP)m=new Aa(v,_);else if(g.mode===ns.LINE_LOOP)m=new $l(v,_);else if(g.mode===ns.POINTS)m=new Ql(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&zA(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Hs(m,r),g.extensions&&Fa(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let p=0,d=u.length;p<d;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&Fa(s,u[0],r),u[0];let f=new qt;r.extensions&&Fa(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,d=u.length;p<d;p++)f.add(u[p]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new wn(Ef.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new xr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Hs(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new Be;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Jl(o,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let p=s.channels[u],d=s.samplers[p.sampler],v=p.target,g=v.node,m=s.parameters!==void 0?s.parameters[d.input]:d.input,_=s.parameters!==void 0?s.parameters[d.output]:d.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(d),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],d=u[2],v=u[3],g=u[4],m=[];for(let M=0,S=f.length;M<S;M++){let R=f[M],w=p[M],x=d[M],E=v[M],P=g[M];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let L=i._createAnimationTracks(R,w,x,E,P);if(L)for(let O=0;O<L.length;O++)m.push(L[O])}let _=new vs(r,void 0,m);return Hs(_,s),_})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,VA)});for(let p=0,d=u.length;p<d;p++)h.add(u[p]);if(h.userData.pivot!==void 0&&u.length>0){let p=h.userData.pivot,d=u[0];h.pivot=new N().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],d.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Fo:c.length>1?h=new qt:c.length===1?h=c[0]:h=new Yt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Hs(h,r),r.extensions&&Fa(i,h,r),r.matrix!==void 0){let u=new Be;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new qt;i.name&&(r.name=s.createUniqueName(i.name)),Hs(r,i),i.extensions&&Fa(t,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(Ff(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,p]of s.associations)(f instanceof li||f instanceof Tn)&&u.set(f,p);return h.traverse(f=>{let p=s.associations.get(f);p!=null&&u.set(f,p)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Jr[r.path]===Jr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Jr[r.path]){case Jr.weights:h=gr;break;case Jr.rotation:h=xs;break;case Jr.translation:case Jr.scale:h=Ds;break;default:i.itemSize===1?h=gr:h=Ds;break}let u=s.interpolation!==void 0?UA[s.interpolation]:Ma,f=this._getArrayFromAccessor(i);for(let p=0,d=l.length;p<d;p++){let v=new h(l[p]+"."+Jr[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=tg(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof xs?Qm:Uf;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function WA(n,e,t){let i=e.attributes,s=new Gn;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),o.normalized){let h=tg(el[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],p=f.min,d=f.max;if(p!==void 0&&d!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(d[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(d[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(d[2]))),f.normalized){let v=tg(el[f.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new _i;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function bv(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(let a in i){let o=eg[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return rt.workingColorSpace!==oi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Hs(n,e),WA(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?BA(n,e.targets,t):n})}var Sg={};Zd(Sg,{ALL:()=>Qr,BUS_IN:()=>is,BUS_RUN:()=>xg,DIFF:()=>Ic,FETCH:()=>zv,FOLK:()=>ot,FULL:()=>sl,HOME:()=>Uv,INTRO:()=>jA,KOL:()=>qA,LOOT:()=>Tv,MINI:()=>Ua,MOL:()=>Sr,NIGHT:()=>Av,ODDS:()=>kf,RANK:()=>ki,S:()=>b,SAVED:()=>Ov,SCALE:()=>XA,SNAP:()=>Bf,STOPS:()=>$r,STREET:()=>KA,ammo:()=>wi,busZ:()=>Wf,crew3:()=>hg,depthZ:()=>Hn,draw:()=>zf,flytt:()=>rl,gun:()=>Fc,guns:()=>Dc,liv:()=>Nc,mPerTick:()=>lg,onEvent:()=>dg,refill:()=>Hf,reset:()=>ka,restore:()=>fg,seed:()=>mg,setCrew:()=>Gf,setSolid:()=>pg,setSpare:()=>ug,setWish:()=>bg,special:()=>Vf,tick:()=>Mg,zDepth:()=>cg});var qA=5,XA=20,KA=.35,sl=18,jA=2100;var Ws=.8181818181818181,og=Math.log(1+.034*.55*.35),lg=20*og,Hn=n=>20*Math.log(Math.max(.06,n+Ws)/(1+Ws)),cg=n=>(1+Ws)*Math.exp(n/20)-Ws,YA=(n,e,t)=>(n+Ws)*Math.pow(1+.034*(t||1)*.55,e)-Ws,Pc=.86,Zr=1.1,JA=.4,vv=650,il=1.16,ZA=.2,$A=.93,Sv=1.04,wv={walker:[.58,.32,1,2],runner:[1.12,.38,1,3],brute:[.46,.18,2,5],crawler:[.4,.12,1,2],inspector:[.66,.2,1,4],guard:[.55,.14,1,5],bride:[.62,.06,1,3],groom:[.62,.06,1,3],courier:[1.75,.3,1,5],gasser:[.54,.18,1,4],tyre:[1.55,.15,1,1]},$r=[{name:"CENTRUM",theme:"city",song:"s1",len:58,lanes:[0,1,2,3,4],iv:[168,138],next:[18,26],mix:{runner:.1,crawler:.1,brute:.05,inspector:.06}},{name:"TUNNEL",theme:"tunnel",song:"s2",len:68,lanes:[0,1,2,3,4],iv:[148,116],next:[14,20],mix:{runner:.12,crawler:.18,brute:.07,inspector:.08,gasser:.12}},{name:"THE BRIDGE",theme:"bridge",song:"s3",len:78,lanes:[0,1,2,3,4],side:.24,iv:[156,126],next:[20,28],mix:{runner:.14,brute:.08,inspector:.1,guard:.14,courier:.1}},{name:"SUBURBIA",theme:"suburb",song:"s4",len:76,lanes:[0,1,2,3,4],iv:[142,112],next:[15,21],side:.42,mix:{runner:.14,crawler:.08,brute:.08,couple:.16,gasser:.08,courier:.08}},{name:"THE DEPOT",theme:"depot",song:"s5",len:46,lanes:[0,1,2,3,4],iv:[146,122],next:[16,22],boss:!0,mix:{runner:.16,brute:.1,inspector:.08,guard:.12,gasser:.1,courier:.07}}],Tv={CENTRUM:{hagle:35,flare:15,rifle:10,kaffe:20,spray:10,kniv:10},TUNNEL:{hagle:23,flare:17,rifle:15,kaffe:18,spray:15,kniv:10,mini:2},"THE BRIDGE":{hagle:22,flare:20,rifle:12,kaffe:8,spray:20,kniv:15,mini:3},SUBURBIA:{hagle:22,flare:18,rifle:12,kaffe:15,spray:12,kniv:10,stopp:8,mini:3},"THE DEPOT":{hagle:21,flare:25,rifle:10,spray:15,kniv:15,stopp:10,mini:4},"NIGHT BUS":{hagle:25,flare:18,rifle:10,kaffe:14,spray:14,kniv:10,stopp:6,mini:3}},Av={name:"NIGHT BUS",night:!0,song:"s6",len:56,lanes:[0,1,2,3,4],iv:[150,52],next:[15,20],side:0,mix:{runner:.15,crawler:.09,brute:.09,inspector:.08,guard:.08,couple:.08,courier:.08,gasser:.09}},Ev=["city","tunnel","bridge","suburb","depot"],Qr=["oldman","raincoat","nurse","butcher","bouncer","cop","punk","hunter","ronin","prepper","collector","tourist"],ot=["oldman","raincoat","nurse"],ki={oldman:"COMMON",raincoat:"COMMON",nurse:"COMMON",collector:"COMMON",tourist:"COMMON",butcher:"RARE",bouncer:"RARE",cop:"RARE",punk:"RARE",hunter:"RARE",ronin:"LEGENDARY",prepper:"LEGENDARY"},kf={COMMON:55,RARE:37,LEGENDARY:8};function zf(n,e=[]){let t=n.filter(o=>!e.includes(o)&&!(ki[o]==="LEGENDARY"&&e.some(l=>ki[l]==="LEGENDARY"))),i=Object.keys(kf).filter(o=>t.some(l=>ki[l]===o)),s=Math.random()*i.reduce((o,l)=>o+kf[l],0),r=i[0];for(let o of i)if(r=o,(s-=kf[o])<0)break;let a=t.filter(o=>ki[o]===r);return a[Math.random()*a.length|0]||null}var hg=n=>{let e=[];for(let t=0;t<3;t++){let i=zf(n,e);i&&e.push(i)}return e.sort(()=>Math.random()-.5)},Gf=n=>ot.splice(0,3,...n),Rv=()=>null,ug=n=>{Rv=n},qs=n=>b.folk[n]==="ok";function Hf(n){let e=ot.findIndex(i=>n[i]==="lost");if(e<0)return null;let t=Rv()||ot[e];return delete n[ot[e]],ot[e]=t,n[t]="ok",t}var Ic=[{name:"EASY",sp:1.2,gap:.95},{name:"NORMAL",sp:1.5,gap:.87},{name:"HARD",sp:1.9,gap:.78}],b=null,fg=n=>{b=n},ye=()=>{},Cv=0,dg=n=>{ye=n},Lv=()=>!1,pg=n=>{Lv=n},Vs=(n,e,t)=>{for(let i=e;;i+=.2){if(Lv(n,Math.min(i,t)))return!0;if(i>=t)return!1}},tl=(n,e,t,i)=>b.lanes.filter(s=>s!==n&&!Vs(s,e,t)&&!(i&&i(s))).sort((s,r)=>Math.abs(s-n)-Math.abs(r-n)||Math.abs(s-2)-Math.abs(r-2))[0];function QA(){if(!(b.over||b.done)){if(Vs(b.kol,-1.1,.55)){let n=tl(b.kol,-1.1,.55);n!==void 0&&(b.kol=n,ye("bump"),_g())}for(let n of b.z){let e=Hn(n.d);if(n.d\u00F8d||e>1.2||!Vs(n.kol,e-.3,e+3.2))continue;let t=tl(n.kol,e-.3,e+3.2,i=>b.z.some(s=>s!==n&&!s.d\u00F8d&&s.kol===i&&Math.abs(s.d-n.d)<.1))??tl(n.kol,e-.3,e+3.2)??tl(n.kol,e-.3,e+2.2);t!==void 0&&Math.abs(t-n.kol)<=2&&(n.home??=n.kol,n.kol=t,n.moved=b.elapsed)}for(let n of b.z){if(n.d\u00F8d||n.home===void 0)continue;if(n.home===n.kol){n.home=void 0;continue}let e=Hn(n.d),t=n.kol+Math.sign(n.home-n.kol);e>-5||b.elapsed-n.moved<1300||!b.lanes.includes(t)||Vs(t,e-1.6,e+6.5)||b.z.some(i=>i!==n&&!i.d\u00F8d&&i.kol===t&&Math.abs(i.d-n.d)<.1)||(n.kol=t,n.moved=b.elapsed)}for(let n of b.z)if(n.type==="bride"&&!n.d\u00F8d){let e=b.z.find(t=>t.id===n.mate&&!t.d\u00F8d);e&&e.kol===n.kol&&Math.abs(e.d-n.d)<.13&&(n.d=Math.max(-.2,e.d-.13))}for(let n of b.drop){let e=Hn(n.d);if(e<-4&&Vs(n.kol,e-.7,e+.7)){let t=tl(n.kol,e-.7,e+.7);t!==void 0&&(n.kol=t)}}}}var sn=Math.random,wr=n=>n[Math.floor(sn()*n.length)];function ka(n,e,t=0,i=0){let s=Ic[i],r=n==="night"?Av:$r[n],a={...r,len:r.len*s.sp**.8,iv:r.iv.map(o=>o/s.sp)};return b={lv:n,L:a,diff:i,sp:s.sp,gap:s.gap,perfRow:0,quick:[],theme:a.theme||Ev[0],leg:0,kol:2,paused:!1,z:[],drop:[],elapsed:0,combo:0,bestCombo:0,kills:0,perfects:0,movedAt:-9999,moveSerial:0,usedMove:-1,hitStop:0,killTimes:[],goreUntil:0,score:0,total:t,tick:0,meter:0,nesteZ:4,nesteDrop:44,hugg:0,rifleAmmo:0,rifleCd:0,shells:0,shotCd:0,flares:0,flareCd:0,shot:null,guns:[],berserk:0,intro:4,pressure:0,interval:a.iv[0],over:!1,done:!1,acc:0,road:0,walk:1,phase:"walk",holdT:0,folk:e||Object.fromEntries(ot.map(o=>[o,"ok"])),copT:7e3,copShot:null,molT:5e3,mol:null,fire:null,fetch:null,flashT:9e3,flash:null,mini:0,miniCd:0,miniZ:null,held:null,charge:0,bus:null,slow:0,pass:!1,tossT:24e3,boss:null,nextLightning:2e4+sn()*2e4},b.lanes=a.lanes,qs("butcher")&&(b.pass=!0),b}var Nc=()=>ot.filter(n=>b.folk[n]!=="lost").length,Pv=(n,e,t)=>{let i={id:++Cv,type:n,kol:t,d:(1+Ws)*Math.exp(-e*og)-Ws};b.drop.push(i),ye("drop",i)};function _v(){let n=b.L.mix,e=Math.min(1,b.elapsed/6e4)*.25,t=sn();for(let i in n){let s=n[i]*(1+e);if(t<s)return i;t-=s}return"walker"}function nl(n,e,t,i){let s=Hn(t);home=e,n!=="tyre"&&Vs(e,s-.5,s+2.6)&&(e=tl(e,s-.5,s+2.6)??e);let[r,a,o]=wv[n],l={id:++Cv,type:n,kol:e,d:t,hp:o,maks:o,fart:(r+sn()*a)*(b.L.night?1+Math.min(.7,b.leg*.06):1),sl\u00E5tt:0,d\u00F8d:!1,home:home===e?void 0:home,...i};return n==="guard"&&(l.shield=!0),n==="inspector"&&(l.swap=.4+sn()*.18),b.z.push(l),ye("spawn",l),l}function mg(n){let e=n.map(([t,i,s])=>nl(t,i,cg(s)));return b.nesteZ=46,e}function eE(){let n=new Set(b.z.filter(c=>c.d<.4).map(c=>c.kol)),e=b.lanes.filter(c=>!n.has(c));if(e.length<2)return;let t=wr(e);sn()<.38+b.pressure*.25&&e.includes(b.kol)&&(t=b.kol);let i=e.filter(c=>c!==t),s=i.filter(c=>Math.abs(c-t)>1),r=i.filter(c=>Math.abs(c-t)===1),a=_v();if(a==="couple"){let c=-.08-sn()*.06,h=Hn(c),u=d=>e.includes(d)&&!Vs(d,h-.5,h+2.6),f=[0,1,2,3].filter(d=>u(d)&&u(d+1)),p=f.includes(t)?t:f.includes(t-1)?t-1:wr(f);if(f.length){let d=sn()<.5?1:0,v=nl("groom",p+d,c),g=nl("bride",p+1-d,c);g.fart=v.fart,v.mate=g.id,g.mate=v.id;return}a="walker"}s.length&&sn()<.65&&(i=s);let o=_v();(o==="couple"||o===a&&a!=="walker")&&(o="walker");let l=(c,h,u)=>{let f=b.L.side||{suburb:.42,bridge:.24}[b.theme]||0;sn()<f&&c!=="courier"?nl(c,h,.1+sn()*.16,{side:h<2?-1:h>2?1:sn()<.5?-1:1,d0:0}):nl(c,h,u)};l(a,t,-.04-sn()*.06),b.phase!=="boss"&&l(o,wr(i),-.15-sn()*.1)}function gg(n){let e=b.charge;qs("punk")&&(n*=1.5),b.charge=Math.min(18,b.charge+n),e<18&&b.charge>=18&&ye("charged")}function Ti(n,e){if(n.d\u00F8d)return;n.d\u00F8d=!0,b.killTimes=b.killTimes.filter(s=>b.elapsed-s<=5e3);let t=b.boss&&b.boss.hp<=0;t||b.killTimes.push(b.elapsed);let i=!t&&b.killTimes.length>=4;if(i&&(b.goreUntil<=b.elapsed&&ye("gorefeast"),b.goreUntil=b.elapsed+3e3),b.score+=e==="shotgun"?5:e==="rifle"||e==="mini"?3:wv[n.type][3],e!=="bus"&&e!=="mini"&&n.type!=="tyre"&&gg(e==="perfect"?2:1),n.type==="tyre"&&b.boss&&(e==="bat"||e==="perfect")&&(b.back={t:420,n:e==="perfect"?3:2}),ye("kill",n,e,i),n.type!=="tyre"){if(b.kills++,b.combo++,b.bestCombo=Math.max(b.bestCombo,b.combo),b.combo>=100&&b.combo%50===0){b.berserk=b.combo===100?8e3:1e4;for(let s of b.z)!s.d\u00F8d&&s!==n&&s.type!=="tyre"&&Mr(s,.34,11)}([5,10,20,30,50,75].includes(b.combo)||b.combo>=100&&b.combo%50===0)&&ye("combo",b.combo),b.quick=b.quick.filter(s=>b.elapsed-s<420),b.quick.push(b.elapsed),e!=="bus"&&b.quick.length===4&&ye("multi",4),e!=="bus"&&b.quick.length===5&&ye("multi",5),e==="bus"&&b.bus&&++b.bus.n===6&&ye("multi",6),e==="perfect"?(b.perfRow++,[3,5,8,12].includes(b.perfRow)&&ye("perfects",b.perfRow)):e==="bat"&&(b.perfRow=0)}if(n.mate){let s=b.z.find(r=>r.id===n.mate&&!r.d\u00F8d);s&&!s.mad&&(s.mad=!0,s.fart=1.45,ye("mad",s))}if(n.type==="gasser"&&e!=="knife"&&e!=="bus"){ye("boom",n);for(let s of b.z)!s.d\u00F8d&&Math.abs(s.kol-n.kol)<=1&&Math.abs(s.d-n.d)<.3&&Ti(s,"blast");b.boss&&Math.abs(b.boss.kol-n.kol)<=1&&Math.abs(b.boss.d-n.d)<.3&&ys(4,"blast")}}var Mr=(n,e=ZA,t=7)=>{n.d=Math.max(-.06,n.d-e),n.sl\u00E5tt=t,ye("push",n)},yv=n=>ot.indexOf(n)+1,Iv=n=>ot.filter(e=>b.folk[e]==="ok").sort((e,t)=>Math.abs(yv(e)-n.kol)-Math.abs(yv(t)-n.kol))[0],tE=2600,Nv=n=>b.knifeT>0&&Iv(n)===b.knifeF;function Dv(n){if(b.over||b.done)return;let e=Iv(n);if(e&&Nv(n))return ye("slip",n);let t=sn()<(e==="bouncer"?.2:e==="ronin"?.6:0);if((b.pass||t)&&e){t||(b.pass=!1),b.knifeT=tE,b.knifeF=e,b.hitStop=110,ye("stab",n,e,t),n.type==="boss"?ys(4,"knife"):Ti(n,"knife");return}if(b.combo=0,b.killTimes=[],b.goreUntil=0,!e)return ye("slip",n);b.folk[e]="lost",b.hitStop=90,Nc()||(b.over=!0),ye("lost",n,e)}var wi=()=>qs("hunter")?{rifle:20,hagle:7,flare:3,max:10}:{rifle:14,hagle:5,flare:2,max:8},nE=[104,128,146];function iE(){if(rg&&!b.wished)return b.wished=!0,rg;let n=Object.entries(Tv[b.L.name]).filter(([i])=>i!==b.lastLoot&&!(i==="rifle"&&b.rifled===b.leg+1)&&!(i==="kniv"&&b.pass)&&!(i==="stopp"&&b.charge>=18)),e=sn()*n.reduce((i,[,s])=>i+s,0),t=n[0][0];for(let[i,s]of n)if(t=i,(e-=s)<0)break;return b.lastLoot=t,t==="rifle"&&(b.rifled=b.leg+1),t}var sE=n=>n==="mini"?b.mini:n==="rifle"?b.rifleAmmo:n==="shotgun"?b.shells:b.flares,Dc=()=>b.guns.filter(n=>sE(n)>0),Fc=()=>Dc()[0]||null,ig={rifle:"rifle",hagle:"shotgun",flare:"flare",mini:"mini"},Ua={rounds:180,gap:50,per:7,spin:420},rg=null,bg=n=>{rg=n};function Fv(n){let e=n.type;if(ig[e]&&(b.guns=Dc(),b.guns.includes(ig[e])||b.guns.push(ig[e])),e==="rifle")b.rifleAmmo=Math.min(2*wi().rifle,b.rifleAmmo+wi().rifle),b.rifleCd=0;else if(e==="mini")b.mini=Math.min(2*Ua.rounds,b.mini+Ua.rounds);else if(e==="hagle")b.shells=Math.min(wi().max,b.shells+wi().hagle);else if(e==="flare")b.flares=Math.min(2*wi().flare,b.flares+wi().flare);else if(e==="liv"){let t=ot.find(i=>b.folk[i]==="lost");t&&(b.folk[t]="ok",ye("back",t))}else if(e==="kaffe")b.slow=6500;else if(e==="spray"){for(let t of b.z)t.type==="tyre"?Ti(t,"spray"):Mr(t,.34,11);b.boss&&b.boss.state==="charge"&&vg(),uE()}else e==="kniv"?b.pass=!0:e==="stopp"&&gg(18);b.score+=2,ye("pickup",n)}function Vf(){return!b||b.charge<18||b.over||b.paused||b.done?!1:b.bus||b.intro>0?(b.want=!0,!0):(b.want=!1,b.charge=0,b.bus={t:0,boss:!1,n:0},ye("bus"),!0)}var is=480,xg=950,Wf=n=>1.5-34*Math.min(1,Math.max(0,(n-is)/xg));function rE(n){let e=b.bus;if(e){if(e.t+=n,e.t>is){let t=cg(Wf(e.t));for(let i of b.z)!i.d\u00F8d&&i.d>=t&&i.d<il&&Ti(i,"bus");b.boss&&!e.boss&&b.boss.d>=t&&(e.boss=!0,ys(9,"bus"))}e.t>is+xg+250&&(b.bus=null)}}function vg(){b.boss.state="stun",b.boss.t=0}function ys(n,e){let t=b.boss;if(!(!t||t.hp<=0)&&(t.hp-=n,gg(1),ye("bosshit",t,e),(e==="bat"||e==="perfect"||e==="bus"||e==="blast")&&vg(),t.hp<=0)){t.hp=0;for(let i of b.z)Ti(i,"bus");b.boss=null,b.score+=100,b.phase="dawn",b.holdT=0,b.lanes=b.lanes.filter(i=>i>1),b.kol<2&&(b.kol=2),ye("bossdead",t)}}function aE(n){let e=b.boss;if(!e)return;e.t+=n;let t=e.hp<e.max/2,i=(r,a)=>{e.d+=(r-e.d)*(1-Math.exp(-n/a))},s=r=>{e.state=r,e.t=0,ye("boss",e,r)};if(e.state==="enter")i(.34,900),e.t>2600&&s("roar");else if(e.state==="roar")e.t>1700&&s("aim");else if(e.state==="aim")i(.32,500),e.pick||(e.pick=!0,e.kol=sn()<.5?b.kol:wr(b.lanes),ye("aim",e.kol)),e.t>(t?480:720)&&(e.pick=!1,e.thrown=!1,s("throw"));else if(e.state==="throw")!e.thrown&&e.t>560&&(e.thrown=!0,nl("tyre",e.kol,e.d+.05)),e.t>(t?780:1e3)&&(e.n++,e.n>=(t?4:3)?(e.n=0,e.kol=sn()<.35?b.kol:wr(b.lanes),ye("aim",e.kol,!0),s("windup")):s("aim"));else if(e.state==="windup")e.t>(t?750:1e3)&&s("charge");else if(e.state==="charge")if(e.d+=n*(t?8e-4:66e-5),e.d>=Pc&&e.d<=Zr&&e.kol===b.kol&&b.hugg<=0){let r=b.elapsed-b.movedAt<=380&&b.usedMove!==b.moveSerial;r&&(b.usedMove=b.moveSerial,b.perfects++),b.hugg=7,b.hitStop=r?120:80,ye("swing",e,r),ys(r?6:4,r?"perfect":"bat")}else e.d>=il&&(Dv({id:-1,type:"boss",kol:e.kol,d:e.d}),b.boss&&s("retreat"));else e.state==="stun"?(i(.36,380),e.t>1500&&s("aim")):e.state==="retreat"&&(i(.32,420),e.t>1500&&s("aim"))}function oE(){if(b.tick++,b.meter++,b.pressure=b.elapsed/(b.elapsed+(b.L.night?15e4:6e4)),b.interval=b.L.iv[0]-(b.L.iv[0]-b.L.iv[1])*b.pressure*(b.L.night?1:1.4),b.meter%6===0&&b.phase!=="dawn"&&b.score++,!(b.intro>0||b.phase==="dawn")){if(b.tick>=b.nesteDrop&&b.phase==="walk"&&b.L.len-b.road>16){let n=Nc()<3&&b.folk.nurse==="ok"&&!b.healed&&sn()<.5?(b.healed=b.lv!=="night","liv"):iE(),e=new Set([...b.z.filter(i=>i.d<.1),...b.drop.filter(i=>i.d<.15)].map(i=>i.kol)),t=b.lanes.filter(i=>!e.has(i));t.length&&Pv(n,123,wr(t)),b.nesteDrop=b.tick+nE[b.diff]+Math.floor(sn()*48)}if(b.tick>=b.nesteZ){eE();let[n,e]=b.L.next,t=Math.floor(b.pressure*(b.L.night?7:5)),i=b.phase==="boss"?2.1:b.phase==="hold"?.82:1;b.nesteZ=b.tick+Math.max(9,Math.round((n-t+Math.floor(sn()*(e-n)))*i*b.gap))}}}function lE(n){if(b.phase!=="walk")return b.walk=0,0;let e=b.L.len-b.road;b.walk=b.L.night?1:Math.min(1,.12+e/2.2);let t=lg*n*b.walk;if(b.road+=t,e<=.02||b.road>=b.L.len)if(b.L.night){b.road=0,b.leg++,b.theme=Ev[b.leg%5];let i=Hf(b.folk);qs("butcher")&&(b.pass=!0),b.score+=25,b.z=[],b.drop=[],b.nesteZ=b.tick+8,ye("leg",b.theme,i)}else b.L.boss?(b.phase="boss",b.boss={hp:32,max:32,kol:2,d:-.1,state:"enter",t:0,n:0},ye("boss",b.boss,"enter")):(b.phase="hold",b.holdT=0,ye("hold"));return t}var Ov=25,Uv=100;function cE(n){if(b.phase!=="hold"&&b.phase!=="dawn")return;b.holdT+=n;let[e,t]=b.phase==="dawn"?[4500,1100]:[3800,3800],i=ot.filter(qs),s=ot.filter(r=>b.folk[r]==="aboard").length;if(i.length&&b.holdT>=e+t*s){let r=i.shift();b.folk[r]="aboard";let a=b.L.boss?Uv:Ov;b.score+=a,b.saved=(b.saved||0)+a,ye("board",r,a)}i.length!==b.waiting&&(b.waiting=i.length,b.lastT=b.holdT),!i.length&&b.holdT>=b.lastT+1500&&(b.done=!0,b.score+=20,ye("cleared"))}function _g(){b.drop=b.drop.filter(n=>n.d>=$A&&n.d<=Sv&&n.kol===b.kol?(Fv(n),!1):b.fetch&&b.fetch.d===n||n.d<il&&!(n.life<=0)?!0:(ye("dropgone",n),!1))}var Lc=(n,e)=>b.z.filter(t=>!t.d\u00F8d&&t.type!=="tyre"&&t.kol===b.kol&&t.d>=n&&t.d<=e).sort((t,i)=>i.d-t.d)[0],sg=n=>b.boss&&b.boss.kol===b.kol&&b.boss.d>=n&&b.boss.d<=Zr&&!["enter","roar","retreat"].includes(b.boss.state)?b.boss:null,kv=.36,hE=240,Bv=.115,ag=[420,560];function uE(){let n=t=>b.z.filter(i=>!i.d\u00F8d&&Math.abs(i.kol-t.kol)<=1&&Math.abs(i.d-t.d)<Bv).length,e=b.z.filter(t=>!t.d\u00F8d&&t.type!=="tyre").sort((t,i)=>n(i)-n(t)||i.d-t.d)[0];b.can={can:!0,t:0,z:e||null,kol:b.kol,d:.3},ye("can",b.can,ag)}function Mv(n){let e=n.z?n.z.kol:n.kol,t=n.z?n.z.d:b.boss?b.boss.d:n.d;b.hitStop=n.can?45:70,ye(n.can?"canboom":"flareboom",{kol:e,d:t});let i=n.can?Bv:kv;for(let s of[...b.z])!s.d\u00F8d&&Math.abs(s.kol-e)<=1&&Math.abs(s.d-t)<i&&Ti(s,"blast");b.boss&&Math.abs(b.boss.kol-e)<=1&&Math.abs(b.boss.d-t)<i&&ys(n.can?2:5,"blast"),b.z=b.z.filter(s=>!s.d\u00F8d)}function yg(){if(b.paused||b.over||b.intro>0||b.hitStop>0||b.done)return;let n=Fc();if(n!==b.held&&(b.held=n,n==="mini"&&(b.miniCd=Ua.spin,b.miniZ=null,ye("spinup"))),n==="mini"){if(b.miniCd>0)return;(o=>o&&!o.d\u00F8d&&b.z.includes(o)&&o.d<il)(b.miniZ)||(b.miniZ=b.z.filter(o=>!o.d\u00F8d&&o.d>.24).sort((o,l)=>l.d-o.d)[0]||null);let s=b.miniZ,r=!s&&b.boss&&!["enter","roar","retreat"].includes(b.boss.state)&&b.boss.hp>0?b.boss:null;if(!s&&!r)return;b.mini--,b.miniCd+=Ua.gap;let a=s||r;a.lead=(a.lead||0)+1,ye("mini",a,b.mini),r?a.lead%9===0&&ys(1,"rifle"):a.lead>=Ua.per&&(a.lead=0,s.shield?(s.shield=!1,ye("unshield",s)):--s.hp<=0?Ti(s,"mini"):ye("hurt",s),b.z=b.z.filter(o=>!o.d\u00F8d)),b.mini<=0&&ye("spindown");return}if(n==="flare"&&!b.shot&&b.flareCd<=0){let i=Lc(.3,Zr),s=i?b.z.filter(a=>!a.d\u00F8d&&Math.abs(a.kol-i.kol)<=1&&Math.abs(a.d-i.d)<kv).length:0,r=sg(.3);if(i&&(s>=2||i.d>.8||i.hp>1)||r){let a=i||r;b.flares--,b.flareCd=900,b.shot={ms:hE,z:i||null,kol:a.kol,d:a.d},ye("flare",a);return}}if(n==="rifle"){if(b.rifleCd===0){let i=Lc(0,Zr),s=!i&&sg(0);if(i||s){b.rifleAmmo--,b.rifleCd=160,ye("rifle",i||s),s?ys(1,"rifle"):i.shield&&i.d>=.72?(i.shield=!1,ye("unshield",i),Mr(i)):i.shield?ye("clang",i):--i.hp<=0?Ti(i,"rifle"):(i.sl\u00E5tt=1,ye("hurt",i)),b.z=b.z.filter(r=>!r.d\u00F8d);return}}if(Lc(Pc,Zr))return}else if(n==="shotgun"){let i=Lc(Pc,Zr);if(b.shotCd>(i?vv-220:0)){if(i)return}else{let s=Lc(JA,Zr),r=!s&&sg(.3);if(s||r){b.shells--,b.shotCd=vv,b.hitStop=45,ye("shotgun",s||r),r?ys(3,"shotgun"):(s.shield&&(s.shield=!1,ye("unshield",s)),--s.hp<=0?Ti(s,"shotgun"):Mr(s)),b.z=b.z.filter(a=>!a.d\u00F8d);return}}}if(b.hugg>0)return;let e=b.z.filter(i=>!i.d\u00F8d&&i.sl\u00E5tt<=0&&i.kol===b.kol&&i.d>=Pc&&i.d<=Zr).sort((i,s)=>s.d-i.d)[0];if(!e)return;let t=b.elapsed-b.movedAt<=320&&b.usedMove!==b.moveSerial&&e.d<=.99;if(t&&(b.usedMove=b.moveSerial,b.perfects++,b.score+=2),b.hugg=7,b.hitStop=t?60:32,ye("swing",e,t),e.shield&&!t?(e.shield=!1,ye("unshield",e),Mr(e)):(e.shield&&(e.shield=!1,ye("unshield",e)),e.hp-=t?2:1,e.hp<=0?Ti(e,t?"perfect":"bat"):Mr(e)),b.berserk>0){b.hugg=4;for(let i of[...b.z])!i.d\u00F8d&&i.type!=="tyre"&&Math.abs(i.kol-b.kol)===1&&i.d>=Pc-.16&&i.d<=il&&(i.shield=!1,i.hp-=2,i.hp<=0?Ti(i,"bat"):Mr(i))}b.z=b.z.filter(i=>!i.d\u00F8d)}function fE(n,e){if(b.hitStop>0)return;let t=Math.min(n,250);for(;t>0&&!b.over&&b.hitStop===0;){let i=Math.min(t,8.333333333333334),s=i/b.interval,r=s*(b.slow>0?.48:1);t-=i,e(lE(s));for(let a of b.drop)a.d=(a.d+Ws)*Math.exp(og*s*b.walk)-Ws,a.life!==void 0&&(a.life-=i);_g();for(let a of b.z){if(a.daze>0){a.daze-=i;continue}if(a.sl\u00E5tt>0){a.sl\u00E5tt=Math.max(0,a.sl\u00E5tt-r);continue}if(a.d=YA(a.d,r,a.fart),a.swap&&a.d>a.swap){a.swap=0;let o=Hn(a.d),l=[a.kol-1,a.kol+1].filter(u=>b.lanes.includes(u)&&!Vs(u,o-.3,o+2.2)&&!b.z.some(f=>f!==a&&f.kol===u&&Math.abs(f.d-a.d)<.14)),c=l.filter(u=>u!==b.kol),h=wr(c.length?c:l);h!==void 0&&(a.kol=h,a.home=void 0,ye("swap",a))}}yg(),b.z=b.z.filter(a=>a.d\u00F8d?!1:a.d>=il?a.type!=="tyre"&&Nv(a)?(Mr(a,.3,11),!0):(Dv(a),!1):!0)}}function rl(n){if(!b||b.over||b.paused||b.done)return;let e=b.lanes.indexOf(b.kol),t=b.lanes[Math.max(0,Math.min(b.lanes.length-1,e+n))];if(t!==b.kol&&Vs(t,-.5,.5))return ye("bump");t!==b.kol&&(b.kol=t,b.movedAt=b.elapsed,b.moveSerial++,ye("move",n),_g(),yg())}var zv=760;function dE(n){if(b.fetch){if(!qs("collector")||!b.drop.includes(b.fetch.d)){b.drop=b.drop.filter(t=>t!==b.fetch.d),ye("dropgone",b.fetch.d),b.fetch=null;return}if((b.fetch.ms+=n)>=zv){let t=b.fetch.d;b.drop=b.drop.filter(i=>i!==t),b.fetch=null,ye("fetched",t),Fv(t)}return}if(!qs("collector")||b.phase==="dawn"||b.knifeT>0&&b.knifeF==="collector")return;let e=b.drop.find(t=>t.d>Sv&&t.life===void 0);e&&(b.fetch={d:e,ms:0},ye("fetch",e))}var Bf={every:15e3,wait:470,daze:1900};function pE(n){if(b.flash){if(!b.hitStop&&(b.flash.ms+=n)>=Bf.wait){b.flash=null;let e=b.z.filter(t=>!t.d\u00F8d&&t.type!=="tyre"&&t.d>.3);for(let t of e)t.daze=Bf.daze;ye("flashed",e),b.boss&&b.boss.state==="charge"&&vg()}return}!qs("tourist")||b.intro>0||b.phase==="dawn"||(b.flashT-=n)>0||(b.z.some(e=>!e.d\u00F8d&&e.type!=="tyre"&&e.d>.66&&e.d<1.02&&e.kol!==b.kol)||b.boss&&b.boss.state==="charge"?(b.flashT=Bf.every,b.flash={ms:0},ye("snap")):b.flashT=200)}var Sr={every:8e3,wind:740,fly:520,burn:5600,reach:1.7};function mE(n){if(b.fire){let r=b.fire;if(r.ms-=n,r.z+=Math.max(0,b.road-r.road),r.road=b.road,r.ms<=0||r.z>-.6||r.theme!==b.theme)b.fire=null,ye("fireout");else for(let a of[...b.z])if(!a.d\u00F8d&&a.type!=="tyre"&&a.kol===r.kol&&Math.abs(Hn(a.d)-r.z)<Sr.reach&&!(a.burnt>b.elapsed)&&(a.burnt=b.elapsed+420,a.shield&&(a.shield=!1,ye("unshield",a)),--a.hp<=0?Ti(a,"fire"):ye("hurt",a),b.over))return;b.z=b.z.filter(a=>!a.d\u00F8d)}if(b.mol){let r=b.mol;if(b.hitStop||(r.ms+=n)<Sr.wind+Sr.fly)return;b.mol=null;let a=r.t,o=a&&!a.d\u00F8d&&b.z.includes(a),l=o?a.kol:b.boss&&r.boss?b.boss.kol:r.kol,c=o?Hn(a.d):b.boss&&r.boss?Hn(b.boss.d):r.z;b.fire={kol:l,z:Math.min(c,-1.8),ms:Sr.burn,road:b.road,theme:b.theme},ye("molhit",b.fire);for(let h of[...b.z])if(!h.d\u00F8d&&h.type!=="tyre"&&Math.abs(h.kol-l)<=1&&Math.abs(Hn(h.d)-c)<3&&(h.shield=!1,h.burnt=b.elapsed+420,--h.hp<=0?Ti(h,"fire"):ye("hurt",h),b.over))return;b.z=b.z.filter(h=>!h.d\u00F8d),b.boss&&b.boss.kol===l&&Math.abs(Hn(b.boss.d)-c)<2.2&&ys(3,"blast");return}if(!qs("prepper")||b.intro>0||b.phase==="dawn"||b.fire||b.hitStop||(b.molT-=n)>0)return;let e=b.z.filter(r=>!r.d\u00F8d&&r.type!=="tyre"&&r.d>.3&&r.d<.84),t=r=>e.filter(a=>Math.abs(a.kol-r.kol)<=1&&Math.abs(Hn(a.d)-Hn(r.d))<3).length*2+r.hp+3*r.d-(r.kol===b.kol?2:0),i=e.sort((r,a)=>t(a)-t(r)||a.d-r.d)[0],s=!i&&b.boss&&b.boss.state!=="enter";if(!i&&!s){b.molT=700;return}b.molT=Sr.every,b.mol={ms:0,t:i,boss:!!s,kol:i?i.kol:b.boss.kol,z:Hn(i?i.d:b.boss.d)},ye("molotov",b.mol)}function Mg(n,e){if(b.over||b.paused||b.done)return;b.elapsed+=n;let t=Math.min(n,b.hitStop);b.hitStop=Math.max(0,b.hitStop-n);let i=n-t;for(b.acc+=Math.min(1e3,i);b.acc>=b.interval&&!b.over&&b.hitStop===0;)b.acc-=b.interval,oE();if(fE(i,e),QA(),b.over)return;if(b.want&&!b.bus&&b.intro===0&&Vf(),rE(n),b.back&&(b.back.t-=i)<=0){let r=b.back.n;if(b.back=null,ys(r,"tyre"),b.over)return}if(b.hitStop===0&&aE(Math.min(i,100)*(b.slow>0?.6:1)*b.sp**.6),b.over)return;if(cE(i),b.z=b.z.filter(r=>!r.d\u00F8d),b.can&&!b.hitStop&&(b.can.t+=Math.min(n,100))>=ag[0]+ag[1]){let r=b.can;if(b.can=null,Mv(r),b.over)return}let s=Math.min(n,100);if(b.rifleCd=Math.max(0,b.rifleCd-s),b.miniCd=Math.max(-Ua.gap,b.miniCd-s),b.miniCd<0&&b.held!=="mini"&&(b.miniCd=0),b.shotCd=Math.max(0,b.shotCd-s),b.flareCd=Math.max(0,b.flareCd-s),b.knifeT>0&&(b.knifeT-=s),b.berserk>0&&(b.berserk-=s)<=0&&(b.berserk=0,ye("calm")),b.shot&&!b.hitStop&&(b.shot.ms-=s)<=0){let r=b.shot;if(b.shot=null,Mv(r),b.over)return}if(b.hugg=Math.max(0,b.hugg-s/23),b.slow>0&&(b.slow=Math.max(0,b.slow-s),b.slow||ye("slowend")),b.intro>0&&b.elapsed>=2100&&(b.intro=0,ye("go")),b.folk.raincoat==="ok"&&b.intro===0&&b.phase!=="dawn"&&(b.tossT-=s)<=0&&(b.tossT=b.phase==="boss"?24e3:52e3,!b.rifleAmmo&&!b.shells&&!b.flares&&!b.drop.some(r=>r.type==="hagle"&&r.d>.3))){let r=b.phase==="walk",a=r?-6:0,o=b.lanes.filter(l=>l!==b.kol&&Math.abs(l-b.kol)<=2&&!Vs(l,a-.7,a+.7));o.length&&(Pv("hagle",r?6/lg:0,wr(o)),ye("toss",b.drop[b.drop.length-1]))}if(b.copShot){if(!b.hitStop&&(b.copShot.ms-=s)<=0){let r=b.copShot.z;if(b.copShot=null,r.type===void 0?b.boss&&ys(1,"rifle"):!r.d\u00F8d&&b.z.includes(r)&&(ye("copshot",r),r.shield?(r.shield=!1,ye("unshield",r)):--r.hp<=0?(Ti(r,"cop"),b.z=b.z.filter(a=>!a.d\u00F8d)):(Mr(r,.06,3),ye("hurt",r))),b.over)return}}else if(qs("cop")&&b.intro===0&&b.phase!=="dawn"&&!b.hitStop&&(b.copT-=s)<=0){let r=b.z.filter(o=>!o.d\u00F8d&&o.type!=="tyre"&&o.d>.18&&o.d<1),a=!r.length&&b.boss&&b.boss.state!=="enter"?b.boss:null;r.length||a?(b.copT=6500,b.copShot={z:a||wr(r),ms:480},ye("cop",b.copShot.z)):b.copT=700}mE(s),!b.over&&(dE(s),pE(s),b.elapsed>b.nextLightning&&(b.nextLightning=b.elapsed+26e3+sn()*24e3,ye("lightning")),yg())}var Ig={};Zd(Ig,{ambience:()=>Pg,awake:()=>Cg,cutFilm:()=>kc,film:()=>Qf,load:()=>Rg,play:()=>Y,prepare:()=>Zf,readyReel:()=>$f,scene:()=>Rn,setHeat:()=>ed,unlock:()=>rs,wantsMusic:()=>Lg});var Vv="?v=15";var Gv={s1:99.3103448275862,s2:68.57142857142857,s3:55.65217391304348,s4:55.38461538461539,s5:63.1578947368421,s6:65.08474576271186,music_menu:58.18181818181818,rain:7.5,wind:7.5},Qe,Uc,ol,al,qf=null,Xf=null,wg=null,Kf=-1,Oc=null,Wv={},ss={},Zn={},Yf=()=>window.BASound?BASound.mode():"all",Ms=(n,e,t)=>n.gain.setTargetAtTime(e,Qe.currentTime,t),gE=n=>Gv[n]||Gv[n.slice(0,2)],ea=n=>ss[n]&&ss[n]!=="loading",Jf=n=>Wv[n]||=fetch("assets/"+n+".mp3"+(n==="sfx"?Vv:"")).then(e=>{if(!e.ok)throw new Error(n);return e.arrayBuffer()}),Ag=null;function Rg(){try{Ag=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,44100,44100),["sfx","music_intro","intro_amb","music_menu"].forEach(za)}catch{Ag=null}["sfx","music_menu","music_intro","intro_amb","s1_base","s1_heat","rain"].forEach(Jf),fetch("assets/sfx.json"+Vv).then(n=>n.json()).then(n=>{qf=n})}function Zf(n){[n+"_base",n+"_heat"].forEach(e=>{Jf(e),Qe&&za(e)})}function za(n){ss[n]||(ss[n]="loading",Jf(n).then(e=>new Promise((t,i)=>(Qe||Ag).decodeAudioData(e.slice(0),t,i))).then(e=>{ss[n]=e,Xf&&Qe&&Rn(Xf.s,Xf.song,!0)}).catch(()=>{delete ss[n],delete Wv[n]}))}function rs(){if(!Qe){Qe=new(window.AudioContext||window.webkitAudioContext);let n=Qe.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=5,n.release.value=.18,n.connect(Qe.destination),Uc=Qe.createGain(),Uc.connect(n),ol=Qe.createGain(),ol.connect(Uc),al=Qe.createGain(),al.gain.value=.85,al.connect(Uc),Hv(),window.BASound&&BASound.onChange(Hv),["sfx","music_intro","intro_amb","music_menu","rain","s1_base","s1_heat","music_over","music_stop","wind"].forEach(za)}if(Qe.state!=="running"&&!document.hidden)return Qe.resume()}var Cg=()=>!!Qe&&Qe.state==="running",Lg=()=>Yf()==="all";function Hv(){Qe&&(Ms(Uc,Yf()==="off"?0:1,.04),Ms(ol,Yf()==="all"?.8:0,.06))}document.addEventListener("visibilitychange",()=>{Qe&&(document.hidden?Qe.suspend():Qe.resume())});function jf(n,e,t,i){let s=Qe.createBufferSource(),r=Qe.createGain();return s.buffer=ss[n],s.loop=!0,s.loopStart=.15,s.loopEnd=.15+gE(n),r.gain.value=0,s.connect(r).connect(i||ol),s.start(t||Qe.currentTime,.15),Ms(r,e,.25),Zn[n]={s,g:r}}function qv(n,e){let t=Zn[n];t&&(Ms(t.g,0,e),t.s.stop(Qe.currentTime+e*6),delete Zn[n])}var Tg=n=>{for(let e of Object.keys(Zn))/^s\d/.test(e)&&e.slice(0,2)!==n&&qv(e,.25)};function Rn(n,e,t){if(Xf={s:n,song:e},!Qe)return;let i=n+(e||"");if(i===wg&&!t)return;let s=i!==wg;if(wg=i,s&&Oc&&n!=="quiet"&&(Oc(),Oc=null),n==="menu"?(Tg(),ea("music_menu")&&!Zn.music_menu&&jf("music_menu",.9)):qv("music_menu",.3),n==="game"){Tg(e);let a=e+"_base",o=e+"_heat";for(let l of Object.keys(ss))/^s\d_/.test(l)&&l.slice(0,2)!==e&&!Zn[l]&&delete ss[l];if(za(a),za(o),ea(a)&&ea(o)&&!Zn[a]){let l=Qe.currentTime+.06;jf(a,.85,l),jf(o,0,l),Kf=-1}Zn[a]&&Ms(Zn[a].g,.85,.15)}if(n==="pause")for(let a in Zn)/^s\d/.test(a)&&Ms(Zn[a].g,a.endsWith("base")?.25:0,.15);(n==="quiet"||n==="over"||n==="stop"||n==="dawn")&&Tg();let r={over:"music_over",stop:"music_stop",dawn:"music_dawn"}[n];r&&(ea(r)?Oc||(Oc=bE(r,.9)):za(r))}function bE(n,e){let t=Qe.createBufferSource(),i=Qe.createGain();return t.buffer=ss[n],i.gain.value=e,t.connect(i).connect(ol),t.start(),()=>{try{Ms(i,0,.2),t.stop(Qe.currentTime+1.4)}catch{}}}var Ba=null,Eg={in:["music_intro","intro_amb"],out:["music_outro","outro_amb"]},$f=n=>{Eg[n].forEach(Jf),Qe&&Eg[n].forEach(e=>za(e))};function Qf(n,e="in"){let[t,i]=Eg[e];if(!Qe||Qe.state!=="running"||!ea(t)||!ea(i)||Ba&&Math.abs(Qe.currentTime-Ba.t0-n)<.3)return;Ba&&kc(.05);let s=[t,i].map((r,a)=>{let o=Qe.createBufferSource(),l=Qe.createGain();return o.buffer=ss[r],l.gain.value=0,o.connect(l).connect(a?al:ol),o.start(0,Math.min(n,o.buffer.duration-.05)),Ms(l,a?.62:.72,.04),{s:o,g:l}});Ba={t0:Qe.currentTime-n,src:s}}function kc(n=.5){if(Ba){for(let{s:e,g:t}of Ba.src){Ms(t,0,n/3);try{e.stop(Qe.currentTime+n*2)}catch{}}Ba=null}}function Pg(n,e){if(Qe)for(let[t,i]of[["rain",n],["wind",e]])i>0&&!Zn[t]&&ea(t)?jf(t,i,0,al):Zn[t]&&Ms(Zn[t].g,i,.5)}function ed(n){let e=Object.keys(Zn).find(t=>t.endsWith("_heat"));!Qe||!e||Math.abs(n-Kf)<.02||(Ms(Zn[e].g,n*.85,n>Kf?.5:1.1),Kf=n)}function Y(n,e={}){if(!Qe||!ea("sfx")||!qf||!qf[n]||Yf()==="off")return;let[t,i]=qf[n],s=Qe.createBufferSource(),r=Qe.createGain();s.buffer=ss.sfx,s.playbackRate.value=e.rate||.94+Math.random()*.12,r.gain.value=e.vol??1;let a=r;if(e.pan&&Qe.createStereoPanner){let o=Qe.createStereoPanner();o.pan.value=Math.max(-1,Math.min(1,e.pan)),r.connect(o),a=o}s.connect(r),a.connect(al),s.start(Qe.currentTime+(e.delay||0),t,i+.05)}var xE={A:"7C1211127C",B:"7F49494936",C:"3E41414122",D:"7F4141413E",E:"7F49494941",F:"7F09090901",G:"3E41415173",H:"7F0808087F",I:"00417F4100",J:"2040413F01",K:"7F08142241",L:"7F40404040",M:"7F021C027F",N:"7F0408107F",O:"3E4141413E",P:"7F09090906",Q:"3E4151215E",R:"7F09192946",S:"2649494932",T:"03017F0103",U:"3F4040403F",V:"1F2040201F",W:"3F4038403F",X:"6314081463",Y:"0304780403",Z:"6159494D43",0:"3E5149453E",1:"00427F4000",2:"7249494946",3:"2141494D33",4:"1814127F10",5:"2745454539",6:"3C4A494931",7:"4121110907",8:"3649494936",9:"464949291E","!":"00005F0000",".":"0060600000",":":"0000140000","-":"0808080808","+":"08083E0808","/":"2010080402","'":"0008070300","?":"0201590906","&":"3649562050","%":"2313086462","\xB7":"0000080000",">":"0041221408",",":"0080703000"},Ga=n=>n.length*6-1;function Ai(n,e,t,i,s){e=String(e).toUpperCase();for(let r of e){let a=xE[r];if(a)for(let o=0;o<5;o++){let l=parseInt(a.substr(o*2,2),16);for(let c=0;c<8;c++)l>>c&1&&n(t+o,i+c,s)}t+=6}}function Bc(n,e,t,i,s="rgba(255,190,90,.07)"){let r=Math.min(3,window.devicePixelRatio||1),a=n.clientWidth;if(!a)return;let o=Math.max(1,Math.floor(a*r/e));(n.width!==o*e||n.height!==o*t)&&(n.width=o*e,n.height=o*t);let l=n.getContext("2d");l.clearRect(0,0,n.width,n.height);let c=Math.max(1,o*.8),h=(o-c)/2;l.fillStyle=s;for(let u=0;u<t;u++)for(let f=0;f<e;f++)l.fillRect(f*o+h,u*o+h,c,c);i((u,f,p)=>{u>=0&&u<e&&f>=0&&f<t&&(l.fillStyle=p||"#ffb52e",l.fillRect(u*o+h,f*o+h,c,c))})}var Hg={};Zd(Hg,{alive:()=>nd,bump:()=>zg,burst:()=>rd,clock:()=>_E,setup:()=>kg,start:()=>sd,tick:()=>Gg,warm:()=>id});var gt=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),td=(n,e,t)=>Math.min(t,Math.max(e,n)),Kv='Impact,"Haettenschweiler","Anton","Arial Black","Roboto Condensed",sans-serif',Og={meat:{grad:["#ff5340","#d8141f","#8c0811","#5a040a"],edge:"#170103",dark:"60,0,6",lite:"255,150,120",wet:"255,232,220",drip:"#a90c15",drops:["#b80f19","#7a0910"]},gold:{grad:["#fff6c8","#ffc62a","#f2660c","#8e1c04"],edge:"#1c0500",dark:"120,30,0",lite:"255,246,190",wet:"255,255,240",drip:"#ff7a12",drops:["#ffb42a","#ff5a10"]}},Xs=1.15,Ha=2.05,zc=Og.meat,Gc={},gn,_t,Ss=null,Ng=0,mn=9,ll=0,ta=[],Ug=[],Dg=0,Fg=()=>{};function kg(n,e){gn=n,Fg=e}var nd=()=>mn<Ha,_E=()=>mn;function yE(n,e,t){let i=document.createElement("canvas").getContext("2d");i.font=`900 ${e}px ${Kv}`;let s=Math.ceil(i.measureText(n).width),r=Math.ceil(e*.2),a=s+r*2,o=Math.ceil(e*1.05)+r*2,l=()=>{let w=document.createElement("canvas");return w.width=a,w.height=o,w},c=l(),h=c.getContext("2d",{willReadFrequently:!0});h.font=i.font,h.textBaseline="alphabetic",h.fillStyle="#fff",h.fillText(n,r,r+e*.9);let u=h.getImageData(0,0,a,o).data,f=(w,x)=>w>=0&&x>=0&&w<a&&x<o&&u[(x*a+w)*4+3]>120,p=[],d=[];for(let w=1;w<o-1;w+=2)for(let x=1;x<a-1;x+=2)f(x,w)&&(!f(x-2,w)||!f(x+2,w)||!f(x,w-2)||!f(x,w+2))&&(p.push([x,w]),!f(x,w+3)&&w>r+e*.5&&d.push([x,w]));for(let w=0;w<54;w++){let[x,E]=p[Math.random()*p.length|0];h.globalCompositeOperation=Math.random()<.5?"source-over":"destination-out",h.beginPath(),h.ellipse(x,E,gt(e*.008,e*.026),gt(e*.008,e*.022),gt(3),0,7),h.fill()}h.globalCompositeOperation="source-atop";let v=h.createLinearGradient(0,r,0,r+e);v.addColorStop(0,t.grad[0]),v.addColorStop(.3,t.grad[1]),v.addColorStop(.75,t.grad[2]),v.addColorStop(1,t.grad[3]),h.fillStyle=v,h.fillRect(0,0,a,o);for(let w=0;w<46;w++){h.strokeStyle=w%3?`rgba(${t.dark},${gt(.18,.5)})`:`rgba(${t.lite},${gt(.12,.4)})`,h.lineWidth=gt(e*.006,e*.022);let x=gt(a),E=gt(o),P=gt(e*.12,e*.4);h.beginPath(),h.moveTo(x,E),h.quadraticCurveTo(x+gt(-P,P)*.4,E+P*.5,x+gt(-P,P)*.5,E+P),h.stroke()}for(let w=0;w<16;w++)h.fillStyle=`rgba(${t.wet},${gt(.35,.9)})`,h.beginPath(),h.ellipse(gt(a),r+gt(e*.75),gt(e*.01,e*.04),gt(e*.006,e*.016),gt(-.6,.1),0,7),h.fill();let g=l(),m=g.getContext("2d"),_=l(),M=_.getContext("2d");M.drawImage(c,0,0),M.globalCompositeOperation="source-in",M.fillStyle=t.edge,M.fillRect(0,0,a,o);let S=e*.034;for(let w=0;w<14;w++)m.drawImage(_,Math.cos(w*.449)*S,Math.sin(w*.449)*S+S*.35);m.drawImage(c,0,0);let R=[];for(let w=0;w<4&&d.length;w++){let[x,E]=d[Math.random()*d.length|0];R.push({x:x-a/2,y:E-o/2-e*.02,w:gt(e*.022,e*.05),l:gt(e*.25,e*.95),s:gt(.05,.4)})}return{c:g,w:s,W:a,H:o,drips:R}}function jv(n,e){let t=gn.clientWidth,i=Math.min(2,window.devicePixelRatio||1);(Ng!==t||gn.height!==Math.round(gn.clientHeight*i))&&(Gc={},gn.width=Math.round(t*i),gn.height=Math.round(gn.clientHeight*i),Ng=t,_t=gn.getContext("2d"));let s=n+e;if(Gc[s])return Gc[s];let r=Math.min(gn.width*.94,620*i),a=document.createElement("canvas").getContext("2d"),o=[];a.font=`900 100px ${Kv}`;let l=n.split("|"),c=gn.height*(l.length>1?.3:.4);return l.forEach((h,u)=>{let f=Math.min(gn.height*(u?.24:.42),r/([...h].reduce((g,m)=>g+a.measureText(m).width,0)*1.02)*100),p=[...h].map(g=>g===" "?{gap:f*.26}:yE(g,f,Og[e])),d=p.reduce((g,m)=>g+(m.gap||m.w*1.02),0),v=(gn.width-d)/2;u&&(c+=o[0].h*.52+f*.62);for(let g of p){if(g.gap){v+=g.gap;continue}g.x=v+g.w*.51,g.y=c,g.h=f,v+=g.w*1.02,o.push(g)}}),Gc[s]=o}function id(n="GOREFEAST",e="meat"){mn<Ha||!gn.clientWidth||(!Gc[n+e]||Ng!==gn.clientWidth)&&jv(n,e)}function Bg(n,e,t,i){let s=Ss[0].h;for(let r=0;r<t;r++){let a=gt(6.3),o=gt(.4,1)*i*s;ta.push({x:n,y:e,vx:Math.cos(a)*o,vy:Math.sin(a)*o-s*1.2,r:gt(s*.012,s*.05),l:gt(.5,1.1)})}ta.length>260&&ta.splice(0,ta.length-260)}function sd(n="GOREFEAST",e="meat",t=1.15){if(gn.clientWidth){mn=Ha,Ss=jv(n,e),zc=Og[e],Xs=Math.max(t,Ss.length*.055+.75),Ha=Xs+.9,mn=0,Dg=0,ll=0,ta=[],Ug=[];for(let i of Ss)i.a=gt(-.1,.1),i.dy=gt(-.07,.07)*i.h,i.from=gt(-.9,.9),i.beat=gt(6.3);gn.style.visibility="visible"}}function zg(){if(mn>Xs)return;ll=1;let n=Ss[Math.random()*Ss.length|0];Bg(n.x,n.y,18,7)}function rd(){mn<Xs&&(mn=Xs)}function ME(){for(let n of Ss){let i=n.W/3,s=n.H/4;for(let r=0;r<3;r++)for(let a=0;a<4;a++){let o=(r-1)*i,l=(a-1.5)*s,c=gt(3,9)*n.h;Ug.push({c:n.c,sx:r*i,sy:a*s,w:i,h:s,x:n.x+o,y:n.y+n.dy+l,vx:o*gt(3,9)+gt(-1,1)*c*.5,vy:l*gt(2,7)-gt(.2,1)*c*.7,a:n.a,va:gt(-14,14)})}Bg(n.x,n.y,12,10)}}function Gg(n){if(mn>=Ha||!Ss)return;let e=mn;mn+=n;let t=Ss[0].h;if(_t.clearRect(0,0,gn.width,gn.height),mn>=Ha){gn.style.visibility="hidden";return}ll=Math.max(0,ll-n*5),Ss.forEach((s,r)=>{Dg<=r&&mn>=r*.055+.1&&(Dg=r+1,Bg(s.x,s.y,16,8),Fg(r))}),e<Xs&&mn>=Xs&&(ME(),Fg(-1));let i=td((mn-Xs)/(Ha-Xs),0,1);mn<Xs&&Ss.forEach((s,r)=>{let a=(mn-r*.055)/.1;if(a<=0)return;let o=1-td(a,0,1),l=Math.max(0,mn-r*.055-.1),c=Math.exp(-l*13)*Math.cos(l*46)*.32,h=Math.max(0,Math.sin(mn*15+r*.35))**6*.1,u=1+o*o*3.4+h+ll*.14,f=(Math.exp(-l*9)+ll)*t*.05;if(_t.save(),_t.globalAlpha=td(a*1.5,0,1),_t.translate(s.x+s.from*t*2*o+gt(-1,1)*f,s.y+s.dy+gt(-1,1)*f-o*t*.8),_t.rotate(s.a+s.from*o*1.2+Math.sin(mn*9+s.beat)*.018),_t.scale(u*(1+c),u*(1-c)),l>0)for(let p of s.drips){let d=p.l*td((l-p.s)*1.25,0,1)**1.4;d<=0||(_t.fillStyle=zc.edge,Xv(p.x,p.y,p.w*1.5,d+p.w*.5),_t.fillStyle=zc.drip,Xv(p.x,p.y,p.w,d),_t.fillStyle="rgba(255,170,150,.7)",_t.fillRect(p.x-p.w*.35,p.y+d*.35,p.w*.22,d*.45))}_t.drawImage(s.c,-s.W/2,-s.H/2),_t.restore()});for(let s of Ug)s.vy+=26*t*n,s.x+=s.vx*n,s.y+=s.vy*n,s.a+=s.va*n,_t.save(),_t.globalAlpha=1-i*i,_t.translate(s.x,s.y),_t.rotate(s.a),_t.drawImage(s.c,s.sx,s.sy,s.w,s.h,-s.w/2,-s.h/2,s.w,s.h),_t.restore();for(let s=ta.length-1;s>=0;s--){let r=ta[s];if(r.l-=n,r.vy+=24*t*n,r.x+=r.vx*n,r.y+=r.vy*n,r.l<=0||r.y>gn.height+20){ta.splice(s,1);continue}let a=Math.hypot(r.vx,r.vy),o=Math.min(3.2,1+a/(t*9));_t.save(),_t.translate(r.x,r.y),_t.rotate(Math.atan2(r.vy,r.vx)),_t.fillStyle=s%3?zc.drops[0]:zc.drops[1],_t.beginPath(),_t.ellipse(0,0,r.r*o,r.r/Math.sqrt(o),0,0,7),_t.fill(),_t.restore()}}function Xv(n,e,t,i){_t.beginPath(),_t.moveTo(n-t,e-t),_t.quadraticCurveTo(n-t*.45,e+i*.5,n-t*.6,e+i),_t.arc(n,e+i,t*.72,Math.PI,0,!0),_t.quadraticCurveTo(n+t*.45,e+i*.5,n+t,e-t),_t.fill()}var Yv={city:{lift:[-.012,0,.02],gain:[1.05,1,.95],sat:1.12,con:1.1,glow:.62},tunnel:{lift:[.006,-.004,-.008],gain:[1.04,.99,.92],sat:1.06,con:1.08,glow:.55},bridge:{lift:[-.012,.002,.016],gain:[.98,1.01,1.03],sat:1,con:1.08,glow:.45},suburb:{lift:[.006,-.006,.014],gain:[1.04,.98,1],sat:1.08,con:1.08,glow:.45},depot:{lift:[.004,-.002,.004],gain:[1.05,1,.93],sat:1.06,con:1.06,glow:.45},base:{lift:[.004,0,-.004],gain:[1.03,1,.95],sat:1.04,con:1.04,glow:.35}},SE="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",ad=(n,e)=>new nn({vertexShader:SE,fragmentShader:"varying vec2 v; "+n,uniforms:e,depthTest:!1,depthWrite:!1});function Jv(n){let e=n.getContext();if(!!!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float")))return null;let i={type:Si,depthBuffer:!1,magFilter:en,minFilter:en},s=new zn(4,4,{type:Si,samples:4}),r=5,a=Array.from({length:r},()=>new zn(4,4,i)),o=Array.from({length:r-1},()=>new zn(4,4,i)),l=()=>({value:null}),c=()=>({value:new Oe}),h=ad("uniform sampler2D a; uniform vec2 p; vec3 s(vec2 o){ return min(texture2D(a, v+o*p).rgb, vec3(7.)); } void main(){ vec3 c = (s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.25; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c*smoothstep(.75, 1.9, l), 1.); }",{a:l(),p:c()}),u=ad("uniform sampler2D a; uniform vec2 p; void main(){ vec3 c = texture2D(a, v).rgb*4.; c += texture2D(a, v+p).rgb+texture2D(a, v-p).rgb+texture2D(a, v+vec2(p.x,-p.y)).rgb+texture2D(a, v+vec2(-p.x,p.y)).rgb; gl_FragColor = vec4(c/8., 1.); }",{a:l(),p:c()}),f=ad("uniform sampler2D a, b; uniform vec2 p; void main(){ vec3 c = texture2D(a, v+vec2(p.x*2.,0.)).rgb+texture2D(a, v-vec2(p.x*2.,0.)).rgb+texture2D(a, v+vec2(0.,p.y*2.)).rgb+texture2D(a, v-vec2(0.,p.y*2.)).rgb; c += 2.*(texture2D(a, v+p).rgb+texture2D(a, v-p).rgb+texture2D(a, v+vec2(p.x,-p.y)).rgb+texture2D(a, v+vec2(-p.x,p.y)).rgb); gl_FragColor = vec4(c/12.+texture2D(b, v).rgb, 1.); }",{a:l(),b:l(),p:c()}),p=ad(`uniform sampler2D a, b; uniform vec3 lift, gain; uniform float sat, con, glow, t; float h(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
    void main(){ gl_FragColor = vec4(texture2D(a, v).rgb+texture2D(b, v).rgb*glow*.22, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
    vec3 c = gl_FragColor.rgb; float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat); c = c*mix(vec3(1.), gain, smoothstep(.15,.8,l))+lift*(1.-smoothstep(0.,.55,l)); c = mix(c, c*c*(3.-2.*c), con-1.); c += (h(v*913.+fract(t)*7.)-.5)*.022*(1.-l*.6); gl_FragColor = vec4(clamp(c, 0., 1.), 1.); }`,{a:l(),b:l(),lift:{value:new N},gain:{value:new N(1,1,1)},sat:{value:1},con:{value:1},glow:{value:.5},t:{value:0}}),d=new ht(new Dn(2,2),h),v=new zr,g=new xr(-1,1,1,-1,0,1);d.frustumCulled=!1,v.add(d);let m=(R,w)=>{d.material=R,n.setRenderTarget(w),n.render(v,g)},_=0,M=0,S=new Oe;return{place(R){let w=Yv[R]||Yv.city,x=p.uniforms;x.lift.value.set(...w.lift),x.gain.value.set(...w.gain),x.sat.value=w.sat,x.con.value=w.con,x.glow.value=w.glow},render(R,w,x){n.getDrawingBufferSize(S),(S.x!==_||S.y!==M)&&(_=S.x,M=S.y,s.setSize(_,M),a.forEach((L,O)=>L.setSize(Math.max(2,_>>O+1),Math.max(2,M>>O+1))),o.forEach((L,O)=>L.setSize(Math.max(2,_>>O+1),Math.max(2,M>>O+1)))),n.setRenderTarget(s),n.render(R,w);let E=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,h.uniforms.a.value=s.texture,h.uniforms.p.value.set(1/_,1/M),m(h,a[0]);for(let L=1;L<r;L++)u.uniforms.a.value=a[L-1].texture,u.uniforms.p.value.set(1/a[L-1].width,1/a[L-1].height),m(u,a[L]);let P=a[r-1];for(let L=r-2;L>=0;L--)f.uniforms.a.value=P.texture,f.uniforms.b.value=a[L].texture,f.uniforms.p.value.set(.5/P.width,.5/P.height),m(f,o[L]),P=o[L];p.uniforms.a.value=s.texture,p.uniforms.b.value=P.texture,p.uniforms.t.value=x,m(p,null),n.shadowMap.autoUpdate=E}}}var $n={wet:{value:0},rain:{value:1},scroll:{value:0},time:{value:0},lp:{value:Array.from({length:10},()=>new dt(0,-99,0,1))},lc:{value:Array.from({length:10},()=>new we(0,0,0))}},wE="float rh(vec2 p){ p = fract(p*vec2(233.34, 851.73)); p += dot(p, p+23.45); return fract(p.x*p.y); } float rn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(rh(i), rh(i+vec2(1,0)), f.x), mix(rh(i+vec2(0,1)), rh(i+vec2(1,1)), f.x), f.y); }";function Vg(n,e=1){n.onBeforeCompile=t=>{Object.assign(t.uniforms,{rWet:$n.wet,rRain:$n.rain,rScroll:$n.scroll,rTime:$n.time,rLP:$n.lp,rLC:$n.lc}),t.vertexShader=`varying vec3 rW;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vec4 rw_ = vec4(transformed, 1.);
 #ifdef USE_INSTANCING
 rw_ = instanceMatrix*rw_;
 #endif
 rW = (modelMatrix*rw_).xyz;`),t.fragmentShader=`varying vec3 rW; uniform float rWet, rRain, rScroll, rTime; uniform vec4 rLP[10]; uniform vec3 rLC[10]; float rP, rF;
`+wE+`
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        vec2 rq = vec2(rW.x, rW.z-rScroll); float rb = rn(rq*.30+3.)*.52+rn(rq*.85)*.30+rn(rq*2.6)*.18;
        diffuseColor.rgb *= .74+.52*rn(rq*.09+9.)+.16*(rn(rq*3.7)-.5);                       // no two stretches of road alike
        rF = rWet*${e.toFixed(2)}; rP = smoothstep(.55, .70, rb)*rF; diffuseColor.rgb *= mix(1.-.34*rF, .38, rP);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor*(1.-.16*rF), .06, rP);`).replace("#include <normal_fragment_maps>",`vec3 rm = texture2D(normalMap, vNormalMapUv).xyz*2.-1.; rm.xy *= normalScale*(1.-.60*rF)*(1.-.97*rP);
        { vec2 g = rq*2.6, c = floor(g); float rt = rTime*1.1+rh(c)*7.; vec2 o = g-c-.5-(vec2(rh(c+floor(rt)), rh(c.yx+floor(rt)+4.))-.5)*.5; float d = length(o), f = fract(rt), w = sin((d-f*.5)*42.)*smoothstep(.07, 0., abs(d-f*.5))*(1.-f); rm.xy += rRain*rP*w*.06*o/max(d, .01); }   // rain rings
        vec3 rNw = normalize(vec3(rm.x, max(rm.z, .2), -rm.y)); normal = normalize((viewMatrix*vec4(rNw, 0.)).xyz);`).replace("#include <opaque_fragment>",`if (rF > .01){ vec3 rV = normalize(rW-cameraPosition), rR = reflect(rV, normalize(mix(rNw, vec3(0.,1.,0.), .55))); rR.y = abs(rR.y); float rfr = .085+.90*pow(1.-clamp(-dot(rV, vec3(0.,1.,0.)), 0., 1.), 3.); vec3 rs = vec3(0.); float rr = mix(1.0, .30, rP);
          for (int i=0;i<10;i++){ vec3 d = rLP[i].xyz-rW; float t = dot(d, rR); if (t < 0.) continue; vec3 e = d-rR*t; float w = rLP[i].w*.5+t*.10*rr; float a = exp(-(e.x*e.x+e.z*e.z*.35)/(w*w)-e.y*e.y/(w*w*(3.+9.*rr))); rs += rLC[i]*a*(.45+.55*rP); }
          outgoingLight += rs*rfr*rF*mix(.55, 3.0, rP)+rP*vec3(.006,.008,.012)*(1.+5.*rfr); }
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"road"+e,n.needsUpdate=!0}function Zv(n){let e=n.filter(t=>t.z()<5&&t.z()>-34).sort((t,i)=>i.z()-t.z()).slice(0,10);for(let t=0;t<10;t++){let i=e[t];if(!i){$n.lp.value[t].set(0,-99,0,1),$n.lc.value[t].setRGB(0,0,0);continue}$n.lp.value[t].set(i.x,i.y,i.z(),i.r),$n.lc.value[t].copy(i.c).multiplyScalar(i.k())}}function $v(n,e,t,i=110){let s=e.clone(),r=new ci(new Float32Array(i),1);s.setAttribute("k",r);let a=new nn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,uniforms:{map:{value:t}},vertexShader:"attribute float k; varying vec2 v; varying float q; void main(){ v = uv; q = k; gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position, 1.); }",fragmentShader:"varying vec2 v; varying float q; void main(){ float d = length(v-.5)*2.; gl_FragColor = vec4(0., 0., .004, q*pow(max(0., 1.-d), 1.5)); }"}),o=new Yn(s,a,i);o.frustumCulled=!1,o.renderOrder=1,o.count=0,n.add(o);let l=new Be,c=0;return{start(){c=0},add(h,u,f,p,d,v){c>=i||(l.makeScale(p,1,d).setPosition(h,u+.012,f),o.setMatrixAt(c,l),r.array[c++]=v)},end(){o.count=c,o.instanceMatrix.needsUpdate=r.needsUpdate=!0}}}var TE=["thighL","thighR","uarmL","uarmR","neck","head","farmL","farmR","handL","handR","shinL","shinR","footL","footR"],AE=[.12,.12,.11,.11,.1,.11,.055,.055,.045,.045,.075,.075,.06,.06],od=[.5,.5,.6,.6,.7,.9,1.3,1.3,1.6,1.6,1,1,1.3,1.3],EE=[[0,1],[2,3],[0,2],[1,3],[0,3],[1,2],[4,2],[4,3],[4,0],[4,1]],RE=[[2,6],[6,8],[3,7],[7,9],[0,10],[10,12],[1,11],[11,13],[4,5]],Vn=N,Vc=new Vn,Xg=new Vn,Wg=new Vn,CE=new Vn,Kg=new it,LE=new it,PE=new Be,Xc=(n,e,t)=>(Vc.copy(n).normalize(),Wg.crossVectors(Vc,e).normalize(),Xg.crossVectors(Wg,Vc),t.setFromRotationMatrix(PE.makeBasis(Vc,Xg,Wg)));function t_(n,e){let t=n.o,i=n.b;t.updateMatrixWorld(!0);let s=t.position,r=t.scale.y,a=TE.map(p=>new Vn().setFromMatrixPosition(i[p].matrixWorld).sub(s)),o=new Vn(0,.17*r,0).applyQuaternion(i.head.getWorldQuaternion(Kg));a[5].add(o);let l={P:a,S:r,t:0,still:0,acc:0,off:0,C:[],W0:{},d0:{},f:new Vn(Math.sin(t.rotation.y),0,Math.cos(t.rotation.y))},c=(p,d,v,g)=>l.C.push([p,d,a[p].distanceTo(a[d])*(g||1),v,!!g]);for(let[p,d]of EE)c(p,d,.95);for(let[p,d]of RE)c(p,d,1);c(5,2,.35,.86),c(5,3,.35,.86),c(0,12,.4,.42),c(1,13,.4,.42),c(2,8,.3,.35),c(3,9,.3,.35),c(10,11,.3,.5),l.bones=["hips","spine","chest","neck","head","uarmL","farmL","handL","uarmR","farmR","handR","thighL","shinL","footL","thighR","shinR","footR"].filter(p=>i[p]);for(let p of l.bones)l.W0[p]=i[p].getWorldQuaternion(new it);l.root=i.hips.parent,l.rq=l.root.getWorldQuaternion(new it).invert(),l.inv=new Be;let h=a[0].clone().add(a[1]).multiplyScalar(.5),u=a[2].clone().add(a[3]).multiplyScalar(.5);l.h0=new Vn().setFromMatrixPosition(i.hips.matrixWorld).sub(s).sub(h),l.H0=Xc(new Vn().subVectors(a[0],a[1]),new Vn().subVectors(u,h),new it).invert(),l.K0=Xc(new Vn().subVectors(a[2],a[3]),new Vn().subVectors(u,h),new it).invert(),l.fl=l.f.clone().applyQuaternion(Kg.copy(l.H0));let f=(p,d,v)=>{l.d0[p]=new Vn().subVectors(a[v],a[d]).normalize()};return f("uarmL",2,6),f("farmL",6,8),f("uarmR",3,7),f("farmR",7,9),f("thighL",0,10),f("shinL",10,12),f("thighR",1,11),f("shinR",11,13),f("neck",4,5),l.O=a.map((p,d)=>p.clone().addScaledVector(e(d,p),-1/90)),n.rag=l,l}var qc=1/90;function IE(n,e,t,i,s){let{P:r,O:a,C:o,S:l}=n;for(let h=0;h<14;h++){let u=r[h],f=a[h],p=.996,d=u.x+(u.x-f.x)*p,v=u.y+(u.y-f.y)*p-s*qc*qc,g=u.z+(u.z-f.z)*p;f.copy(u),u.set(d,v,g)}let c=CE.copy(n.fl).applyQuaternion(Xc(Vc.clone().subVectors(r[0],r[1]),Xg.clone().addVectors(r[2],r[3]).sub(r[0]).sub(r[1]),Kg));for(let h=0;h<7;h++){for(let[u,f,p,d,v]of o){let g=r[u],m=r[f],_=m.x-g.x,M=m.y-g.y,S=m.z-g.z,R=Math.sqrt(_*_+M*M+S*S)||1e-5;if(v&&R>p)continue;let w=od[u]+od[f],x=(R-p)/R*d/w,E=x*od[u],P=x*od[f];g.x+=_*E,g.y+=M*E,g.z+=S*E,m.x-=_*P,m.y-=M*P,m.z-=S*P}for(let[u,f,p,d]of[[0,10,12,1],[1,11,13,1],[2,6,8,-1],[3,7,9,-1]]){let v=r[f],g=((v.x-(r[u].x+r[p].x)*.5)*c.x+(v.y-(r[u].y+r[p].y)*.5)*c.y+(v.z-(r[u].z+r[p].z)*.5)*c.z)*d;if(g<0){let m=-g*d*.35;v.x+=c.x*m,v.y+=c.y*m,v.z+=c.z*m}}for(let u=0;u<14;u++){let f=r[u],p=e(f.x+t)-i+AE[u]*l;if(f.y<p){f.y=p;let d=a[u];d.x+=(f.x-d.x)*.34,d.z+=(f.z-d.z)*.34,d.y>p&&(d.y=Math.min(d.y,p+(d.y-p)*.25))}}}}function n_(n,e,t,i=13){let s=n.rag;if(s.off)return 0;s.t+=e,s.acc=Math.min(s.acc+e,.07);let r=0,a=s.P[4].y-s.O[4].y;for(;s.acc>=qc;)s.acc-=qc,IE(s,t,n.o.position.x,n.o.position.y,i);let o=s.P[4].y-s.O[4].y;a<-.018&&o>a*.4&&(r=-a/qc);let l=0;for(let c=0;c<14;c++)l=Math.max(l,s.P[c].distanceToSquared(s.O[c]));return s.still=l<4e-6?s.still+e:0,(s.still>.35||s.t>4.5)&&(s.off=1),NE(n),r}var Wc={},ws=n=>Wc[n]||=new it,Hc=new it,cl=new it,Qv=new it,Ts={uL:new it,uR:new it,tL:new it,tR:new it,l:new it},qg=new Vn,e_=new Vn,Va=new Vn,ld=new Vn;function NE(n){let e=n.rag,t=n.b,i=e.P;qg.addVectors(i[0],i[1]).multiplyScalar(.5),e_.addVectors(i[2],i[3]).multiplyScalar(.5),Va.subVectors(e_,qg),Xc(ld.subVectors(i[0],i[1]),Va,Hc).multiply(e.H0),Xc(ld.subVectors(i[2],i[3]),Va,cl).multiply(e.K0),Qv.slerpQuaternions(Hc,cl,.5),ws("hips").multiplyQuaternions(Hc,e.W0.hips),ws("spine").multiplyQuaternions(Qv,e.W0.spine),ws("chest").multiplyQuaternions(cl,e.W0.chest);let s=(r,a,o,l,c)=>{ld.copy(e.d0[r]).applyQuaternion(a),Va.subVectors(i[l],i[o]).normalize(),c.setFromUnitVectors(ld,Va).multiply(a)};s("neck",cl,4,5,Ts.l),ws("neck").multiplyQuaternions(LE.slerpQuaternions(cl,Ts.l,.5),e.W0.neck),ws("head").multiplyQuaternions(Ts.l,e.W0.head);for(let r of["L","R"]){let a=r==="L"?0:1,o=Ts["u"+r],l=Ts["t"+r];s("uarm"+r,cl,2+a,6+a,o),ws("uarm"+r).multiplyQuaternions(o,e.W0["uarm"+r]),s("farm"+r,o,6+a,8+a,Ts.l),ws("farm"+r).multiplyQuaternions(Ts.l,e.W0["farm"+r]),ws("hand"+r).multiplyQuaternions(Ts.l,e.W0["hand"+r]),s("thigh"+r,Hc,a,10+a,l),ws("thigh"+r).multiplyQuaternions(l,e.W0["thigh"+r]),s("shin"+r,l,10+a,12+a,Ts.l),ws("shin"+r).multiplyQuaternions(Ts.l,e.W0["shin"+r]),ws("foot"+r).multiplyQuaternions(Ts.l,e.W0["foot"+r])}for(let r of e.bones){let a=t[r],o=a.parent;r==="hips"?a.quaternion.multiplyQuaternions(e.rq,Wc.hips):a.quaternion.copy(Wc[o.name]||Wc.chest).invert().multiply(Wc[r])}n.o.updateMatrixWorld(),Va.copy(e.h0).applyQuaternion(Hc).add(qg).add(n.o.position),t.hips.position.copy(e.root.worldToLocal(Va))}var y=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),Bi=30,DE=new N(0,1,0),i_=new Be,s_=new it,FE=new N,OE=new N;function zi(n,e,t,i=!0){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new Vr(s);return i&&(r.colorSpace=It),r}var Ei=zi(128,128,(n,e)=>{let t=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"#fff"),t.addColorStop(.35,"rgba(255,255,255,.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)}),hd=zi(64,256,(n,e,t)=>{let i=n.createImageData(e,t);for(let s=0;s<t;s++)for(let r=0;r<e;r++){let a=Math.abs(r/e-.5)*2,o=s/t,l=Math.pow(1-a,1.7)*Math.sin(Math.PI*Math.pow(o,.6))*(.65+.35*Math.sin(s*.55+Math.sin(s*.13)*3));i.data.set([255,255,255,Math.min(1,Math.max(0,l))*255],(s*e+r)*4)}n.putImageData(i,0,0)}),c_=.42,ul=(n,e,t=1)=>new tn({map:n,color:new we(e).multiplyScalar(c_),transparent:!0,opacity:t,blending:es,depthWrite:!1}),js=(n,e,t=1)=>new Ui({map:n,color:new we(e).multiplyScalar(c_),transparent:!0,opacity:t,blending:es,depthWrite:!1}),Ks=new Dn(1,1);Ks.rotateX(-Math.PI/2);var r_=(n,e)=>new nn({transparent:!0,depthWrite:!1,side:At,blending:es,uniforms:{c:{value:new we(n)},k:{value:e}},vertexShader:"varying float h; varying vec3 n; varying vec3 e; void main(){ h = uv.y; vec4 p = modelViewMatrix*vec4(position,1.); n = normalMatrix*normal; e = -p.xyz; gl_Position = projectionMatrix*p; }",fragmentShader:"uniform vec3 c; uniform float k; varying float h; varying vec3 n; varying vec3 e; void main(){ float f = pow(abs(dot(normalize(n),normalize(e))),2.2); float d = smoothstep(55.,14.,length(e)); gl_FragColor = vec4(c,k*f*h*h*d); }"}),Kc=(n,e,t,i,s,r,a)=>{for(let o=0;o<t;o++){let l=y(e),c=y(i,s),h=y(50,170),u=n.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,y()<.5?r:a),u.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=u,n.setTransform(1,0,0,.38,0,c*.62),n.fillRect(0,-200,e,1600)}n.setTransform(1,0,0,1,0,0)},hl=(n,e,t,i)=>{let s=n.createLinearGradient(0,0,0,t);i.forEach(([r,a])=>s.addColorStop(r,a)),n.fillStyle=s,n.fillRect(0,0,e,t)},a_=(n,e,t,i,s,r=1)=>{let a=n.createRadialGradient(0,0,0,0,0,240);a.addColorStop(0,`rgba(214,226,240,${.95*r})`),a.addColorStop(.12,`rgba(200,216,236,${.85*r})`),a.addColorStop(.135,`rgba(150,176,210,${.28*r})`),a.addColorStop(1,"rgba(90,120,160,0)"),n.save(),n.translate(i,s),n.scale(124/170,1),n.fillStyle=a,n.fillRect(-e*2,-t,e*4,t*2),n.restore()},jc=(n,e,t,i,s,r,a)=>{n.fillStyle=r,n.fillRect(t,s,i,e-s);for(let o=s+14;o<e;o+=17)for(let l=t+7;l<t+i-9;l+=13)Math.random()<a&&(n.fillStyle=Math.random()<.8?`rgba(255,${180+y(40)|0},110,${y(.25,.8)})`:"rgba(150,200,255,.5)",n.fillRect(l,o,6,8))},UE={city:(n,e,t)=>{hl(n,e,t,[[0,"#070a14"],[.55,"#141c2b"],[.86,"#2b3546"],[1,"#3a3b45"]]),a_(n,e,t,715,250),Kc(n,e,150,60,620,"rgba(12,16,27,.22)","rgba(66,82,108,.09)");for(let i=0;i<20;i++)jc(n,t,i*54-20,y(40,72),y(600,760),"#141b28",.07);for(let i=0;i<16;i++)jc(n,t,i*68-20,y(48,80),y(690,820),"#0f1520",.11);jc(n,t,405,214,452,"#111724",.3),n.fillStyle="#0d121d",n.fillRect(440,424,144,30),n.fillRect(508,330,6,96),n.fillStyle="#ff4a3a",n.beginPath(),n.arc(511,330,5,0,7),n.fill()},tunnel:(n,e,t)=>{hl(n,e,t,[[0,"#050505"],[1,"#0a0807"]])},bridge:(n,e,t)=>{hl(n,e,t,[[0,"#060b16"],[.5,"#13233a"],[.74,"#2c4a66"],[.8,"#54707f"],[.805,"#0d1a26"],[1,"#132433"]]),a_(n,e,t,330,330,.9),Kc(n,e,190,40,700,"rgba(10,18,32,.26)","rgba(96,124,150,.10)");for(let i=0;i<30;i++)jc(n,824,i*36-20,y(18,40),y(760,806),"#0c1622",.1);for(let i=0;i<240;i++)n.fillStyle=`rgba(150,190,215,${y(.03,.16)})`,n.fillRect(y(e),y(828,t),y(10,70),1.5)},suburb:(n,e,t)=>{hl(n,e,t,[[0,"#0b1430"],[.45,"#27325c"],[.72,"#59527e"],[.88,"#9a6a7c"],[1,"#c78f78"]]);for(let i=0;i<130;i++)n.fillStyle=`rgba(255,255,255,${y(.1,.7)})`,n.fillRect(y(e),y(480),2,2);Kc(n,e,80,240,760,"rgba(26,28,58,.26)","rgba(190,130,150,.10)");for(let i=0;i<3;i++){n.fillStyle=["#2c2c4a","#20223c","#15182c"][i],n.beginPath(),n.moveTo(0,t);for(let s=0;s<=e;s+=8)n.lineTo(s,780+i*48-34*Math.sin(s/140+i*2)-15*Math.sin(s/47+i)-(i?y(9):0));n.lineTo(e,t),n.fill()}},base:(n,e,t)=>{hl(n,e,t,[[0,"#3a5684"],[.36,"#7f8fae"],[.6,"#e0a98a"],[.74,"#ffcf86"],[.82,"#fff0c4"],[.9,"#ffdc9a"],[1,"#d99a68"]]);let i=n.createRadialGradient(560,830,0,560,830,420);i.addColorStop(0,"rgba(255,255,236,1)"),i.addColorStop(.1,"rgba(255,248,206,1)"),i.addColorStop(.13,"rgba(255,228,160,.65)"),i.addColorStop(1,"rgba(255,190,110,0)"),n.fillStyle=i,n.fillRect(0,0,e,t),Kc(n,e,60,300,720,"rgba(190,110,100,.13)","rgba(255,226,180,.16)");for(let s=0;s<3;s++){n.fillStyle=["#a98a86","#7d6c74","#4d4a55"][s],n.beginPath(),n.moveTo(0,t);for(let r=0;r<=e;r+=6)n.lineTo(r,856+s*30-40*Math.sin(r/170+s*2.3)-16*Math.sin(r/52+s)-(s>1?y(12):0));n.lineTo(e,t),n.fill()}},depot:(n,e,t)=>{hl(n,e,t,[[0,"#24355e"],[.4,"#6a5a86"],[.62,"#d17a5c"],[.76,"#ffb95e"],[.82,"#ffe6a6"],[.9,"#ffc873"],[1,"#c8794c"]]);let i=n.createRadialGradient(512,800,0,512,800,300);i.addColorStop(0,"rgba(255,252,226,1)"),i.addColorStop(.16,"rgba(255,240,180,1)"),i.addColorStop(.2,"rgba(255,214,130,.6)"),i.addColorStop(1,"rgba(255,170,90,0)"),n.fillStyle=i,n.fillRect(0,0,e,t),Kc(n,e,46,360,740,"rgba(150,70,80,.2)","rgba(255,210,150,.16)");for(let s=0;s<30;s++)jc(n,t,s*36-20,y(20,44),y(850,930),"#3c2a3c",0)}},jg={city:{fog:"#141d2a",near:12,far:58,hemi:["#8fb0d8","#2a2420",1.15],moon:["#a9c6f2",2.3,[-6,12,8]],back:["#ffb070",1,[3,5,-12]],env:.62,exp:1.42,rain:1,wind:0,wet:1,lamp:["#ffb866",12],torch:0},tunnel:{fog:"#0b0908",near:6,far:46,hemi:["#8a7360","#241a14",1],moon:["#ffc79a",.75,[-2,14,7]],back:["#ff5a30",.9,[0,4,-14]],env:.34,exp:1.5,rain:0,wind:.12,wet:.5,lamp:["#ff8a48",30],torch:90},bridge:{fog:"#22384c",near:13,far:66,hemi:["#9cc0de","#26323c",1.35],moon:["#c2dcf6",2.6,[-8,11,4]],back:["#7fa8c8",.9,[4,5,-12]],env:.7,exp:1.38,rain:1.5,wind:1,wet:1,lamp:["#ffd9a0",14],torch:14},suburb:{fog:"#4d4866",near:15,far:72,hemi:["#b0aee0","#3a3026",1.5],moon:["#d9c2ea",1.9,[7,10,6]],back:["#ff9a78",1.7,[-4,4,-14]],env:.75,exp:1.3,rain:0,wind:.25,wet:.12,lamp:["#ffc07a",15],torch:8,leaves:1},base:{fog:"#cfa98c",near:26,far:120,hemi:["#ffe3c4","#4a4438",1.5],moon:["#ffdcae",2.6,[7,9,-10]],back:["#ffc27a",2.2,[2,5,-16]],env:.8,exp:1.16,rain:0,wind:.12,wet:0,lamp:["#ffe6b8",0],torch:0},depot:{fog:"#4a3a3c",near:16,far:84,hemi:["#b9a8a8","#33302e",1.35],moon:["#e6d8d4",1.7,[-5,13,7]],back:["#ffa458",3.4,[1,5,-16]],env:.7,exp:1.28,rain:0,wind:0,wet:0,lamp:["#fff0d0",22],torch:0}},o_={h_hotel:["GRAV|HOTEL","THE GRIEF","HOTEL|PLAGA"],h_bar:["DEADDYS|SOFTBAR","LAST|BRAIN","HJERNEKOK","BL\xC5MERKE"],h_cafe:["D\xD8DT|BR\xD8D","KAFFE-|BEINERIET","TERROR-|CAFEEN"],h_apotek:["VIRUS-|APOTEK","APOTEK 0","SMERTE-|APOTEK"],h_kino:["KLINGEN-|BLOD","GRIMLE|KINO","KOLLAPSEUM"],h_flats:["LIKFUGLEN","LUMPA"]},kE={h_hotel:'900 $px "Arial Narrow","Roboto Condensed",Arial,sans-serif',h_bar:'italic 900 $px "Trebuchet MS","Segoe UI",Arial,sans-serif',h_cafe:'italic 700 $px Georgia,"Times New Roman",serif',h_apotek:"700 $px Arial,Helvetica,sans-serif",h_kino:'900 $px Impact,"Arial Black",sans-serif',h_flats:'italic 700 $px "Segoe Script","Snell Roundhand",Georgia,serif'};function BE(n,e,t){return zi(512,224,(i,s,r)=>{i.fillStyle="#0b0a0d",i.fillRect(0,0,s,r),i.strokeStyle="#2b2830",i.lineWidth=10,i.strokeRect(5,5,s-10,r-10);let a=e.split("|"),o=s-70,c=a.length>1?94:118,h=f=>kE[n].replace("$",f);i.font=h(c);let u=Math.max(...a.map(f=>i.measureText(f).width));if(u>o&&(c=Math.floor(c*o/u)),i.font=h(c),i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",n==="h_kino")for(let f=0;f<22;f++)for(let p of[22,r-22])i.fillStyle=f%7===3?"#4a3a20":"#ffe2a0",i.beginPath(),i.arc(26+f*(s-52)/21,p,6,0,7),i.fill();else i.strokeStyle=t,i.lineWidth=4,i.shadowColor=t,i.shadowBlur=16,i.strokeRect(20,20,s-40,r-40);a.forEach((f,p)=>{let d=r/2+(p-(a.length-1)/2)*c*.98+c*.04;i.shadowColor=t,i.shadowBlur=22,i.strokeStyle=t,i.lineWidth=c*.1,i.strokeText(f,s/2,d),i.shadowBlur=12,i.fillStyle="#fff6ea",i.fillText(f,s/2,d)}),i.shadowBlur=0})}var cd={h_hotel:"#ff4a3a",h_bar:"#55e0c0",h_cafe:"#ffa040",h_apotek:"#50d870",h_kino:"#ff5aa0",h_flats:"#7ab8ff"},zE=/^(car_|bus_|barrier|drum|tyres|pump|bin$|postbox|trash)/,l_=zi(1024,654,(n,e,t)=>{let i=e/2,s=t/3,r=["#d8d2c2","#b3322a","#2f8f86","#d0a02c","#c9c6bd","#b3322a"];["THEY HEAR|YOU","HOLD|THE LINE","WAIT FOR|THE BUS","DEPOT|3 STOPS","DO NOT|OPEN","11 INSIDE"].forEach((o,l)=>{let c=o.split("|"),h=l%2*i,u=(l>>1)*s;n.save(),n.beginPath(),n.rect(h+3,u+3,i-6,s-6),n.clip(),n.translate(h+i/2,u+s*.44),n.rotate([-.04,.03,-.02,.05,-.05,.02][l]),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round";let f=c.length>1?74:92,p=v=>`900 ${v}px "Marker Felt","Segoe Print","Bradley Hand","Arial Narrow",Arial,sans-serif`;n.font=p(f);let d=Math.max(...c.map(v=>n.measureText(v).width));d>i-70&&(f=Math.floor(f*(i-70)/d)),n.font=p(f),c.forEach((v,g)=>{let m=(g-(c.length-1)/2)*f*.96;n.globalAlpha=.3,n.shadowColor=n.strokeStyle=n.fillStyle=r[l],n.shadowBlur=20,n.lineWidth=f*.12,n.strokeText(v,0,m),n.globalAlpha=.88,n.shadowBlur=5,n.lineWidth=f*.05,n.strokeText(v,0,m),n.fillText(v,0,m);let _=n.measureText(v).width;n.shadowBlur=0;for(let M=0;M<4;M++){let S=y(-.45,.45)*_,R=y(12,46);n.globalAlpha=.7,n.fillRect(S,m+f*.25,3,R),n.beginPath(),n.arc(S+1.5,m+f*.25+R,2.6,0,7),n.fill()}}),n.restore()}),n.globalCompositeOperation="destination-out";for(let o=0;o<900;o++)n.globalAlpha=y(.2,.8),n.fillRect(y(e),y(t),y(1,7),y(1,4));n.globalCompositeOperation="source-over",n.globalAlpha=1}),GE=zi(512,346,(n,e,t)=>{n.fillStyle="#a5a296";for(let s=0;s<5;s++)n.fillRect(e*(.045+s*.2),6,e*.11,t-12);n.globalCompositeOperation="destination-out";for(let s=0;s<5200;s++)n.globalAlpha=y(.15,.75),n.beginPath(),n.ellipse(y(e),y(t),y(.4,1.7),y(.6,3.4),0,0,7),n.fill();for(let s=0;s<9;s++){n.globalAlpha=.8,n.lineWidth=y(1,3);let r=y(e),a=0;for(n.beginPath(),n.moveTo(r,a);a<t;)r+=y(-22,22),a+=y(8,30),n.lineTo(r,a);n.stroke()}let i=n.createLinearGradient(0,0,e,0);[[0,.1],[.25,.6],[.4,.2],[.62,.65],[.8,.15],[1,.4]].forEach(([s,r])=>i.addColorStop(s,`rgba(0,0,0,${r})`)),n.globalAlpha=1,n.fillStyle=i,n.fillRect(0,0,e,t)}),HE=zi(64,64,(n,e)=>{let t=n.createImageData(e,e),i=s=>{let r=Math.min(1,(1-Math.abs(s/(e-1)*2-1))/.42);return r*r*(3-2*r)};for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.data[(s*e+r)*4+3]=215*i(r)*i(s);n.putImageData(t,0,0)}),h_=()=>new tn({name:"under",side:At,map:HE,color:"#000",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),u_=()=>new Fn({name:"crossing",side:At,map:GE,transparent:!0,depthWrite:!1,roughness:.55}),f_=()=>(l_.flipY=!1,new Fn({name:"tags",side:At,map:l_,transparent:!0,depthWrite:!1,roughness:.8}));function Yg(n,e,t,i,s,r,a){let o=s-e,l=r-t;if(o*o+l*l>90)return!1;let c=Math.cos(i),h=Math.sin(i),u=o*c-l*h,f=o*h+l*c;return u>n.min.x-a&&u<n.max.x+a&&f>n.min.z-a&&f<n.max.z+a}function d_(n,e){class t{constructor(u,f,p){this.items=[],this.meshes=[],this.box=new Gn,n[u].updateMatrixWorld(!0);let d=new Be().copy(n[u].matrixWorld).invert();n[u].traverse(v=>{if(!v.isMesh)return;let g=v.geometry.clone();g.applyMatrix4(new Be().multiplyMatrices(d,v.matrixWorld));let m=new Yn(g,v.material,f);m.frustumCulled=!1,m.receiveShadow=!0,m.count=0,p.add(m),g.computeBoundingBox(),v.material.name!=="under"?this.box.union(g.boundingBox):m.renderOrder=1,this.meshes.push(m)})}flush(){let u=0;for(let f of this.items)if(!f.off){s_.setFromAxisAngle(DE,f.ry),i_.compose(FE.set(f.x,f.y,f.z),s_,OE.setScalar(f.s||1));for(let p of this.meshes)p.setMatrixAt(u,i_);u++}for(let f of this.meshes)f.count=u,f.instanceMatrix.needsUpdate=!0}}class i{constructor(u){this.name=u,this.root=new qt,this.inst={},this.scroll=[],this.solids=[],this.lamps=[],e.add(this.root),this.sky=zi(1024,1024,UE[u]),l[u](this),this.glows=[];for(let f of this.scroll)for(let[p,d,v,g]of f.parts||[])p.userData.glow&&this.glows.push({x:d,y:v,z:()=>f.it.z+g,c:p.userData.glow.c,r:p.userData.glow.r,k:()=>f.it.off?0:(p.userData.glow.r>1,1.5)});this.root.visible=!1}put(u,f,p,d={}){let v=this.inst[u]||=new t(u,40,this.root);for(let[g,m,_,M]of f){let S={x:g,z:m,y:d.y??(d.flat?.002:Math.abs(g)>1.9?.13:.002),ry:_||0,s:M||1,big:d.big};v.items.push(S),this.scroll.push({it:S,span:p,parts:d.parts?d.parts(g):null}),zE.test(u)&&this.solids.push({it:S,box:v.box})}}hit(u,f,p){return this.solids.some(d=>!d.it.off&&Yg(d.box,d.it.x,d.it.z,d.it.ry,u,f,p))}fx(u){return u.renderOrder=3,this.root.add(u),u}lamp(u,f,p,d=0){this.lamps.push({it:u,x:f,y:p,dz:d})}move(u,f,p){for(let d of this.scroll){let v=d.it;if(v.z+=u,v.z>Bi&&d.span<1e8&&(v.z-=d.span),p||(v.off=v.big&&f!==null&&v.x<0&&Math.abs(v.z-f)<v.big),d.parts)for(let[g,m,_,M]of d.parts)g.position.set(m,_,v.z+M),g.visible=!v.off}for(let d in this.inst)this.inst[d].flush()}}let s=(h,u,f,p,d)=>{let v=new ht(Ks,ul(Ei,u,d));return v.scale.set(f,1,p),h.fx(v)},r=(h,u,f,p,d)=>{let v=new ht(Ks,ul(hd,u,d));return v.scale.set(f,1,p),h.fx(v)},a=(h,u,f,p)=>{let d=new pn(js(Ei,u,p));return d.scale.set(f,f,1),d.userData.glow={c:new we(u),r:f>3?1.1:.5},h.fx(d)},o=(h,u,f,p,d,v=.13)=>{let g=r_(d,.17);h.inst.lamp=new t("lamp",12,h.root);for(let m=0;m<p;m++){let _=m%2?1:-1,M={x:_*u,y:v,z:20-m*f,ry:_<0?Math.PI/2:-Math.PI/2,s:1},S=_*(u-1.15),R=h.fx(new ht(new Go(1.9,4.1,20,1,!0),g));h.inst.lamp.items.push(M),h.lamp(M,S,3.9),h.scroll.push({it:M,span:f*p,parts:[[s(h,d,5.2,5.2,.3),S,.16,0],[r(h,d,1,7.5,.4),S*.8,.17,2.2],[a(h,d,2.3,.75),S,4.2,0],[R,S,2.15,0]]})}},l={city(h){h.put("street",Array.from({length:8},(v,g)=>[0,Bi-6-12*g]),96,{y:0});let u=["h_hotel","h_bar","h_cafe","h_apotek","h_flats","h_kino"],f=[[0,2,4,1,3,5,0,2,1],[3,5,1,0,2,4,3,1,5]],p=9.35,d={};[-1,1].forEach((v,g)=>{for(let m=0;m<9;m++){let _=u[f[g][m]],M=Bi-2-m*p-(g?3.5:0);h.put(_,[[v*5.2,M,v<0?Math.PI/2:-Math.PI/2]],p*9,{big:7.6,parts:()=>{if(!cd[_])return null;let S=v<0?-3.5:3.5,R=a(h,cd[_],4.6,.3),w=d[_]=(d[_]??-1)+1,x=h.fx(new ht(new Dn(2.5,1.09),new tn({map:BE(_,o_[_][w%o_[_].length],cd[_]),side:At}))),E=(w+g)%3===0;x.renderOrder=0;let P=h.fx(new ht(x.geometry,x.material));return P.renderOrder=0,P.rotation.y=Math.PI,x.material.side=Qi,x.onBeforeRender=P.onBeforeRender=()=>{let L=performance.now()/1e3+w*3.1;x.material.color.setScalar(E&&Math.sin(L*2.3)+Math.sin(L*5.1)>1.2&&Math.sin(L*61)>-.2?.25:2.6)},[[r(h,cd[_],1.5,8,.32),v*3,.15,S+1.4],[R,v*4,5.5,S],[x,v*4.02,5.4,S+.14],[P,v*4.02,5.4,S-.14]]}})}}),o(h,3.75,10.5,8,"#ffb45e"),h.put("car_red",[[4.05,-27,.12]],92),h.put("car_taxi",[[-4,-61,3.3]],92),h.put("car_blue",[[-4.05,-12,3.02]],92),h.put("car_van",[[4,-49,.2]],92),h.put("bags",[[4.35,-12.6,.4],[-3.85,-33,2],[4.2,-66,1.1],[-4.5,-3.6,4]],92),h.put("boxes",[[-4.35,-41,.5],[4.45,-33.6,2.4]],92),h.put("trolley",[[3.5,-43.6,.7],[-3.6,-18.6,2.3]],92),h.put("suitcase",[[-3.85,-51.2,.6],[3.8,-21.4,2.2]],92),h.put("rubble",[[-4.3,-56,.3],[4.4,-3,1.9]],92),h.put("cone",[[3,-41.6],[-2.9,-66.8,1]],92),h.put("litter1",[[.4,-18,.4],[-3.6,-8,1.2],[-.5,-51,2.6],[3.6,-57,.2]],92),h.put("litter2",[[-.5,-35,1],[3.7,-30.6,.3],[.5,-65,2.2],[-3.7,-27,.8]],92),h.put("grate",[[1.6,-14],[-1.6,-44]],92,{flat:1}),h.put("zebra",[[0,-26]],92,{flat:1}),h.put("wires",[[0,-9],[0,-32,Math.PI],[0,-55],[0,-78,Math.PI]],92,{y:0}),h.put("bin",[[4.3,-7,-1.57],[-4.35,-24,1.57],[4.3,-58,-1.57]],92),h.put("hydrant",[[-3.45,-3],[3.45,-36],[-3.45,-53,2]],92),h.put("bike",[[4.25,-17,.35],[-4.3,-47,2.8]],92),h.put("barrier",[[-4.2,-68,1.2],[4.1,-40,-1.1]],92),h.put("manhole",[[-.9,-6],[1.1,-31,1],[-1.2,-55,2]],92,{flat:1})},tunnel(h){let u=Array.from({length:8},(f,p)=>[0,Bi-6-12*p]);h.put("tunnel",u,96,{y:0});for(let f of h.scroll)for(let p of[-1,1]){let d=p*-3,v=p*4.5;f.parts=[...f.parts||[],[s(h,"#ff7a38",4.6,5,.34),v*.82,.05,d],[r(h,"#ff8a48",.9,7,.34),v*.6,.06,d+1.6],[a(h,"#ff8a50",2,.8),p*4.55,3.7,d]],h.lamp(f.it,p*4,3.5,d)}h.put("car_blue",[[-3.95,-16,3]],92,{y:.002}),h.put("car_burnt",[[4,-55,.15]],92,{y:.002}),h.put("car_taxi",[[4,-33,-.2]],92,{y:.002}),h.put("trolley",[[-3.6,-29,.9]],92,{y:.002}),h.put("suitcase",[[3.85,-41.5,.5],[-3.85,-9.6,2]],92,{y:.002}),h.put("bags",[[3.8,-25,1]],92,{y:.002}),h.put("cone",[[3.1,-28.8],[2.9,-59,1],[-3.1,-46]],92,{y:.002}),h.put("rubble",[[-3.9,-54,.8],[4,-14,2]],92,{y:.002}),h.put("litter1",[[.5,-14,.6],[-2.6,-37,2],[2.4,-64,1]],92,{y:.002}),h.put("litter2",[[-1.4,-22,.2],[1.6,-46,1.7]],92,{y:.002}),h.put("barrier",[[-3.7,-44,.5],[3.8,-8,-.6]],92,{y:.002}),h.put("drum",[[3.7,-20],[4.1,-20.6],[-3.9,-62],[3.9,-68]],92,{y:.002}),h.put("manhole",[[.9,-24],[-1.1,-50]],92,{flat:1})},bridge(h){h.put("bridge",Array.from({length:8},(_,M)=>[0,Bi-6-12*M]),96,{y:0}),h.put("tower",[[0,-8],[0,-56]],96,{y:0}),h.put("cable",[[0,16],[0,-32]],96,{y:0});let u=[];for(let _=0;_<13;_++)for(let M of[-1,1])u.push([M*(4.28+y(-.05,.05)),Bi-3-_*7.1-(M>0?3:0),(M<0?Math.PI:0)+y(-.05,.05)]);let f=[[-3.1,-15.5,.07],[3.1,-50,-.07]],p=["car_taxi","car_blue","car_van","car_red","car_burnt","car_blue","car_taxi","car_red"],d=u.filter((_,M)=>M%3!==2),v={};d.forEach((_,M)=>(v[p[M%p.length]]||=[]).push(_));for(let _ in v)h.put(_,v[_],92.3,{y:.002,big:6.6});let g=u.filter((_,M)=>M%3===2&&M%9!==5),m=(_,M,S)=>h.put(_,g.filter((R,w)=>w%3===M).map(([R,w])=>[R-Math.sign(R)*S,w+.6,y(6)]),92.3,{y:.002,big:6.6});m("suitcase",0,.3),m("trolley",1,.2),m("boxes",2,.1),m("bags",1,-.2),h.put("litter1",[[-1,-12,1],[1.2,-36,.3],[.2,-62,2]],92.3,{y:.002}),h.put("litter2",[[1,-24,2],[-1.2,-48,.6]],92.3,{y:.002}),h.put("barrier",u.filter((_,M)=>M%9===5).map(([_,M])=>[_,M,1.4]),92.3,{y:.002,big:6.6});for(let _ of h.scroll)if(_.it.big&&y()<.45){let M=_.it.ry>1?-1:1;_.parts=[[a(h,"#ff3a24",1.1,.8),_.it.x,.85,M>0?-2.2:2.2],[r(h,"#ff4a30",1.2,4,.28),_.it.x*.8,.03,3]]}o(h,5,12,8,"#ffd9a0",.4),h.sea=new ht(new Dn(260,260).rotateX(-Math.PI/2),new Fn({color:"#0d2030",roughness:.28,metalness:.1})),h.sea.position.y=-14,h.root.add(h.sea)},suburb(h){h.put("lawn",Array.from({length:8},(g,m)=>[0,Bi-6-12*m]),96,{y:0});let u=["v_red","v_white","v_yellow"];[-1,1].forEach((g,m)=>{for(let _=0;_<7;_++)h.put(u[(_*2+m)%3],[[g*8.2,Bi-6-_*13.7-(m?6:0),g<0?Math.PI/2:-Math.PI/2]],95.9,{y:.12,big:9})});let f=[],p=[],d=[],v=[];for(let g=0;g<24;g++)for(let m of[-1,1]){let _=Bi-2-g*4;(g+(m>0?1:0))%7!==3&&(((g>>2)+(m>0?1:0))%3===2?p.push([m*3.75,_,Math.PI/2]):f.push([m*3.7,_,Math.PI/2]))}h.put("fence",f,96,{y:.12,big:6}),h.put("hedge",p,96,{y:.1,big:6});for(let g=0;g<7;g++)d.push([(g%2?1:-1)*y(5.2,6.2),Bi-9-g*13.7,y(6),y(.8,1.1)]),v.push([(g%2?-1:1)*y(5.4,6.4),Bi-3-g*13.7,y(6),y(.8,1.15)]);h.put("tree",d,95.9,{big:5}),h.put("tree2",v,95.9,{big:5}),h.put("postbox",[[-3.42,-4],[3.42,-19],[-3.42,-33],[3.42,-52]],96),h.put("trash",[[3.42,-9],[-3.42,-22],[-3.42,-46],[3.42,-60]],96),h.put("car_blue",[[-1.95,-46,.12]],96,{y:.002}),h.put("suitcase",[[4.5,-43,.7],[-4.6,-14,2]],96),h.put("boxes",[[-4.7,-57,.4],[4.7,-26,2]],96),h.put("bags",[[4.4,-8,.5],[-4.5,-47.6,2]],96),h.put("litter1",[[.4,-24,.5],[-.4,-61,2]],96),h.put("litter2",[[-.5,-38,1]],96),h.put("grate",[[1.6,-33],[-1.6,-6]],96,{flat:1}),h.put("zebra",[[0,-52]],96,{flat:1}),h.put("bike",[[3.1,-28,1.3],[-3.2,-64,1.8]],96),o(h,3.2,16,6,"#ffc07a")},base(h){let u=(m,_,M=0)=>h.put(m,_,1e9,{y:M});u("b_field",Array.from({length:14},(m,_)=>[0,-18+12*_])),u("b_yard",[0,1,2,3,4].flatMap(m=>[-18,0,18].map(_=>[_,-30-12*m])),-.01);let f=[];for(let m=0;m<7;m++)for(let _ of[-1,1])f.push([_*(6.2+4*m),-24]);u("b_wall",f),u("b_posts",[[0,-24]]),u("b_tower",[[-7.4,-28.2,0],[7.4,-28.2,0]]),u("b_tent",[[-9.6,-40,Math.PI/2],[9.8,-42,-Math.PI/2],[-10.4,-50,Math.PI/2],[10.4,-52,-Math.PI/2],[-9.8,-60,Math.PI/2]]),u("b_truck",[[5.6,-34,.35],[-6.2,-66,2.9],[2.2,-70,3.3]]),u("b_sand",[[-5.6,-20.6,.1],[5.8,-20.4,-.12],[-4.6,-33,1.4],[7,-47.6,1.5]]),u("b_crate",[[-5.4,-36.2,.4],[-5.9,-37.8,1.3],[6,-49,.2]]),u("b_mast",[[-6.6,-45],[7.4,-56]]),u("b_pole",[[3.6,-61]]),u("tree",[[-9,2,1,1.2],[10,-8,2,1.1],[-12,26,.4,1.3],[8.5,20,4,1],[-8,48,3,1.1],[11,44,5,1.2]]),u("tree2",[[8,34,1,1.1],[-10,-10,2,1],[-9.5,62,2,1.2],[9.5,64,3,1]]),u("car_red",[[6.2,9,1.2]]),u("car_blue",[[-5.9,31,.5]]),h.leaf=[["b_leafL",-3.3],["b_leafR",3.3]].map(([m,_])=>{let M=n[m].clone();return M.position.set(_,0,-24),h.root.add(M),M});let p=new ht(new Dn(6,1.3),new Fn({roughness:.7,map:zi(1024,222,(m,_,M)=>{m.fillStyle="#e9e4d2",m.fillRect(0,0,_,M),m.strokeStyle="#2c3322",m.lineWidth=12,m.strokeRect(12,12,_-24,M-24),m.fillStyle="#2c3322",m.font='900 118px "Arial Narrow","Roboto Condensed",Arial,sans-serif',m.textAlign="center",m.textBaseline="middle",m.fillText("SAFE ZONE",_/2,92),m.font='700 42px "Arial Narrow",Arial,sans-serif',m.fillText("SURVIVORS THIS WAY",_/2,176);for(let S=0;S<60;S++)m.fillStyle=`rgba(90,60,34,${y(.04,.2)})`,m.fillRect(y(_),y(M),y(2,8),y(8,60))})}));p.position.set(0,7.55,-23.66),h.root.add(p);let d=new ht(new Dn(2.4,1.5,14,4),new Fn({side:At,roughness:.9,map:zi(352,256,(m,_,M)=>{m.fillStyle="#ba1f2e",m.fillRect(0,0,_,M),m.fillStyle="#f4f1ea",m.fillRect(96,0,64,M),m.fillRect(0,96,_,64),m.fillStyle="#1c2d5a",m.fillRect(112,0,32,M),m.fillRect(0,112,_,32)})}));d.position.set(4.85,7.4,-61),h.root.add(d);let v=d.geometry.attributes.position,g=v.array.slice();h.wave=m=>{for(let _=0;_<v.count;_++){let M=g[_*3]+1.2;v.setZ(_,Math.sin(M*3.1-m*5.5)*.12*M),v.setY(_,g[_*3+1]-.05*M*M+.03*Math.sin(M*2-m*4))}v.needsUpdate=!0},h.halos=[-1,1].map(m=>{let _=a(h,"#ffe9c0",2,.8);return _.position.set(m*7.4,8.75,-26.1),_})},depot(h){h.put("hall",Array.from({length:8},(p,d)=>[0,Bi-6-12*d]),96,{y:0});for(let p of h.scroll)for(let d of[-1,1]){let v=h.fx(new ht(new Go(3.2,8.4,20,1,!0),h.cm||=r_("#ffe6c0",.1)));p.parts=[...p.parts||[],[s(h,"#ffe6c0",7,7,.16),d*4.5,.02,0],[v,d*4.5,4.3,0]],h.lamp(p.it,d*4,6.5)}let u=[],f=[];for(let p=0;p<8;p++)for(let d of[-1,1])((p+(d>0))%2?u:f).push([d*6,Bi-6-p*11.6-(d>0?4:0),d<0?.12:Math.PI-.12]);h.put("bus_blue",u,92.8,{y:0,big:8}),h.put("bus_green",f,92.8,{y:0,big:8}),h.put("pump",[[-3.75,-16],[3.8,-46]],92,{y:0}),h.put("tyres",[[4,-9,.4],[-4,-31,2],[3.9,-34],[-4.2,-60,1]],92,{y:0}),h.put("drum",[[-3.7,-10],[-3.9,-10.8],[3.8,-23],[3.7,-61]],92,{y:0}),h.put("pallet",[[3.8,-15,.2],[-3.8,-24,1.7],[3.8,-53,.1],[-3.8,-49,1.4]],92,{y:0}),h.put("cone",[[3.3,-28],[-3.3,-38]],92,{y:0}),h.put("litter1",[[-.4,-20,1],[.6,-48,2]],92,{y:0}),h.gate=n.gate.clone(),h.gate.position.set(0,0,-60),h.root.add(h.gate)}},c={};return h=>c[h]||=new i(h)}var di=(...n)=>n.reduce((e,t)=>{let i=new we(t);return e+(i.r*.2126+i.g*.7152+i.b*.0722)/n.length},0),p_={walker:[di("#4a7674","#375c5e"),di("#2f3b48","#232c37"),di("#3a3630","#23211d")],walker2:[di("#b9b4a4","#94907f"),di("#3b3a44","#2b2a33"),di("#4a3426","#2e1f16")],walker3:[di("#8f8d84","#6d6b64"),di("#4a4e57","#363941"),di("#5a5044","#3a332b")],runner:[di("#b04a32","#883423"),di("#3c4d66","#2b384c"),di("#6b5436","#48371f")],runner2:[di("#4f8f8a","#3a6d6a"),di("#2c2f38","#1f2128"),di("#7a5a34","#543c22")]},VE=["#4a7674","#6e3a32","#5a6672","#7d6c3e","#46563c","#85878a","#583a55","#2f3a4c","#94612f","#a69a80","#3f6a86","#7a7a5a"],WE=["#2f3b48","#4f4434","#2d2d31","#5f594a","#3d4c3e","#413650","#54606e"],qE=["#3a3630","#1d1613","#6b5436","#8a8272","#5e2c1a","#a08a5c"],XE=[[1,1,1],[1.1,1,1],[.84,.95,1.12],[1.12,1.04,.78],[1.22,1.18,1.1],[.9,.76,.82],[.8,.88,.74],[1.02,.92,.8]],Jg=n=>!!p_[n],KE=`
uniform vec3 dHead; uniform float dK, dJaw, dGirth, dTime, dPh; uniform vec4 dW[3]; varying vec3 vB;`,jE=`
vB = position; {
  vec3 h = (position-dHead)/dK; float body = smoothstep(.92,1.05,position.y/dK)*(1.-smoothstep(1.22,1.44,position.y/dK))*(1.-smoothstep(.19,.25,abs(position.x)/dK)); transformed += objectNormal*dGirth*body*(.55+.45*objectNormal.z);
  float j = smoothstep(.030,-.004,h.y)*smoothstep(-.150,-.050,h.y)*smoothstep(.000,.065,h.z)*(1.-smoothstep(.07,.11,abs(h.x))); transformed += vec3(0.,-.016,-.002)*dK*dJaw*j;
  for (int i=0;i<3;i++) if (dW[i].w > 0.){ float d = length(position-dW[i].xyz)/dW[i].w; transformed -= objectNormal*dW[i].w*.42*(1.-smoothstep(.15,.95,d)); } }`,YE=`
uniform vec3 dTop, dLegs, dHair, dSkin; uniform vec3 dL0; uniform float dDye, dWet, dTime, dPh; uniform vec4 dW[3]; varying vec3 vB; float dSk = 0., dWo = 0.;
float dh(vec3 p){ p = fract(p*.3183+.1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float dn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f); return mix(mix(mix(dh(i),dh(i+vec3(1,0,0)),f.x),mix(dh(i+vec3(0,1,0)),dh(i+vec3(1,1,0)),f.x),f.y),mix(mix(dh(i+vec3(0,0,1)),dh(i+vec3(1,0,1)),f.x),mix(dh(i+vec3(0,1,1)),dh(i+vec3(1,1,1)),f.x),f.y),f.z); }`,JE=`
{ vec4 q = texture2D(roughnessMap, vRoughnessMapUv); float l = dot(diffuseColor.rgb, vec3(.2126,.7152,.0722));
#ifdef DYED
  float top = smoothstep(.70,.94,q.r)*dDye, leg = smoothstep(.45,.85,q.b)*dDye; dSk = 1.-smoothstep(.08,.18,q.r); float hr = smoothstep(.17,.24,q.r)*(1.-smoothstep(.31,.38,q.r))*dDye;
  diffuseColor.rgb = mix(diffuseColor.rgb, dTop*min(l/dL0.x,2.2)*1.35, top); diffuseColor.rgb = mix(diffuseColor.rgb, dLegs*min(l/dL0.y,2.2)*1.3, leg); diffuseColor.rgb = mix(diffuseColor.rgb, dHair*min(l/dL0.z,2.4), hr); diffuseColor.rgb *= mix(vec3(1.), dSkin, dSk*dDye);
#else
  vec3 c = diffuseColor.rgb; dSk = smoothstep(-.02,.05,c.g-c.b*.9)*smoothstep(.10,.22,l)*(1.-smoothstep(.03,.12,c.r-c.g));
#endif
  for (int i=0;i<3;i++) if (dW[i].w > 0.){ vec3 e = vB-dW[i].xyz; float d = length(e)/dW[i].w; if (d < 2.6){ float n = dn(vB*62.)*.62+dn(vB*140.)*.38; float hole = 1.-smoothstep(.52,.70,d+(n-.5)*.75), edge = 1.-smoothstep(.80,1.18,d+(n-.5)*.8);
    float run = (1.-smoothstep(.16,.55,abs(e.x)/dW[i].w+(dn(vec3(vB.x*95.,1.,3.))-.5)*.7))*smoothstep(0.,-.4,e.y/dW[i].w)*(1.-smoothstep(1.2,2.5,-e.y/dW[i].w+(n-.5)))*step(0.,e.z+dW[i].w);
    vec3 meat = mix(vec3(.055,.004,.006), vec3(.36,.035,.028), smoothstep(.30,.75,n)); meat = mix(meat, vec3(.50,.36,.20), smoothstep(.72,.80,n)*step(d,.42)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.10,.008,.010), max(edge*.92, run*.85)); diffuseColor.rgb = mix(diffuseColor.rgb, meat*(.45+.75*d), hole); dWo = max(dWo, max(hole, max(edge,run)*.8)); } } }`;function m_(n,e,t){let i=n.clone(),s=Jg(e),r={dHead:{value:t.clone()},dK:{value:1},dJaw:{value:0},dGirth:{value:0},dTime:{value:0},dPh:{value:0},dW:{value:[0,1,2].map(()=>new dt)},dTop:{value:new we},dLegs:{value:new we},dHair:{value:new we},dSkin:{value:new N(1,1,1)},dL0:{value:new N(...p_[e]||[1,1,1])},dDye:{value:0},dWet:{value:1}};return r.dK.value=t.y/1.525,i.userData={},s&&(i.defines={...i.defines,DYED:1},i.metalness=0),i.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.vertexShader=a.vertexShader.replace("#include <common>","#include <common>"+KE).replace("#include <begin_vertex>","#include <begin_vertex>"+jE),a.fragmentShader=a.fragmentShader.replace("#include <common>","#include <common>"+YE).replace("#include <map_fragment>","#include <map_fragment>"+JE).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, .34, dSk*dWet*.50); roughnessFactor = mix(roughnessFactor, .16, dWo);`).replace("#include <opaque_fragment>",`float dRim = pow(1.-clamp(dot(normal, normalize(vViewPosition)),0.,1.), 3.); outgoingLight += diffuseColor.rgb*dRim*(.35+.40*dSk)*vec3(.62,.80,1.)*.55;
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"dead"+(s?1:0),{m:i,u:r}}var ud=(n,e)=>n[Math.floor(e()*n.length)],g_=n=>()=>(n=(n*16807+11)%2147483647)/2147483647;function b_(n,e,t){n.dDye.value=t?1:0,n.dTop.value.set(ud(VE,e)),n.dLegs.value.set(ud(WE,e)),n.dHair.value.set(ud(qE,e)),n.dSkin.value.fromArray(ud(XE,e)),n.dGirth.value=t?e()*e()*.05-.01:0,n.dPh.value=e()*6.28,n.dJaw.value=0;for(let i of n.dW.value)i.set(0,0,0,0)}var ZE={},$E=(n,e,t)=>ZE[e]||=(()=>{let i=n.attributes.position,s=n.attributes.normal,r=[];for(let a=0;a<i.count;a+=3){let o=i.getY(a)/t,l=Math.abs(i.getX(a))/t;s.getZ(a)>.3&&o>.72&&o<1.68&&l<(o>1.5?.07:.3)&&i.getZ(a)>-.02&&r.push([i.getX(a),i.getY(a),i.getZ(a)])}return r})();function Zg(n,e=0,t=1,i=Math.random){let s=n.u,r=s.dW.value,a=s.dK.value,o=$E(n.mesh.geometry,n.model,a);if(!o.length)return;let l=r.filter(u=>u.w>0),c=r.find(u=>u.w===0)||r[Math.floor(i()*3)],h=null;for(let u=0;u<24&&(h=o[Math.floor(i()*o.length)],!(!(h[1]/a>1.5?i()<.55:h[1]/a<.9&&i()<.5)&&!(e&&h[0]*e<0&&i()<.8)&&!l.some(f=>Math.hypot(f.x-h[0],f.y-h[1])<.13*a)));u++);return c.set(...h,(h[1]/a>1.5?.038:.066)*a*t*(.85+i()*.4)),c}var fd={value:1};function x_(n){n.userData.alive||(n.userData.alive=!0,n.onBeforeCompile=e=>{e.uniforms.aLift=fd,e.fragmentShader=`uniform float aLift;
`+e.fragmentShader.replace("#include <opaque_fragment>",`float aRim = pow(1.-clamp(dot(normal, normalize(vViewPosition)),0.,1.), 3.2); float aSk = smoothstep(.02,.12,diffuseColor.r-diffuseColor.b)*smoothstep(-.02,.05,diffuseColor.g-diffuseColor.b)*(1.-smoothstep(.55,.75,diffuseColor.r-diffuseColor.b)); outgoingLight += diffuseColor.rgb*aRim*vec3(.70,.84,1.)*.42+diffuseColor.rgb*vec3(.155,.085,.062)*aSk*aLift;
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"alive",n.needsUpdate=!0)}async function v_(n){let e=await(await fetch(n)).arrayBuffer(),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s={},r=4+t;for(let[a,o,l]of i.clips){let c=i.bones.length,h=new Int16Array(e.slice(r,r+=l*c*8)),u=new Int16Array(e.slice(r,r+=l*6)),f=Float32Array.from({length:l},(g,m)=>o*m/(l-1)),p=i.bones.map((g,m)=>{let _=new Float32Array(l*4);for(let M=0;M<l;M++)for(let S=0;S<4;S++)_[M*4+S]=h[(M*c+m)*4+S]/32767;return new xs(g+".quaternion",f,_)});p.push(new Ds("hips.position",f,Float32Array.from(u,g=>g/16384)));let[d,v]=a.split("|");(s[d]||=[]).push(new vs(v,o,p))}return s}var __=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var _=new Uint8Array(m.length),M=0;M<m.length;++M){var S=m.charCodeAt(M);_[M]=S>96?S-97:S>64?S-39:S+4}for(var R=0,M=0;M<m.length;++M)_[R++]=_[M]<60?i[_[M]]:(_[M]-60)*64+_[++M];return _.buffer.slice(0,R)}function l(m,_,M,S,R,w,x){var E=m.exports.sbrk,P=S+3&-4,L=E(P*R),O=E(w.length),k=new Uint8Array(m.exports.memory.buffer);k.set(w,O);var F=_(L,S,R,O,w.length);if(F==0&&x&&x(L,P,R),M.set(k.subarray(L,L+S*R)),E(L-E(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function p(m){var _={object:new Worker(m),pending:0,requests:{}};return _.object.onmessage=function(M){var S=M.data;_.pending-=S.count,_.requests[S.id][S.action](S.value),delete _.requests[S.id]},_}function d(m){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),M=new Blob([_],{type:"text/javascript"}),S=URL.createObjectURL(M),R=u.length;R<m;++R)u[R]=p(S);for(var R=m;R<u.length;++R)u[R].object.postMessage({});u.length=m,URL.revokeObjectURL(S)}function v(m,_,M,S,R){for(var w=u[0],x=1;x<u.length;++x)u[x].pending<w.pending&&(w=u[x]);return new Promise(function(E,P){var L=new Uint8Array(M),O=++f;w.pending+=m,w.requests[O]={resolve:E,reject:P},w.object.postMessage({id:O,count:m,size:_,source:L,mode:S,filter:R},[L.buffer])})}function g(m){var _=m.data;self.ready.then(function(M){if(!_.id)return self.close();try{var S=new Uint8Array(_.count*_.size);l(M,M.exports[_.mode],S,_.count,_.size,_.source,M.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:S},[S.buffer])}catch(R){self.postMessage({id:_.id,count:_.count,action:"reject",value:R})}})}return{ready:a,supported:!0,useWorkers:function(m){d(m)},decodeVertexBuffer:function(m,_,M,S,R){l(r,r.exports.meshopt_decodeVertexBuffer,m,_,M,S,r.exports[c[R]])},decodeIndexBuffer:function(m,_,M,S){l(r,r.exports.meshopt_decodeIndexBuffer,m,_,M,S)},decodeIndexSequence:function(m,_,M,S){l(r,r.exports.meshopt_decodeIndexSequence,m,_,M,S)},decodeGltfBuffer:function(m,_,M,S,R,w){l(r,r.exports[h[R]],m,_,M,S,r.exports[c[w]])},decodeGltfBufferAsync:function(m,_,M,S,R){return u.length>0?v(m,_,M,h[S],c[R]):a.then(function(){var w=new Uint8Array(m*_);return l(r,r.exports[h[S]],w,m,_,M,r.exports[c[R]]),w})}}})();var ie=n=>document.getElementById(n),ut=(n,e,t)=>Math.min(t,Math.max(e,n)),ke=(n,e,t,i)=>e+(n-e)*Math.exp(-t*i),Je=(n,e,t)=>n+(e-n)*t,vn=n=>(n=ut(n,0,1),n*n*(3-2*n)),QE=1.25,Bt=n=>(n-2)*QE,Hi=Hn,_n=matchMedia("(pointer: coarse)").matches,Lr=.1,H_=ie("view"),yn=new If({canvas:H_,antialias:!0,powerPreference:"high-performance"});yn.toneMapping=pc;yn.shadowMap.enabled=!0;yn.shadowMap.type=La;var r0=Jv(yn),Re=new zr,Ft=new wn(50,1,.3,190);Re.fog=new jl("#141d2a",12,58);Re.background=new we("#141d2a");var Ed=new lc("#fff","#222",1),Ni=new Xr("#fff",2);Ni.target.position.set(0,0,-4);Ni.castShadow=!0;Ni.shadow.mapSize.set(_n?1024:2048,_n?1024:2048);Object.assign(Ni.shadow.camera,{left:-8,right:8,top:13,bottom:-12,near:1,far:34});Ni.shadow.bias=-.0012;Ni.shadow.normalBias=.03;var Rd=new Xr("#fff",1),St=new qr("#ffcf86",0,14,1.6),Es=new Ca("#ffe9c4",0,34,.42,.6,1.3),A0=[0,1].map(()=>{let n=new qr("#ffb866",16,12,1.7);return Re.add(n),n});Es.position.set(0,1.7,0);Re.add(Ed,Ni,Ni.target,Rd,St,Es,Es.target);var V_=zi(256,256,(n,e)=>{for(let t=0;t<46;t++){let i=y(6.3),s=y(70),r=y(22,54),a=e/2+Math.cos(i)*s,o=e/2+Math.sin(i)*s,l=n.createRadialGradient(a,o,0,a,o,r);l.addColorStop(0,"rgba(255,255,255,.12)"),l.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=l,n.fillRect(0,0,e,e)}}),e2=zi(1024,512,n=>{n.fillStyle="#fff";let e=(s,r,a,o=y(.75,1.2),l=y(3))=>{n.beginPath(),n.ellipse(s,r,Math.max(.4,a),Math.max(.4,a*o),l,0,7),n.fill()},t=(s,r)=>{n.save(),n.beginPath(),n.rect(s%4*256+2,(s>>2)*256+2,252,252),n.clip(),n.translate(s%4*256+128,(s>>2)*256+128),r(),n.restore()},i=(s,r,a,o)=>{for(let l=0;l<s;l++){let c=y(6.3),h=y(34);e(Math.cos(c)*h,Math.sin(c)*h,y(12,34))}for(let l=0;l<r;l++){let c=y(6.3),h=y(45,a);e(Math.cos(c)*h,Math.sin(c)*h,y(1.5,o)*(1.25-h/150))}};t(0,()=>i(13,46,118,8)),t(1,()=>{i(9,20,110,6);for(let s=0;s<11;s++){let r=s*.571+y(.3),a=y(58,112);n.lineWidth=y(3,8),n.strokeStyle="#fff",n.lineCap="round",n.beginPath(),n.moveTo(Math.cos(r)*22,Math.sin(r)*22),n.lineTo(Math.cos(r)*a,Math.sin(r)*a),n.stroke(),e(Math.cos(r)*a,Math.sin(r)*a,y(4,9))}}),t(2,()=>{for(let s=0;s<4;s++){let r=y(-62,62),a=y(-62,62);for(let o=0;o<5;o++)e(r+y(-15,15),a+y(-15,15),y(8,22))}for(let s=0;s<34;s++)e(y(-112,112),y(-112,112),y(1.5,6))}),t(3,()=>{for(let s=0;s<6;s++)e(y(-12,12),104+y(-10,8),y(8,16));for(let s=0;s<120;s++){let r=Math.random()**.8*216,a=y(-.42,.42),o=y(1.4,8.5)*(1.1-r/300);e(Math.sin(a)*r,104-Math.cos(a)*r,o*y(1.2,2.6),y(.3,.6),a-Math.PI/2)}}),t(4,()=>{let s=0;for(let r=112;r>-112;r-=5)s+=y(-2.2,2.2),e(s,r,Math.max(1.6,15*((r+118)/230)**.8*y(.6,1.2))),Math.random()<.5&&e(s+y(-26,26),r+y(-8,8),y(1.2,4.5))}),t(5,()=>{for(let s=0;s<30;s++){let r=s*.21,a=52+13*Math.sin(r*3+1)+8*Math.sin(r*7);e(Math.cos(r)*a,Math.sin(r)*a*.86,y(24,38))}e(0,0,62,.9)}),t(6,()=>{for(let s=0;s<230;s++){let r=y(6.3),a=Math.random()**.7*120;e(Math.cos(r)*a,Math.sin(r)*a,y(.8,3.6))}}),t(7,()=>{for(let s=0;s<7;s++){let r=-34+s*11+y(-4,4),a=y(70,112),o=y(-112,-40);n.strokeStyle=`rgba(255,255,255,${y(.45,1)})`,n.lineWidth=y(4,13),n.lineCap="round",n.beginPath(),n.moveTo(r,a);for(let l=a;l>o;l-=16)r+=y(-4,4),n.lineTo(r,l);n.stroke()}for(let s=0;s<7;s++)e(y(-34,34),88+y(-18,18),y(12,24))})},!1),tr=new ht(new Dn(170,124),new tn({fog:!1,depthWrite:!1}));tr.position.set(0,30,-112);tr.renderOrder=-10;Re.add(tr);var er=new ht(tr.geometry,new tn({fog:!1,depthWrite:!1,color:"#5a6473"}));er.position.set(0,30,96);er.rotation.y=Math.PI;er.renderOrder=-10;Re.add(er);{let n=new zr;n.background=new we("#0c1220");let e=(t,i,s,r,a,o,l)=>{let c=new ht(new Dn(o,l),new tn({color:new we(t).multiplyScalar(i),side:At}));c.position.set(s,r,a),c.lookAt(0,0,0),n.add(c)};e("#a8c4f0",7,-4,14,6,9,5),e("#ffb060",9,-9,4,-6,2,3),e("#ffb060",9,9,3,-9,2,3),e("#ff5a4a",5,8,5,-3,2.5,1.4),e("#6fe0c8",4,-8,6,-12,2.5,1.4),e("#34445e",2.2,0,3,-16,26,9),e("#ffc98a",2,0,5,16,14,3),e("#1a1512",1,0,-8,0,40,40),Re.environment=new Jo(yn).fromScene(n,.03).texture}var Qc=["hero","walker","runner","brute","crawler","inspector","guard","bride","boss"],xn={},ja={},Li={},a0={walker:.6,runner:3.3,brute:.7,crawler:1,inspector:.78,guard:.72,bride:.52,boss:1},y_=null,W_=!1;function q_(){return y_||=(async()=>{let n=new Oa,[e,t,i]=await Promise.all([n.loadAsync("assets/base.glb"),n.loadAsync("assets/soldier.glb"),new Wr().loadAsync("assets/soldier_1.webp")]);xn.base=e,xn.soldier=t;for(let o of[...e.scene.children])ja[o.name]=o;let s=Math.min(8,yn.capabilities.getMaxAnisotropy());e.scene.traverse(o=>{if(!o.isMesh)return;o.receiveShadow=!0;let l=o.material;for(let c of["map","normalMap","roughnessMap"])l[c]&&(l[c].anisotropy=s);["canvas","army","grass"].includes(l.name)&&(l.side=At)});for(let o of Object.keys(ja))o.startsWith("b_")&&ja[o].traverse(l=>{l.isMesh&&["canvas","army"].includes(l.material.name)&&(l.material.side=At)});i.flipY=!1,i.colorSpace=It,i.anisotropy=s;let r;t.scene.traverse(o=>{o.isMesh&&(r=o.material,r.color.setScalar(.86),o.castShadow=o.receiveShadow=!0)}),r.envMapIntensity=1.15;let a=r.clone();a.map=i,Li.soldier=[r,a],W_=!0})().catch(n=>{y_=null,console.warn(n)})}var t2=["oldman","raincoat","nurse"],n2=(new URLSearchParams(location.search).get("crew")||"").split(",").filter(n=>Qr.includes(n)).slice(0,3);bg(["mini","rifle","hagle","flare","kaffe","spray","kniv","stopp"].find(n=>n===new URLSearchParams(location.search).get("boost"))||null);var X_=n=>{let e=n2.filter(t=>n.includes(t));return[...e,...hg(n.filter(t=>!e.includes(t)))].slice(0,3)},K_=async n=>{let e=new Oa;[xn[n],E0[n]]=await Promise.all([e.loadAsync(`assets/${n}.glb`),t2.includes(n)?e.loadAsync(`assets/stab_${n}.glb`).then(t=>t.animations):[]])},j_=n=>xn[n].scene.traverse(e=>{e.isMesh&&(n==="hero"||!Qc.includes(n))&&x_(e.material),e.isMesh&&e.material.color.setScalar(n==="boss"?1.15:Qc.includes(n)&&n!=="hero"?1.02:.86)});async function Y_(){for(let n of Object.values(R0).flat())if(!xn[n])try{let e=await new Oa().loadAsync(`assets/${n}.glb`);e.scene.traverse(i=>{if(!i.isMesh)return;let s=i.material;i.frustumCulled=!1,i.castShadow=i.receiveShadow=!0,s.envMapIntensity=1.7,s.color.setScalar(1.02),s.emissiveIntensity=2.6;for(let r of["map","normalMap","roughnessMap","emissiveMap"])s[r]&&(s[r].anisotropy=Math.min(8,yn.capabilities.getMaxAnisotropy()),yn.initTexture(s[r]))}),xn[n]=e;let t=new Sl(n,n.replace(/\d$/,""));si(t)}catch(e){console.warn(e)}}async function M_(){Y_(),v_("assets/idles.bin").then(n=>{o0=n,ee.learn(n.hero);for(let e in He)He[e].learn(n[e])}).catch(n=>console.warn(n));for(let n of Qr)if(!xn[n])try{await K_(n),xn[n].scene.traverse(e=>{if(e.isMesh){e.frustumCulled=!1,e.castShadow=e.receiveShadow=!0,e.material.envMapIntensity=1.15;for(let t of["map","normalMap","roughnessMap"])e.material[t]&&(e.material[t].anisotropy=Math.min(8,yn.capabilities.getMaxAnisotropy()))}}),j_(n),Q_(n)}catch(e){delete xn[n],console.warn(e)}}var Hd=()=>{let n=X_(Qr.filter(e=>He[e]));n.length===3&&Gf(n)};async function i2(){let n=new Oa().setMeshoptDecoder(__),e=new Wr,t={walker:3,runner:3,brute:1,crawler:1},i=0,s=Qc.length+2+8+3,r=X_(Qr);Gf(r);let a=()=>{ie("bar").style.width=100*++i/s+"%"};await Promise.all([...["world","extra",...Qc].map(async h=>{xn[h]=await n.loadAsync(`assets/${h}.glb`),a()}),...Object.entries(t).flatMap(([h,u])=>Array.from({length:u},async(f,p)=>{let d=await e.loadAsync(`assets/${h}_${p+1}.webp`);d.flipY=!1,d.colorSpace=It,(Li[h]||=[])[p]=d,a()})),...r.map(async h=>{await K_(h),a()}),n.loadAsync("assets/hero_moves.glb").then(h=>{E0.hero=h.animations})]);for(let h of Qr)new Image().src=`assets/card_${h}.webp`;for(let h of[...xn.world.scene.children,...xn.extra.scene.children])ja[h.name]=h;let o={tags:f_(),crossing:u_(),under:h_()};xn.world.scene.traverse(h=>{h.isMesh&&o[h.material.name]&&(h.material=o[h.material.name])});let l=Math.min(8,yn.capabilities.getMaxAnisotropy()),c=new Set;for(let h in xn)xn[h].scene.traverse(u=>{if(!u.isMesh)return;let f=u.material;if(u.frustumCulled=!1,u.castShadow=h!=="world",u.receiveShadow=!0,c.has(f))return;c.add(f);for(let d of["map","normalMap","roughnessMap","emissiveMap"])f[d]&&(f[d].anisotropy=l);h!=="world"&&(f.envMapIntensity=a0[h]?1.7:1.15,a0[h]&&f.color.setScalar(h==="boss"?1.9:1.35),f.emissiveMap&&(f.emissiveIntensity=h==="hero"?.8:h==="boss"?3.2:2.6));let p={windows:.85,signs:2.1}[f.name];p&&(f.emissiveIntensity=p),f.name==="asphalt"&&(f.normalScale.set(.8,.8),f.color.set("#c8d2de"),Vg(f,1)),f.name==="paving"&&(f.color.set("#b9c2cc"),Vg(f,.62)),f.name==="glassd"&&(f.envMapIntensity=1.6),(f.name==="leaf"||f.name==="roof")&&(f.side=At)});for(let h of[...Qc,...r])j_(h);for(let h in Li){let u;xn[h].scene.traverse(f=>{f.isMesh&&(u=f.material)}),Li[h]=Li[h].map(f=>{let p=u.clone();return p.map=f,f.anisotropy=l,p}),Li[h].unshift(u)}}var In=(n,e=!0)=>{let t=ja[n].clone();return t.position.set(0,0,0),t.traverse(i=>{i.isMesh&&(i.castShadow=e,i.frustumCulled=!1)}),t},zt=null,J_,mi=jg.city;var Wi=new Be,nr=new it,$a=new N(0,1,0),Ut=new N,Pi=new N;function Qa(n){let e=J_(n);zt&&zt!==e&&(zt.root.visible=!1),zt=e,e.root.visible=!0,mi=jg[n];let t=mi;r0?.place(n),$n.wet.value={city:1,bridge:1,tunnel:.5}[n]||0,$n.rain.value=n==="tunnel"?0:1,Re.fog.color.set(t.fog),Re.background.set(t.fog),Re.fog.near=t.near,Re.fog.far=t.far,Ed.color.set(t.hemi[0]),Ed.groundColor.set(t.hemi[1]),Ni.color.set(t.moon[0]),Ni.position.set(...t.moon[2]),Rd.color.set(t.back[0]),Rd.position.set(...t.back[2]),Re.environmentIntensity=t.env,yn.toneMappingExposure=t.exp,tr.material.map=er.material.map=e.sky,tr.material.needsUpdate=er.material.needsUpdate=!0,er.scale.set(n==="base"?3.4:1,n==="base"?1.25:1,1),er.material.color.set(n==="base"?"#b4aab2":"#5a6473"),tr.visible=n!=="tunnel",er.visible=n!=="tunnel",tr.position.y=n==="bridge"?24:30,A0.forEach(i=>i.color.set(t.lamp[0])),d0.uniforms.o.value=t.rain,p0.uniforms.o.value=t.rain?.75:0,p0.uniforms.k.value=n==="city"?1:0,M2.visible=t.rain>0,d0.uniforms.w.value=t.wind,cy.uniforms.o.value=t.leaves?1:0,hy.forEach(i=>{i.material.color.set(t.fog).lerp(new we("#c8d4e4"),.42),i.material.opacity=n==="tunnel"?.1:n==="depot"?.08:.19}),Ys=0,Pg(t.rain?.3:0,t.wind*.6)}var Ys=0,Al=!1;function Z_(n){$n.scroll.value+=n,$n.time.value=Rt.value,$n.wet.value&&Zv(zt.glows),zt.move(n,Te.o.visible&&Te.o.position.x<-1&&!(zt.name==="depot"&&!Te.wreck)?Te.o.position.z:null,Al);let e=zt.lamps.slice().sort((t,i)=>Math.abs(t.it.z+t.dz+4)-Math.abs(i.it.z+i.dz+4));A0.forEach((t,i)=>{let s=e[i];if(!s)return t.intensity=0;let r=s.it.z+s.dz;t.position.set(s.x,s.y,r),t.intensity=mi.lamp[1]*ut(1.5-Math.abs(r+4)/14,0,1)*(zt.name==="tunnel"?.82+.18*Math.sin(Rt.value*31+i*2)*Math.sin(Rt.value*7):1)})}function S_(){let n=new qt,e=In("bus"),t=document.createElement("canvas");t.width=384,t.height=72;let i=new Vr(t);i.flipY=!1,i.colorSpace=It;let s=new tn({map:i,side:At}),r=new tn({color:"#ff9a2a"});e.traverse(h=>{h.isMesh&&h.material.name==="blind"&&(h.material=s),h.isMesh&&h.material.name==="blinkl"&&(h.material=r)}),n.add(e);let a=[-.86,.86].map(h=>{let u=new pn(js(Ei,"#ffe9c0",.9));return u.scale.set(1.5,1.5,1),u.position.set(h,.72,4.95),n.add(u),u}),o=new ht(Ks,ul(hd,"#ffe6b8",.5));o.scale.set(4.6,1,15),o.position.set(0,.05,12),o.renderOrder=3,n.add(o);let l=[-1.04,1.04].map(h=>{let u=new pn(js(Ei,"#ff3a24",.7));return u.scale.set(.9,.9,1),u.position.set(h,1,-4.85),n.add(u),u});Re.add(n),n.visible=!1;let c="";return{o:n,blind(h){if(h===c)return;c=h;let u=t.getContext("2d"),f=96,p=4;u.fillStyle="#0a0806",u.fillRect(0,0,384,72);let d=Math.round((f-Ga(h))/2);u.fillStyle="rgba(255,180,60,.09)";for(let v=0;v<18;v++)for(let g=0;g<f;g++)u.fillRect(g*p,v*p,3,3);Ai((v,g,m)=>{u.fillStyle="#ffc04a",u.fillRect(v*p,g*p,3.4,3.4)},h,d,5),i.needsUpdate=!0},lights(h,u){a.forEach(f=>f.visible=h),o.visible=h,r.color.set(u&&Math.sin(Rt.value*8)>0?"#ffb040":"#5a3410")}}}var Te,jt,sr,Sl=class{constructor(e,t=e){this.name=t,this.model=e,this.o=Ff(xn[e].scene),this.b={},this.o.traverse(i=>{i.isMesh&&(i.frustumCulled=!1,i.castShadow=!0,this.mesh=i),i.isBone&&(this.b[i.name]=i)}),this.mx=new fc(this.o),this.c={};for(let i of[...xn[e].animations,...E0[e]||[]])this.c[i.name]=this.mx.clipAction(i);this.ex={},Re.add(this.o),s2.has(t)&&(this.base=this.mesh.material,this.suits=new Map,eo(this,0,1))}go(e,{fade:t=.12,once:i=!1,rate:s=1,from:r=0}={}){let a=this.c[e];if(a)return this.cur===a&&!i?(a.timeScale=s,a):(a.reset(),a.time=r,a.timeScale=s,a.setLoop(i?Mf:Sf),a.clampWhenFinished=i,this.cur&&this.cur!==a&&a.crossFadeFrom(this.cur,t,!1),a.play(),this.cur=a,a)}reset(){this.mx.stopAllAction(),this.cur=null,this.o.visible=!0,this.o.scale.setScalar(1),this.o.rotation.set(0,0,0);for(let e in this.b)this.b[e].scale.setScalar(1);for(let e in this.ex)this.ex[e].visible=!1;for(let e of["shootT","grab","held","jet","push","stun","v","spray","clip","warnT","fell","rag","kick","lean","near","bent","sv","yaw","lost","hits","calm","fid","bored","fear","seenZ"])delete this[e]}straight(){if(this.bent){this.bent=!1;for(let[e,t]of this.pose)e.quaternion.copy(t)}}bend(){this.pose||=["hips","spine","chest","head"].map(e=>[this.b[e],new it]);for(let[e,t]of this.pose)t.copy(e.quaternion);this.bent=!0}learn(e){for(let t of e)this.c[t.name]||(this.c[t.name]=this.mx.clipAction(t))}ease(e,t="rest"){if(!this.c[t])return this.go("idle",{fade:.3});if(this.calm===void 0&&(this.calm=0,this.bored??=y(.2,1.8),this.face??=y(-.3,.55)),this.fid>0){if((this.fid-=e)>0)return;this.bored=y(.9,3.2)}if(t==="rest"&&(this.bored-=e)<=0){let i=this.last==="habit"?"look":this.last==="look"||Math.random()<.7?"habit":"look",s=this.c[i];return this.last=i,this.fid=s.getClip().duration-.25,this.go(i,{once:!0,fade:.3,rate:1})}this.go(t,{fade:.45,rate:.92+.16*(this.face+.3),from:this.cur===this.c[t]?void 0:y(3)})}fright(e,t,i){this.tops||={};let s=this.fear;if(t&&this.seenZ!==t.id){this.seenZ=t.id;let a=Math.abs(t.x-this.o.position.x),o=a<1.3?.95:a<2.4?.6:.3;if(!s&&Math.random()<o){let l=["scared","ward","gasp","point"].filter(h=>this.c[h]&&h!==this.lastFear&&!i.some(u=>u!==this&&u.fear?.n===h)),c=l[Math.random()*l.length|0];if(c&&(s=this.fear={n:c,wait:y(.02,.34)+a*.17+(Math.random()<.25?.3:0),left:y(.7,1.7),k:0,up:y(6,13)}),c)for(let h=0;h<3;h++)i.some(u=>u!==this&&u.fear&&Math.abs((u.fear.on?-(u.fear.age||0):u.fear.wait)-s.wait)<.16)&&(s.wait+=.17)}}if(!s||(s.wait-=e)>0)return;s.age=(s.age||0)+e;let r=this.tops[s.n]||=this.mx.clipAction(new vs("top_"+s.n,this.c[s.n].getClip().duration,this.c[s.n].getClip().tracks.filter(a=>/^(spine|chest|neck|head|uarm|farm|hand)/.test(a.name))));s.on||(s.on=!0,this.lastFear=s.n,r.reset(),r.time=y(r.getClip().duration),r.timeScale=y(.8,1.25),r.play()),s.left-=e,s.k=ke(s.k,s.left>0?1:0,s.left>0?s.up:4.5,e),r.setEffectiveWeight(Math.max(1e-4,24*s.k*s.k)),s.left<=0&&s.k<.04&&(r.stop(),this.fear=null)}brave(){this.fear&&(this.tops?.[this.fear.n]?.stop(),this.fear=null)}busy_(){this.calm!==void 0&&(this.calm=void 0,this.fid>0&&(this.bored=y(.3,1.2)),this.fid=0)}wear(e,t){return this.ex[e]?(this.ex[e].visible=!0,this.ex[e]):this.ex[e]=t(this)}},E0={},s2=new Set(["walker","runner","brute","crawler","inspector","guard","bride","boss"]),R0={walker:["walker2","walker3"],runner:["runner2"]};function eo(n,e=0,t=Math.random()*2e9+1|0,i=!1){let s=e&&Li[n.model]?.[e]||n.base,r=n.suits.get(s);if(!r){let o=n.mesh.skeleton,l=o.bones.findIndex(c=>c.name==="head");n.suits.set(s,r=m_(s,n.model,new N().setFromMatrixPosition(o.boneInverses[l].clone().invert())))}n.mesh.material=r.m,n.u=r.u;let a=g_(t);a(),a(),b_(n.u,a,Jg(n.model)&&!i),r.m.emissiveIntensity=s.emissiveIntensity*(.75+a()*.8),!i&&a()<.4&&Zg(n,0,1.05,a)}function pl(n,e,t=0,i=1.12){if(!n.u||(Zg(n,t,i),n.name!=="brute"||!e||e.hp!==1||n.lost))return;let s=n.lost=t>0||!t&&Math.random()<.5?"L":"R",r=n.mesh.skeleton,a=n.b["farm"+s],o=n.u.dW.value[2];a.updateWorldMatrix(!0,!1),a.getWorldPosition(Ut);let{x:l,y:c,z:h}=Ut;a.scale.setScalar(.001),Ut.setFromMatrixPosition(r.boneInverses[r.bones.indexOf(a)].clone().invert()),o.set(Ut.x,Ut.y,Ut.z,.15),Qn("g_arm",l,c,h,(s==="L"?1:-1)*y(1.5,3),y(3,5),y(-2,1)),Wn(l,c,h,_n?8:14,3,[0,.6,.2],1.1),Y("gore0",{vol:.7,rate:1.15})}var $_={},to=(n,e=n)=>{let t=($_[e]||=[]).pop()||new Sl(e,n);return t.reset(),t},si=n=>{n.o.visible=!1,n.mx.stopAllAction(),($_[n.model]||=[]).push(n)},r2={groom:"walker",gasser:"walker",courier:"runner"},a2={walker:[.95,1.07],runner:[.95,1.04],brute:[.96,1.05],crawler:[.96,1.04],guard:[1,1.04],inspector:[1,1.05],bride:[1,1],boss:[1.12,1.12]},ee,xl,eh,th,nh,Zs,je=null,He={},o2=[[-1.05,2.75],[.05,3.3],[1.1,2.6]],xt=new Map,bn=new Map,ni=new Map,Ii=[],bl=(n,e=1.35,t=.06,i=0)=>s=>{let r=new qt;return r.add(In(n)),r.position.set(0,t,0),r.rotation.y=i,r.scale.setScalar(e),s.b.handR.add(r),r};function C0(n){if(n.name==="bouncer"&&n.wear("bat",bl("bat",1.05,.075)),n.name==="cop"&&n.wear("pistol",bl("pistol",1.5,.05,Math.PI)),n.name==="hunter"&&n.wear("sling",e=>{let t=new qt,i=In("rifle");return t.add(i),i.rotation.y=Math.PI/2,t.rotation.z=-.62,t.position.set(-.13,-.1,-.2),t.scale.setScalar(1.45),e.b.chest.add(t),t}),n.name==="ronin"){let e=(...t)=>i=>{let s=new qt;for(let o of t)s.add(In(o));i.b.hips.add(s),i.o.updateMatrixWorld(!0);let r=i.b.hips.getWorldQuaternion(new it).invert(),a=i.o.getWorldQuaternion(new it);return s.quaternion.copy(r).multiply(a).multiply(new it().setFromUnitVectors($a,Pi.set(.1,-.46,-1).normalize())),Ut.set(.185,.1,.13).applyQuaternion(a),s.position.copy(Ut.applyQuaternion(r)),s.scale.setScalar(1.12),s};n.wear("saya",e("saya")),n.wear("hilt",e("katana_in"))}n.name==="tourist"&&n.wear("camera",bl("camera",1.25,.07)),n.name==="prepper"&&(n.wear("bottle",bl("molotov",1.55,.06)),n.ex.bottle.visible=!1)}var o0=null;function Q_(n){let e=He[n]=new Sl(n);return o0&&e.learn(o0[n]),e.state="gone",e.o.visible=!1,C0(e),e}function Vd(){for(let n in He)ot.includes(n)||(He[n].state="gone",He[n].o.visible=!1,He[n].mx.stopAllAction());ot.forEach((n,e)=>{[He[n].slot,He[n].z0]=o2[e]})}ug(()=>zf(Qr.filter(n=>He[n]),ot));var ey=()=>{let n=new qt,e=In("mini_b");return n.add(In("mini"),e),n.b=e,n};function l2(){ee=new Sl("hero");let n=(e,t)=>{let i=new qt;return i.add(In(e)),i.position.set(0,.075,0),i.rotation.y=t,i.scale.setScalar(1.12),ee.b.handR.add(i),i};xl=n("bat",0),eh=n("shotgun",Math.PI),th=n("rifle",Math.PI),nh=n("flaregun",Math.PI),nh.scale.setScalar(2.1),eh.scale.setScalar(1.7),th.scale.setScalar(1.7),Zs=ey(),Zs.position.set(0,.075,0),Zs.rotation.y=Math.PI,Zs.scale.setScalar(1.5),ee.b.handR.add(Zs),eh.visible=th.visible=nh.visible=Zs.visible=!1;for(let e of ot)Q_(e);Vd(),Te=S_(),jt=S_(),sr=In("stop"),sr.visible=!1,Re.add(sr)}function ty(n,e){let t=Li[n.model];if(t){let r=e.type==="groom"?2:e.type==="courier"?1:e.type==="gasser"?3:n.name==="walker"?[0,0,1,3][Math.random()*4|0]:n.name==="runner"?[0,2,3][Math.random()*3|0]:Math.random()*t.length|0;eo(n,r,void 0,["groom","courier","gasser"].includes(e.type))}else eo(n);e.shield&&n.wear("shield",r=>{let a=In("shield");return a.position.set(.12,1.16,.5),r.o.add(a),a}),e.type==="courier"&&n.wear("bike",r=>{let a=In("bike");return r.o.add(a),a}),e.type==="gasser"&&n.wear("jerry",r=>{let a=In("jerry");a.position.set(0,.16,-.2),r.b.chest.add(a);let o=new pn(js(Ei,"#ff7a2a",.55));return o.scale.set(1.1,1.1,1),o.position.set(0,.2,-.2),a.add(o),a});let[i,s]=a2[n.name];n.size=y(i,s),n.o.scale.setScalar(n.size),n.clip=e.type==="courier"?"ride":"walk"}function Sh(){for(let n of xt.values())si(n);xt.clear();for(let n of bn.values())Re.remove(n.o);bn.clear();for(let n of Ii)si(n);Ii.length=0;for(let n of ni.values())Re.remove(n.o);ni.clear();for(let n of yl)Re.remove(n.o);yl.length=Qs.length=0;for(let n in He)He[n].fetch=null;for(let n of ca)n.life=0;qd(),je&&(si(je),je=null),ls.length=0,oy(),ee.reset(),ee.o.rotation.y=Math.PI,ee.o.position.set(0,0,Lr),ee.go("walk"),ee.busy=0,ee.gun="bat",Et=0,Tr=null,jt.o.visible=Te.o.visible=sr.visible=!1,Vd(),ot.forEach((n,e)=>{let t=He[n],i=b.folk[n];t.reset(),C0(t),t.o.rotation.y=Math.PI,t.state=i==="lost"?"gone":"ok",t.o.visible=i!=="lost",t.o.position.set(t.slot,0,t.z0),t.go("walk",{from:e*.31})})}var Et=0,dd=0,Tr=null,L0=_n?560:1e3,ih=new Yn((()=>{let n=new Ea(1,_n?1:2),e=n.attributes.position;for(let t=0;t<e.count;t++){let i=e.getY(t),s=e.getX(t),r=e.getZ(t),a=(i>0?1:Math.pow(1+i,.55)*.9+.1)*(1+.16*Math.sin(s*5+r*4+i*3));e.setXYZ(t,s*a,i<0?i*1.7:i*.8,r*a)}return n.computeVertexNormals(),n})(),new Fn({color:"#5c0307",roughness:.1,envMapIntensity:1.5}),L0),Vi=[];ih.frustumCulled=!1;Re.add(ih);var Wd=_n?100:170,bi=new Yn(Ks,new Fn({color:"#6a0307",alphaMap:e2,transparent:!0,roughness:.36,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,envMapIntensity:.6}),Wd),vi=[];bi.frustumCulled=!1;bi.receiveShadow=!0;bi.renderOrder=2;Re.add(bi);var l0=new ci(new Float32Array(Wd),1);bi.geometry=Ks.clone();bi.geometry.setAttribute("aKind",l0);bi.setColorAt(0,new we(1,1,1));var w_=new we;bi.material.onBeforeCompile=n=>{n.vertexShader=`attribute float aKind;
`+n.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vAlphaMapUv = vec2((uv.x+mod(aKind,4.))*.25, (uv.y+1.-floor(aKind/4.))*.5);`),n.fragmentShader=n.fragmentShader.replace("#include <alphamap_fragment>","vec2 bp = vec2(1./1024., 1./512.)*3.; float b0 = texture2D(alphaMap, vAlphaMapUv).g, bx = texture2D(alphaMap, vAlphaMapUv+vec2(bp.x,0.)).g-texture2D(alphaMap, vAlphaMapUv-vec2(bp.x,0.)).g, by = texture2D(alphaMap, vAlphaMapUv+vec2(0.,bp.y)).g-texture2D(alphaMap, vAlphaMapUv-vec2(0.,bp.y)).g; float bt = (texture2D(alphaMap, vAlphaMapUv+bp*3.).g+texture2D(alphaMap, vAlphaMapUv-bp*3.).g+texture2D(alphaMap, vAlphaMapUv+vec2(bp.x,-bp.y)*3.).g+texture2D(alphaMap, vAlphaMapUv+vec2(-bp.x,bp.y)*3.).g)*.25; diffuseColor.a *= smoothstep(.15,.7,b0)*.96; diffuseColor.rgb *= mix(1.7, .62, bt);").replace("#include <normal_fragment_maps>","normal = normalize(normal+(viewMatrix*vec4(-bx*.42, 0., by*.42, 0.)).xyz);")};var c2=new Be().makeScale(0,0,0);function qd(){vi.length=Vi.length=0;for(let n=0;n<Wd;n++)bi.setMatrixAt(n,c2);bi.instanceMatrix.needsUpdate=!0}var ny=()=>zt&&(zt.name==="city"||zt.name==="suburb"),cn=n=>ny()&&Math.abs(n)>1.96?.135:.008,c0=3,iy=4,ph=5,sy=6,h0=7,sh=(n,e)=>Math.atan2(-n,-e)+y(-.35,.35);function Ln(n,e,t,i=0,s=[0,0,1,1,2,2,sy,ph][Math.random()*8|0],r=y(6.3)){vi.push({x:n,z:e,s:t*y(.8,1.3),r,g:-i*7,kind:s,c:y(.72,1.3)}),vi.length>Wd&&vi.shift()}function Wn(n,e,t,i,s,r=[0,.5,-1],a=1){for(let o=0;o<i;o++){let l=y(6.3),c=y(-.4,1),h=s*y(.25,1);Vi.push({x:n+y(-.1,.1),y:e+y(-.12,.12),z:t+y(-.1,.1),vx:(Math.cos(l)*.8+r[0]*1.2)*h,vy:(c*.9+r[1])*h+.8,vz:(Math.sin(l)*.8+r[2]*1.2)*h,s:y(.012,.042)*a,l:1.4}),Vi.length>L0&&Vi.shift()}}var Yc=(n,e,t,i,s,r,a,o)=>{Vi.push({x:n,y:e,z:t,vx:i,vy:s,vz:r,s:a,l:1.5,g:o}),Vi.length>L0&&Vi.shift()},P0={arc(n,e,t){let i=44*t,s=y(.25,.7);for(let r=0;r<i;r++){let a=Math.random();Yc(n.x+y(-.05,.05),n.y+a*.25,n.z,e*(1.6+6.2*a)+y(-s,s),4.6-2.8*a*a+y(-s,s),-1.2-1.4*a+y(-s,s),y(.014,.042)*(1.25-a*.5))}Ln(n.x+e*1.1,n.z-.9,y(1.3,2.4)*t**.4,.16,iy,sh(e,-.5))},spit(n,e,t){Wn(n.x,n.y,n.z,20*t,6,[e*.8,.35,-.8],1.15);for(let i=0;i<2;i++)Ln(n.x+e*y(.2,1.2),n.z-y(.3,1.4),y(.3,.7),.12)},jet(n,e,t,i){Wn(n.x,n.y,n.z,14*t,4,[e*.5,.6,-.3],1),i&&(i.spray=y(.6,1.5),i.jet=y(2.2,4.6)),Ln(n.x+e*.3,n.z-.6,y(1.2,2)*t**.3,.5,ph)},clot(n,e,t){for(let i=0;i<8*t;i++)Yc(n.x+y(-.12,.12),n.y+y(-.1,.2),n.z,e*y(1,4)+y(-1.4,1.4),y(1.2,4.4),y(-4,.4),y(.03,.066),1.15);Wn(n.x,n.y,n.z,18*t,4.5,[e*.6,.5,-.5],1);for(let i=0;i<3;i++)Ln(n.x+e*y(0,1.3)+y(-.4,.4),n.z-y(.1,1.3),y(.5,1.2),.2,i%3)},sheet(n,e,t){for(let i=0;i<62*t;i++){let s=y(-.95,.95)+e*.5,r=y(3,8.5);Yc(n.x,n.y+y(-.2,.2),n.z,Math.sin(s)*r,y(.2,2.6),-Math.cos(s)*r,y(.014,.036))}Ln(n.x+e*.6,n.z-1.3,y(2,3)*t**.35,.1,c0,sh(e*.6,-1))},mist(n,e,t){for(let i=0;i<38*t;i++)Yc(n.x+y(-.15,.15),n.y+y(-.2,.3),n.z,e*y(0,4)+y(-2.6,2.6),y(-.8,3),y(-5,1),y(.007,.018),.3);for(let i=0;i<3;i++)Ot(n.x+e*.25*i,n.y+y(-.1,.3),n.z-.25*i,y(.8,1.7)*t**.3,y(.35,.7),.55,i%2?"#a3141e":"#7c0a12",e*.8,-1.2);Ln(n.x+e*.5,n.z-.7,y(1.3,2.1),.25,sy)},pop(n,e,t){Wn(n.x,n.y,n.z,74*t,6.4,[e*.3,.6,0],1.3),Ot(n.x,n.y,n.z,1.2,.4,.5,"#a01820");for(let i=0;i<4;i++){let s=i*1.57+y(1),r=y(.6,1.6);Ln(n.x+Math.cos(s)*r,n.z+Math.sin(s)*r,y(.5,1.4),.08+r*.09,i%2?c0:void 0,i%2?sh(Math.cos(s),Math.sin(s)):void 0)}},drip(n,e,t){for(let i=0;i<16*t;i++)Yc(n.x+y(-.16,.16),n.y+y(-.3,.1),n.z+.1,y(-.5,.5)+e*.5,y(-.5,1),y(-.5,.5),y(.024,.044));Ln(n.x+y(-.2,.2),n.z-.2,y(.7,1.4),.3,2)}},T_={bat:"arc arc spit jet clot sheet mist pop",perfect:"arc sheet pop clot jet",shotgun:"sheet sheet pop clot mist",blast:"pop clot sheet",cop:"spit jet mist drip arc",mini:"spit mist jet arc clot",fire:"mist drip pop",rifle:"spit spit mist jet drip arc",bus:"pop clot sheet",knife:"jet drip arc clot"},h2={brute:1.35,guard:1.1,crawler:.65,courier:.9},A_="";function Zc(n,e,t,i,s,r,a){let o,l=(T_[s]||T_.bat).split(" ");do o=l[Math.random()*l.length|0];while(o===A_&&l.some(c=>c!==o));return A_=o,s!=="bat"&&s!=="perfect"&&s!=="knife"&&(i=i||y(-.7,.7)),P0[o]({x:n,y:e,z:t},i*y(.55,1.15),[.4,.65,.9,1,1.25,1.7,2.3][Math.random()*7|0]*(h2[r]||1)*(_n?.65:1),a),o}var u2=(n,e)=>{n.b[e]?.scale.setScalar(.001)};function f2(n,e,t){Wn(n,e,t,_n?95:160,8,[0,.8,0],2.3),Wn(n,e+.3,t,_n?30:52,8.5,[0,.55,1.1],2.2),t<-2&&Wn(n,1.5,-1.6,_n?24:42,6.5,[0,.8,0],1.9);for(let i=0;i<10;i++){let s=y(6.3),r=y(.4,3.6);Ln(ut(n+Math.cos(s)*r,-4.2,4.2),t+Math.sin(s)*r,y(.6,1.7),.08+r*.09,i%3===0?c0:i%3===1?iy:void 0,i%3<2?sh(Math.cos(s),Math.sin(s)):void 0)}["g_arm","g_leg","g_chest","g_arm","g_head"].forEach(i=>{let s=y(6.3),r=y(3,7);Qn(i,n,e+y(-.2,.5),t,Math.cos(s)*r,y(4,8.5),Math.sin(s)*r)});for(let i=0;i<3;i++)Ot(n+y(-.6,.6),e+y(-.3,.8),t+y(-.5,.5),y(2,3.6),y(.45,.9),.75,i%2?"#a0101a":"#6a0810")}var E_=ie("gore"),R_=18,d2=0,$g=null;function u0(n){if(!$g){$g=[0,1,2,3,4,5,6].map(e=>{let t=document.createElement("canvas");t.width=220,t.height=340;let i=t.getContext("2d"),s=(r,a,o,l=1)=>{i.beginPath(),i.ellipse(r,a,o,o*l,y(3),0,7),i.fill()};if(i.fillStyle="#7d0a10",e===4)for(let r=0;r<150;r++){let a=y(6.3),o=Math.random()**.7*106;s(110+Math.cos(a)*o,110+Math.sin(a)*o,y(.8,4.2))}else if(e===5)for(let r=0;r<70;r++){let a=y(190),o=-.75+y(-.22,.22);s(34+Math.cos(o)*a,190+Math.sin(o)*a,y(2,9)*(1.1-a/260),.45)}else if(e===6)for(let r=0;r<4;r++)i.lineCap="round",i.strokeStyle=`rgba(125,10,16,${y(.5,1)})`,i.lineWidth=y(9,17),i.beginPath(),i.moveTo(62+r*26,70+y(16)),i.quadraticCurveTo(70+r*25,130,56+r*27+y(16),196+y(50)),i.stroke(),s(62+r*26,66+y(12),y(9,14));else for(let r=0;r<12;r++){let a=y(6.3),o=y(30);s(110+Math.cos(a)*o,110+Math.sin(a)*o,y(12,34),y(.7,1.2))}for(let r=0;r<40;r++){let a=y(6.3),o=y(44,104);s(110+Math.cos(a)*o,110+Math.sin(a)*o,y(1.5,9))}for(let r=0;r<4;r++){let a=110+y(-42,42),o=y(3,7),l=y(70,185);i.beginPath(),i.moveTo(a-o,110),i.lineTo(a-o*.45,110+l),i.arc(a,110+l,o*.95,Math.PI,0,!0),i.lineTo(a+o,110),i.fill()}i.globalCompositeOperation="source-atop",i.fillStyle="rgba(255,120,110,.28)";for(let r=0;r<9;r++)s(110+y(-46,46),100+y(-46,40),y(2,7),.5);return t.toDataURL()});for(let e=0;e<R_;e++)E_.appendChild(document.createElement("i"))}for(let e=0;e<n;e++){let t=E_.children[d2++%R_],i=Math.random()<.7,s=i?Math.random()<.5?y(-8,20):y(80,108):y(20,80),r=i?y(110,230):y(46,96);t.style.cssText=`left:${s}%;top:${y(2,72)}%;width:${r}px;height:${r*1.545}px;background-image:url(${$g[Math.random()*7|0]});--r:${y(-24,24)}deg;--t:${y(1.1,2.1).toFixed(2)}s`,t.className="",t.offsetWidth,t.className="on"}}var p2={100:"BERSERKER",150:"MEGA BERSERKER",200:"BLOODBATH",250:"INHUMAN",300:"LEGEND OF LINE 13"},ry=n=>`${n}!!|${p2[n]||"MEGA BERSERKER"}`;function ay(n){sd(ry(n),"gold",1.7),ie("slam").classList.remove("on"),Cd=Rt.value,yd=3,oa=620,Ci=11,as=2.6,rh=12,Ue=7,ch=1,Lt([40,30,40,30,160]),document.body.classList.add("rage"),Y("slam2",{vol:1.1}),Y("roar",{vol:.75,rate:1.25}),Y("thunder",{vol:.7,delay:.1}),Y("slam1",{vol:.8,delay:.75});for(let e=0;e<60;e++){let t=e%2?1:-1;ii.push({x:t*y(.6,3.8),y:y(0,.6),z:y(-10,2),vx:-t*y(0,1.6),vy:y(3,9),l:y(.8,1.9)})}for(let e=0;e<12;e++)Ot((e%2?1:-1)*y(1.6,3.8),y(.1,.8),y(-9,1),y(1.8,3.4),y(.5,1),.9,e%3?"#ff7a1a":"#ffd05a",0,0,!0)}var oa=0,Ci=0,as=0,Cd=-9,yd=0,rh=0;function pd(n,e,t){let i=Rt.value-Cd;if(!(yd===3&&i<3)&&!(i<(n>yd?1:[8,5,1.5][n]))){Cd=Rt.value,yd=n,oa=[160,260,420][n],Ci=[3.5,6,9][n],as=[.7,1.1,1.7][n],rh=[3,6,10][n],Ue=Math.max(Ue,2.5+n*2),Lt([25,20,40+n*40]),Y("slam"+n,{vol:[.7,.85,1][n],rate:1}),rd(),ie("slam").className="shout t"+n,Ri("slam",`<b>${e}</b><i>${t}</i>`);for(let s=0;s<10+n*8;s++){let r=s%2?1:-1;ii.push({x:r*y(2.1,3.6),y:y(0,.5),z:y(-9,2),vx:-r*y(.1,1.4),vy:y(2.5,6.5),l:y(.7,1.5)})}for(let s=0;s<4+n*3;s++)Ot((s%2?1:-1)*y(2.2,3.6),y(.2,.9),y(-7,1),y(1.4,2.8),y(.35,.7),.8,s%3?"#ff9a3a":"#ffd27a",0,0,!0)}}var Zt={t:9,z:null,from:new N,o:new qt};{let n=new pn(js(Ei,"#ff4a2a",1)),e=new pn(js(Ei,"#fff2d8",1));n.scale.set(1.5,1.5,1),e.scale.set(.42,.42,1),Zt.o.add(n,e),Zt.o.visible=!1,Re.add(Zt.o)}var Ya=[],Rr=null,mh=()=>{Rr&&(Re.remove(Rr.o),Rr=null)};function m2(n){if(!Rr)return;if(!b?.can){(Rr.late+=n)>.4&&mh();return}let e=Rr,t=e.o,i=b.can.t,[s,r]=e.at;if(i<s){let d=i/s;t.position.set(e.x+Math.sin(i*.09)*.05,.25+Math.abs(Math.sin(d*9))*.3,Lr-.75),t.rotation.set(-d*1.45,i*.012,Math.sin(i*.07)*.35);for(let v=0;v<2;v++)Ot(t.position.x+y(-.3,.3),t.position.y+.3,t.position.z-y(.2,1),y(.8,1.5),.5,.9,"#ffffff",y(-1.5,1.5),-3);return}e.gone||(e.gone=!0,Y("flare",{vol:.8,rate:.8}),Ue=Math.max(Ue,3));let a=Math.min(1,(i-s)/r),o=a*a*(1.6-.6*a),l=b.can.z,c=l&&xt.get(l.id)?.o.position||!l&&je?.o.position||Ut.set(e.x,0,-9),h=.55*Math.sin(Math.PI*a);a<.97&&(e.to=[c.x,c.z]);let u=t.position.x,f=t.position.y,p=t.position.z;t.position.set(Je(e.x,e.to[0],o)+Math.cos(a*21)*h*.6,Je(.55,.9,a)+Math.sin(a*21)*h*.6+Math.sin(Math.PI*a)*.9,Je(Lr-.75,e.to[1],o)),t.up.set(0,1,0),t.quaternion.setFromUnitVectors($a,Pi.set(t.position.x-u,t.position.y-f,t.position.z-p).normalize()),t.rotateY(a*26);for(let d=0;d<3;d++)Ot(Je(u,t.position.x,d/3),Je(f,t.position.y,d/3),Je(p,t.position.z,d/3),y(.6,1.15),y(.6,1),1,d%2?"#ffffff":"#e8eff6",y(-.6,.6),1.2)}function oy(){Ar.q=null,Ar.k=0,Ar.o.visible=!1,Kt&&(Kt.o&&(Kt.o.visible=!1),He.prepper?.ex.bottle&&(He.prepper.ex.bottle.visible=!1),Kt=null),Ya.length=ii.length=Js.length=oh.length=0;for(let n of Ld)n.t=1,n.o.visible=!1;Cn.life=0,Zt.t=9,Zt.o.visible=!1,St.intensity=0;for(let n of I0)n.life=0;mh()}function ly(n,e){if(Kt){let r=He.prepper,a=Kt.m,o=ut((a.ms-Sr.wind)/Sr.fly,0,1);if(!b?.mol||b.mol!==a)Kt.o&&(Kt.o.visible=!1),r&&(r.ex.bottle.visible=!1),Kt=null;else if(o>0){Kt.out||(Kt.out=!0,r.ex.bottle.visible=!1,Kt.o=ly.o||=(()=>{let u=In("molotov");return u.scale.setScalar(1.7),Re.add(u),u})(),Kt.o.visible=!0,Kt.from=r.b.handR.getWorldPosition(new N),Y("swing",{vol:.55,rate:.9}));let l=a.t&&xt.get(a.t.id)?.o.position||a.boss&&je?.o.position,c=Kt.o;l&&(Kt.to=[l.x,l.z]);let h=Kt.to||[Bt(a.kol),a.z];c.position.set(Je(Kt.from.x,h[0],o),Je(Kt.from.y,.15,o)+Math.sin(Math.PI*o)*2.1,Je(Kt.from.z,h[1],o)),c.rotation.set(-o*15,o*3,0),Ot(c.position.x,c.position.y+.1,c.position.z,.5,.3,.9,"#ff9a3a",0,0,!0)}else if(r?.ex.bottle.visible&&Math.random()<n*30){let l=r.b.handR.getWorldPosition(Ut);Ot(l.x,l.y+.3,l.z,.32,.22,.7,"#ffb04a",0,0,!0)}}let t=Ar;if(!t.o.visible)return;t.q&&t.q!==b?.fire&&(t.q=null),t.t+=n;let i=t.q,s=i&&le!=="menu"?Math.min(1,t.t*5)*ut(i.ms/700,0,1):0;if(t.k=i?s:ke(t.k,0,9,n),i?t.z=i.z:t.z+=e,t.m.uniforms.t.value=Rt.value,t.m.uniforms.k.value=t.k*(1+.35*Math.exp(-t.t*5)),t.o.position.set(t.x,cn(t.x),t.z),t.k<.02&&!i){t.o.visible=!1;return}St.intensity<34*t.k&&(St.position.set(t.x,1.1,t.z),St.intensity=(30+8*Math.sin(Rt.value*23))*t.k),Math.random()<n*9&&Ot(t.x+y(-.4,.4),y(1.3,1.9),t.z+y(-.6,.6),y(.9,1.6),y(.8,1.3),.38,"#241f1c",y(-.2,.3)),Math.random()<n*12&&ii.push({x:t.x+y(-.5,.5),y:y(.2,1),z:t.z+y(-.9,.9),vx:y(-.5,.5),vy:y(1.5,3.6),l:y(.4,.9)})}function g2(n,e){if(O2(n),z2(n,e),m2(n),ly(n,e),x2(n,e),Zt.o.visible){Zt.t+=n/.24;let t=Zt.z&&(xt.get(Zt.z.id)?.o.position||Zt.z.hp!==void 0&&!Zt.z.type&&je?.o.position)||Ut.set(Zt.from.x,0,-9),i=Math.min(1,Zt.t),s=Zt.o.position;s.set(Je(Zt.from.x,t.x,i),Je(1.55,1.1,i)+Math.sin(Math.PI*i)*.35,Je(Zt.from.z,t.z,i)),St.position.copy(s),St.intensity=Math.max(St.intensity,90),Ot(s.x,s.y,s.z,.55,.55,.55,"#ff9a7a",0,0,!1),Zt.t>1.6&&(Zt.o.visible=!1)}for(let t=Ya.length-1;t>=0;t--){let i=Ya[t];if(i.l-=n,i.z+=e,i.l<=0||i.z>8){Ya.splice(t,1);continue}Math.random()<n*26&&Ot(i.x+y(-1.1,1.1),y(.1,.5),i.z+y(-.8,.8),y(.7,1.5)*ut(i.l,.3,1),y(.3,.6),.8,Math.random()<.5?"#ff7a22":"#ffc04a",0,0,!0)}if(b&&b.berserk>0&&le==="play"){let t=ee.b.handR.getWorldPosition(Pi);for(let i=0;i<2;i++)ii.push({x:t.x+y(-.2,.2),y:t.y+y(0,.7),z:t.z+y(-.2,.2),vx:y(-.6,.6),vy:y(.5,2.4),l:y(.25,.6)});Math.random()<n*22&&Ot(Et+y(-.5,.5),y(.1,1.7),Lr+.25,y(.7,1.4),y(.25,.5),.5,Math.random()<.5?"#ff6a1a":"#ffb63a",0,0,!0)}}var ii=[],vl=new Yn(new Ea(1,0),new tn({color:"#ffb347"}),150);vl.frustumCulled=!1;vl.count=0;Re.add(vl);function b2(n){for(;ii.length>150;)ii.shift();for(let e=ii.length-1;e>=0;e--){let t=ii[e];t.l-=n,t.vy-=5*n,t.x+=t.vx*n,t.y+=t.vy*n,t.z+=(t.vz||0)*n+(t.z<3?1.5*n:0),(t.l<=0||t.y<0)&&ii.splice(e,1)}ii.forEach((e,t)=>{let i=.03*ut(e.l*(e.k?4:2),0,1);if(e.k){Pi.set(e.vx,e.vy,e.vz);let s=Pi.length();nr.setFromUnitVectors($a,Pi.divideScalar(s||1)),Wi.compose(Ut.set(e.x,e.y,e.z),nr,Pi.set(i*.42,i*(.9+s*.55),i*.42))}else Wi.compose(Ut.set(e.x,e.y,e.z),nr.identity(),Pi.set(i,i*(1+Math.abs(e.vy)*.45),i));vl.setMatrixAt(t,Wi)}),vl.count=ii.length,vl.instanceMatrix.needsUpdate=!0}var ca=[];function Qn(n,e,t,i,s,r,a,o){let l=ca.find(c=>c.life<=0&&c.n===n);if(!l){if(ca.length>(_n?60:90))return;let c=In(n);Re.add(c),l={o:c,n},ca.push(l)}l.o.visible=!0,l.o.position.set(e,t,i),l.o.rotation.set(y(6),y(6),y(6)),Object.assign(l,{v:new N(s,r,a),w:new N(y(-11,11),y(-8,8),y(-11,11)),life:5,rest:!1,hits:0,dry:o})}var ah=[];function Qg(){let n=ah.find(e=>e.life<=0);if(!n){if(ah.length>(b?.mini>0?26:14))return;n={o:In("casing")},Re.add(n.o),ah.push(n)}n.o.visible=!0,n.o.position.set(Et+.22,1.3,-.35),n.v=new N(y(1.2,2.2),y(1.6,2.6),y(.1,.8)),n.life=1.6}var ti=new pn(js(Ei,"#ffd68a",0));Re.add(ti);var rr=new ht(new zo(.012,.012,1,5).rotateX(Math.PI/2),new tn({color:"#ffe9a8",transparent:!0,opacity:0,blending:es,depthWrite:!1}));Re.add(rr);var la=rr.clone();la.material=rr.material.clone();Re.add(la);var I0=Array.from({length:40},()=>{let n=new pn(new Ui({map:V_,color:"#9aa6b4",transparent:!0,opacity:0,depthWrite:!1}));return n.life=0,Re.add(n),n});function Ot(n,e,t,i,s,r,a="#9aa6b4",o=0,l=0,c){let h=I0.reduce((u,f)=>u.life<f.life?u:f);h.position.set(n,e,t),Object.assign(h,{s:i,life:s,max:s,k:r,vx:o,vz:l}),h.material.color.set(a),h.material.rotation=y(6),h.material.blending=c?es:Kr}var f0="float h3(vec3 p){ p = fract(p*.3183099+.1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); } float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); } float fb(vec3 p){ return .55*n3(p)+.28*n3(p*2.1+3.)+.17*n3(p*4.3+7.); }",Kt=null,Ar=(()=>{let n=new nn({transparent:!0,depthWrite:!1,side:At,blending:Fu,blendSrc:Ou,blendDst:dc,uniforms:{t:{value:0},k:{value:0}},vertexShader:"attribute float seed; uniform float t; varying vec2 v; varying float sd; void main(){ v = uv; sd = seed; vec4 p = instanceMatrix*vec4(position,1.); p.x += sin(t*3.1+seed*9.)*.09*uv.y; gl_Position = projectionMatrix*modelViewMatrix*p; }",fragmentShader:`uniform float t,k; varying vec2 v; varying float sd; ${f0} void main(){ vec2 p = vec2(v.x*2.-1., v.y); float n = fb(vec3(p.x*1.9+sd*7., p.y*2.3-t*2.6, t*.7+sd*3.)); float w = (1.-p.y)*.86*k; float a = smoothstep(0.,.34, w-abs(p.x)*(.55+.9*p.y)-(1.-n)*.62+.26)*smoothstep(0.,.10+.22*n,p.y+.02-abs(p.x)*.05); float h = a*(1.15-p.y)+(n-.5)*.5; vec3 c = mix(vec3(.75,.10,.01), vec3(1.6,.50,.05), smoothstep(.2,.55,h)); c = mix(c, vec3(1.7,1.12,.36), smoothstep(.70,1.15,h)); a *= .92; if (a < .01) discard; gl_FragColor = vec4(c*a*.72, a*.72);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`}),e=new Dn(1,1).translate(0,.5,0),t=9,i=new Yn(e,n,t),s=new Float32Array(t);for(let r=0;r<t;r++){s[r]=r*.618%1;let a=Math.floor(r/3),o=r%3;Wi.compose(Ut.set((o-1)*.34+(a-1)*.07,-.02,(a-1)*.92+o%2*.22),nr.setFromAxisAngle($a,(o-1)*.22),Pi.set(.95+s[r]*.35,1.15+s[r]*.75,1)),i.setMatrixAt(r,Wi)}return e.setAttribute("seed",new ci(s,1)),i.frustumCulled=!1,i.renderOrder=5,i.visible=!1,Re.add(i),{o:i,m:n,q:null,t:0,x:0,k:0}})(),ls=[],md=(n,e,t=1)=>{t*=1+ut((-e-5)/20,0,.7),St.position.set(n,1.8,e),St.intensity=105*t;let i=Ld.find(s=>s.t>=1)||Ld[0];i.t=0,i.k=t,i.o.position.set(n,.9*t,e),i.o.rotation.set(y(6),y(6),y(6)),i.o.visible=!0,i.m.uniforms.s.value=y(50),Cn.position.set(n,1.2*t,e),Cn.life=1,Cn.k=t,oh.push({x:n,z:e,k:t,t:0});for(let s=0;s<(_n?16:30)*t;s++){let r=y(6.3),a=y(2,9)*t;ii.push({x:n,y:y(.3,1.4),z:e,vx:Math.cos(r)*a,vy:y(3,10),vz:Math.sin(r)*a,l:y(.5,1.5)})}for(let s=0;s<(_n?10:22)*t;s++){let r=y(6.3),a=y(1.5,7);Js.push({x:n+Math.cos(r)*.4,y:.2,z:e+Math.sin(r)*.4,vx:Math.cos(r)*a,vy:y(4,11)*t**.5,vz:Math.sin(r)*a+1.5,s:y(.03,.11),r:y(6),w:y(-12,12),l:2.2})}vi.push({x:n,z:e,s:3.4*t,r:y(6.3),g:0,kind:1,c:1,soot:!0},{x:n+y(-.4,.4),z:e+y(-.4,.4),s:2.2*t,r:y(6.3),g:0,kind:5,c:1,soot:!0}),Ue=Math.max(Ue,8.5*t),Ci=Math.max(Ci,5.5*t),as=Math.max(as,.75*t)},Ld=Array.from({length:4},()=>{let n=new nn({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},s:{value:0}},vertexShader:`uniform float t,s; varying vec3 q; varying float up; varying vec3 vn, ve; ${f0} void main(){ q = position*1.5+s; float n = fb(q+vec3(0.,-t*1.6,0.)); vec3 p = position*(.40+1.15*n); vec4 w = modelMatrix*vec4(p,1.); up = p.y; vn = normalize(mat3(modelMatrix)*position); ve = normalize(cameraPosition-w.xyz); gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float t,s; varying vec3 q; varying float up; varying vec3 vn, ve; ${f0} void main(){ float n = fb(q*1.7+vec3(0.,-t*2.2,0.)); float rim = clamp(dot(normalize(vn), normalize(ve)), 0., 1.); float heat = n*1.25-t*1.05+.10+.22*rim; vec3 c = mix(vec3(.05,.035,.03), vec3(.85,.13,.02), smoothstep(.12,.42,heat)); c = mix(c, vec3(1.7,.55,.06), smoothstep(.38,.68,heat)); c = mix(c, vec3(2.6,1.9,.8), smoothstep(.72,1.02,heat)); float a = smoothstep(t*1.02-.30, t*1.02-.06, n)*(1.-smoothstep(.7,1.,t))*smoothstep(.02, .42, rim+(n-.5)*.9); if (a < .02) discard; gl_FragColor = vec4(c*1.12, a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`}),e=new ht(new Ea(1,_n?4:6),n);return e.visible=!1,e.renderOrder=6,e.frustumCulled=!1,Re.add(e),{o:e,m:n,t:1,k:1}}),oh=[],Cn=new pn(new Ui({map:Ei,color:"#fff0cc",transparent:!0,opacity:0,depthWrite:!1,blending:es,fog:!1}));Cn.life=0;Cn.renderOrder=7;Re.add(Cn);var Js=[],_l=new Yn(new rc(1,0),new Fn({color:"#34302e",roughness:.95}),70);_l.frustumCulled=!1;_l.count=0;Re.add(_l);function x2(n,e){for(let t of Ld)if(t.t<1){t.t+=n/.62;let i=1-Math.pow(1-Math.min(1,t.t),4);t.m.uniforms.t.value=Math.min(1,t.t),t.o.position.z+=e,t.o.position.y+=n*1.5*t.k,t.o.scale.setScalar(t.k*(.5+1.15*i)),t.t>=1&&(t.o.visible=!1)}Cn.life=Math.max(0,Cn.life-n/.09),Cn.material.opacity=Cn.life,Cn.scale.setScalar(Cn.k*(3.5+5*(1-Cn.life))||1),Cn.visible=Cn.life>0;for(let t=oh.length-1;t>=0;t--){let i=oh[t],s=i.t;if(i.t+=n,i.z+=e,i.t>.85){oh.splice(t,1);continue}if(Math.floor(s*22)!==Math.floor(i.t*22)){let r=i.t/.85;Ot(i.x+y(-.5,.5)*i.k,.8+3.1*r*i.k,i.z+y(-.4,.4),y(1.9,3.1)*i.k*(1-.35*r),y(1,1.8),.72,r<.35&&Math.random()<.5?"#6a3a20":"#1d1a19",y(-.5,.5),y(0,.7))}}for(;Js.length>70;)Js.shift();for(let t=Js.length-1;t>=0;t--){let i=Js[t];i.l-=n,i.vy-=17*n,i.x+=i.vx*n,i.y+=i.vy*n,i.z+=i.vz*n+e,i.y<i.s*.6&&(i.y=i.s*.6,i.vy*=-.32,i.vx*=.55,i.vz*=.55,i.w*=.4),i.r+=i.w*n,(i.l<=0||i.z>9)&&Js.splice(t,1)}Js.forEach((t,i)=>{Wi.compose(Ut.set(t.x,t.y,t.z),nr.setFromAxisAngle(Pi.set(.6,.3,.74),t.r),Pi.set(t.s*1.3,t.s,t.s*.9)),_l.setMatrixAt(i,Wi)}),_l.count=Js.length,_l.instanceMatrix.needsUpdate=!0}function v2(n){for(let e=Vi.length-1;e>=0;e--){let t=Vi[e];if(t.vy-=13*(t.g??1)*n,t.g<1){let i=Math.exp(-3.5*n);t.vx*=i,t.vy*=i,t.vz*=i}t.x+=t.vx*n,t.y+=t.vy*n,t.z+=t.vz*n,t.l-=n,le!=="load"&&(t.x-Ft.position.x)**2+(t.y-Ft.position.y)**2+(t.z-Ft.position.z)**2<22&&(t.l=0),t.y<cn(t.x)&&(t.l=0,Math.random()<.13&&Ln(t.x,t.z,.22+t.s*7)),t.l<=0&&Vi.splice(e,1)}Vi.forEach((e,t)=>{Ut.set(e.vx,e.vy,e.vz);let i=Ut.length();nr.setFromUnitVectors($a,Ut.normalize());let s=e.s>.045;Wi.compose(Ut.set(e.x,e.y,e.z),nr,Pi.set(e.s*(s?.5+.2*Math.sin(t*2.4):.5),e.s*(s?.62+Math.min(i,4)*.2:.6+Math.min(i,9)*.3),e.s*(s?.5+.2*Math.cos(t*1.7):.5))),ih.setMatrixAt(t,Wi)}),ih.count=Vi.length,ih.instanceMatrix.needsUpdate=!0,vi.forEach((e,t)=>{e.g=Math.min(1,e.g+n*7),nr.setFromAxisAngle($a,e.r);let i=e.g<0?0:e.s*(.5+.5*e.g);Wi.compose(Ut.set(e.x,cn(e.x)+.004+t*25e-5,e.z),nr,Pi.set(i,1,i)),bi.setMatrixAt(t,Wi),l0.array[t]=e.kind,bi.setColorAt(t,e.soot?w_.setRGB(.1,.62,.55):w_.setRGB(e.c,e.c*e.c*.9,e.c*e.c*.9))}),bi.count=vi.length,bi.instanceMatrix.needsUpdate=l0.needsUpdate=bi.instanceColor.needsUpdate=!0;for(let e of ca){if(e.life<=0){e.o.visible=!1;continue}if(e.life-=n,e.rest)continue;e.v.y-=12*n,e.o.position.addScaledVector(e.v,n),e.o.rotation.x+=e.w.x*n,e.o.rotation.y+=e.w.y*n,e.o.rotation.z+=e.w.z*n;let t=cn(e.o.position.x)+.08;!e.dry&&Math.random()<n*20&&Wn(e.o.position.x,e.o.position.y,e.o.position.z,1,.6,[0,0,0]),e.o.position.y<t&&(e.o.position.y=t,e.hits++===0&&(e.dry||Ln(e.o.position.x,e.o.position.z,.7),Y(e.dry?"clang":"thud",{vol:.18,rate:1.5})),e.v.multiplyScalar(.42),e.v.y=Math.abs(e.v.y)*.6,e.w.multiplyScalar(.45),e.v.length()<.5&&(e.rest=!0))}for(let e of ah){if(e.life<=0){e.o.visible=!1;continue}e.life-=n,e.v.y-=11*n,e.o.position.addScaledVector(e.v,n),e.o.rotation.x+=18*n,e.o.position.y<.03&&(e.o.position.y=.03,e.v.y=Math.abs(e.v.y)*.4,e.v.multiplyScalar(.6))}le==="menu"?(St.position.set(ia.x-.9,2.3,ia.z+1.1),St.intensity=22):St.intensity=ke(St.intensity,0,St.intensity>120?9:15,n),ti.material.opacity=ke(ti.material.opacity,0,20,n),rr.material.opacity=ke(rr.material.opacity,0,22,n),la.material.opacity=ke(la.material.opacity,0,13,n);for(let e of I0){e.life>0&&(e.life-=n);let t=ut(e.life/(e.max||1),0,1);e.material.opacity=e.k?e.k*Math.sin(Math.PI*Math.sqrt(t)):0,e.position.y+=n*.6,e.position.x+=(e.vx||0)*n,e.position.z+=(e.vz||0)*n,e.scale.setScalar((e.s||1)*(1.9-t))}for(let e of ls)Math.random()<n*9&&Ot(e.o.position.x+y(-.5,.5),y(1.6,2.6),e.o.position.z+e.dz,y(1.2,2),y(1,1.8),.5,"#26221f",y(-.2,.5))}var Rt={value:0},N0=(n,e,t,i,s)=>{let r=new hc,a=new Dn(1,1);r.index=a.index,r.setAttribute("position",a.attributes.position),r.setAttribute("uv",a.attributes.uv);let o=new Float32Array(n*4);for(let c=0;c<n;c++)o.set([Math.random(),Math.random(),Math.random(),y(e,t)],c*4);r.setAttribute("s",new ci(o,4)),r.instanceCount=n;let l=new ht(r,i);return l.frustumCulled=!1,l.renderOrder=s,l.onBeforeRender=()=>{},Re.add(l),l},d0=new nn({transparent:!0,depthWrite:!1,uniforms:{t:Rt,o:{value:1},w:{value:0}},vertexShader:"attribute vec4 s; uniform float t,w; varying float a; void main(){ float f = fract(s.y - t*s.w); vec3 p = vec3((s.x-.5)*19., f*11., -s.z*27.+8.); p += vec3(.035+w*.13,.34,0.)*position.y*(.8+s.w); p.x += f*(.9+w*4.); vec4 m = viewMatrix*vec4(p,1.); m.x += position.x*.010*(1.+ -m.z*.055); a = (.12+.26*position.y)*smoothstep(30.,8.,-m.z)*smoothstep(1.2,3.,-m.z); gl_Position = projectionMatrix*m; }",fragmentShader:"varying float a; uniform float o; void main(){ gl_FragColor = vec4(.40,.50,.64,a*o*.85); }"}),_2=N0(_n?520:900,.9,1.35,d0,8),cy=new nn({transparent:!0,depthWrite:!1,side:At,uniforms:{t:Rt,o:{value:0}},vertexShader:"attribute vec4 s; uniform float t; varying vec2 u; varying float c, n; void main(){ float f = fract(s.y - t*.06*s.w); vec3 p = vec3((s.x-.5)*15.+sin(t*1.1+s.z*30.)*.6+f*2., f*6., -s.z*22.+1.); float a = t*2.2*s.w+s.x*40.; vec2 q = mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*.12; p += vec3(q.x, q.y*sin(a*.7), q.y*cos(a*.7)); u = uv; c = s.x; vec4 v = viewMatrix*vec4(p,1.); n = smoothstep(4.5,8.,-v.z); gl_Position = projectionMatrix*v; }",fragmentShader:"varying vec2 u; varying float c, n; uniform float o; void main(){ vec2 q = u*2.-1.; float w = .62*(1.-q.y*q.y)*(1.-.35*q.y)*(.86+.14*sin(q.y*26.)); if (abs(q.x) > w || n < .02) discard; vec3 k = mix(vec3(.46,.20,.06),vec3(.55,.34,.10),c)*(1.-.45*smoothstep(.09,.0,abs(q.x))); gl_FragColor = vec4(k,.92*o*n); }"}),y2=N0(_n?14:22,.7,1.4,cy,8),p0=new nn({transparent:!0,depthWrite:!1,uniforms:{t:Rt,o:{value:0},k:{value:1}},vertexShader:"attribute vec4 s; uniform float t, k; varying vec2 v; varying float a, f, q; void main(){ float c = t*(2.6+s.w*1.6)+s.x*17., n = floor(c); f = fract(c)*1.5; vec3 h = fract(sin(vec3(n*12.99+s.y*78.2, n*39.3+s.z*41.7, n*7.7+s.x*93.1))*43758.5); q = h.z*40.; float x = (h.x-.5)*13., z = 5.-pow(h.y, 1.25)*24., y = k > .5 && abs(x) > 1.96 ? .135 : .01, g = .13+.13*h.z; v = vec2(uv.x*2.-1., uv.y); vec4 p = viewMatrix*vec4(x, y, z, 1.); p.xy += vec2(position.x*g*1.7, (position.y+.5)*g); a = step(f, 1.)*smoothstep(26., 9., -p.z)*(.55+.45*h.x); gl_Position = projectionMatrix*p; }",fragmentShader:"varying vec2 v; varying float a, f, q; uniform float o; void main(){ float k = 0.; for (int i=0;i<6;i++){ float j = float(i), r = fract(sin(j*37.7+q)*913.1), x = (j/5.-.5)*1.7*(.5+.6*r)*(.25+f), y = (1.5+1.7*r)*f-(2.2+.9*r)*f*f; vec2 e = (v-vec2(x, y+.05))*vec2(1.7, 1.); k += smoothstep(.115, .02, length(e))*step(0., y+.04); } k += smoothstep(.55, 0., length((v-vec2(0.,.03))*vec2(1.,5.)))*(1.-f)*.6; if (k < .02) discard; gl_FragColor = vec4(vec3(.46,.56,.70), min(k, 1.)*a*o*(1.-f*.55)); }"}),M2=N0(_n?300:460,0,1,p0,3),hy=Array.from({length:7},(n,e)=>{let t=new pn(new Ui({map:V_,color:"#8fa6c0",transparent:!0,opacity:.2,depthWrite:!1,fog:!1}));return t.scale.set(17,5.5,1),t.position.set(y(-6,6),1.4,-15-e*5),t.renderOrder=5,Re.add(t),t}),S2=(()=>{let n=document.createElement("canvas");n.width=64,n.height=128;let e=n.getContext("2d");e.font="900 122px Arial",e.textAlign="center",e.lineJoin="round",e.lineWidth=16,e.strokeStyle="#140a08",e.strokeText("!",32,108),e.fillStyle="#fff",e.fillText("!",32,108);let t=new Vr(n);return t.colorSpace=It,t})(),w2=Array.from({length:5},()=>{let n=new pn(new Ui({map:S2,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,fog:!1}));return n.renderOrder=9,n.visible=!1,Re.add(n),n}),T2={brute:2.45,guard:2.2,crawler:1.05,courier:2.15,tyre:1.5},sa=new ht(Ks,ul(hd,"#ff4a30",0));sa.scale.set(1.15,1,17);sa.renderOrder=5;Re.add(sa);var uy=-1,gh=0,Ue=0,Pd=0,le="load",xi=0,ha=!0,lh=1,Md=9,bh=50,fl=new N(0,1,0),ia=new N(0,3,-5),Un=new N,Pn=new N;function D0(){let n=innerWidth,e=innerHeight,t=n/e;yn.setPixelRatio(Math.min(devicePixelRatio||1,_n?1.75:2)*lh),yn.setSize(n,e,!1),tr.scale.x=er.scale.x=t>1.2?1.6:1,Ft.aspect=t,bh=t<.8?58:46,Md=Math.max(3.25/(Math.tan(bh*Math.PI/360)*t),8.6),Ft.updateProjectionMatrix(),Ud(),Fd=""}addEventListener("resize",D0);var Sd=n=>{let e=Ft.aspect>1;return Pn.set(Pd+Et*.6*n,Md*((e?.55:.6)-.18*n)+(b?.bus&&e?1.5:0),Md*(.8-.22*n)),Un.set(Pd*.7+Et*.6*n,.3+.3*n+(je?.5:0),-(e?4.6:Md*.17)*(1-n)),bh};function A2(n){let e=Ft.aspect<.8,t=bh,i=4.5;if(Pd=ke(Pd,Et*.16,5,n),le==="intro")t=q2(),ia.copy(Pn),fl.copy(Un),Ft.fov=t;else if(le==="menu"){let r=Math.sin(xi*.16)*.42-.18,a=e?5:4.6;Pn.set(Math.sin(r)*a+(e?0:-1.1),1.2+.12*Math.sin(xi*.3),.1-Math.cos(r)*a),Un.set(e?0:1.35,e?.78:1.18,.1),t=e?44:38,i=3}else if(le==="leave"){Sd(0);let r=vn(xi/3.2);Pn.x-=1.6*r,Pn.y-=1.2*r,Pn.z-=1.2*r,Un.x-=1.6*r,Un.z-=7*r,i=2.4}else if(le==="title"){t=Sd(0);let r=1-vn(xi/1.9);Pn.lerp(Ut.set(2.2,.9,-3.6),r*.9),Un.lerp(Ut.set(0,1.35,2),r*.9),i=30}else t=Sd(le==="over"?vn(xi/2.2):0);ha&&le!=="intro"&&(ia.copy(Pn),fl.copy(Un),Ft.fov=t,ha=!1),le!=="intro"&&(ia.lerp(Pn,1-Math.exp(-i*n)),fl.lerp(Un,1-Math.exp(-i*n)),Ft.fov=ke(Ft.fov,t,5,n)),Ue=ke(Ue,0,8,n);let s=mi.wind*.025*Math.sin(Rt.value*2.1);Ft.position.set(ia.x+y(-1,1)*Ue*.05+s,ia.y+y(-1,1)*Ue*.05,ia.z),Ci=ke(Ci,0,5,n),le==="play"&&(Ft.fov-=Ci*.9),Ft.lookAt(fl.x+y(-1,1)*Ue*.02+s,fl.y,fl.z),Ft.rotation.z+=mi.wind*.006*Math.sin(Rt.value*1.3),Ft.updateProjectionMatrix(),le==="play"&&(Ft.fov+=Ci*.9)}var $s=[],Dt=(n,e="#ffb52e",t=1500)=>{$s.push({t:n,c:e,l:t,m:t}),$s.length>3&&$s.shift()},Lt=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch{}},pi=n=>(n-2)*.35,Ri=(n,e)=>{let t=ie(n);e!==void 0&&(t.innerHTML=e),t.classList.remove("on"),t.offsetWidth,t.classList.add("on")},Xd={oldman:"#8fa2c8",raincoat:"#f0bd2c",nurse:"#4fb0ab",butcher:"#efe7da",bouncer:"#c6e03a",cop:"#5b9bea",punk:"#ff4fa0",hunter:"#ff7d2e",ronin:"#b98cff",prepper:"#c9a56a",collector:"#ff6a5c",tourist:"#7fe06a"},fy={runner:"runner",brute:"brute",courier:"bikebell",guard:"muffle",bride:"wail",crawler:"wheeze",gasser:"gurgle0"},no={oldman:"THE OLD MAN",raincoat:"THE GIRL IN THE RAINCOAT",nurse:"THE NURSE",butcher:"THE BUTCHER",bouncer:"THE BOUNCER",cop:"THE OFFICER",punk:"THE PUNK",hunter:"THE HUNTER",ronin:"THE RONIN",prepper:"THE PREPPER",collector:"THE COLLECTOR",tourist:"THE TOURIST"},dy={oldman:"Spots the fast ones early",raincoat:"Throws you a shotgun",nurse:"Brings back the fallen",butcher:"Brings a knife to every stop",bouncer:"20% chance to hit back",cop:"Shoots a zombie now and then",punk:"BACKUP fills faster",hunter:"More ammo in every gun",ronin:"60% chance to cut back",prepper:"Sets a lane on fire now and then",collector:"Picks up the crates you miss",tourist:"Stuns them with the flash"},E2=n=>n.map(e=>`<span><b style="color:${Xd[e]}">${e==="raincoat"?"RAINCOAT GIRL":no[e]}</b> ${dy[e]}</span>`).join(""),C_={inspector:"INSPECTOR: CHANGES LANE",guard:"GUARD: BREAK THE SHIELD",groom:"NEWLYWEDS: HIT BOTH",courier:"COURIER: VERY FAST",gasser:"PETROL: SHOOT IT"},L_=new Set,py=()=>py.b||=new Gn().setFromObject(ja.bus),ra=(n,e,t)=>zt.hit(n,e,t)||Te.o.visible&&Yg(py(),Te.o.position.x,Te.o.position.z,Te.o.rotation.y,n,e,t);pg((n,e)=>ra(Bt(n),e+Lr,.4));var aa={flare:["FLARE GUN","2 shots. Takes everyone around it","#ff6a3a"],hagle:["SHOTGUN","+5 shells","#ffb45a"],rifle:["AUTO RIFLE","14 rounds","#7af0dc"],liv:["REVIVE","One passenger comes back","#ff8a8a"],kaffe:["SLOW MOTION","Coffee","#e2ab70"],spray:["PUSH BACK","Shoves them back, then blows up among them","#bfe6ff"],mini:["MINIGUN","180 rounds. Finds them in every lane","#ffd23a"],kniv:["KNIFE","The next one who gets grabbed stabs back","#e4edf2"],stopp:["FULL BACKUP","The bus is ready","#ff7a5a"]},R2={},C2=n=>R2[n]||=zi(384,84,(e,t,i)=>{let[s,,r]=aa[n];e.font='900 50px "Roboto Condensed","Arial Narrow",Arial,sans-serif';let a=Math.min(t-40,e.measureText(s).width),o=(t-a)/2-18;e.fillStyle="#0c0907",e.beginPath(),e.roundRect?e.roundRect(o,4,a+36,i-8,12):e.rect(o,4,a+36,i-8),e.fill(),e.lineWidth=5,e.strokeStyle=r,e.stroke(),e.fillStyle=r,e.textAlign="center",e.textBaseline="middle",e.fillText(s,t/2,i/2+3,t-40)});function F0(n,e,t=0,i=1){if(n.rag)return;let s=n.name==="brute"||n.name==="boss"?.6:1,r=i*s,a=1.7*n.o.scale.y,o=y(-1,1),l=Math.random()<.5?10:11,c=n.name==="crawler"?.55:0,h=y(.6,1.4),u=y(-1,1)*4.5,f=y(-2,2),p=-y(7,11);n.dead=0,n.vx=n.vz=n.vy=n.spin=0,t_(n,(d,v)=>{let g=ut(v.y/a,0,1.1)+c,m=d===2||d===6?1:d===3||d===7?-1:0,_=new N(0,0,.5*(1-g*.4)),M=y(-.25,.25);return e==="bat"?(_.x+=t*r*(.5+4.2*g*g)+M,_.y+=r*(.5+1.5*g*h),_.z-=r*(.4+1.9*g*g)+m*o*1.2):e==="smash"?(_.y-=r*4.4*g,_.x+=M*2+o*.5*g,_.z+=r*(g>.7?-1.3:.9),d===l&&(_.z+=2)):e==="gun"?(_.z-=r*(.5+3*Math.exp(-((g-.76)**2)*9))*(1+m*o*.8),_.x+=o*.9*g+M,_.y+=.3*r*g,d===l&&(_.z+=1.4)):e==="bus"?(_.x+=f+M*3,_.y+=3.4+h*2.2+u*(g-.5)*.5,_.z+=p*(1+.25*(g-.5)*u*.3)):e==="throw"?(_.x+=t*r*(1.2+1.8*g),_.y+=.8*r,_.z+=i*(.4-1.6*g)):(_.x+=o*.5*g+M,_.z-=.5*g,d===l&&(_.z+=1.2)),_})}function L2(n){for(let e of Ii)if(e.grab===n){delete e.grab;let t=e.o.position;e.dead=0,F0(e,"throw",t.x<0?-1:1,1.7),t.z<9&&Wn(t.x,.9,t.z,40,5,[0,.7,.3],1.2)}}var Jc={oldman:[[.72,"clot"],[1.03,"jet"]],raincoat:[[.32,"spit"],[.57,"arc"],[.81,"spit"],[1.05,"pop"]],nurse:[[.33,"arc"],[.81,"jet"]],butcher:[[.66,"pop"]],bouncer:[[.38,"arc","mush1"],[.99,"sheet","mush3"]],cop:[[.36,"spit"],[.78,"jet"]],punk:[[.36,null,"thud"],[.9,"jet"]],hunter:[[.78,"drip"],[1.32,"jet"]],ronin:[[.31,"arc","slice"],[.82,"sheet","slice"]],prepper:[[.35,"spit"],[.65,"arc"],[.96,"jet"]],collector:[[.48,"spit"],[.96,"jet"]],tourist:[[.22,"spit"],[.54,"spit"],[.85,"arc"],[1.16,"jet"]]},P2={oldman:1.75,raincoat:1.5,nurse:1.35,butcher:1.5,bouncer:1.5,cop:1.4,punk:1.5,hunter:1.7,ronin:1.55,prepper:1.5,collector:1.5,tourist:1.45},my=(n,e)=>{delete n.held,n.dead=0;let t=n.o.position;F0(n,"throw",Math.sign(t.x-e.o.position.x)||1,y(.6,1.1))};function I2(n,e,t,i){let s=n.o.position,r=n.prey,a=n.side,o=Jc[n.name].at(-1)[0];for(n.t+=e,s.x=ke(s.x,t-a*.12,8,e),s.z=ke(s.z,i,8,e),n.o.rotation.y=ke(n.o.rotation.y,Math.PI-a*(n.t<o+.3?.72:0),14,e);n.cut<Jc[n.name].length&&n.t>=Jc[n.name][n.cut][0];){let[,l,c]=Jc[n.name][n.cut++],h=r?r.o.position:n.tyre||je?.o.position||s,u=n.low?.45:1.25;Y(c||"stab"+(Math.random()*3|0),{vol:1.05,pan:ut(s.x*.3,-1,1)}),Ue=Math.max(Ue,2.2),Lt(20),!n.tyre&&l&&P0[l]({x:h.x-a*.1,y:u,z:h.z+.15},a*.8,y(.7,1.5)*(_n?.65:1),r?.held===n?r:null),r&&r.held===n&&(n.cut===Jc[n.name].length?(my(r,n),n.name==="ronin"&&!n.low&&(r.b.head.scale.setScalar(.001),Qn("g_head",h.x,1.7,h.z,-a*2.2,4.6,-1.4),r.spray=1.2,r.jet=3.4),l==="jet"&&(r.spray=1.1,r.jet=3.6),Y("splat1",{vol:.5})):r.go("hit",{once:!0,fade:.03,rate:1.5}))}n.t>=P2[n.name]&&(n.state="ok",n.o.rotation.y=Math.PI,n.prey=null)}var P_="",Id=(n,e)=>{let t;do t=n+(Math.random()*e|0);while(t===P_);return P_=t},gy=()=>Math.random()<.16?Id("gurgle",2):Id("moan",10),by={muffle:1.8,gurgle0:1.4,gurgle1:1.25,wheeze:1.6,wail:.75},I_=1.5;function N2(n){if((I_-=n)>0)return;let e=[...xt.values()].filter(a=>a.z.d>.02&&a.z.d<1.05&&!a.z.side||a.z.d>.3);if(I_=y(.6,1.4)*ut(1.4-e.length*.09,.6,1.4),!e.length)return;let t=e[Math.random()*e.length|0],i=t.z,s=fy[i.type],r=s&&!["bikebell","runner"].includes(s)&&Math.random()<.6?s:gy();Y(r,{vol:ut(.42+i.d*.72,.4,1.1)*(by[r]||1),rate:(i.type==="brute"?.72:i.type==="runner"?1.14:1)*y(.88,1.12),pan:pi(i.kol)})}var N_=["splat0","splat1","splat2","mush0","mush1","mush2","mush3","mush0","mush1","mush2","mush3"],D_="",D2=()=>{let n;do n=N_[Math.random()*N_.length|0];while(n===D_);return D_=n},io={spawn(n){if(vd(n.type),n.type==="tyre"){let s=In("tyre"),r=b.boss;s.position.set(Bt(n.kol),.6,Hi(n.d)),Re.add(s),bn.set(n.id,{o:s,z:n,x0:je?je.o.position.x:0,t:0}),Y("bounce",{pan:pi(n.kol)});return}let e=!v0&&(R0[n.type]||[]).filter(s=>xn[s]),t=to(r2[n.type]||n.type,e?.length&&Math.random()<(e.length>1?.62:.45)?e[Math.random()*e.length|0]:void 0);t.z=n,t.off=y(-.1,.1),ty(t,n),t.x=Bt(n.kol)+t.off,t.d0=n.d,t.o.position.set(t.x+(n.side||0)*4.4,0,Hi(n.d)),t.wz=t.o.position.z,t.go(t.clip,{from:y(.8)}),xt.set(n.id,t);let i=fy[n.type]||gy();(n.type==="courier"||n.type==="runner"||Math.random()<.5)&&Y(i,{vol:n.type==="walker"||n.type==="courier"?.5:.7*(by[i]||1),pan:pi(n.kol),delay:y(.3),rate:n.type==="courier"?y(.97,1.03):void 0}),C_[n.type]&&!L_.has(n.type)&&b.intro===0&&(L_.add(n.type),Dt(C_[n.type],"#ff8a6a",2600))},push(n){let e=xt.get(n.id);e&&(pl(e,n,ee.melee?-(ee.side||0):0),e.kick=(ee.melee?ee.side||y(-1,1):y(-1,1))*.8,e.push=.3,e.go("hit",{once:!0,fade:.04}),e.stun=.42)},hurt(n){let e=xt.get(n.id);if(e){pl(e,n),e.go("hit",{once:!0,fade:.04,rate:1.6}),e.stun=.22;let t=e.o.position;Zc(t.x,1.3,t.z+.2,0,"rifle","crawler"),Y("hit1",{vol:.4})}},clang(n){let e=xt.get(n.id);Y("clang",{vol:.5,rate:y(1.1,1.4)}),e&&Ot(e.o.position.x,1.2,e.o.position.z+.6,.5,.18,.9,"#ffe6a0",0,0,!0)},unshield(n){let e=xt.get(n.id);if(!e)return;e.ex.shield&&(e.ex.shield.visible=!1);let t=e.o.position;Qn("shield",t.x,1.2,t.z+.5,y(-3,3),y(3,5),y(-3,1),!0),Y("clang",{vol:.9}),Ue=Math.max(Ue,2.6),Dt("SHIELD BROKEN")},swap(n){xt.get(n.id)&&Y("whistle",{vol:.45,pan:pi(n.kol)})},mad(n){Y("scream",{vol:.6,pan:pi(n.kol)}),Dt("NOW YOU MADE IT PERSONAL","#ff8a6a")},swing(n,e){ee.melee=!0,ee.gun="bat";{let s=n.type==="crawler",r=s||e&&Math.random()<.6?"smash":["swing","back","swing","back","smash"][Math.random()*5|0],a=r===ee.last&&!s?{swing:"back",back:"swing",smash:"back"}[r]:r;ee.last=a,ee.side={swing:-1,back:1,smash:0}[a],ee.go(a,{once:!0,fade:.03,from:.095,rate:1.05}),ee.busy=a==="smash"?.4:.35,wd=.22}let t=xt.get(n.id)?.o.position||bn.get(n.id)?.o.position||je?.o.position||ee.o.position,i=n.type!=="tyre"&&!n.shield;if(Y("swing",{vol:.4}),i){let s={pan:pi(n.kol),rate:n.type==="brute"||!n.type?.78:void 0};Y(D2(),{...s,rate:(s.rate||1)*y(.9,1.12),vol:e?1.25:1.05}),Y("hit"+(Math.random()*3|0),{...s,vol:.5})}else Y("bounce",{vol:.8,pan:pi(n.kol)});(n.type==="brute"||!n.type)&&Y("thud",{vol:.7}),Ue=Math.max(Ue,e?3.6:1.8),i&&Wn(t.x,n.type==="crawler"?.45:1.5,t.z+.2,y(5,e?34:20),5,[(ee.side??-1)*.7,.45,-.1],1.1),e?(Y("perfect",{vol:.55,rate:1}),Dt("PERFECT","#8ff0dc",900),Lt(25)):Lt(14)},flare(n){ee.melee=!1,ee.gun="flare",ee.go("fire",{once:!0,fade:.03,rate:.9}),ee.busy=.42;let e=Bt(b.kol);Et=e,Zt.t=0,Zt.z=n,Zt.from.set(e+.28,1.55,-1.1),Zt.o.visible=!0,St.position.set(e+.2,1.6,-1.3),St.intensity=120,ti.position.set(e+.3,1.55,-1.1),ti.material.opacity=1,ti.scale.setScalar(2.4),Ot(e+.3,1.55,-1.3,1.2,1,.5),Y("flare",{vol:1}),Ue=Math.max(Ue,3),Lt(30)},can(n,e){mh();let t=In("p_spray");t.scale.setScalar(1.15),Re.add(t),Rr={o:t,at:e,x:Bt(b.kol)+.42,to:[0,-9],late:0}},canboom({kol:n,d:e}){let t=Rr?.to[0]??Bt(n),i=Rr?.to[1]??Hi(e);mh(),md(t,i,.85);for(let s=0;s<7;s++){let r=s*.9;Ot(t+Math.cos(r)*.7,y(.4,1.6),i+Math.sin(r)*.7,y(1.7,3),y(.9,1.4),1,"#ffffff",Math.cos(r)*2.2,Math.sin(r)*2.2)}Qn("g_arm",t,1,i,y(-3,3),y(4,6),y(-2,2)),Y("boom",{vol:1.05,rate:1.18}),Y("clang",{vol:.6,rate:.7,delay:.03}),Lt([35,20,45]),Dt("KABLAM","#ff6a5a",900),Ue=Math.max(Ue,5.5),Ci=Math.max(Ci,3),Ln(t,i,1.8)},flareboom({kol:n,d:e}){let t=Bt(n),i=Hi(e);Zt.o.visible=!1,md(t,i,1.45),St.color.set("#ff7a4a"),St.intensity=95,Y("bigboom",{vol:1.25}),Lt([50,30,90]),Dt("KABOOM","#ff7a3a",1100),as=Math.max(as,.7),Ci=Math.max(Ci,6),oa=Math.max(oa,130),Ue=Math.max(Ue,12),Ln(t,i,2.4);for(let s=0;s<14;s++){let r=y(6.3),a=y(2,7);ii.push({x:t,y:y(.3,1.2),z:i,vx:Math.cos(r)*a,vy:y(2,8),vz:Math.sin(r)*a,l:y(.6,1.5)})}for(let s=0;s<7;s++){let r=s*.9,a=y(.6,1.5);Ot(t+Math.cos(r)*a,y(.2,.9),i+Math.sin(r)*a,y(1.4,2.4),y(.5,1),.9,s%2?"#ff5a22":"#ffc45a",0,0,!0)}Ya.push({x:t,z:i,l:2.6})},calm(){document.body.classList.remove("rage"),Dt("BACK TO WORK","#e0b080",900)},shotgun(n){ee.melee=!1,ee.gun="shotgun",ee.go("fire",{once:!0,fade:.03}),ee.busy=.3,F_(n,1),Y("shotgun"),Y("pump",{vol:.55,delay:.26}),setTimeout(Qg,330),Ue=4.6,Lt([20,20,35])},rifle(n){ee.melee=!1,ee.gun="rifle",ee.go("fire",{once:!0,fade:.02,rate:2.2}),ee.busy=.14,F_(n,.55),Y("rifle",{vol:.62}),Qg(),Ue=Math.max(Ue,1.3),Lt(8)},kill(n,e,t){if(n.type!=="tyre"&&vd(n.type,1),n.type==="tyre"){let f=bn.get(n.id);if(f&&je&&(e==="bat"||e==="perfect")){bn.delete(n.id),bn.set("b"+n.id,f),f.back=0,f.from=f.o.position.clone();return}f&&(bn.delete(n.id),Re.remove(f.o),Qn("tyre",f.o.position.x,.8,f.o.position.z,y(-5,5),y(4,7),y(-9,-4),!0));return}let i=xt.get(n.id);if(!i)return;xt.delete(n.id);let s=i.o.position,r=n.type==="crawler",a=r?.4:n.type==="brute"?1.5:1.25,o=e==="bat"||e==="perfect",l=o?ee.side??-1:0;if(Math.random()<.5&&Y(Id("death",4),{vol:.8,rate:(n.type==="brute"?.7:1)*y(.88,1.15),pan:pi(n.kol),delay:.03}),e==="knife")return;if((t||Math.random()<.6)&&Ln(s.x,s.z-.3,t?2.2:y(.7,1.8)),e!=="fire"&&(pl(i,null,-l,o?1.5:1.15),(o||e==="shotgun")&&pl(i,null,0,1.25)),(e==="shotgun"||e==="rifle")&&Y("splat"+(Math.random()*3|0),{vol:.4,delay:.07,pan:pi(n.kol)}),t&&(Ad++,nd()&&zg(),f2(s.x,a,s.z),Ad%2&&u0(1),Y("gore"+(Math.random()*2|0),{vol:e==="bat"||e==="perfect"?.95:.6,delay:e==="bat"||e==="perfect"?0:.08,pan:pi(n.kol)}),Ue=Math.max(Ue,3.4)),i.ex.bike?.visible&&(i.ex.bike.visible=!1,Y("bellding",{vol:.55,delay:.32,rate:y(.9,1),pan:pi(n.kol)}),Qn("bike",s.x,.7,s.z,y(-3,3),y(3,6),y(-5,-1),!0)),i.ex.shield?.visible&&(i.ex.shield.visible=!1,Qn("shield",s.x,1.2,s.z,y(-3,3),4,-3,!0)),e==="shotgun"||e==="blast"||n.type==="gasser"||t&&e!=="bus"||e==="bus"&&Math.random()<.45){let f=e==="bus"?2.1:e==="blast"||n.type==="gasser"?1.7:e==="shotgun"?1.35:1;["g_head","g_arm","g_arm","g_leg","g_leg","g_chest"].forEach((p,d)=>{r&&p==="g_leg"||Qn(p,s.x+y(-.2,.2),a+[.45,.15,.1,-.6,-.6,0][d]*(r?.2:1),s.z,(y(-2.6,2.6)+l*2)*f,y(2,5.2)*f,y(-5.5,-1)*f)}),t&&Wn(s.x,a,s.z,60,6,[l*.6,.6,-.7],1.35),Zc(s.x,a,s.z,l,e,n.type),si(i);return}let c=e==="bus"?4:1;i.vx=(l||(e==="bus"?y(-1,1):0))*y(1.2,2.2)*(n.type==="brute"?.4:1)*c,i.vz=-y(1.4,2.4)*c,i.vy=e==="bus"?y(3,6):0;let h=i.vx,u=i.vz;if(F0(i,e==="bus"?"bus":o?ee.side===0?"smash":"bat":["rifle","cop","mini"].includes(e)?"gun":"drop",l,e==="perfect"?y(1.5,2):e==="bat"?y(.9,1.4):e==="mini"?y(1,1.5):y(.8,1.2)),i.vx=h,i.vz=u,Ii.push(i),e==="perfect"||e==="bat"&&Math.random()<.3)i.b.head.scale.setScalar(.001),Qn("g_head",s.x,r?.5:a+.4,s.z,l*y(3,5),y(3,5),y(-3.5,-1)),i.spray=y(.5,1);else if(Math.random()<.28){let f=Math.random()<.5?"L":"R";u2(i,"uarm"+f),Qn("g_arm",s.x,a+.2,s.z,l*y(1,4)+y(-1,1),y(2,5),y(-4,-1))}Zc(s.x,a+.2,s.z,l,e,n.type,i),Ln(s.x+i.vx*.34,s.z+i.vz*.3,y(.8,1.7),.34,Math.random()<.5?h0:ph,sh(i.vx,i.vz))},growl(n){Y(Id("growl",4),{vol:.9,rate:(n.name==="brute"?.68:n.name==="runner"?1.18:1)*y(.9,1.1),pan:pi(n.z.kol)})},boom(n){md(Bt(n.kol),Hi(n.d),1.1),Y("boom",{vol:1.15,rate:y(.92,1.06)}),oa=Math.max(oa,90),Ya.push({x:Bt(n.kol),z:Hi(n.d),l:1.8}),Lt([40,30,60]),Dt("BOOM","#ff8a4a",900)},gorefeast(){Ad=0,Rt.value-Cd>.9&&!nd()&&(sd(),Ci=Math.max(Ci,5)),Y("thunder",{vol:.35,rate:1.5}),Y("gore0",{vol:1.1,rate:.8}),u0(4),Lt([30,20,60])},combo(n){if(Dt(n+" IN A ROW","#8ff0dc"),n>=100)return ay(n);let e={10:"ON A ROLL",20:"NO BRAKES",30:"FULL SPEED",50:"UNSTOPPABLE",75:"OUT OF CONTROL"}[n];e&&pd(n>=50?2:n>=20?1:0,e,n+" in a row")},multi(n){pd(n===4?0:1,{4:"MULTIKILL",5:"MASSACRE",6:"CLEAN SWEEP"}[n],{4:"Four at once",5:"Five at once",6:"Backup got them all"}[n])},perfects(n){pd(n>=8?2:n>=5?1:0,"PERFECT x"+n,"Dead on time")},lost(n,e){G_("f:"+e),dh("x:"+e);let t=He[e],i=xt.get(n.id);xt.delete(n.id);let s=bn.get(n.id);if(s&&(bn.delete(n.id),s.z={d:9},s.gone=1,bn.set("x"+n.id,s)),t.state="taken",t.t=0,t.go("taken",{once:!0,fade:.1}),i){if(i.grab=t,i.dead=0,Ii.push(i),i.ex.bike&&(i.ex.bike.visible=!1),i.ex.shield?.visible){i.ex.shield.visible=!1;let r=i.o.position;Qn("shield",r.x,1.1,r.z,(r.x<0?-1:1)*2.6,3.4,-1.5,!0)}i.go(i.c.grab?"grab":"walk",{fade:.1})}Y(e==="oldman"?"scream2":"scream",{vol:.95}),Y("hit2",{vol:.7,delay:.25}),Y("munch",{vol:.95,delay:.7,pan:ut(t.o.position.x*.3,-1,1)}),Ue=6,Ri("hurt"),Lt([80,40,120,40,80]),Ri("scream",Nc()?`<b>${no[e]}</b><i>got eaten. Hold the line!</i>`:`<b>NOBODY LEFT</b><i>${b.lv==="night"?"The bus is empty.":"The line is lost. Back to stop 1."}</i>`),b.over&&i3()},slip(n){let e=xt.get(n.id);e&&(xt.delete(n.id),e.grab=null,e.dead=0,Ii.push(e))},stab(n,e,t){let i=He[e],s=xt.get(n.id),r=bn.get(n.id),a=i.slot>.5?-1:1;if(xt.delete(n.id),Object.assign(i,{state:"stab",t:0,cut:0,side:a,prey:s||null,low:n.type==="crawler"||!!r,tyre:null}),e!=="bouncer"&&i.wear("knife",e==="ronin"?bl("katana",1.12,.06):bl(e==="butcher"?"cleaver":"knife")),i.go(i.low?"stablow":"stab",{once:!0,fade:.08}),r&&(bn.delete(n.id),i.tyre={x:r.o.position.x,z:r.o.position.z},Re.remove(r.o),Qn("tyre",r.o.position.x,.5,r.o.position.z,y(-1,1),1.5,-1,!0),Y("hiss",{vol:.7,delay:.3})),s){if(s.held=i,s.dead=0,Ii.push(s),s.ex.bike&&(s.ex.bike.visible=!1),s.ex.shield?.visible){s.ex.shield.visible=!1;let o=s.o.position;Qn("shield",o.x,1.2,o.z,a*3,4,-2,!0)}s.go(s.c.idle?"idle":"walk",{fade:.1,rate:1})}e==="bouncer"?Y("swing",{vol:.8,delay:.2}):e==="ronin"?Y("katana",{vol:.95,rate:1}):Y("shing",{vol:.85}),Dt(e==="ronin"?"CUT DOWN":t?"NOT TONIGHT":e==="bouncer"?"HIT BACK":"STABBED BACK","#dfe8ee",1600),Ri("scream",`<b style="color:#9ff0c0">${no[e]}</b><i>${e==="bouncer"?"clubbed it":e==="butcher"?"chopped it":e==="ronin"?"cut it down":"stabbed it"} and survived</i>`),Ue=Math.max(Ue,2.5),Lt([15,30,30])},cop(n){let e=He.cop;!e||e.state!=="ok"||(e.shootT=1.1,e.mark=n.id!==void 0?xt.get(n.id)||null:je,e.go("shoot",{once:!0,fade:.1}))},copshot(n){let e=He.cop,t=xt.get(n.id);if(!e?.ex.pistol||!t)return;let i=e.ex.pistol.getWorldPosition(new N),s=t.o.position,r=n.type==="crawler"?.4:1.35;Y("pistol",{vol:.9,rate:.95+Math.random()*.1,pan:ut(i.x*.3,-1,1)}),la.position.set((i.x+s.x)/2,(i.y+r)/2,(i.z+s.z)/2),la.lookAt(s.x,r,s.z),la.scale.set(1,1,Math.hypot(s.x-i.x,r-i.y,s.z-i.z)),la.material.opacity=.95,ti.position.copy(i),ti.position.z-=.3,ti.material.opacity=1,ti.scale.setScalar(.9),Ot(i.x,i.y,i.z-.35,.4,.5,.4),Ue=Math.max(Ue,.8)},molotov(n){let e=He.prepper;!e||e.state!=="ok"||(e.shootT=1.2,e.mark=n.t?xt.get(n.t.id)||null:je,e.ex.bottle.visible=!0,e.go("throw",{once:!0,fade:.1}),Kt={m:n,t:0,out:!1},Y("lighter",{vol:.8,delay:.12}))},molhit(n){Kt&&(Kt.o.visible=!1),Kt=null;let e=Bt(n.kol);Ar.q=n,Ar.t=0,Ar.x=e,Ar.o.visible=!0,St.position.set(e,1.4,n.z),St.intensity=120,Ya.push({x:e-1.1,z:n.z,l:.9},{x:e+1.1,z:n.z,l:.9}),Y("molotov",{vol:1.05,pan:pi(n.kol)}),Ue=Math.max(Ue,3.5),Lt([30,20,30]),Dt("MOLOTOV","#ffb04a",1100);for(let t=0;t<14;t++){let i=y(6.3),s=y(1,4);ii.push({x:e,y:.4,z:n.z,vx:Math.cos(i)*s,vy:y(2,6),vz:Math.sin(i)*s,l:y(.4,1.1)})}vi.push({x:e,z:n.z,s:2.3,r:y(6.3),g:0,kind:1,c:1,soot:!0})},fireout(){Ar.q=null},back(n){let e=He[n];L2(e),e.reset(),C0(e),e.o.rotation.y=Math.PI,e.state="ok",e.o.position.set(e.slot*2.2,0,7.5),e.go("walk",{rate:2})},drop(n){G_("p:"+n.type);let e=new qt,t=In(n.type==="flare"?"p_hagle":"p_"+n.type),i={flare:"#ff5a2a",liv:"#ff5a5a",hagle:"#ffb45a",rifle:"#7af0dc",kaffe:"#d9a066",spray:"#bfe6ff",kniv:"#e4edf2",stopp:"#ff6a4a",mini:"#ffd23a"}[n.type];e.add(t);let s=new ht(Ks,ul(Ei,i,.75));s.scale.set(1.7,1,1.7),s.position.y=.02,s.renderOrder=3;let r=new pn(js(Ei,i,.42));if(r.scale.set(.7,3.4,1),r.position.y=1.3,e.add(s,r),["hagle","rifle","flare","mini"].includes(n.type)){let o=n.type==="flare",l=n.type==="mini"?ey():In(o?"flaregun":n.type==="hagle"?"shotgun":"rifle");l.scale.setScalar(o?1.75:1.02),l.rotation.set(o?1.2:.35,0,Math.PI/2),l.position.set(o?.3:.4,o?.5:.47,.1),t.add(l)}let a=new pn(new Ui({map:C2(n.type),transparent:!0,depthTest:!1,depthWrite:!1,fog:!1}));a.renderOrder=8,a.position.y=1.25,e.add(a),e.scale.setScalar(1.12),t.rotation.y=y(-.5,.5),e.position.set(Bt(n.kol),cn(Bt(n.kol)),Hi(n.d)),Re.add(e),ni.set(n.id,{o:e,d:n,tag:a})},pickup(n){dh("p:"+n.type);let e=ni.get(n.id);e&&(Re.remove(e.o),ni.delete(n.id));let t=n.type,i=[aa[t][0],aa[t][2]],s={hagle:`+${wi().hagle} shells`,rifle:`${wi().rifle} rounds`,flare:`${wi().flare} shots. Takes everyone around it`}[t];if(Dt(...i),Lt([10,15,10]),Ri("got",`${["hagle","rifle","flare","kniv","mini"].includes(t)?`<img src="assets/w_${{hagle:"shotgun",kniv:"knife"}[t]||t}.webp" alt="">`:""}<b style="color:${aa[t][2]}">${aa[t][0]}</b><i>${s||aa[t][1]}</i>`),t==="liv")Y("heal",{rate:1});else if(t==="kaffe")Y("slurp");else if(t==="spray"){Y("spray");for(let r=0;r<9;r++)Ot(Et+y(-2.4,2.4),y(.4,1.4),y(-3,-.4),y(1.4,2.4),y(.7,1.2),.8,"#eef6fc",y(-1,1),y(-7,-3))}else t==="kniv"?Y("shing",{vol:.7}):Y("pickup",{rate:1}),(t==="hagle"||t==="rifle")&&Y("pump",{vol:.7,delay:.1}),t==="mini"&&(Y("legend",{vol:.8}),pd(1,"MINIGUN","Hold on"),Lt([30,30,30,30,90])),t==="stopp"&&Y("pling",{delay:.1})},spinup(){Y("minispin",{vol:.9})},spindown(){Y("minidown",{vol:.85}),qa=0},mini(n,e){let t=xt.get(n.id),i=t?t.o.position:bn.get(n.id)?.o.position||je?.o.position;if(!i)return;ee.melee=!1,ee.gun="mini",ee.busy=.12,ee.go("gunwalk",{fade:.08,rate:.5}),Et=Bt(b.kol),qa=.16,_y=Math.atan2(i.x-Et,-(i.z-Lr)),Rt.value-O_>.42&&(O_=Rt.value,Y("mini",{vol:.95,rate:1}));let s=Zs.b.localToWorld(Ut.set(0,.64,0)),r=s.x,a=s.y,o=s.z,l=n.type==="crawler"?.35:n.type==="brute"?1.4:1.15,c=e%5<2,h=i.x+(c?y(-.9,.9):y(-.12,.12)),u=c?.02:l+y(-.35,.35),f=i.z+(c?y(-1.2,1.6):.1);U2(r,a,o,h,u,f),ti.position.set(r,a,o-.12),ti.material.opacity=1,ti.scale.setScalar(y(1.3,2.4)),St.color.set("#ffc46a"),St.position.set(r,a+.1,o-.5),St.intensity=y(50,95),k2(h,u+.06,f,c?y(.55,1):y(.35,.6));let p=c?10:5;for(let d=0;d<p;d++){let v=y(1.5,5.5),g=y(6.3);ii.push({x:h,y:u+.03,z:f,vx:Math.cos(g)*v*.8,vy:y(1.4,c?6:3),vz:Math.sin(g)*v*.8+1.2,l:y(.2,.55),k:1.7})}c?(B2(h,f),Ot(h,.2,f,y(.5,.9),y(.25,.45),.62,"#8f867c",y(-.4,.4),y(0,.8)),e%6===1&&Js.push({x:h,y:.08,z:f,vx:y(-2,2),vy:y(2,5),vz:y(-.5,2.5),s:y(.018,.045),r:y(6),w:y(-12,12),l:1.2}),e%4===1&&Y("ricochet",{vol:.32,rate:y(.8,1.35),pan:pi(n.kol??2)})):(Wn(h,u,f,_n?4:7,y(1.6,3.2),[y(-.4,.4),.5,-.7],.8),t&&(t.kick=y(-.55,.55),e%2===0&&(t.go("hit",{once:!0,fade:.03,rate:2.2}),t.stun=.12))),e%2===0&&Qg(),Ue=Math.max(Ue,1.9),e%5===0&&Lt(12)},fetch(n){let e=He.collector,t=ni.get(n.id);!e||e.state!=="ok"||(e.shootT=.98,e.mark=null,e.fetch=n,e.go("pick",{once:!0,fade:.1}))},fetched(n){let e=He.collector,t=ni.get(n.id);e&&(e.fetch=null),Dt("GOT IT FOR YOU","#ff9a8c",1200),Y("swing",{vol:.5}),t&&(ni.delete(n.id),t.tag.visible=!1,yl.push({o:t.o,t:0,from:[t.o.position.x,.8,t.o.position.z]}))},snap(){let n=He.tourist;!n||n.state!=="ok"||(n.shootT=1.05,n.mark=null,n.go("snap",{once:!0,fade:.1}),Y("camwind",{vol:.6}))},flashed(n){let e=He.tourist;if(Y("camera",{vol:1}),e?.ex.camera){let t=e.ex.camera.getWorldPosition(new N);Cn.position.copy(t),Cn.life=1,Cn.k=.9,St.color.set("#e8f0ff"),St.position.set(t.x,t.y+.4,t.z-1.4),St.intensity=130}as=Math.max(as,1.5),Lt([20,10,20]),Dt("SAY CHEESE","#eaf4ff",1200);for(let t of n){let i=xt.get(t.id);i&&(i.stun=1.9,i.go("hit",{once:!0,fade:.06,rate:.32}))}},dropgone(n){let e=ni.get(n.id);e&&(e.gone=1)},toss(n){let e=ni.get(n.id);e&&(e.fly=0,e.from=He.raincoat.o.position.clone()),Dt("SHOTGUN INCOMING","#ffb45a",2e3),Y("swing",{vol:.5}),Y("thud",{vol:.35,delay:.6,rate:1.5})},move(){Y("step"+(Math.random()*2|0),{vol:.6})},lightning(){mi.rain&&(ch=1,Y("thunder",{vol:.8,delay:.35,rate:1}))},slowend(){Dt("BACK TO WORK","#e0b080",900)},charged(){Dt("BACKUP READY","#ff8a6a",2200),Za("ram",0)||Ri("scream","<b>BACKUP READY</b><i>Press BACKUP. The bus runs over everyone in the street.</i>"),Y("pling",{rate:1.25}),Y("horn",{vol:.42,rate:1.12,delay:.18}),Lt([18,60,18])},bus(){Cr("ram",1),Y("backup",{vol:1.15,rate:1}),jt.blind("EXPRESS"),Lt([30,60,200])},bump(){Y("thud",{vol:.3,rate:1.3}),Ue=Math.max(Ue,1.2),Lt(12)},hold(){Dt("HOLD THE DOORS","#8ff0dc",3e3),Y("pling"),Y("hiss",{delay:.3})},board(n,e){let t=He[n];t.state="board",t.t=0,Dt("ONE ABOARD +"+e,"#8ff0dc",1200)},cleared(){t3()},boss(n,e){if(e==="enter")vd("boss"),je=to("boss"),je.o.scale.setScalar(1.12),je.x=0,je.o.position.set(0,0,-30),je.go("walk"),Dt("THE DISPATCHER","#ff6a5a",3600),Ri("scream","<b>THE DISPATCHER</b><i>You are not on the roster.</i>"),Y("roar",{vol:.7}),ie("bossbar").hidden=!1;else if(je){let t={roar:["roar",1.7],throw:["throw",1],aim:["idle",0],windup:["roar",1],charge:["walk",0],stun:["hit",.7],retreat:["walk",0]}[e];t&&(t[1]?je.go(t[0],{once:!0,rate:e==="throw"&&n.hp<n.max/2?1.25:e==="windup"?1.6:1}):je.go(t[0],{rate:e==="charge"?2.6:1})),(e==="roar"||e==="windup")&&Y(e==="roar"?"roar":"roar2")}},aim(n,e){uy=n,gh=e?1.5:1.1,e?Dt("HIT HIM!","#ff6a5a",1300):b.told||(b.told=!0,Dt("HIT THE TYRES","#ffb52e",3e3),Ri("scream","<b>HIT THE TYRES</b><i>Stand in front of them. They fly back at him.</i>"))},bosshit(n,e){if(!je)return;(je.hits=(je.hits||0)+1)%4===0&&pl(je,null,0,1.3);let t=je.o.position;e==="rifle"?Wn(t.x,1.9,t.z+.6,y(6,16),5,[0,.4,-.6],1.3):Zc(t.x,1.9,t.z+.6,y(-.8,.8),e,"brute"),e!=="rifle"?(je.go("hit",{once:!0,fade:.04,rate:.8}),Y("roar2",{vol:.8}),Ue=Math.max(Ue,4)):Y("hit1",{vol:.35})},bossdead(){vd("boss",1),je&&(je.go("die",{once:!0,rate:.7}),je.dead=1,md(je.o.position.x,je.o.position.z,1.3)),Y("roar",{rate:.7}),Y("boom",{delay:.5}),ie("bossbar").hidden=!0,Ys=.001,Dt("SUNRISE","#ffe08a",4e3),Rn("dawn"),gh=0},leg(n,e){e&&dh("f:"+e),ie("fade").classList.add("on"),Y("hiss"),Wa={n,f:e,t:.42}},go(){}},ch=0,Wa=null;function F_(n,e){St.color.set("#ffcf86");let t=(xt.get(n.id)||bn.get(n.id)||je)?.o.position||ee.o.position,i=Bt(b.kol);Et=i,St.position.set(i+.1,1.6,-1.2),St.intensity=95*e,ti.position.set(i+.3,1.5,-1),ti.material.opacity=1,ti.scale.setScalar(e>.8?2.1:1.2),e>.8&&Ot(i,1.5,-1.4,.9,.9,.4);let s=Math.max(.5,-1.1-t.z);rr.position.set(i,1.38,-1.1-s/2),rr.scale.set(1,1,s),rr.material.opacity=e>.8?.5:.95}var wd=0,m0=7,xy=4,Kd=(m0-1)*xy+1,na=[],wl=new on,vy=new Float32Array(Kd*6),g0=new Float32Array(Kd*2);wl.setAttribute("position",new dn(vy,3));wl.setAttribute("k",new dn(g0,1));wl.setIndex(Array.from({length:Kd-1},(n,e)=>[e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2]).flat());var xh=new ht(wl,new nn({transparent:!0,depthWrite:!1,side:At,vertexShader:"attribute float k; varying float v; void main(){ v = k; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float v; void main(){ gl_FragColor = vec4(.80,.84,.92, v*v*.24); }"}));xh.frustumCulled=!1;xh.visible=!1;Re.add(xh);var F2=(n,e,t,i,s)=>.5*(2*e+(t-n)*s+(2*n-5*e+4*t-i)*s*s+(3*e-n-3*t+i)*s*s*s);function O2(n){if(wd=Math.max(0,wd-n),wd>0&&xl.visible?(ee.o.updateMatrixWorld(!0),na.unshift([xl.localToWorld(new N(0,.7,0)),xl.localToWorld(new N(0,.34,0))])):(na.pop(),na.pop()),na.length>m0&&(na.length=m0),xh.visible=na.length>2,!xh.visible)return;let e=na.length,t=i=>na[ut(i,0,e-1)];for(let i=0;i<Kd;i++){let s=i/xy,r=Math.min(Math.floor(s),e-1),a=r>=e-1?0:s-r,[o,l,c,h]=[t(r-1),t(r),t(r+1),t(r+2)];for(let f=0;f<2;f++)for(let[p,d]of[[0,"x"],[1,"y"],[2,"z"]])vy[i*6+f*3+p]=F2(o[f][d],l[f][d],c[f][d],h[f][d],a);let u=Math.max(0,1-s/(e-1));g0[i*2]=u,g0[i*2+1]=u*.2}wl.attributes.position.needsUpdate=wl.attributes.k.needsUpdate=!0}var qa=0,O_=-9,_y=0,hh=0,e0=0,yl=[],b0=Array.from({length:5},()=>{let n=rr.clone();return n.material=rr.material.clone(),n.material.color.set("#ffd98a"),Re.add(n),n}),U_=0;function U2(n,e,t,i,s,r){let a=b0[U_=(U_+1)%b0.length];a.position.set((n+i)/2,(e+s)/2,(t+r)/2),a.lookAt(i,s,r),a.scale.set(1.5,1.5,Math.hypot(i-n,s-e,r-t)),a.material.opacity=1}var x0=Array.from({length:9},()=>{let n=new pn(new Ui({map:Ei,color:"#ffdf9a",transparent:!0,opacity:0,depthWrite:!1,blending:es,fog:!1}));return n.life=0,Re.add(n),n}),k_=0;function k2(n,e,t,i){let s=x0[k_=(k_+1)%x0.length];s.position.set(n,e,t),s.scale.set(i,i*y(.8,1.5),1),s.life=1}var yy=70,Qs=[],Ja=new Yn(new ic(1,7).rotateX(-Math.PI/2),new Fn({color:"#0d0c0c",roughness:1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),yy);Ja.frustumCulled=!1;Ja.count=0;Ja.receiveShadow=!0;Re.add(Ja);var B2=(n,e)=>{Qs.push({x:n,z:e,s:y(.05,.1),r:y(6)}),Qs.length>yy&&Qs.shift()};function z2(n,e){for(let i of x0)i.life=Math.max(0,i.life-n/.1),i.material.opacity=i.life,i.visible=i.life>0;for(let i of b0)i.material.opacity=ke(i.material.opacity,0,30,n);let t=ee.gun==="mini";qa=Math.max(0,qa-n),e0=ke(e0,t&&b?.mini>0?qa>0?34:14:0,5,n),Zs.b.rotation.y+=e0*n,hh=ke(hh,t&&qa>0?_y:0,qa>0?22:6,n);for(let i=Qs.length-1;i>=0;i--)Qs[i].z+=e,Qs[i].z>9&&Qs.splice(i,1);Qs.forEach((i,s)=>{Wi.compose(Ut.set(i.x,cn(i.x)+.02,i.z),nr.setFromAxisAngle($a,i.r),Pi.set(i.s,1,i.s*1.25)),Ja.setMatrixAt(s,Wi)}),Ja.count=Qs.length,Ja.instanceMatrix.needsUpdate=!0;for(let i=yl.length-1;i>=0;i--){let s=yl[i];s.t+=n/.42;let r=Math.min(1,s.t);s.o.position.set(Je(s.from[0],Et,r),Je(s.from[1],1.1,r)+Math.sin(Math.PI*r)*1.3,Je(s.from[2],Lr,r)),s.o.rotation.y+=9*n,s.o.scale.setScalar(1-.55*r),r>=1&&(Re.remove(s.o),yl.splice(i,1))}}dg((n,...e)=>io[n]&&io[n](...e));var Xa=.8,Gi=0,gd=0,B_=!1,G2=(n,e)=>{let t=i=>ra(i,e+.3,.36)||ra(i,e-.5,.36)||ra(i,e-1.3,.36)||ra(i,e-2.4,.36)||ra(i,e-3.5,.36);if(!t(n))return n;for(let i=1;i<14;i++)for(let s of n>0?[-1,1]:[1,-1]){let r=n+s*i*.3;if(Math.abs(r)<2.8&&!t(r))return r}return n};function H2(n,e,t){let i=Tr?Tr.x:e&&!["menu","intro"].includes(le)?Bt(e.kol):0,s=Et;le!=="intro"&&(Et=Tr?Et+ut(i-Et,-3.4*n,3.4*n):ke(Et,i,26,n),dd=ke(dd,(Et-s)/Math.max(n,.001),14,n),ee.o.position.x=Et,ee.o.position.y=ke(ee.o.position.y,cn(Et)-.008,22,n),ee.o.rotation.set(0,Math.PI-ut(dd*(Tr?.4:.05),-1.3,1.3),ut(dd*.022,-.22,.22)*-1),Tr&&Math.abs(Et-i)<.05&&(ee.o.visible=!1));let r=e&&le==="play"?e.shot?"flare":Fc()||"bat":ee.gun||"bat",a=Xa<.12&&le!=="menu"&&!Tr;r!=="bat"&&!(ee.melee&&ee.busy>0)&&(ee.gun=r),B_=!!(e&&t&&(e.z.some(p=>!p.d\u00F8d&&p.d>.6)||e.boss)),ee.busy>0?(ee.busy-=n,ee.busy_()):le!=="intro"&&(ee.gun=r,le!=="over"&&a&&!B_&&ee.c.rest?ee.ease(n,r==="bat"?"rest":"gunrest"):le!=="over"&&(ee.busy_(),ee.go(r==="bat"?a?"idle":"walk":"gunwalk",{fade:.16,rate:Tr?2:le==="menu"?.8:r!=="bat"&&a?.25:1.1}))),xl.visible=ee.gun==="bat",eh.visible=ee.gun==="shotgun",th.visible=ee.gun==="rifle",nh.visible=ee.gun==="flare",Zs.visible=ee.gun==="mini",ee.straight(),ee.mx.update(n),ee.bend();{let p=ee.gun!=="bat",d=ee.busy>0;gd=ke(gd,p?d?-.42:-.68:0,d?26:9,n),Math.abs(gd)>.01&&ee.b.chest.rotateY(gd),Math.abs(hh)>.01&&(ee.b.hips.rotateY(-hh*.35),ee.b.chest.rotateY(-hh*.65))}let o=null;if(e&&t)for(let p of e.z)p.d>.8&&p.kol!==e.kol&&!p.d\u00F8d&&(!o||p.d>o.d)&&(o=p);let l=!!o;o&&(o={id:o.id,d:o.d,x:Bt(o.kol)});let c=ot.map(p=>He[p]);if(le!=="intro")for(let p of ot){let d=He[p];if(d.state==="gone")continue;let v=d.o.position;if(d.state==="ok"){let g=le==="menu",m=g?d.slot*1.35:d.fetch?Bt(d.fetch.kol)-.2:G2(d.slot+Et*.22,v.z),_=g?1.35+(d.z0-2.6)*1.2:d.fetch?ut(Hi(d.fetch.d)+.75,1.5,d.z0):d.z0;if(d.fetch&&(v.x=ke(v.x,m,8,n),v.z=ke(v.z,_,7,n)),v.x=ke(v.x,m,ra(v.x,v.z-.8,.36)?9:2.4,n),v.z=ke(v.z,_,2.2,n),d.shootT>0){d.shootT-=n;let M=d.mark?.o.position;if(M){let S=Math.atan2(M.x-v.x,M.z-v.z);S<0&&(S+=2*Math.PI),d.o.rotation.y=ke(d.o.rotation.y,d.shootT>.3?S:Math.PI,12,n)}d.shootT<=0&&(d.o.rotation.y=Math.PI)}else a&&!d.fetch&&!l&&Math.abs(v.z-_)<.5?(d.ease(n),d.o.rotation.y=ke(d.o.rotation.y,Math.PI+(d.face||0),2.2,n)):(d.busy_(),d.o.rotation.y!==Math.PI&&(d.o.rotation.y=Math.abs(d.o.rotation.y-Math.PI)<.02?Math.PI:ke(d.o.rotation.y,Math.PI,7,n)),d.go(a?d.c.rest?"rest":"idle":"walk",{fade:.25,rate:v.z>_+.5?2:1}));d.name!=="cop"&&d.name!=="ronin"&&!d.fetch&&!(d.shootT>0)?d.fright(n,o,c):d.brave()}else if(d.brave(),d.state==="stab")I2(d,n,d.slot+Et*.22,d.z0);else if(d.state==="board"){d.t+=n;let g=Te.o.position.x+1.35,m=Te.o.position.z+.3,_=g-v.x,M=m-v.z,S=Math.hypot(_,M);d.o.rotation.y=Math.atan2(_,M),d.go("walk",{rate:2.1}),S<.15||d.t>4?(d.state="gone",d.o.visible=!1,Y("pling",{vol:.6})):(v.x+=_/S*Math.min(S,2.6*n),v.z+=M/S*Math.min(S,2.6*n))}else d.t+=n;d.ex.knife&&(d.ex.knife.visible=d.state==="stab"),d.ex.hilt&&(d.ex.hilt.visible=d.state!=="stab"),d.ex.bottle&&d.state!=="ok"&&(d.ex.bottle.visible=!1),d.ex.pistol&&(d.ex.pistol.visible=d.state!=="stab"),v.y=cn(v.x)-.008,v.z>11&&(d.o.visible=!1),d.mx.update(n)}let h=e&&e.slow>0?.5:1;t&&e.intro===0&&N2(n);for(let p of xt.values()){let d=p.z,v=Hi(d.d),g=p.o.position;p.push>0?(p.push-=n,g.z=ke(g.z,v,14,n)):g.z=v;{let _=Bt(d.kol)+p.off,M=8.5;p.sv=(p.sv||0)+(M*M*(_-p.x)-2*M*(p.sv||0))*Math.min(n,.033),p.x+=p.sv*Math.min(n,.033)}let m=d.side?1-vn((d.d-p.d0)/.2):0;if(g.x=p.x+(d.side||0)*4.4*m,g.y=cn(g.x)-.008,m>0&&zt.name==="bridge"){let _=(Math.abs(g.x)-5.3)/.85;g.y+=_>0?1.42-_*1.5:1.42*Math.exp(-_*_*2.2),p.o.rotation.x=.55*Math.exp(-_*_*2)}else p.o.rotation.x&&(p.o.rotation.x=0);if(p.stun>0)p.stun-=n;else if(t){let _=Math.max(.15,(v-p.wz)/Math.max(n,.001)-Xa);p.v=ke(p.v??_,_,6,n),p.go(p.clip,{rate:p.clip==="ride"?1.2*h:ut(p.v/a0[p.name]*.92,.5*h,2.1)})}if(p.wz=v,p.o.rotation.y=m>.02?-d.side*1.2*m:ut((Et-g.x)*.1,-.35,.35)*ut(d.d,0,1)+(p.yaw=ke(p.yaw||0,ut(p.sv*.2,-.5,.5),9,n)),p.ex.shield?.visible&&(p.ex.shield.position.y=1.16+.02*Math.sin(Rt.value*7)),p.straight(),(t||le==="leave")&&p.mx.update(n),p.bend(),d.type==="courier"&&d.d>.46&&!p.near&&(p.near=!0,Y("bikebell",{vol:.8,rate:y(.98,1.05),pan:pi(d.kol)})),d.d>.74&&!p.near&&d.type!=="courier"&&(p.near=!0,Math.random()<.6&&io.growl(p)),p.u){let _=p.u,M=ut((d.d-.55)*3,0,1);_.dJaw.value=ut(.3+.34*Math.sin(Rt.value*(2.3+M*4)+_.dPh.value)+.3*Math.sin(Rt.value*5.3+_.dPh.value*2)*M+.45*M,0,1.25)}{let _=p.lean||=[y(-.13,.13),y(-.34,.34),y(6),y(.8,1.5),y(-.1,.16)],M=Math.sin(Rt.value*_[3]*2.1+_[2]);p.name!=="boss"&&!p.ex.bike?.visible&&(p.b.spine.rotateZ(_[0]+M*.05),p.b.chest.rotateX(_[4]),p.b.head.rotateZ(_[1]+M*.07)),p.kick&&(p.b.chest.rotateZ(p.kick*.75),p.b.spine.rotateZ(p.kick*.4),p.b.head.rotateZ(p.kick*.6),p.kick=Math.abs(p.kick)<.02?0:ke(p.kick,0,7,n))}}for(let[p,d]of bn){if(d.back!==void 0){d.back+=n/.42;let g=Math.min(1,d.back),m=je?.o.position;if(!m||g>=1){Qn("tyre",d.o.position.x,1.2,d.o.position.z,y(-4,4),y(3,6),y(-2,3),!0),Y("bounce",{vol:.8}),Re.remove(d.o),bn.delete(p);continue}d.o.position.set(Je(d.from.x,m.x,g),.8+Math.sin(Math.PI*g)*1.6+g*.6,Je(d.from.z,m.z,g)),d.o.rotation.x-=22*n;continue}d.t+=n;let v=d.o.position;d.gone?v.z+=9*n:v.z=Hi(d.z.d),v.x=Je(d.x0,Bt(d.z.kol??2),vn(d.t/.35)),d.gone&&(v.x=d.lx??(d.lx=v.x)),v.y=.6+Math.abs(Math.sin(d.t*5.2))*.7*Math.exp(-d.t*1.3),d.o.rotation.x+=9*n*h,v.z>12&&(Re.remove(d.o),bn.delete(p))}for(let p=Ii.length-1;p>=0;p--){let d=Ii[p];d.dead+=n;let v=d.o.position;if(d.held&&d.held.state!=="stab"&&my(d,d.held),d.held){let g=d.held;v.x=ke(v.x,g.slot+Et*.22+g.side*.5,11,n),v.z=ke(v.z,g.z0-.72,11,n),d.o.rotation.y=ke(d.o.rotation.y,-g.side*.72,12,n),v.y=cn(v.x)-.008}else if(d.grab!==void 0){let g=d.grab;g?(v.x=ke(v.x,g.o.position.x+.1,7,n),v.z=ke(v.z,g.o.position.z-.55,7,n),d.dead>.3&&d.dead<2.4&&Math.random()<n*26&&Wn(g.o.position.x,.6,g.o.position.z,3,2.6,[0,.6,0]),Math.random()<n*2.5&&Ln(g.o.position.x+y(-.4,.4),g.o.position.z+y(-.4,.4),1.2,0,Math.random()<.6?ph:h0)):v.z+=2*n,d.o.rotation.y=ke(d.o.rotation.y,0,5,n),v.y=cn(v.x)-.008}else if(d.rag){let g=n_(d,n,cn);if(g>1.4&&!(d.fell>1)){d.fell=(d.fell||0)+1;let m=d.b.chest.matrixWorld.elements;Y("thud",{vol:ut(g*.09,.12,.5)*(d.name==="brute"?1.6:1),rate:d.name==="brute"?.75:y(.95,1.3),pan:ut(m[12]*.3,-1,1)}),d.name==="brute"&&(Ue=Math.max(Ue,2.6)),d.fell===1&&(Ln(m[12],m[14],y(.8,1.5),.1,Math.random()<.5?ph:h0),Ot(m[12],.15,m[14],y(.8,1.3),.5,.22,"#8a8078",y(-.5,.5),y(-.3,.3)))}if(d.spray>0){d.spray-=n;let m=d.b.neck.matrixWorld.elements;Math.sin(d.dead*21)>-.35&&Wn(m[12],Math.max(.12,m[13]),m[14],d.jet?3:2,d.jet||2.6,[0,1,0])}}else{let g=Math.exp(-d.dead*4.2);v.x+=d.vx*g*n,v.z+=d.vz*g*n,d.o.rotation.y+=d.spin*g*n,v.y=cn(v.x)-.008+(d.vy?Math.max(0,d.vy*d.dead-7*d.dead*d.dead):0),d.spray>0&&(d.spray-=n,Math.sin(d.dead*21)>-.35&&Wn(v.x,ut(1.5-d.dead*2.2,.2,1.5),v.z-d.dead*.8,d.jet?3:2,d.jet||2.6,[0,1,0]))}d.rag||d.mx.update(n),(v.z>11||d.dead>14)&&(Ii.splice(p,1),si(d))}for(let[p,d]of ni){if(d.o.position.x=Bt(d.d.kol),d.o.position.z=d.gone?d.o.position.z+Gi:Hi(d.d.d),d.o.position.y=cn(d.o.position.x),d.fly<1){d.fly=Math.min(1,d.fly+n/.6);let v=d.fly;d.o.position.x=Je(d.from.x,d.o.position.x,v),d.o.position.z=Je(d.from.z,d.o.position.z,v),d.o.position.y+=Math.sin(Math.PI*v)*1.9}{let v=ut(1-d.o.position.z*.075,1,2.6);d.tag.scale.set(1.5*v,.328*v,1),d.tag.position.y=1.05+.2*v,d.tag.material.opacity=d.gone?0:1}d.o.position.z>9&&(Re.remove(d.o),ni.delete(p))}if(je){let p=e&&e.boss;p&&(je.x=ke(je.x,Bt(p.kol)*(["aim","throw"].includes(p.state)?.55:1),p.state==="windup"?6:3,n),je.o.position.set(je.x,0,Math.min(1.2,Hi(p.d)-.5)),je.o.rotation.y=ut((Et-je.x)*.08,-.3,.3),p.state==="charge"&&Math.random()<n*14&&(Ue=Math.max(Ue,1.8),Y("thud",{vol:.4}))),je.mx.update(n)}gh-=n,sa.material.opacity=ke(sa.material.opacity,gh>0?.55+.35*Math.sin(Rt.value*22):0,14,n),sa.visible=sa.material.opacity>.02,sa.position.set(Bt(Math.max(0,uy)),.06,-6.5);let u=e&&e.bus,f=jt.o;if(u&&t){let p=u.t,d=ut(p/is,0,1),v=p<is?Je(17,1.5,d):Wf(p);f.visible=!0;let g=p<is?2.35*(d<.62?1:1-vn((d-.62)/.38)):0;f.position.set(0,g,v-3.2),f.rotation.set(0,Math.PI+(p<is?0:1.32*vn((p-is)/330)),0),jt.lights(!0,!0),p>is&&!jt.hit&&(jt.hit=!0,Ue=11),p>is&&(Ue=Math.max(Ue,4),Math.random()<.8&&Ot(y(-3,3),.4,v-2,y(1.4,2.4),.7,.6,"#8d96a0"),Math.random()<.7&&Ot(y(-4,4),.3,v-3,.5,.2,1,"#ffd070",0,0,!0))}else le!=="intro"&&(f.visible=!1,jt.hit=!1)}function V2(n){for(let e of vi)e.z+=n;for(let e=vi.length-1;e>=0;e--)vi[e].z>12&&vi.splice(e,1);for(let e of Ii)e.o.position.z+=n;for(let e of ot)He[e].state==="taken"&&(He[e].o.position.z+=n);for(let e of ca)e.life>0&&(e.o.position.z+=n);for(let e of ah)e.life>0&&(e.o.position.z+=n);if(le!=="intro")for(let e of ls)e.o.position.z+=n;je?.dead&&(je.o.position.z+=n),sr.visible&&!(b&&le!=="intro"&&!b.done&&Te.stop)&&(sr.position.z+=n)}var so="in",ze=0,ir=0,gi=null,Pr=[],Nd={},bt=(n,e,t)=>{!Nd[n]&&ze>=e&&(Nd[n]=1,t())},rn=(n,e)=>{ie("cap").innerHTML=n||"",ie("cap").className=n?"on"+(e?" big":""):""},ln={hit:8.35,out:9.25,up:14.4,end:17.6},v0=!1,ml=[["walker",1,-13,-.2],["walker",3,-15.5,-.25],["walker",4,-19,-.2],["brute",2,-21,-.1],["walker",0,-23,-.1],["runner",3,-26,.15]];function W2(n){let e=n.length===ml.length?n.map((i,s)=>[ml[s][0],ml[s][1],i.o.position.z,ml[s][3],i.c.walk.time]):ml.map((i,s)=>[...i,s*.17]);v0=!0;let t=mg(e);v0=!1,t.forEach((i,s)=>{let r=xt.get(i.id);if(!r)return;let a=e[s][0];eo(r,Li[a]?s%Li[a].length:0,700+s*13),r.off=e[s][3],r.x=Bt(i.kol)+r.off,r.o.scale.setScalar(1),r.o.position.set(r.x,cn(r.x)-.008,Hi(i.d)),r.wz=r.o.position.z,a!=="runner"&&r.go(r.clip,{from:e[s][4]}),r.mx.update(0)})}function My(){Al=!1,so="in",le!=="menu"&&Hd(),ka(0),Qa("city"),Sh(),le="intro",ze=0,ir=11,Nd={},Pr.forEach(si),Pr=[],["title2","scream","hurt"].forEach(n=>ie(n).classList.remove("on")),ie("bossbar").hidden=!0,Th(),document.body.classList.remove("playing"),document.body.classList.add("film"),rs(),Rn("quiet");for(let n of ot)He[n].o.visible=!1;ee.o.visible=!1,jt.o.visible=!0,jt.o.position.set(0,0,0),jt.o.rotation.set(0,Math.PI,0),jt.blind("13 CENTRUM"),ha=!0,gi&&si(gi),gi=to("walker"),eo(gi,2,5,!0),gi.o.position.set(.2,0,-92),gi.go("idle"),ls.length=0,Z_(y(30))}function q2(){if(so==="out")return Y2();let n=Ft.aspect<.8,e=ze;if(e<5.4){let i=vn(e/5.4);return Pn.set(Je(3.9,2,i),Je(3.4,1.15,i),Je(-15,-9.6,i)),Un.set(0,1.9,-2.5),n?52:38}if(e<ln.hit)return Pn.set(-.45,1.95+.02*Math.sin(e*19),-5.15),Un.set(.05,1.45,-16),n?62:48;if(e<ln.up){let i=vn((e-ln.out)/5);return Pn.set(Je(2.5,1.7,i)*(n?1:1.2),Je(.5,.95,i),Je(-6,n?-5.7:-5,i)),Un.set(n?-.02:-.5,Je(1.7,1.42,i),-.6),n?Je(50,55,i):42}let t=vn((e-ln.up-.7)/(ln.end-ln.up-.7));return Sd(0),Pn.lerp(Ut.set(.95,1.75,2),1-t),Un.lerp(Ut.set(-.1,1.15,-9),1-t),Je(n?56:44,bh,t)}var Sy=[[[-1.7,0,2.15],[-.36,0,-.62],9.5],[[-1.45,0,3],[1.34,0,.15],9.6],[[-2,0,2.95],[-1.2,0,-1],10.3]],X2=["butcher","bouncer","cop","hunter","punk","ronin","prepper"];function K2(n){ze<ln.out||ze>=ln.up||ot.forEach((e,t)=>{let i=He[e],s=i.o.position,[,r,a]=Sy[t],o=t===0&&Ft.aspect>=.8?[2.25,0,.2]:r;if(ze<a+(t===1&&Ft.aspect>=.8?.75:0))return;let l=o[0]-s.x,c=o[2]-s.z,h=Math.hypot(l,c),u=2.95;if(h>.06){let f=Math.min(h,1.75*n);s.x+=l/h*f,s.z+=c/h*f,h>.3&&(u=Math.atan2(l,c)),i.go("walk",{fade:.2,rate:1.5})}else i.go(X2.includes(e)?"idle":"scared",{fade:.35});u<0&&(u+=2*Math.PI),i.o.rotation.y=ke(i.o.rotation.y,u,7,n)})}function j2(n){if(so==="out")return J2(n);ze+=n,Qf(ze),K2(n);let e=jt.o;if(bt("c1",.7,()=>rn("<i>23:47</i>Line 13. Last departure.")),bt("c2",5,()=>rn()),bt("c3",5.7,()=>rn("Someone is standing in the road.")),bt("br",7.15,()=>{rn(),Y("brake"),Y("horn",{vol:.7})}),ze>7.15&&ze<ln.hit&&(ir=ke(ir,6.5,1.6,n)),bt("hit",ln.hit,()=>{Y("crash"),Y("hit0"),ie("black").classList.add("cut"),Lt([60,40,200]),ir=0,si(gi),gi=null,e.position.set(-4,0,3.5),e.rotation.set(0,Math.PI-.2,0),ls.push({o:e,dz:-3.6}),qd(),Ln(.4,-3.6,2.6),Ln(-.3,-5,1.8)}),bt("sc",ln.out,()=>{ie("black").classList.remove("cut"),ee.o.visible=!0,ee.o.position.set(.55,0,-1.7),ee.o.rotation.y=-.05+Math.PI,ee.o.rotation.y=.25+Math.PI,ee.o.rotation.y=Math.PI*0+.18+Math.PI,ee.o.rotation.y=2.85,ee.go("ready",{once:!0,rate:1e-4}),Y("hiss",{vol:.8}),ot.forEach((t,i)=>{let s=He[t];s.o.visible=!0,s.o.position.set(...Sy[i][0]),s.go("idle",{from:i*.3})})}),bt("bl",10.3,()=>{jt.blind("LAST BUS"),Y("pling")}),bt("c4",10.9,()=>rn("Everybody off.",1)),bt("bat",11.5,()=>{ee.go("ready",{once:!0,rate:.75}),Y("swing",{vol:.4,delay:.9,rate:.8})}),bt("c5",12.7,()=>rn("Stay behind me.",1)),bt("c7",ln.up+.7,()=>rn("Hold the line!",1)),bt("c6",ln.up,()=>{rn(),ee.go("idle",{fade:.4}),ee.o.position.set(.1,0,Lr-.5),ee.o.rotation.y=Math.PI,ot.forEach(t=>He[t].o.position.set(He[t].slot*1.5,0,He[t].z0+.8)),Pr=ml.map(([t,i,s,r],a)=>{let o=to(t),l=Bt(i)+r;return o.o.position.set(l,cn(l),s),eo(o,Li[t]?a%Li[t].length:0,700+a*13),o.go(t==="runner"?"idle":"walk",{from:a*.17}),o}),Y("moan1",{vol:.5}),Y("moan2",{vol:.4,delay:.7})}),ze<ln.hit)Gi=ir*n,e.position.y=.012*Math.sin(ze*23),e.rotation.x=ze>7.15?.018:0,gi&&(gi.o.position.z+=Gi,ze>5.4&&ze<5.5&&(gi.o.position.z=-34),gi.mx.update(n)),Es.position.set(0,1.1,-4.8),Es.target.position.set(0,.7,-20),Es.intensity=150;else{Gi=0,Es.intensity=0,ee.c.ready.timeScale<.01&&(ee.c.ready.time=0);let t=vn((ze-ln.up)/2.4);ze>ln.up&&(ee.o.position.x=ke(ee.o.position.x,0,3,n),ee.o.position.z=ke(ee.o.position.z,Lr,3,n),ot.forEach(i=>{let s=He[i];s.o.position.x=ke(s.o.position.x,s.slot,3,n),s.o.position.z=ke(s.o.position.z,s.z0,3,n),s.o.rotation.y=ke(s.o.rotation.y,Math.PI,5,n),s.go("walk",{fade:.3})}),ee.o.rotation.y=ke(ee.o.rotation.y,Math.PI,5,n));for(let i of Pr)i.mx.update(n),i.o.position.z+=.5*n;ot.forEach(i=>He[i].mx.update(n));for(let i of ot)He[i].o.position.y=0}jt.lights(ze<ln.hit||Math.sin(ze*13)>-.2,ze>ln.hit),ze>=ln.end&&O0()}var Ie={road:5.2,gate:10.4,yard:15.4,shut:19,face:21.6,all:25.4,end:28.6},ei=[],_0=null;function wy(n){if(!W_)return n();so="out",_0=n,Al=!1;let e=b?{...b.folk}:{};ka(0),Qa("base"),Sh(),le="intro",ze=0,ir=12.4,Nd={},Pr.forEach(si),Pr=[],Te.o.visible=!1,sr.visible=!1,ls.length=0,qd(),["title2","scream","hurt","slam","got"].forEach(t=>ie(t).classList.remove("on")),ie("bossbar").hidden=!0,Th(),document.body.classList.remove("playing","feasting","slow"),document.body.classList.add("film"),rs(),$f("out"),Rn("quiet");for(let t of ot)He[t].o.visible=!1,He[t].here=e[t]!=="lost";ee.o.visible=!1,ee.gun="bat",xl.visible=!0,eh.visible=th.visible=nh.visible=Zs.visible=!1,jt.o.visible=!0,jt.o.position.set(0,0,0),jt.o.rotation.set(0,Math.PI,0),jt.blind("SAFE ZONE"),zt.root.position.z=-62,zt.leaf[0].position.x=-3.3,zt.leaf[1].position.x=3.3,ha=!0,ie("black").classList.remove("cut"),ei=[[-1.75,-4.7,2],[2,-4.5,-2],[-2.15,-6.6,1.85],[2.45,-6.4,-1.85],[-4.6,-3.2,1.3],[4.9,-13.5,-.9],[-4.4,-14.5,.7]].map(([t,i,s],r)=>{let a=to("soldier");return a.mesh.material=Li.soldier[0],a.o.position.set(t,0,i),a.o.rotation.y=s,a.o.visible=!1,a.home=[t,i,s],a.wear("rifle",o=>{let l=new qt,c=In("rifle");return l.add(c),c.rotation.z=2.25,l.position.set(.02,.02,.235),l.scale.setScalar(1.25),o.b.chest.add(l),l}),a.eyes=a.wear("eyes",o=>{let l=new qt;for(let c of[-1,1]){let h=new pn(js(Ei,"#ffd24a",1));h.scale.set(.046,.046,1),h.position.set(c*.0345,.106,.09),l.add(h)}return o.b.head.add(l),l}),a.eyes.visible=!1,a.go("idle",{from:r*.41}),a})}function Y2(){let n=Ft.aspect<.8,e=ze,t=zt.root.position.z;if(e<Ie.road){let s=vn(e/Ie.road);return Pn.set(Je(4.4,2.7,s),Je(.9,1.9,s),Je(-17,-11.5,s)),Un.set(-.2,1.7,-2),n?54:40}if(e<Ie.gate){let s=vn((e-Ie.road)/(Ie.gate-Ie.road));return Pn.set(Je(n?1.2:3.4,.5,s),Je(3.6,5.4,s),Je(12.5,9.5,s)),Un.set(0,Je(3.4,3,s),-16),n?60:44}if(e<Ie.yard){let s=vn((e-Ie.gate)/(Ie.yard-Ie.gate));return Pn.set(Je(1.1,.35,s),Je(2.3,1.75,s),Je(-13.2,-10.9,s)),Un.set(.2,1.3,-2),n?54:40}if(e<Ie.shut){let s=vn((e-Ie.yard)/(Ie.shut-Ie.yard));return Pn.set(Je(1.9,1.6,s),Je(2.1,1.95,s),Je(-7.4,-6.6,s)),Un.set(n?.5:.9,2.3,16),n?58:44}if(e<Ie.face){let s=ei[1].o.position,r=vn((e-Ie.shut)/(Ie.face-Ie.shut));return Pn.set(s.x-.55,1.58,s.z-Je(1.55,.92,r)),Un.set(s.x+.02,1.69,s.z),n?40:30}let i=vn((e-Ie.face)/(Ie.all-Ie.face));return Pn.set(Je(-.6,.2,i),Je(3.3,2.6,i),Je(-15.5,-12.2,i)),Un.set(.3,1,-3),n?62:46}function J2(n){yn.toneMappingExposure=ke(yn.toneMappingExposure,ze<Ie.gate?1.16:ze<Ie.yard+1.5?1.75:ze<Ie.shut?1.15:1.05,ze<Ie.gate+.1?40:1.6,n),ze>Ie.gate&&ze<Ie.gate+.1&&(yn.toneMappingExposure=1.75),ze+=n,Qf(ze,"out");let e=jt.o,t=zt,i=ze>=Ie.gate,s=ot.filter(a=>He[a].here),r=(a,o,l,c)=>{let h=Math.atan2(o-a.position.x,l-a.position.z)-a.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),a.rotation.y+=h*(1-Math.exp(-c*n))};if(Gi=0,Es.intensity=0,t.wave(Rt.value),bt("o1",.8,()=>rn("<i>06:12</i>One bus made it out of Oslo.")),bt("o2",4.7,()=>rn()),bt("o3",Ie.road+.5,()=>rn("The army base. They say it is safe.")),bt("o4",Ie.gate-.3,()=>rn()),!i){let a=ze<5.6?12.4:Math.max(0,12.4-(ze-5.6)*7.8);ir=ze>9?ke(ir,4.2,2.2,n):a,t.root.position.z+=ir*n,e.position.y=ir>1?.012*Math.sin(ze*23):0,e.rotation.x=ze>5.6&&ze<7.3?.012:0;let o=vn((ze-7.2)/2)*3.15;t.leaf[0].position.x=-3.3-o,t.leaf[1].position.x=3.3+o}if(bt("o5",6,()=>Y("brake",{vol:.35,rate:.8})),bt("o6",7.2,()=>Y("metalgate",{vol:.8})),bt("gu",Ie.road,()=>ei.slice(0,2).forEach((a,o)=>{a.o.visible=!0,a.o.position.set(o?4.6:-4.6,0,-13.6),a.o.rotation.y=o?-.25:.25})),bt("yard",Ie.gate,()=>{t.root.position.z=47,t.leaf[0].position.x=-6.45,t.leaf[1].position.x=6.45,e.position.set(-3.1,0,5.6),e.rotation.set(0,Math.PI-.05,0),Y("hiss"),ee.o.visible=!0,ee.o.position.set(.55,0,-2.2),ee.o.rotation.y=Math.PI,ee.go("idle"),s.forEach((a,o)=>{let l=He[a];l.o.visible=!0,l.o.position.set([1.75,-.55,1.25][o],0,[-1.4,-1.1,.2][o]),l.o.rotation.y=Math.PI,l.go("idle",{from:o*.7})}),ei.forEach(a=>{a.o.visible=!0,a.o.position.set(a.home[0],0,a.home[1]),a.o.rotation.y=a.home[2]})}),bt("sa",Ie.gate+.9,()=>ei.slice(0,4).forEach((a,o)=>a.go("salute",{once:!0,rate:.92+.05*o}))),bt("o7",Ie.gate+1.3,()=>rn(s.length===3?"Everyone made it.":s.length===2?"Two of them made it.":"One of them made it.")),bt("id",Ie.gate+4,()=>ei.slice(0,4).forEach(a=>a.go("idle",{fade:.3}))),bt("o8",Ie.gate+3.4,()=>rn("You are safe now.",1)),bt("o9",Ie.yard,()=>{rn(),ei.forEach((a,o)=>{a.o.visible=o>4})}),ze>Ie.yard&&ze<Ie.shut){let a=(1-vn((ze-Ie.yard-.3)/2.5))*3.15;t.leaf[0].position.x=-3.3-a,t.leaf[1].position.x=3.3+a,ee.o.position.set(.55,0,-4.1);for(let o of[ee.o,...s.map(l=>He[l].o)])ze>Ie.yard+.5&&r(o,0,24,3.2)}if(bt("g2",Ie.yard+.25,()=>Y("metalgate",{vol:1})),bt("g3",Ie.yard+2.75,()=>{Y("clang",{vol:.9,rate:.6}),Y("thud",{vol:1,rate:.6}),Ue=2.5,Lt(60)}),bt("o10",Ie.yard+1.4,()=>rn("Who shut the gate?")),bt("o11",Ie.shut-.15,()=>rn()),bt("turn",Ie.shut,()=>{ei.forEach((a,o)=>{a.o.visible=!0,a.mesh.material=Li.soldier[1],a.eyes.visible=!0,o%3!==1&&(a.ex.rifle.visible=!1)}),ei[1].o.rotation.y=-.35}),ze>Ie.shut&&ze<Ie.face){let a=ei[1],o=vn((ze-Ie.shut-.35)/1.25);a.o.rotation.y=Je(-.35,-2.75,o)}if(bt("mo",Ie.shut+.9,()=>Y("moan1",{vol:.8,rate:.75})),bt("all",Ie.face,()=>{Y("roar",{vol:.5}),ee.o.position.set(.45,0,-3.6),ee.o.rotation.y=Math.PI,ee.go("ready",{once:!0,rate:.9}),s.forEach((a,o)=>{let l=He[a];l.o.position.set([1.55,-.55,.75][o],0,[-2.2,-2,-1.3][o]),l.o.rotation.y=Math.PI+[.4,-.4,0][o],l.go("scared",{from:o*.3})}),ei.forEach((a,o)=>{let[l,c]=[[-3.9,-6.9],[3.7,-6.6],[-2.2,-9.2],[2.6,-9],[-5.2,-3.4],[5.4,-3.8],[.3,-10.2]][o];a.o.position.set(l,0,c),a.o.rotation.y=Math.atan2(.4-a.o.position.x,-2.6-a.o.position.z),a.ex.rifle.visible=!1,a.go("walk",{from:o*.23,rate:.9})}),Y("moan2",{vol:.6})}),ze>Ie.face)for(let a of ei){let o=a.o.position,l=Math.hypot(.4-o.x,-2.6-o.z);l>1.7&&(o.x+=(.4-o.x)/l*.62*n,o.z+=(-2.6-o.z)/l*.62*n)}bt("o12",Ie.face+.9,()=>rn("Everybody back on the bus.",1)),bt("ho",Ie.all-.5,()=>{Y("horn",{vol:.8})}),bt("bl",Ie.all,()=>{rn(),ie("black").classList.add("cut"),Y("engine",{vol:.7,rate:1.1}),Y("slam1",{vol:.8})}),bt("o13",Ie.all+.5,()=>rn("<i>Now running</i>NIGHT BUS",1)),ee.straight(),ee.mx.update(n),s.forEach(a=>He[a].mx.update(n)),ei.forEach(a=>{a.o.visible&&a.mx.update(n)}),jt.lights(ze<Ie.gate||ze>Ie.face,ze>Ie.gate),ze>=Ie.end&&O0()}function Z2(){kc(.4),ie("black").classList.remove("cut"),rn(),ei.forEach(si),ei=[],jt.o.visible=!1;for(let e of ot)He[e].o.visible=!0;document.body.classList.remove("film"),so="in";let n=_0;_0=null,le="leave",n()}function O0(){if(le!=="intro")return;if(so==="out")return Z2();kc(ze<ln.end?.3:.9),ie("black").classList.remove("cut"),rn(),gi&&(si(gi),gi=null);let n=Pr.map(i=>i),e=vi.map(i=>({...i}));Pr=[],document.body.classList.remove("film");try{localStorage.setItem(U0+"intro","1")}catch{}let t=ze<ln.end;vh(0,null,0,!t,n),n.forEach(si),t||vi.push(...e),_h(ot,"On board tonight")}var U0="nis-",Za=(n,e)=>{try{let t=localStorage.getItem(U0+n);return t===null?e:JSON.parse(t)}catch{return e}},Cr=(n,e)=>{try{localStorage.setItem(U0+n,JSON.stringify(e))}catch{}},an={run:Za("run",{})||{},done:!!Za("done",!1),diff:ut(Za("diff",1)|0,0,2)};Za("pace",0)!==3&&(an.run={},Cr("run",{}),Cr("pace",3));var bd=Za("lvl",{})||{},uh=0,$2=null,k0=!1,xd=null,Q2=["Hold the line. Every zombie that gets past eats a passenger.","The replacement bus made it four hundred metres.","The next one ran out of road.","This driver took the scenic route. Once.","End of the line. Something is still on shift."];function vh(n,e,t,i,s=[]){rs(),$2=e,uh=t,ka(n,e?{...e}:null,t,an.diff),Al=!1,Qa(b.theme),Sh(),document.body.classList.remove("film"),ls.length=0,Te.stop=!1,Te.come=0,mh(),$s.length=0,ie("bossbar").hidden=!0,ie("fade").classList.remove("on"),["scream","hurt"].forEach(r=>ie(r).classList.remove("on")),Td="",$c=0,Ue=0,Wa=null,gh=0,Th(),Rn("game",zd()),ed(0),Tl=0,le="play",jt.o.visible=!1,n!=="night"?(Te.o.visible=!0,Te.o.position.set(i?-4:-3.5,0,i?3.5:8.5),Te.o.rotation.set(0,Math.PI-.2,0),Te.blind("LAST BUS"),Te.lights(!1,!0),Te.wreck=!0,ls.push({o:Te.o,dz:-3.6}),i?(ha=!1,Ri("scream","<b>HOLD THE LINE!</b><i>Every zombie that gets past eats a passenger.</i>")):(le="play",M0=0,ie("title2").innerHTML=`<canvas id="t2" width="300" height="60"></canvas><i>${Q2[n]||"Nothing gets past."}</i>`,y0(`${n+1} ${b.L.name}`),Ri("title2"),ha=!0)):(M0=0,ie("title2").innerHTML='<canvas id="t2" width="300" height="60"></canvas><i>It never stops. Neither do you.</i>',y0("NIGHT BUS"),Ri("title2"),ha=!0),Zf(zd()),n===0&&W2(s)}var y0=n=>Bc(ie("t2"),Math.max(70,Ga(n)+6),11,e=>Ai(e,n,3,2)),M0=9;function e3(){let n=b;if(!n||n.lv==="night")return;let e=-(n.L.len-n.road)-.4;if(n.L.boss){zt.gate&&(zt.gate.position.z=Math.min(-26,e-26)),n.phase==="dawn"&&!Te.stop&&(Te.stop=!0,Te.wreck=!1,ls.length=0,Te.o.visible=!0,Te.o.position.set(-2.8,0,34),Te.o.rotation.set(0,Math.PI,0),Te.blind("13 HOME"),Te.come=1,Y("horn",{delay:1.2})),Te.come&&(Te.o.position.z=ke(Te.o.position.z,-.6,1.25,.016),Te.lights(!0,!1));return}!Te.stop&&e>-52&&(!Te.wreck||Te.o.position.z>11)&&(Te.stop=!0,Te.wreck=!1,ls.length=0,Te.o.visible=!0,Te.o.rotation.set(0,Math.PI,0),Te.come=0,Te.blind(n.lv+2+" "+$r[n.lv+1].name),sr.visible=ny(),sr.rotation.y=Math.PI/2),Te.stop&&(Te.o.position.set(zt.name==="bridge"?-4.15:-4.3,0,e),sr.position.set(-6.4,.13,e+5.8),Te.lights(!0,!0))}function t3(){le="leave",Al=!0,document.body.classList.remove("feasting","rage"),rd(),xi=0,ee.busy=0,ee.gun="bat",Tr={x:Te.o.position.x+1.5},document.body.classList.remove("playing");let n=b;n.rec=!1,Y("hiss",{delay:1.2}),Y("engine",{delay:1.3,rate:1.1}),n.L.boss?Rn("dawn"):Rn("stop")}function n3(n){if(xi+=n,xi>1.5){let e=Te.o,t=Math.min(17,(xi-1.5)*7.5);e.position.z-=t*n,e.position.x=ke(e.position.x,-.9,1.1,n),e.rotation.y=Math.PI-(e.position.x<-1.2?.1:0),Te.lights(!0,!1);let i=e.position.z-5;for(let[s,r]of[...xt])r.o.position.z>i&&Math.abs(r.o.position.x-e.position.x)<1.9&&(io.kill(r.z,"bus",!1),Y("hit1",{vol:.6}),Ue=Math.max(Ue,2.5))}if(xi>(b.L.boss?5.4:4.3)){if(!b.L.boss)return S0(!0);let e=b;an.done=!0,Cr("done",!0),wy(()=>{fg(e),S0(!0)})}}function i3(){le="over",document.body.classList.remove("feasting","rage"),xi=0,ee.busy=9,ee.go("kneel",{once:!0,fade:.25}),document.body.classList.remove("playing"),Rn("over")}function S0(n){let e=b,t=e.lv,i=t==="night",s=(i?"night":"trip")+e.diff,r=an.run[s]?.p||0;n&&((t===2||t===3)&&(q_(),$f("out")),t<4?Zf($r[t+1].song):(an.done=!0,Cr("done",!0))),uh+=e.score;let a=i?e.score:uh;e.rec=a>r,e.rec&&(an.run[s]={p:a,s:i?e.leg:Math.min(5,t+1+(n?1:0)),w:n&&t===4},Cr("run",an.run));let o=ot.filter(m=>e.folk[m]!=="lost").length,l=Math.floor(e.elapsed/6e4)+":"+String(Math.floor(e.elapsed/1e3)%60).padStart(2,"0"),c=e.diff+"-"+t,h=bd[c],u=n||i;u&&(bd[c]={b:Math.max(h?.b||0,e.score),n:(h?.n||0)+1,t:(h?.t||0)+e.score},Cr("lvl",bd));let f=bd[c],p=u&&h&&e.score>h.b,d=i?"NIGHT":"LEVEL",v=e.rec&&r>0,g=[i?["PLACES",e.leg]:["PASSENGERS",o+"/3"+(e.saved?" +"+e.saved:"")],["BEST COMBO",e.bestCombo],["PERFECT HITS",e.perfects],...i?[["TIME",l]]:[],...f?[p?[`NEW ${d} BEST`,f.b,"new","gap"]:[`BEST ${d} RUN`,f.b,"","gap"],[`AVG ${d} RUN`,Math.round(f.t/f.n)]]:[],...i?[]:[["TRIP TOTAL",uh,"","gap"],[v?"NEW BEST TRIP":"BEST TRIP",Math.max(r,a),v?"new":""]]];On={at:0,shown:0,place:i?"NIGHT BUS":`${t+1} ${e.L.name}`,word:n?t===4?"SHIFT OVER":"ALL ABOARD":i?"END OF SHIFT":"LINE LOST",won:n,score:e.score,rows:g,rec:g.some(m=>m[2]==="new")},ie("board").setAttribute("aria-label",[On.place,On.word,"Score "+On.score,...On.rows.map(m=>m.slice(0,2).join(" "))].join(". ")),matchMedia("(prefers-reduced-motion:reduce)").matches&&(On.shown=On.rows.length),le=n?"ticket":"overmenu",xi=0,Ka=n,As=t,wh("ticket"),w0(),requestAnimationFrame(w0)}var On=null;function w0(){let n=ie("board"),e=On;if(!e||!n.clientWidth)return;let t=121,i=e.rows.filter(o=>o[3]).length,s=56+e.rows.length*9+i*5+1,r=o=>(l,c,h)=>{for(let u=0;u<9;u++)o(l*3+u%3,c*3+(u/3|0),h)},a=47;Bc(n,t,s,o=>{Ai(o,e.place,3,3,"#ffb52e"),Ai(o,e.word,3,13,e.won?"#8ff0dc":"#ff6a5a"),Ai(r(o),e.score,1,9,"#ffe2a0"),e.rows.forEach(([l,c,h,u],f)=>{if(a+=u?14:9,f>=e.shown)return;let p=h==="new";Ai(o,l,3,a,p?"#8ff0dc":"#b9812a"),Ai(o,c,t-3-Ga(String(c)),a,p?"#8ff0dc":"#ffe2a0")})})}function s3(n){!On||On.shown>=On.rows.length||(On.at+=n,On.at>.3+On.shown*.13&&(On.shown++,Y("click",{vol:.35}),w0(),On.shown===On.rows.length&&On.rec&&Y("pling",{vol:.7})))}var Ka=!1,As=0,r3={oldman:"Puts a ! over the fast ones while they are still far away.",raincoat:"Throws you a shotgun when you are out of ammo.",nurse:"While she lives, a crate can bring back someone you lost.",butcher:"The knife is ready at every stop. Whoever gets grabbed uses it.",bouncer:"20% chance to hit back instead of getting eaten.",cop:"Shoots a zombie every few seconds, in any lane.",punk:"BACKUP fills one and a half times as fast.",hunter:"20 rounds in the rifle, 7 shells, 3 flares.",ronin:"60% chance to cut down whoever tries to eat her.",prepper:"Every 8 seconds he throws a molotov where it is worst.",collector:"Picks up the crates you walk past and throws them to you.",tourist:"When they get close, his flash makes them all stand still."},Ty=0,Dd=null;function _h(n,e){le==="play"&&(n.forEach(t=>dh("f:"+t)),Gd(16),le="cards",b.paused=!0,Ty=performance.now(),Rn("pause"),Dd=["title2","scream"].filter(t=>ie(t).classList.contains("on")),Dd.forEach(t=>ie(t).classList.remove("on")),ie("deck").className="n"+n.length,ie("deck").innerHTML=n.map((t,i)=>`<li class="${ki[t]==="LEGENDARY"?"leg":""}" style="--c:${ki[t]==="LEGENDARY"?T0.LEGENDARY:Xd[t]};--k:${T0[ki[t]]};--i:${i};--r:${n.length>1?(i-1)*13:9}deg"><img src="assets/card_${t}.webp" alt=""><div><em>${ki[t]}</em><b>${no[t].replace("THE GIRL IN THE RAINCOAT","THE RAINCOAT GIRL")}</b><p>${r3[t]}</p></div></li>`).join(""),ie("dealt").textContent=e,ie("cards").className="on",document.body.classList.add("dealing"),n.some(t=>ki[t]==="LEGENDARY")&&(Y("legend",{vol:.9,delay:.3}),setTimeout(()=>Lt([30,40,30,40,120]),420)),n.forEach((t,i)=>{Y("swing",{vol:.8,rate:.8+.1*i,delay:.08+.13*i}),Y("thud",{vol:.3,rate:1.7,delay:.42+.13*i})}),Lt([12,120,12,120,12]))}function B0(){if(!(le!=="cards"||performance.now()-Ty<650)){rs(),Y("swing",{vol:.6,rate:1.2}),ie("cards").className="off",setTimeout(()=>{le!=="cards"&&(ie("cards").className="")},320),document.body.classList.remove("dealing"),le="play",b.paused=!1,Tl=0,Th(),Rn("game",zd());for(let n of Dd||[])Ri(n);Dd?.includes("title2")&&y0(b.lv==="night"?"NIGHT BUS":`${b.lv+1} ${b.L.name}`)}}function a3(){let n=b;if(Ka&&As!=="night"){if(As>=4)return Bd();let e={};for(let s of ot)e[s]=n.folk[s]==="lost"?"lost":"ok";xd=Hf(e);let{charge:t,combo:i}=n;vh(As+1,e,uh,!1),xd&&_h([xd],"New on board"),xd=null,b.charge=t,b.combo=b.bestCombo=i,i>=5&&Dt(i+" IN A ROW","#8ff0dc",2200)}else Hd(),vh(As==="night"?"night":0,null,0,!1),_h(ot,"On board tonight")}var Fd="",t0=0;function o3(n,e){for(let g of $s)g.l-=e*1e3;for(;$s.length&&$s[0].l<=0;)$s.shift();if(!ie("sign").clientWidth)return;let t=ie("sign"),i=ut(Math.round(t.clientWidth/2.3),110,210),s=String(n.score).padStart(4,"0"),r=n.combo>1?"X"+n.combo:"",a=$s[$s.length-1],o=n.goreUntil>n.elapsed,l=o?"GOREFEAST "+Ad:n.lv==="night"?$r.find(g=>g.theme===n.theme).name:n.phase==="hold"?"HOLD THE DOORS":n.phase==="boss"?"THE DISPATCHER":n.phase==="dawn"?"SUNRISE":n.lv===4?"END OF THE LINE":"NEXT: "+$r[n.lv+1].name,c=a?a.t:l,h=a?a.c:o?Math.sin(Rt.value*22)>0?"#ff3a2c":"#a3120c":"#b9812a",u=29,f=i-u-(r?Ga(r)+5:1),p=Ga(c),d=Math.max(0,Math.floor((f-p)/2));p>f?(t0+=e*34,d=-Math.floor(t0%(p+18))):t0=0;let v=[i,s,r,c,h,d,Math.floor(t.clientWidth)].join("|");v!==Fd&&(Fd=v,Bc(t,i,11,g=>{Ai((m,_,M)=>m>=u&&m<u+f&&g(m,_,M),c,u+d,2,h),p>f&&Ai((m,_,M)=>m>=u&&m<u+f&&g(m,_,M),c,u+d+p+18,2,h),Ai(g,s,2,2,"#ffe2a0"),r&&Ai(g,r,i-Ga(r)-2,2,n.combo>=10?"#8ff0dc":"#ffb52e")}))}var Od={},z_=(n,e)=>{Od[n]!==e&&(Od[n]=e,ie(n).innerHTML=e)},Td="",Ad=0;kg(ie("feast"),n=>{n<0?(Y("gore1",{vol:.9}),Ue=Math.max(Ue,4),Lt(40),u0(2)):(Ue=Math.max(Ue,2.2),n%2===0&&Y("splat"+(n/2%3|0),{vol:.55,rate:.8+n*.04,pan:(n-4)*.12}))});function l3(n,e){n.killTimes.length>1&&id(),n.combo>=88&&n.combo%50>=38&&id(ry((Math.floor(n.combo/50)+1)*50),"gold"),o3(n,e),ie("prog").style.transform=`scaleX(${ut(n.phase==="walk"?n.road/n.L.len:1,0,1)})`,ie("dot").style.left=100*ut(n.phase==="walk"?n.road/n.L.len:1,0,1)+"%",z_("ammo",Dc().slice(1).map(s=>`<em class="kniv"><img src="assets/w_${s}.webp" alt="Next: ${s}"><b>${s==="mini"?n.mini:s==="rifle"?n.rifleAmmo:s==="flare"?n.flares:n.shells}</b></em>`).join("")+(n.pass?'<em class="kniv"><img src="assets/w_knife.webp" alt="Knife"></em>':"")+(n.slow>0?`<em class="kaffe">${Math.ceil(n.slow/1e3)}s</em>`:""));let t=Fc()||"bat",i=t==="flare"?n.flares:t==="mini"?n.mini:t==="rifle"?n.rifleAmmo:t==="shotgun"?n.shells:0;t!==Td&&(t==="bat"&&Td&&!n.over&&le==="play"&&(Dt("OUT OF AMMO","#ff6a5a",1100),Y("click",{vol:.8,rate:.7})),Td=t,Ri("gun")),ie("gun").className=ie("gun").className.replace(/\b(rifle|shotgun|flare|bat|mini|last)\b/g,"").trim()+" "+t+(i&&t!=="flare"&&i<=(t==="mini"?30:t==="rifle"?4:1)?" last":""),z_("gunIn",`<img src="assets/w_${t}.webp" alt="${{flare:"Flare gun",rifle:"Auto rifle",shotgun:"Shotgun",bat:"Bat",mini:"Minigun"}[t]}">`+(i?`<div><strong>${i}</strong><span>${Array.from({length:t==="mini"?20:t==="rifle"?wi().rifle:t==="flare"?wi().flare:wi().max},(s,r)=>`<i class="${r<(t==="mini"?Math.ceil(i/9):i)?"on":""}"></i>`).join("")}</span></div>`:"")),ie("fill").style.transform=`scaleY(${n.charge/18})`,ie("busBtn").classList.toggle("full",n.charge>=18),n.boss&&(ie("bosshp").style.transform=`scaleX(${n.boss.hp/n.boss.max})`),document.body.classList.toggle("slow",n.slow>0),document.body.classList.toggle("feasting",n.goreUntil>n.elapsed)}function Ud(){let n=ie("logo");n&&n.clientWidth&&Bc(n,65,28,e=>{Ai((t,i,s)=>{for(let r=0;r<4;r++)e(t*2+r%2,i*2+(r>>1),s)},"FLOCK",2,1,"#ffc04a"),Ai(e,"REMASTERED",3,19,"#ffc04a")},"rgba(255,190,90,.10)")}var fh=!1,T0={COMMON:"#c9c0ae",UNCOMMON:"#6fc97c",RARE:"#5b9bea",LEGENDARY:"#ffb52e"},z0=[["walker","WALKER","COMMON","Every stop",2,1,2,"Walks straight at you. There is always one more."],["runner","RUNNER","COMMON","Every stop",4,1,3,"Twice as fast as a walker."],["crawler","CRAWLER","UNCOMMON","Stops 1, 2 and 4",1,1,2,"The slowest of them all. Lost his legs, kept his appetite. Easy to miss behind the others."],["brute","BRUTE","UNCOMMON","Every stop",2,2,5,"Slow and huge. The first hit only pushes him back."],["inspector","INSPECTOR","UNCOMMON","Stops 1, 2, 3 and 5",2,1,4,"Changes lane halfway. Wait until he has made up his mind."],["gasser","PETROL MAN","RARE","Stops 2, 4 and 5",2,1,4,"Blows up when he dies and takes everyone near him along."],["guard","GUARD","RARE","Stops 3 and 5",2,2,5,"Break the shield first. A perfect hit goes straight through it."],["courier","COURIER","RARE","Stops 3, 4 and 5",5,1,5,"The fastest thing on the road. Listen for the bell."],["couple","NEWLYWEDS","RARE","Stop 4",2,1,6,"Side by side, till death. Kill one and the other comes running."],["boss","THE DISPATCHER","LEGENDARY","The Depot",3,8,100,"Throws tyres and charges. Hit the tyres back at him."]],os=Za("met",{})||{},c3=n=>n==="bride"||n==="groom"?"couple":n,kd=!1,vd=(n,e=0)=>{n=c3(n),!(!z0.some(t=>t[0]===n)||e===0&&os[n]!==void 0)&&(os[n]=(os[n]||0)+e,kd=!0)},h3=()=>{kd&&(kd=!1,Cr("met",os))},u3=[["oldman","inspector","Puts a ! over the fast ones while they are still far away."],["raincoat","brute","Throws you a shotgun when you are out of ammo."],["nurse","walker","While she lives, a crate can bring back someone you lost."],["collector","gasser","Picks up the crates you walk past and throws them to you."],["tourist","courier","When they get close, his flash makes them all stand still. Four times a minute at most."],["butcher","runner","The knife is ready at every stop. Whoever gets grabbed uses it."],["bouncer","walker","20% chance to hit back instead of getting eaten."],["cop","courier","Shoots a zombie every few seconds, in any lane."],["punk","crawler","BACKUP fills one and a half times as fast."],["hunter","couple","More rounds in every gun: 20 for the rifle, 7 shells, 3 flares."],["ronin","guard","60% chance to cut down whoever tries to eat her."],["prepper","boss","Every 8 seconds he throws a molotov where it is worst."]],f3={COMMON:"On board one trip in three",RARE:"On board one trip in five",LEGENDARY:"On board one trip in nine"},d3=[["hagle","COMMON","Every stop","walker","5 shells","Blasts the closest one in your lane. Big ones need two."],["flare","UNCOMMON","Every stop","crawler","2 shots","Waits for a crowd. Takes everyone around the one it hits."],["kaffe","UNCOMMON","Stops 1 to 4","courier","6.5 sec","Coffee. They walk at half speed, you do not."],["spray","UNCOMMON","Every stop","gasser","One go","Shoves all of them back, then takes off and blows up among them."],["liv","UNCOMMON","If you lose someone and the nurse lives","brute","1 person","Someone who got eaten is back on their feet."],["rifle","RARE","Every stop, one at most","guard","14 rounds","Shoots the whole length of the street."],["kniv","RARE","Every stop","inspector","One stab","The next one who gets grabbed stabs back and survives."],["mini","LEGENDARY","Stops 2 to 5, very rarely","boss","180 rounds","Finds them by itself, in every lane. Just hold on."],["stopp","LEGENDARY","Stops 4 and 5","boss","Full bar","BACKUP is ready at once. The bus clears the street."]],gl=n=>os[n]!==void 0,dh=(n,e=1)=>{os[n]=(os[n]||0)+e,kd=!0},G_=n=>{gl(n)||dh(n,0)},p3=({ok:n,rar:e,img:t,bg:i,tint:s,name:r,un:a,rows:o,what:l,where:c})=>`<li class="${n?"":"un"}${e==="LEGENDARY"?" leg":""}" style="--c:${T0[e]}"><div class="ph" style="background-image:${s?`radial-gradient(circle at 50% 42%,color-mix(in srgb,${s} 55%,transparent),transparent 72%),`:""}url(assets/bg_${i}.webp)"><img src="assets/${t}.webp" alt="" loading="lazy">${n?"":"<u>?</u>"}</div><div class="tx"><em>${e}</em><b>${n?r:a}</b>${n?`<dl>${o.map(([h,u])=>`<dt>${h}</dt><dd>${u}</dd>`).join("")}</dl><p>${l}</p>`:""}<i>${c}</i></div></li>`,yh={mon:()=>z0.map(([n,e,t,i,s,r,a,o])=>({ok:gl(n),rar:t,img:"mon_"+n,bg:n,name:e,un:"NOT MET YET",rows:[["Speed",`<s style="--n:${s}"></s>`],["Hits to kill",r],["Points",a],["Killed",os[n]]],what:o,where:i})),folk:()=>u3.map(([n,e,t])=>({ok:gl("f:"+n),rar:ki[n],img:"card_"+n,bg:e,tint:gl("f:"+n)?Xd[n]:"",name:no[n].replace("THE GIRL IN THE RAINCOAT","THE RAINCOAT GIRL"),un:"NOT MET YET",rows:[["On board",os["f:"+n]],["Eaten",os["x:"+n]||0]],what:t,where:f3[ki[n]]})),boost:()=>d3.map(([n,e,t,i,s,r])=>({ok:gl("p:"+n),rar:e,img:"pick_"+n,bg:i,tint:gl("p:"+n)?aa[n][2]:"",name:aa[n][0],un:"NOT SEEN YET",rows:[["Gives",s],["Picked up",os["p:"+n]]],what:r,where:t}))},n0="mon",Ay=n=>yh[n]().filter(e=>e.ok).length,m3=()=>{let n=Object.keys(yh);return`${n.reduce((e,t)=>e+Ay(t),0)} of ${n.reduce((e,t)=>e+yh[t]().length,0)} found`};function G0(n){typeof n=="string"&&(n0=n),ie("lib").hidden=!1,ie("lib").scrollTop=0;for(let e of ie("tabs").children){let t=e.dataset.tab;e.setAttribute("aria-pressed",t===n0),e.querySelector("span").textContent=`${Ay(t)}/${yh[t]().length}`}ie("shelf").innerHTML=yh[n0]().map(p3).join("")}var H0=()=>{ie("lib").hidden=!0},g3=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function wh(n){h3(),V0.forEach(s=>s()),k0=!0,n==="ticket"&&["slam","got"].forEach(s=>ie(s).classList.remove("on"));let e=n==="ticket",t=n==="pause",i=n==="menu";ie("board").hidden=!e,ie("head").hidden=e,ie("best").hidden=!i,ie("nightB").hidden=!i||!an.done,ie("libB").hidden=!i,ie("libB").querySelector("span").textContent=m3(),ie("hint").hidden=!t&&!(i&&fh),ie("crew").hidden=ie("hint").hidden,document.body.classList.toggle("helping",i&&fh),ie("crew").innerHTML=(t?"<em>On board</em>":"<em>Three passengers get on. If you lose someone, one new face joins at the next stop. You find them all in the library.</em>")+(t?E2(ot.filter(s=>b.folk[s]!=="lost")):""),ie("help").hidden=!i,ie("mute").hidden=!i||!g3,ie("help").textContent=fh?"Close":"How to play",ie("resume").hidden=!t,ie("toMenu").hidden=i,ie("go").hidden=t,ie("go").querySelector("b").textContent=i?"NEW GAME":Ka?As===4?"BACK TO MENU":"NEXT STOP":As==="night"?"TRY AGAIN":"NEW GAME",ie("go").querySelector("span").textContent=i?"From stop 1":Ka&&As<4?$r[As+1].name:!Ka&&As!=="night"?"From stop 1":"",e&&Ka&&As===4&&(ie("toMenu").hidden=!0),ie("toMenu").querySelector("span").textContent=t||e&&Ka?"Ends this trip":"";{let s=an.run["trip"+an.diff];ie("best").textContent=s?`Best trip on ${Ic[an.diff].name}: ${s.p} points, ${s.w?"all the way home":"reached stop "+s.s}`:`No trips on ${Ic[an.diff].name} yet`}ie("diff").hidden=!i;for(let s of ie("diff").children)s.setAttribute("aria-pressed",+s.dataset.diff===an.diff);ie("nightB").disabled=!an.done,ie("nightB").querySelector("span").textContent=an.done?an.run["night"+an.diff]?"Best "+an.run["night"+an.diff].p:"Endless":"Finish the line first",ie("menu").className="on"+(i?" start":" dimmed")+(e?" res":""),document.body.classList.remove("playing"),Ud(),requestAnimationFrame(Ud)}function Th(){ie("menu").className="",document.body.classList.add("playing"),k0=!1,document.activeElement&&document.activeElement.blur();for(let n in Od)delete Od[n];Fd=""}function Bd(){Al=!1,Hd(),ka(0),Qa("city"),Sh(),le="menu",xi=0,ha=!0,ls.length=0,Te.stop=Te.wreck=!1,jt.o.visible=!1,Te.o.visible=!0,Te.o.position.set(-1.6,0,9.5),Te.o.rotation.set(0,Math.PI,0),Te.blind("LAST BUS"),document.body.classList.remove("film","slow","feasting","rage"),ie("bossbar").hidden=!0,ie("title2").classList.remove("on"),wh("menu"),Rn("menu")}function jd(){le!=="intro"&&(le!=="play"||b.over||(le="pause",b.paused=!0,wh("pause"),Rn("pause")))}function Mh(){le==="pause"&&(le="play",b.paused=!1,Th(),Rn("game",zd()),Tl=0)}var Ey=n=>n%6===0?"s6":["s1","s2","s3","s4","s5"][n%5],zd=()=>b.lv==="night"?Ey(b.leg):b.L.song,Tl=0,i0=0,s0=0,$c=0,Er=$v(Re,Ks),b3=["footL","footR"];function dl(n,e=1,t=.62){if(!n?.o.visible)return;let i=n.o.position,s=cn(i.x);if(n.dead!==void 0&&n.dead!==null&&!n.grab&&!n.held){let r=n.b.chest?.matrixWorld.elements,a=n.b.hips?.matrixWorld.elements;r&&Er.add(r[12],cn(r[12]),r[14],.95,.95,.62*e),a&&Er.add(a[12],cn(a[12]),a[14],.85,.85,.55*e);return}Er.add(i.x,s,i.z,t*1.7,t*1.35,.5*e);for(let r of b3){let a=n.b[r]?.matrixWorld.elements;a&&Math.abs(a[12]-i.x)<.9&&Math.abs(a[14]-i.z)<1.2&&Er.add(a[12],cn(a[12]),a[14]-.04,.34,.46,.78*e*ut(1-(a[13]-s-.1)*4,.15,1))}}function x3(){if(Er.start(),le!=="load"&&zt&&zt.name!=="base"){dl(ee);for(let n of ot)dl(He[n]);for(let n of xt.values())dl(n,1,n.name==="brute"?.95:n.name==="crawler"?.8:.62);for(let n of Ii)dl(n);for(let n of Pr)dl(n);je&&dl(je,1,1.2);for(let n of ni.values())Er.add(n.o.position.x,n.o.position.y,n.o.position.z,1.25,.95,.7);for(let n of ca)n.life>0&&n.o.position.y<.5&&Er.add(n.o.position.x,cn(n.o.position.x),n.o.position.z,.5,.5,.5);Te.o.visible&&Er.add(Te.o.position.x,0,Te.o.position.z,4.2,12,.9)}Er.end()}function Ry(){Re.updateMatrixWorld(),Re.matrixWorldAutoUpdate=!1,x3(),r0&&lh>.75?r0.render(Re,Ft,Rt.value):yn.render(Re,Ft),Re.matrixWorldAutoUpdate=!0}function Cy(n){if(requestAnimationFrame(Cy),document.hidden)return;let e=Math.min(250,Math.max(0,n-(Tl||n)));Tl=n,Gd(e),Ry(),s0++,s0>40&&e>0&&(i0=i0*.96+e*.04,s0%90===0&&i0>27&&lh>.55&&(lh*=.84,D0(),lh<.75&&(Ni.shadow.mapSize.set(512,512),Ni.shadow.map?.dispose(),Ni.shadow.map=null)))}function Gd(n){if(le==="pause"||le==="load"||le==="cards")return;oa>0&&le==="play"&&(oa-=n,n*=.42);let e=b,t=le==="play"&&!e.over,i=Math.min(n,100)/1e3;Gi=0,Rt.value+=i;let s=i;if(le!=="leave"&&(xi+=i),M0+=i,Wa&&(Wa.t-=i)<=0){let l=Wa;Wa=null;for(let c of xt.values())si(c);xt.clear();for(let c of ni.values())Re.remove(c.o);ni.clear();for(let c of e.drop)io.drop(c);Qa(l.n),qd(),oy(),Rn("game",Ey(b.leg)),l.f&&(Vd(),io.back(l.f),Dt("ONE MORE ABOARD","#9ff0c0"),Ri("scream",`<b style="color:${Xd[l.f]}">${no[l.f]}</b><i>got on. ${dy[l.f]}</i>`)),ie("fade").classList.remove("on")}if(fd.value=ke(fd.value,le==="intro"&&so==="in"?3.6:le==="intro"?2:1,3,i),le==="intro"?j2(i):t?(Wa||Mg(n,l=>{Gi+=l}),e.hitStop>0&&(i*=.12),Xa=ke(Xa,Gi/Math.max(n/1e3,.001),6,i),e3()):le==="menu"?(Gi=.62*i,Xa=.62):le==="leave"?(Xa=0,n3(i)):le==="over"&&(Xa=0,xi>2.6&&S0(!1)),le==="pause")return;Z_(Gi),le!=="intro"&&(Te.wreck&&(Te.o.position.z+=Gi,Te.lights(!1,!0),Te.o.position.z>16&&(Te.o.visible=!1,ls.length=0)),le==="menu"&&Te.lights(!0,!0)),Gg(s),V2(Gi),g2(i,Gi),b2(i),H2(i,e,t),v2(i),Ys>0&&(Ys=Math.min(1,Ys+s*.2)),ch=ke(ch,0,7,i);let r=ch*(.6+.4*Math.sin(Rt.value*70)),a=e&&e.slow>0&&t?.8:1;Ed.intensity=mi.hemi[2]*(1+Ys*.9)+r*5,Ni.intensity=mi.moon[1]*a+r*5,as=ke(as,0,2.6,s),rh=Math.max(0,rh-s),Rd.intensity=mi.back[1]*(1+Ys*1.6)+as*5;for(let l of A0)l.intensity*=1+as*2.2;tr.material.color.setScalar(1+r*1.6+Ys*.5),Ys&&Re.fog.color.set(mi.fog).lerp(v3.set("#d09a72"),Ys*.7),le!=="intro"&&(Es.intensity=mi.torch*(["play","over","title"].includes(le)?1:0),Es.position.set(Et+.2,1.75,.3),Es.target.position.set(Et*.8,.5,-9)),_2.visible=mi.rain>0,y2.visible=!!mi.leaves,hy.forEach((l,c)=>{l.position.x+=i*(.18+.05*c+mi.wind*2)*(c%2&&!mi.wind?1:-1),Math.abs(l.position.x)>9&&(l.position.x*=-.98)});let o=e&&e.folk.oldman==="ok";if(w2.forEach((l,c)=>{let h=t&&e.z.find(p=>p.kol===c&&!p.d\u00F8d&&(o&&(p.type==="runner"||p.type==="courier"||p.type==="tyre")&&p.d>-.1&&p.d<.86||p.d>.96)),u=h&&(h.d>.85||h.type==="courier"),f=h&&(xt.get(h.id)||bn.get(h.id))?.o.position;if(f){let p=u?1.15:.95;l.position.set(f.x,f.y+(T2[h.type]||1.95)+p*.55+.05*Math.sin(Rt.value*11),f.z),l.scale.set(p*.5,p,1),l.material.color.set(u?"#ff4a3a":"#ffb640")}l.material.opacity=f?1:ke(l.material.opacity,0,22,i),l.visible=l.material.opacity>.02}),(le==="ticket"||le==="overmenu")&&s3(s),A2(s),(t||le==="over"||le==="leave")&&l3(e,s),t){let l=ut((e.elapsed>12e3?.22:0)+e.pressure*.7+Math.min(e.combo,20)/45+(e.goreUntil>e.elapsed?.3:0)+(e.phase==="hold"?.5:0)+(e.phase==="boss"?1:0)+(e.bus?.6:0)-(e.slow>0?.7:0)+(rh>0?.5:0),0,1);$c=ke($c,l,1,s),ed($c<.05?0:$c)}}var v3=new we,V0=[],_d={},W0=()=>{le==="play"&&!Vf()&&b.charge<18&&Y("click",{vol:.5})};function Ly(n,e){let t=ie(n),i,s,r=()=>{t.classList.remove("ned"),_d[n]=!1,clearTimeout(i),clearInterval(s)};V0.push(r),t.addEventListener("pointerdown",a=>{a.preventDefault(),r();try{t.setPointerCapture(a.pointerId)}catch{}if(t.classList.add("ned"),_d[n]=!0,rs(),le==="play"){if(_d.left&&_d.rightBtn&&b.charge>=18){W0();return}rl(e),i=setTimeout(()=>s=setInterval(()=>rl(e),110),260)}});for(let a of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(a,r)}Ly("left",-1);Ly("rightBtn",1);ie("busBtn").addEventListener("pointerdown",n=>{n.preventDefault(),rs(),W0()});H_.addEventListener("pointerdown",n=>{n.preventDefault(),le==="play"&&rl(n.clientX<innerWidth/2?-1:1)});var q0=()=>{le==="intro"&&ze>.5&&O0()};ie("skip").addEventListener("click",q0);function Ir(n,e){let t=-1e9;n.addEventListener("click",i=>{let s=performance.now();n.disabled||s-t<400||le==="load"||(t=s,i.preventDefault(),rs(),Y("click",{vol:.6}),e())})}var Py=()=>{le==="menu"?My():a3()};Ir(ie("go"),Py);Ir(ie("libB"),()=>G0());for(let n of ie("tabs").children)n.addEventListener("click",()=>{Y("click",{vol:.4}),G0(n.dataset.tab)});Ir(ie("libX"),H0);ie("cards").addEventListener("click",n=>{n.preventDefault(),B0()});for(let n of ie("diff").children)Ir(n,()=>{an.diff=+n.dataset.diff,Cr("diff",an.diff),wh("menu")});Ir(ie("resume"),Mh);Ir(ie("toMenu"),Bd);Ir(ie("help"),()=>{fh=!fh,wh("menu")});Ir(ie("nightB"),()=>{vh("night",null,0,!1),_h(ot,"On board tonight")});Ir(ie("btnMeny"),()=>le==="play"?jd():le==="pause"?Mh():q0());ie("btnHjem").addEventListener("click",()=>{location.href="../../index.html"});var Iy=()=>{rs(),le==="menu"&&Rn("menu")};for(let n of["pointerdown","pointerup","touchend","click"])addEventListener(n,Iy,{capture:!0,passive:!0});var Ml=!1,Ny=()=>{Ml&&(Ml=!1,Iy(),Y("click",{vol:.6}),document.body.classList.remove("gate"),Ud())};function _3(){Lg()&&(rs(),le==="menu"&&Rn("menu"),Ml=!0,document.body.classList.add("gate"),setTimeout(()=>{Ml&&Cg()&&(Ml=!1,document.body.classList.remove("gate"))},250))}ie("tap").addEventListener("click",n=>{n.preventDefault(),Ny()});addEventListener("keydown",n=>{if(Ml){n.preventDefault(),n.repeat||Ny();return}rs(),le==="menu"&&Rn("menu");let e=n.key;if(!ie("lib").hidden){(e==="Escape"||e==="Backspace")&&(n.preventDefault(),H0());return}if(le==="intro"&&["Enter"," ","Escape"].includes(e))return n.preventDefault(),q0();if(le==="cards"&&["Enter"," "].includes(e)){n.preventDefault(),n.repeat||B0();return}if(e==="Enter"&&!n.repeat&&k0&&!(document.activeElement instanceof HTMLButtonElement))return n.preventDefault(),le==="pause"?Mh():Py();if(e==="Escape"&&!n.repeat)return n.preventDefault(),le==="play"?jd():Mh();le==="play"&&(["ArrowLeft","ArrowRight","a","A","d","D"].includes(e)?(n.preventDefault(),rl(["ArrowLeft","a","A"].includes(e)?-1:1)):[" ","Enter","ArrowUp","w","W"].includes(e)&&(n.preventDefault(),n.repeat||W0()))});var Dy=()=>{V0.forEach(n=>n()),jd()};addEventListener("blur",Dy);document.addEventListener("visibilitychange",()=>{document.hidden&&Dy(),Tl=0});(async()=>{try{Rg(),await i2(),J_=d_(ja,Re),l2(),ka(0),Qa("city"),D0(),Sh();let n=["walker","walker","walker","runner","runner","brute","crawler","inspector","guard","bride"].map(e=>to(e));for(let e of["g_head","g_arm","g_leg","g_chest"])Qn(e,0,-9,30,0,0,0);Bd(),Gd(16),yn.compile(Re,Ft),yn.render(Re,Ft),n.forEach(si);for(let e of ca)e.life=0;ie("loading").remove(),_3(),setTimeout(M_,1200),requestAnimationFrame(Cy),window.NIS={takeA:to,give:si,suit:eo,dress:ty,mark:pl,G:xn,moreDead:Y_,MORE:R0,met:os,openLib:G0,closeLib:H0,MON:z0,deal:_h,startNow:B0,newCrew:Hd,seats:Vd,theOthers:M_,LOST:no,dying:Ii,decs:vi,bl:Vi,splash:Zc,SPLASH:P0,dyingNear:e=>Ii.filter(t=>Math.hypot(t.o.position.x-e.x,t.o.position.z-e.z)<1.1).length,rage:ay,loadBase:q_,playOutro:wy,EN:Ie,get men(){return ei},on:io,FEAST:Hg,hitAny:ra,get world(){return zt},tyres:bn,drops:ni,L:Sg,begin:vh,pause:jd,resume:Mh,toMenu:Bd,playIntro:My,get mode(){return le},get it(){return ze},step:Gd,render:Ry,R:yn,scene:Re,cam:Ft,hero:ee,flock:He,zs:xt,A:Ig,save:an,setPlace:Qa,get boss(){return je}}}catch(n){console.error(n),ie("loading").innerHTML='<b>Could not start the game.</b><small></small><a href="../flock/index.html">Play Flock 2.0 instead</a>',ie("loading").querySelector("small").textContent=String(n&&n.message||n)}})();})();
