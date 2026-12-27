(()=>{var p1=Object.defineProperty;var Xd=(i,e)=>{for(var t in e)p1(i,t,{get:e[t],enumerable:!0})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Bx=0,Rp=1,kx=2;var Co=1,zx=2,Ba=3,Ji=0,li=1,Ft=2,Io=0,Xr=1,ji=2,Cp=3,Ip=4,Ch=5;var Lo=100,Gx=101,Hx=102,Vx=103,Wx=104,Xx=200,Ih=201,qx=202,Yx=203,Lp=204,ac=205,Kx=206,$x=207,Zx=208,Jx=209,jx=210,Qx=211,e_=212,t_=213,n_=214,ih=0,sh=1,rh=2,_a=3,oh=4,ah=5,lh=6,ch=7,Pp=0,i_=1,s_=2,Ls=0,Np=1,Dp=2,Op=3,lc=4,Up=5,Fp=6,Bp=7,yp="attached",r_="detached",kp=300,gr=301,qr=302,cc=303,uc=304,Ur=1e3,Ki=1001,ya=1002,It=1003,ka=1004;var hc=1005;var Jt=1006,Lh=1007;var Ps=1008;var Mi=1009,zp=1010,Gp=1011,za=1012,Ph=1013,gs=1014,ci=1015,bi=1016,Nh=1017,Dh=1018,Po=1020,Hp=35902,Vp=35899,Wp=1021,Xp=1022,Qi=1023,Rs=1026,Ns=1027,Oh=1028,Uh=1029,Yr=1030,Fh=1031;var Bh=1033,fc=33776,dc=33777,pc=33778,mc=33779,kh=35840,zh=35841,Gh=35842,Hh=35843,Vh=36196,Wh=37492,Xh=37496,qh=37488,Yh=37489,gc=37490,Kh=37491,$h=37808,Zh=37809,Jh=37810,jh=37811,Qh=37812,ef=37813,tf=37814,nf=37815,sf=37816,rf=37817,of=37818,af=37819,lf=37820,cf=37821,uf=36492,hf=36494,ff=36495,df=36283,pf=36284,xc=36285,mf=36286,gf=2200,xf=2201,o_=2202,yo=2300,vo=2301,th=2302,vp=2303,xo=2400,_o=2401,Fl=2402,_f=2500,a_=2501,qp=0,_c=1,Ga=2,l_=3200;var yf=0,c_=1,xr="",Ct="srgb",si="srgb-linear",Bl="linear",bt="srgb";var nh=7680;var u_=519,h_=512,f_=513,d_=514,Yp=515,p_=516,m_=517,Kp=518,$p=519,Zp=35044;var Jp="300 es",$i=2e3,va=2001;function m1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var g1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(g1.Float16Array=Float16Array);function x1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function g_(){let i=Ma("canvas");return i.style.display="block",i}var Yg={},ba=null;function kl(...i){let e="THREE."+i.shift();ba?ba("log",e,...i):console.log(e,...i)}function x_(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=x_(i);let e="THREE."+i.shift();if(ba)ba("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=x_(i);let e="THREE."+i.shift();if(ba)ba("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zi(...i){let e=i.join(" ");e in Yg||(Yg[e]=!0,Oe(...i))}function __(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var y_={[ih]:ih,[rh]:lh,[oh]:oh,[_a]:ah,[sh]:sh,[lh]:rh,[ch]:ch,[ah]:_a},ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kg=1234567,Ol=Math.PI/180,Mo=180/Math.PI;function Ds(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function jp(i,e){return(i%e+e)%e}function _1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function y1(i,e,t){return i!==e?(t-i)/(e-i):0}function Ul(i,e,t){return(1-t)*i+t*e}function v1(i,e,t,n){return Ul(i,e,1-Math.exp(-t*n))}function M1(i,e=1){return e-Math.abs(jp(i,e*2)-e)}function b1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function S1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function T1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function A1(i,e){return i+Math.random()*(e-i)}function w1(i){return i*(.5-Math.random())}function E1(i){i!==void 0&&(Kg=i);let e=Kg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function R1(i){return i*Ol}function C1(i){return i*Mo}function I1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function L1(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function yc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function P1(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=vf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function em(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=vf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Mf={DEG2RAD:Ol,RAD2DEG:Mo,generateUUID:Ds,clamp:ct,euclideanModulo:jp,mapLinear:_1,inverseLerp:y1,lerp:Ul,damp:v1,pingpong:M1,smoothstep:b1,smootherstep:S1,randInt:T1,randFloat:A1,randFloatSpread:w1,seededRandom:E1,degToRad:R1,radToDeg:C1,isPowerOfTwo:I1,ceilPowerOfTwo:L1,floorPowerOfTwo:yc,setQuaternionFromProperEuler:P1,normalize:em,denormalize:Qp},rm=class rm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rm.prototype.isVector2=!0;var Ue=rm,rt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(f!==y||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*y;g<0&&(u=-u,d=-d,p=-p,y=-y,g=-g);let x=1-a;if(g<.9995){let v=Math.acos(g),E=Math.sin(v);x=Math.sin(x*v)/E,a=Math.sin(a*v)/E,l=l*x+u*a,c=c*x+d*a,h=h*x+p*a,f=f*x+y*a}else{l=l*x+u*a,c=c*x+d*a,h=h*x+p*a,f=f*x+y*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-a*d,e[t+2]=c*p+h*d+a*u-l*f,e[t+3]=h*p-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},om=class om{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($g.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($g.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qd.copy(this).projectOnVector(e),this.sub(qd)}reflect(e){return this.sub(qd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};om.prototype.isVector3=!0;var N=om,qd=new N,$g=new rt,am=class am{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],y=s[0],g=s[3],x=s[6],v=s[1],E=s[4],w=s[7],R=s[2],b=s[5],_=s[8];return r[0]=o*y+a*v+l*R,r[3]=o*g+a*E+l*b,r[6]=o*x+a*w+l*_,r[1]=c*y+h*v+f*R,r[4]=c*g+h*E+f*b,r[7]=c*x+h*w+f*_,r[2]=u*y+d*v+p*R,r[5]=u*g+d*E+p*b,r[8]=u*x+d*w+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=f*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yd.makeScale(e,t)),this}rotate(e){return Zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yd.makeRotation(-e)),this}translate(e,t){return Zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};am.prototype.isMatrix3=!0;var Ze=am,Yd=new Ze,Zg=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jg=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N1(){let i={enabled:!0,workingColorSpace:si,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(s.r=xa(s.r),s.g=xa(s.g),s.b=xa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xr?Bl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[si]:{primaries:e,whitePoint:n,transfer:Bl,toXYZ:Zg,fromXYZ:Jg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Zg,fromXYZ:Jg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var st=N1();function ar(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qo,uh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qo===void 0&&(Qo=Ma("canvas")),Qo.width=e.width,Qo.height=e.height;let s=Qo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ma("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ar(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ar(t[n]/255)*255):t[n]=ar(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},D1=0,Sa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=Ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kd(s[o].image)):r.push(Kd(s[o]))}else r=Kd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Kd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var O1=0,$d=new N,bn=class i extends ms{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ki,s=Ki,r=Jt,o=Ps,a=Qi,l=Mi,c=i.DEFAULT_ANISOTROPY,h=xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=Ds(),this.name="",this.source=new Sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($d).x}get height(){return this.source.getSize($d).y}get depth(){return this.source.getSize($d).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ur:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case ya:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ur:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case ya:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=kp;bn.DEFAULT_ANISOTROPY=1;var lm=class lm{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,w=(d+1)/2,R=(x+1)/2,b=(h+u)/4,_=(f+y)/4,A=(p+g)/4;return E>w&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=_/n):w>R?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=A/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=A/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lm.prototype.isVector4=!0;var gt=lm,hh=class extends ms{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends hh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zl=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fh=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Rh=class Rh{constructor(e,t,n,s,r,o,a,l,c,h,f,u,d,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,d,p,y,g)}set(e,t,n,s,r,o,a,l,c,h,f,u,d,p,y,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=d,x[7]=p,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rh().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ea.setFromMatrixColumn(e,0).length(),r=1/ea.setFromMatrixColumn(e,1).length(),o=1/ea.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,p=a*h,y=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,y=c*f;t[0]=u+y*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,y=c*f;t[0]=u-y*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,p=a*h,y=a*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+y,t[1]=l*f,t[5]=y*c+u,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*h,t[4]=y-u*f,t[8]=p*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-y*f}else if(e.order==="XZY"){let u=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+y,t[5]=o*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(U1,e,F1)}lookAt(e,t,n){let s=this.elements;return Di.subVectors(e,t),Di.lengthSq()===0&&(Di.z=1),Di.normalize(),Lr.crossVectors(n,Di),Lr.lengthSq()===0&&(Math.abs(n.z)===1?Di.x+=1e-4:Di.z+=1e-4,Di.normalize(),Lr.crossVectors(n,Di)),Lr.normalize(),bu.crossVectors(Di,Lr),s[0]=Lr.x,s[4]=bu.x,s[8]=Di.x,s[1]=Lr.y,s[5]=bu.y,s[9]=Di.y,s[2]=Lr.z,s[6]=bu.z,s[10]=Di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],y=n[6],g=n[10],x=n[14],v=n[3],E=n[7],w=n[11],R=n[15],b=s[0],_=s[4],A=s[8],P=s[12],I=s[1],F=s[5],B=s[9],O=s[13],G=s[2],X=s[6],j=s[10],W=s[14],ee=s[3],q=s[7],te=s[11],Se=s[15];return r[0]=o*b+a*I+l*G+c*ee,r[4]=o*_+a*F+l*X+c*q,r[8]=o*A+a*B+l*j+c*te,r[12]=o*P+a*O+l*W+c*Se,r[1]=h*b+f*I+u*G+d*ee,r[5]=h*_+f*F+u*X+d*q,r[9]=h*A+f*B+u*j+d*te,r[13]=h*P+f*O+u*W+d*Se,r[2]=p*b+y*I+g*G+x*ee,r[6]=p*_+y*F+g*X+x*q,r[10]=p*A+y*B+g*j+x*te,r[14]=p*P+y*O+g*W+x*Se,r[3]=v*b+E*I+w*G+R*ee,r[7]=v*_+E*F+w*X+R*q,r[11]=v*A+E*B+w*j+R*te,r[15]=v*P+E*O+w*W+R*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],y=e[7],g=e[11],x=e[15],v=l*d-c*u,E=a*d-c*f,w=a*u-l*f,R=o*d-c*h,b=o*u-l*h,_=o*f-a*h;return t*(y*v-g*E+x*w)-n*(p*v-g*R+x*b)+s*(p*E-y*R+x*_)-r*(p*w-y*b+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],y=e[13],g=e[14],x=e[15],v=t*a-n*o,E=t*l-s*o,w=t*c-r*o,R=n*l-s*a,b=n*c-r*a,_=s*c-r*l,A=h*y-f*p,P=h*g-u*p,I=h*x-d*p,F=f*g-u*y,B=f*x-d*y,O=u*x-d*g,G=v*O-E*B+w*F+R*I-b*P+_*A;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/G;return e[0]=(a*O-l*B+c*F)*X,e[1]=(s*B-n*O-r*F)*X,e[2]=(y*_-g*b+x*R)*X,e[3]=(u*b-f*_-d*R)*X,e[4]=(l*I-o*O-c*P)*X,e[5]=(t*O-s*I+r*P)*X,e[6]=(g*w-p*_-x*E)*X,e[7]=(h*_-u*w+d*E)*X,e[8]=(o*B-a*I+c*A)*X,e[9]=(n*I-t*B-r*A)*X,e[10]=(p*b-y*w+x*v)*X,e[11]=(f*w-h*b-d*v)*X,e[12]=(a*P-o*F-l*A)*X,e[13]=(t*F-n*P+s*A)*X,e[14]=(y*E-p*R-g*v)*X,e[15]=(h*R-f*E+u*v)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,y=o*h,g=o*f,x=a*f,v=l*c,E=l*h,w=l*f,R=n.x,b=n.y,_=n.z;return s[0]=(1-(y+x))*R,s[1]=(d+w)*R,s[2]=(p-E)*R,s[3]=0,s[4]=(d-w)*b,s[5]=(1-(u+x))*b,s[6]=(g+v)*b,s[7]=0,s[8]=(p+E)*_,s[9]=(g-v)*_,s[10]=(1-(u+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ea.set(s[0],s[1],s[2]).length(),a=ea.set(s[4],s[5],s[6]).length(),l=ea.set(s[8],s[9],s[10]).length();r<0&&(o=-o),us.copy(this);let c=1/o,h=1/a,f=1/l;return us.elements[0]*=c,us.elements[1]*=c,us.elements[2]*=c,us.elements[4]*=h,us.elements[5]*=h,us.elements[6]*=h,us.elements[8]*=f,us.elements[9]*=f,us.elements[10]*=f,t.setFromRotationMatrix(us),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=$i,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===$i)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===va)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=$i,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===$i)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===va)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Rh.prototype.isMatrix4=!0;var Be=Rh,ea=new N,us=new Be,U1=new N(0,0,0),F1=new N(1,1,1),Lr=new N,bu=new N,Di=new N,jg=new Be,Qg=new rt,lr=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qg.setFromEuler(this),this.setFromQuaternion(Qg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lr.DEFAULT_ORDER="XYZ";var Gl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},B1=0,ex=new N,ta=new rt,tr=new Be,Su=new N,bl=new N,k1=new N,z1=new rt,tx=new N(1,0,0),nx=new N(0,1,0),ix=new N(0,0,1),sx={type:"added"},G1={type:"removed"},na={type:"childadded",child:null},Zd={type:"childremoved",child:null},Jd=!0,jd=!0,Yt=class i extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new lr,n=new rt,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ze}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=Jd,this.matrixWorldAutoUpdate=jd,this.matrixWorldNeedsUpdate=!1,this.layers=new Gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ta.setFromAxisAngle(e,t),this.quaternion.multiply(ta),this}rotateOnWorldAxis(e,t){return ta.setFromAxisAngle(e,t),this.quaternion.premultiply(ta),this}rotateX(e){return this.rotateOnAxis(tx,e)}rotateY(e){return this.rotateOnAxis(nx,e)}rotateZ(e){return this.rotateOnAxis(ix,e)}translateOnAxis(e,t){return ex.copy(e).applyQuaternion(this.quaternion),this.position.add(ex.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tx,e)}translateY(e){return this.translateOnAxis(nx,e)}translateZ(e){return this.translateOnAxis(ix,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Su.copy(e):Su.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),bl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tr.lookAt(bl,Su,this.up):tr.lookAt(Su,bl,this.up),this.quaternion.setFromRotationMatrix(tr),s&&(tr.extractRotation(s.matrixWorld),ta.setFromRotationMatrix(tr),this.quaternion.premultiply(ta.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sx),na.child=e,this.dispatchEvent(na),na.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(G1),Zd.child=e,this.dispatchEvent(Zd),Zd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sx),na.child=e,this.dispatchEvent(na),na.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bl,e,k1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bl,z1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jd=e}};Yt.DEFAULT_UP=new N(0,1,0);var Vt=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},H1={type:"move"},Ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(H1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},v_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},ho={h:0,s:0,l:0};function Qd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=jp(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Qd(o,r,e+1/3),this.g=Qd(o,r,e),this.b=Qd(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=v_[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=xa(e.r),this.g=xa(e.g),this.b=xa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return st.workingToColorSpace(Xn.copy(this),e),Math.round(ct(Xn.r*255,0,255))*65536+Math.round(ct(Xn.g*255,0,255))*256+Math.round(ct(Xn.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Xn.copy(this),t);let n=Xn.r,s=Xn.g,r=Xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=Ct){st.workingToColorSpace(Xn.copy(this),e);let t=Xn.r,n=Xn.g,s=Xn.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+t,hs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hs),e.getHSL(ho),hs.s===0&&(hs.h=ho.h),ho.s===0&&(ho.h=hs.h);let n=Ul(hs.h,ho.h,t),s=Ul(hs.s,ho.s,t),r=Ul(hs.l,ho.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new Te;Te.NAMES=v_;var Hl=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fr=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lr,this.environmentIntensity=1,this.environmentRotation=new lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fs=new N,nr=new N,ep=new N,ir=new N,ia=new N,sa=new N,rx=new N,tp=new N,np=new N,ip=new N,sp=new gt,rp=new gt,op=new gt,Aa=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fs.subVectors(e,t),s.cross(fs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fs.subVectors(s,t),nr.subVectors(n,t),ep.subVectors(e,t);let o=fs.dot(fs),a=fs.dot(nr),l=fs.dot(ep),c=nr.dot(nr),h=nr.dot(ep),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ir)===null?!1:ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ir.x),l.addScaledVector(o,ir.y),l.addScaledVector(a,ir.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return sp.setScalar(0),rp.setScalar(0),op.setScalar(0),sp.fromBufferAttribute(e,t),rp.fromBufferAttribute(e,n),op.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(sp,r.x),o.addScaledVector(rp,r.y),o.addScaledVector(op,r.z),o}static isFrontFacing(e,t,n,s){return fs.subVectors(n,t),nr.subVectors(e,t),fs.cross(nr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fs.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),fs.cross(nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ia.subVectors(s,n),sa.subVectors(r,n),tp.subVectors(e,n);let l=ia.dot(tp),c=sa.dot(tp);if(l<=0&&c<=0)return t.copy(n);np.subVectors(e,s);let h=ia.dot(np),f=sa.dot(np);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(ia,o);ip.subVectors(e,r);let d=ia.dot(ip),p=sa.dot(ip);if(p>=0&&d<=p)return t.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(sa,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return rx.subVectors(r,s),a=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(rx,a);let x=1/(g+y+u);return o=y*x,a=u*x,t.copy(n).addScaledVector(ia,o).addScaledVector(sa,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ds.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ds.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ds.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ds):ds.fromBufferAttribute(r,o),ds.applyMatrix4(e.matrixWorld),this.expandByPoint(ds);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tu.copy(n.boundingBox)),Tu.applyMatrix4(e.matrixWorld),this.union(Tu)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ds),ds.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Sl),Au.subVectors(this.max,Sl),ra.subVectors(e.a,Sl),oa.subVectors(e.b,Sl),aa.subVectors(e.c,Sl),!ap(V1,ra,oa,aa,Au)))return!1;Pr.subVectors(oa,ra),Nr.subVectors(aa,oa),fo.subVectors(ra,aa);let t=[0,-Pr.z,Pr.y,0,-Nr.z,Nr.y,0,-fo.z,fo.y,Pr.z,0,-Pr.x,Nr.z,0,-Nr.x,fo.z,0,-fo.x,-Pr.y,Pr.x,0,-Nr.y,Nr.x,0,-fo.y,fo.x,0];return ap(t,ra,oa,aa,Au)?(wu.crossVectors(Pr,Nr),t=[wu.x,wu.y,wu.z],ap(t,ra,oa,aa,Au)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ds).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ds).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sr=[new N,new N,new N,new N,new N,new N,new N,new N],ds=new N,Tu=new kn,ra=new N,oa=new N,aa=new N,Pr=new N,Nr=new N,fo=new N,Sl=new N,Au=new N,wu=new N,po=new N,V1=[1,0,0,0,1,0,0,0,1];function ap(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){po.fromArray(i,r);let a=s.x*Math.abs(po.x)+s.y*Math.abs(po.y)+s.z*Math.abs(po.z),l=e.dot(po),c=t.dot(po),h=n.dot(po);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var un=new N,Eu=new Ue,W1=0,hn=class extends ms{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zp,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=e!==void 0?vf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Eu.fromBufferAttribute(this,t),Eu.applyMatrix3(e),this.setXY(t,Eu.x,Eu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):em(e,this.array)}};var wa=class extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ea=class extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Wt=class extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}},X1=new kn,Tl=new N,lp=new N,yi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):X1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tl.subVectors(e,this.center);let t=Tl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Tl,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tl.copy(e.center).add(lp)),this.expandByPoint(Tl.copy(e.center).sub(lp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},q1=0,Yi=new Be,cp=new Yt,la=new N,Oi=new kn,Al=new kn,As=new N,Ru=new N,Cu=new N,nn=class i extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(m1(e)?Ea:wa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yi.makeRotationFromQuaternion(e),this.applyMatrix4(Yi),this}rotateX(e){return Yi.makeRotationX(e),this.applyMatrix4(Yi),this}rotateY(e){return Yi.makeRotationY(e),this.applyMatrix4(Yi),this}rotateZ(e){return Yi.makeRotationZ(e),this.applyMatrix4(Yi),this}translate(e,t,n){return Yi.makeTranslation(e,t,n),this.applyMatrix4(Yi),this}scale(e,t,n){return Yi.makeScale(e,t,n),this.applyMatrix4(Yi),this}lookAt(e){return cp.lookAt(e),cp.updateMatrix(),this.applyMatrix4(cp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(la).negate(),this.translate(la.x,la.y,la.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Oi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ru.addVectors(this.boundingBox.min,Oi.min),Cu.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint(Ru),this.boundingBox.expandByPoint(Cu)):(this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Oi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Al.setFromBufferAttribute(a),this.morphTargetsRelative?(Ru.addVectors(Oi.min,Al.min),Cu.addVectors(Oi.max,Al.max),Oi.expandByPoint(Ru),Oi.expandByPoint(Cu)):(Oi.expandByPoint(Al.min),Oi.expandByPoint(Al.max))}Oi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)As.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(As));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)As.fromBufferAttribute(a,c),l&&(la.fromBufferAttribute(e,c),As.add(la)),s=Math.max(s,n.distanceToSquared(As))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new N,l[P]=new N;let h=new N,f=new N,u=new N,d=new Ue,p=new Ue,y=new Ue,g=new N,x=new N;function v(P,I,F){c[P]=c[I]=c[F]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,F),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,I),y.fromBufferAttribute(r,F),f.sub(h),u.sub(h),p.sub(d),y.sub(d);let B=1/(p.x*y.y-y.x*p.y);isFinite(B)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(u,-p.y).multiplyScalar(B),x.copy(u).multiplyScalar(p.x).addScaledVector(f,-y.x).multiplyScalar(B),a[P].add(g),a[I].add(g),a[F].add(g),l[P].add(x),l[I].add(x),l[F].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,I=E.length;P<I;++P){let F=E[P],B=F.start,O=F.count;for(let G=B,X=Math.min(e.count,B+O);G<X;G+=3)v(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let w=new N,R=new N,b=new N,_=new N;function A(P){b.fromBufferAttribute(s,P),_.copy(b);let I=a[P];w.copy(I),w.sub(b.multiplyScalar(b.dot(I))).normalize(),w.lengthSq()===0&&(Math.abs(_.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(_,w).normalize()),R.crossVectors(_,I);let B=R.dot(l[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,B)}for(let P=0,I=n.count;P<I;++P)c[P]&&A(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,f=new N;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)As.fromBufferAttribute(e,t),As.normalize(),e.setXYZ(t,As.x,As.y,As.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let x=0;x<h;x++)u[p++]=c[d++]}return new hn(u,h,f)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zp,this.updateRanges=[],this.version=0,this.uuid=Ds()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ox(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ox(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ox(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ds()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ii=new N,Br=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?vf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.applyMatrix4(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.applyNormalMatrix(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.transformDirection(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){kl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){kl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):em(e,this.data.array)}},up=new N,Y1=new N,K1=new Ze,ps=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=up.subVectors(n,t).cross(Y1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(up),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||K1.getNormalMatrix(e),s=this.coplanarPoint(up).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$1=0,ri=class extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=Xr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lp,this.blendDst=ac,this.blendEquation=Lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=_a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nh,this.stencilZFail=nh,this.stencilZPass=nh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ps().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ui=class extends ri{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ca,wl=new N,ua=new N,ha=new N,fa=new Ue,El=new Ue,M_=new Be,Iu=new N,Rl=new N,Lu=new N,ax=new Ue,hp=new Ue,lx=new Ue,fn=class extends Yt{constructor(e=new Ui){if(super(),this.isSprite=!0,this.type="Sprite",ca===void 0){ca=new nn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bo(t,5);ca.setIndex([0,1,2,0,2,3]),ca.setAttribute("position",new Br(n,3,0,!1)),ca.setAttribute("uv",new Br(n,2,3,!1))}this.geometry=ca,this.material=e,this.center=new Ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ua.setFromMatrixScale(this.matrixWorld),M_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ha.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ua.multiplyScalar(-ha.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Pu(Iu.set(-.5,-.5,0),ha,o,ua,s,r),Pu(Rl.set(.5,-.5,0),ha,o,ua,s,r),Pu(Lu.set(.5,.5,0),ha,o,ua,s,r),ax.set(0,0),hp.set(1,0),lx.set(1,1);let a=e.ray.intersectTriangle(Iu,Rl,Lu,!1,wl);if(a===null&&(Pu(Rl.set(-.5,.5,0),ha,o,ua,s,r),hp.set(0,1),a=e.ray.intersectTriangle(Iu,Lu,Rl,!1,wl),a===null))return;let l=e.ray.origin.distanceTo(wl);l<e.near||l>e.far||t.push({distance:l,point:wl.clone(),uv:Aa.getInterpolation(wl,Iu,Rl,Lu,ax,hp,lx,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Pu(i,e,t,n,s,r){fa.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(El.x=r*fa.x-s*fa.y,El.y=s*fa.x+r*fa.y):El.copy(fa),i.copy(e),i.x+=El.x,i.y+=El.y,i.applyMatrix4(M_)}var rr=new N,fp=new N,Nu=new N,Du=new N,So=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rr.copy(this.origin).addScaledVector(this.direction,t),rr.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fp.copy(e).add(t).multiplyScalar(.5),Nu.copy(t).sub(e).normalize(),Du.copy(this.origin).sub(fp);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Nu),a=Du.dot(this.direction),l=-Du.dot(Nu),c=Du.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(fp).addScaledVector(Nu,u),d}intersectSphere(e,t){if(e.radius<0)return null;rr.subVectors(e.center,this.origin);let n=rr.dot(this.direction),s=rr.dot(rr)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,rr)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,p=t.x-o.x,y=t.y-o.y,g=t.z-o.z,x=n.x-o.x,v=n.y-o.y,E=n.z-o.z,w=Math.abs(l),R=Math.abs(c),b=Math.abs(h),_,A,P,I,F,B,O,G,X,j,W,ee;if(w>=R&&w>=b?(P=l,B=f,X=p,ee=x,l>=0?(_=c,A=h,I=u,F=d,O=y,G=g,j=v,W=E):(_=h,A=c,I=d,F=u,O=g,G=y,j=E,W=v)):R>=b?(P=c,B=u,X=y,ee=v,c>=0?(_=h,A=l,I=d,F=f,O=g,G=p,j=E,W=x):(_=l,A=h,I=f,F=d,O=p,G=g,j=x,W=E)):(P=h,B=d,X=g,ee=E,h>=0?(_=l,A=c,I=f,F=u,O=p,G=y,j=x,W=v):(_=c,A=l,I=u,F=f,O=y,G=p,j=v,W=x)),P===0)return null;let q=_/P,te=A/P,Se=1/P,we=I-q*B,ht=F-te*B,J=O-q*X,ye=G-te*X,Ce=j-q*ee,He=W-te*ee,ve=Ce*ye-He*J,et=we*He-ht*Ce,ln=J*ht-ye*we;if(s){if(ve<0||et<0||ln<0)return null}else if((ve<0||et<0||ln<0)&&(ve>0||et>0||ln>0))return null;let We=ve+et+ln;if(We===0)return null;let St=Se*(ve*B+et*X+ln*ee);return(We>0?St<0:St>0)?null:this.at(St/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.combine=Pp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cx=new Be,mo=new So,Ou=new yi,ux=new N,Uu=new N,Fu=new N,Bu=new N,hx=new N,fx=new N,dx=new N,ku=new Ue,zu=new Ue,Gu=new Ue,dp=new gt,Hu=new gt,px=new N,Vu=new N,ut=class extends Yt{constructor(e=new nn,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Hu.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(dp.fromBufferAttribute(o[c],t),a?Hu.addScaledVector(dp,f):Hu.addScaledVector(dp.sub(n),f))}n.add(Hu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ou.copy(n.boundingSphere),Ou.applyMatrix4(r),mo.copy(e.ray).recast(e.near),!(Ou.containsPoint(mo.origin)===!1&&(mo.intersectSphere(Ou,ux)===null||mo.origin.distanceToSquared(ux)>(e.far-e.near)**2))&&(cx.copy(r).invert(),mo.copy(e.ray).applyMatrix4(cx),!(n.boundingBox!==null&&mo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mo)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let g=u[p],x=o[g.materialIndex],v=Math.max(g.start,d.start),E=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let w=v,R=E;w<R;w+=3){let b=a.getX(w),_=a.getX(w+1),A=a.getX(w+2);s=Wu(this,x,e,n,c,h,f,b,_,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=p,x=y;g<x;g+=3){let v=a.getX(g),E=a.getX(g+1),w=a.getX(g+2);s=Wu(this,o,e,n,c,h,f,v,E,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let g=u[p],x=o[g.materialIndex],v=Math.max(g.start,d.start),E=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let w=v,R=E;w<R;w+=3){let b=w,_=w+1,A=w+2;s=Wu(this,x,e,n,c,h,f,b,_,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=p,x=y;g<x;g+=3){let v=g,E=g+1,w=g+2;s=Wu(this,o,e,n,c,h,f,v,E,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Z1(i,e,t,n,s,r,o,a){let l;if(e.side===li?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ji,a),l===null)return null;Vu.copy(a),Vu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vu);return c<t.near||c>t.far?null:{distance:c,point:Vu.clone(),object:i}}function Wu(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Uu),i.getVertexAttribute("position",l,Fu),i.getVertexAttribute("position",c,Bu);let h=Z1(i,e,t,n,Uu,Fu,Bu,px);if(h){let f=new N;Aa.getBarycoord(px,Uu,Fu,Bu,f),s&&(i.getVertexAttribute("uv",a,ku),i.getVertexAttribute("uv",l,zu),i.getVertexAttribute("uv",c,Gu),h.uv=new Ue().addScaledVector(ku,f.x).addScaledVector(zu,f.y).addScaledVector(Gu,f.z)),r&&(i.getVertexAttribute("uv1",a,ku),i.getVertexAttribute("uv1",l,zu),i.getVertexAttribute("uv1",c,Gu),h.uv1=new Ue().addScaledVector(ku,f.x).addScaledVector(zu,f.y).addScaledVector(Gu,f.z)),o&&(i.getVertexAttribute("normal",a,hx),i.getVertexAttribute("normal",l,fx),i.getVertexAttribute("normal",c,dx),h.normal=new N().addScaledVector(hx,f.x).addScaledVector(fx,f.y).addScaledVector(dx,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};Aa.getNormal(Uu,Fu,Bu,u.normal),h.face=u,h.barycoord=f}return h}var Cl=new gt,mx=new gt,gx=new gt,xx=new gt,Il=new gt,Xu=new N,pp=new yi,_x=new Be,mp=new So,Vl=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yp,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xu),this.boundingBox.expandByPoint(Xu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xu),this.boundingSphere.expandByPoint(Xu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pp.copy(this.boundingSphere),pp.applyMatrix4(s),e.ray.intersectsSphere(pp)!==!1&&(_x.copy(s).invert(),mp.copy(e.ray).applyMatrix4(_x),!(this.boundingBox!==null&&mp.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,mp)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Il.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Il),n.x=Il.x,n.y=Il.y,n.z=Il.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===r_?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;mx.fromBufferAttribute(s.attributes.skinIndex,e),gx.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Cl.copy(t),t.set(0,0,0,0)):(Cl.set(t.x,t.y,t.z,1),t.set(0,0,0)),Cl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=gx.getComponent(r);if(o!==0){let a=mx.getComponent(r);xx.copy(Cl).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(xx,o)}}return t.isVector4&&(t.w=Cl.w),t.applyMatrix4(this.bindMatrixInverse)}},Ra=class extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ca=class extends bn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=It,h=It,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yx=new Be,J1=new Be,Wl=class i{constructor(e=[],t=[]){this.uuid=Ds(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:J1;yx.multiplyMatrices(a,t[r]),yx.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ca(t,e,e,Qi,ci);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Oe("Skeleton: No bone found with UUID:",r),o=new Ra),this.bones.push(o),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},oi=class extends hn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},da=new Be,vx=new Be,qu=[],Mx=new kn,j1=new Be,Ll=new ut,Pl=new yi,qn=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,j1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,da),Mx.copy(e.boundingBox).applyMatrix4(da),this.boundingBox.union(Mx)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,da),Pl.copy(e.boundingSphere).applyMatrix4(da),this.boundingSphere.union(Pl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ll.geometry=this.geometry,Ll.material=this.material,Ll.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pl.copy(this.boundingSphere),Pl.applyMatrix4(n),e.ray.intersectsSphere(Pl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,da),vx.multiplyMatrices(n,da),Ll.matrixWorld=vx,Ll.raycast(e,qu);for(let o=0,a=qu.length;o<a;o++){let l=qu[o];l.instanceId=r,l.object=this,t.push(l)}qu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ca(new Float32Array(s*this.count),s,this.count,Oh,ci));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},go=new yi,Q1=new Ue(.5,.5),Yu=new N,kr=class{constructor(e=new ps,t=new ps,n=new ps,s=new ps,r=new ps,o=new ps){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$i,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],y=r[9],g=r[10],x=r[11],v=r[12],E=r[13],w=r[14],R=r[15];if(s[0].setComponents(c-o,d-h,x-p,R-v).normalize(),s[1].setComponents(c+o,d+h,x+p,R+v).normalize(),s[2].setComponents(c+a,d+f,x+y,R+E).normalize(),s[3].setComponents(c-a,d-f,x-y,R-E).normalize(),n)s[4].setComponents(l,u,g,w).normalize(),s[5].setComponents(c-l,d-u,x-g,R-w).normalize();else if(s[4].setComponents(c-l,d-u,x-g,R-w).normalize(),t===$i)s[5].setComponents(c+l,d+u,x+g,R+w).normalize();else if(t===va)s[5].setComponents(l,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),go.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),go.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(go)}intersectsSprite(e){go.center.set(0,0,0);let t=Q1.distanceTo(e.center);return go.radius=.7071067811865476+t,go.applyMatrix4(e.matrixWorld),this.intersectsSphere(go)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yu.x=s.normal.x>0?e.max.x:e.min.x,Yu.y=s.normal.y>0?e.max.y:e.min.y,Yu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bx=new Be,dh=class i{constructor(){this.coordinateSystem=$i,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bx.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new kr),n[s].setFromProjectionMatrix(bx,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new kr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ia=class extends ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ph=new N,mh=new N,Sx=new Be,Nl=new So,Ku=new yi,gp=new N,Tx=new N,To=class extends Yt{constructor(e=new nn,t=new Ia){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ph.fromBufferAttribute(t,s-1),mh.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ph.distanceTo(mh);e.setAttribute("lineDistance",new Wt(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ku.copy(n.boundingSphere),Ku.applyMatrix4(s),Ku.radius+=r,e.ray.intersectsSphere(Ku)===!1)return;Sx.copy(s).invert(),Nl.copy(e.ray).applyMatrix4(Sx);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=d,g=p-1;y<g;y+=c){let x=h.getX(y),v=h.getX(y+1),E=$u(this,e,Nl,l,x,v,y);E&&t.push(E)}if(this.isLineLoop){let y=h.getX(p-1),g=h.getX(d),x=$u(this,e,Nl,l,y,g,p-1);x&&t.push(x)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let y=d,g=p-1;y<g;y+=c){let x=$u(this,e,Nl,l,y,y+1,y);x&&t.push(x)}if(this.isLineLoop){let y=$u(this,e,Nl,l,p-1,d,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $u(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ph.fromBufferAttribute(a,s),mh.fromBufferAttribute(a,r),t.distanceSqToSegment(ph,mh,gp,Tx)>n)return;gp.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(gp);if(!(c<e.near||c>e.far))return{distance:c,point:Tx.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ax=new N,wx=new N,Xl=class extends To{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ax.fromBufferAttribute(t,s),wx.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ax.distanceTo(wx);e.setAttribute("lineDistance",new Wt(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ql=class extends To{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},La=class extends ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ex=new Be,Mp=new So,Zu=new yi,Ju=new N,Yl=class extends Yt{constructor(e=new nn,t=new La){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zu.copy(n.boundingSphere),Zu.applyMatrix4(s),Zu.radius+=r,e.ray.intersectsSphere(Zu)===!1)return;Ex.copy(s).invert(),Mp.copy(e.ray).applyMatrix4(Ex);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,y=d;p<y;p++){let g=c.getX(p);Ju.fromBufferAttribute(f,g),Rx(Ju,g,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,y=d;p<y;p++)Ju.fromBufferAttribute(f,p),Rx(Ju,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Rx(i,e,t,n,s,r,o){let a=Mp.distanceSqToPoint(i);if(a<t){let l=new N;Mp.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Kl=class extends bn{constructor(e=[],t=gr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zr=class extends bn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cr=class extends bn{constructor(e,t,n=gs,s,r,o,a=It,l=It,c,h=Rs,f=1){if(h!==Rs&&h!==Ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$l=class extends cr{constructor(e,t=gs,n=gr,s,r,o=It,a=It,l,c=Rs){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zl=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pa=class i extends nn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(f,2));function p(y,g,x,v,E,w,R,b,_,A,P){let I=w/_,F=R/A,B=w/2,O=R/2,G=b/2,X=_+1,j=A+1,W=0,ee=0,q=new N;for(let te=0;te<j;te++){let Se=te*F-O;for(let we=0;we<X;we++){let ht=we*I-B;q[y]=ht*v,q[g]=Se*E,q[x]=G,c.push(q.x,q.y,q.z),q[y]=0,q[g]=0,q[x]=b>0?1:-1,h.push(q.x,q.y,q.z),f.push(we/_),f.push(1-te/A),W+=1}}for(let te=0;te<A;te++)for(let Se=0;Se<_;Se++){let we=u+Se+X*te,ht=u+Se+X*(te+1),J=u+(Se+1)+X*(te+1),ye=u+(Se+1)+X*te;l.push(we,ht,ye),l.push(ht,J,ye),ee+=6}a.addGroup(d,ee,P),d+=ee,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Jl=class i extends nn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new N,h=new Ue;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Na=class i extends nn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,y=[],g=n/2,x=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(d,2));function v(){let w=new N,R=new N,b=0,_=(t-e)/n;for(let A=0;A<=r;A++){let P=[],I=A/r,F=I*(t-e)+e;for(let B=0;B<=s;B++){let O=B/s,G=O*l+a,X=Math.sin(G),j=Math.cos(G);R.x=F*X,R.y=-I*n+g,R.z=F*j,f.push(R.x,R.y,R.z),w.set(X,_,j).normalize(),u.push(w.x,w.y,w.z),d.push(O,1-I),P.push(p++)}y.push(P)}for(let A=0;A<s;A++)for(let P=0;P<r;P++){let I=y[P][A],F=y[P+1][A],B=y[P+1][A+1],O=y[P][A+1];(e>0||P!==0)&&(h.push(I,F,O),b+=3),(t>0||P!==r-1)&&(h.push(F,B,O),b+=3)}c.addGroup(x,b,0),x+=b}function E(w){let R=p,b=new Ue,_=new N,A=0,P=w===!0?e:t,I=w===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,g*I,0),u.push(0,I,0),d.push(.5,.5),p++;let F=p;for(let B=0;B<=s;B++){let G=B/s*l+a,X=Math.cos(G),j=Math.sin(G);_.x=P*j,_.y=g*I,_.z=P*X,f.push(_.x,_.y,_.z),u.push(0,I,0),b.x=X*.5+.5,b.y=j*.5*I+.5,d.push(b.x,b.y),p++}for(let B=0;B<s;B++){let O=R+B,G=F+B;w===!0?h.push(G,G+1,O):h.push(G+1,G,O),A+=3}c.addGroup(x,A,w===!0?1:2),x+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Da=class i extends Na{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jl=class i extends nn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new N,w=new N,R=new N;for(let b=0;b<t.length;b+=3)d(t[b+0],E),d(t[b+1],w),d(t[b+2],R),l(E,w,R,v)}function l(v,E,w,R){let b=R+1,_=[];for(let A=0;A<=b;A++){_[A]=[];let P=v.clone().lerp(w,A/b),I=E.clone().lerp(w,A/b),F=b-A;for(let B=0;B<=F;B++)B===0&&A===b?_[A][B]=P:_[A][B]=P.clone().lerp(I,B/F)}for(let A=0;A<b;A++)for(let P=0;P<2*(b-A)-1;P++){let I=Math.floor(P/2);P%2===0?(u(_[A][I+1]),u(_[A+1][I]),u(_[A][I])):(u(_[A][I+1]),u(_[A+1][I+1]),u(_[A+1][I]))}}function c(v){let E=new N;for(let w=0;w<r.length;w+=3)E.x=r[w+0],E.y=r[w+1],E.z=r[w+2],E.normalize().multiplyScalar(v),r[w+0]=E.x,r[w+1]=E.y,r[w+2]=E.z}function h(){let v=new N;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let w=g(v)/2/Math.PI+.5,R=x(v)/Math.PI+.5;o.push(w,1-R)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let E=o[v+0],w=o[v+2],R=o[v+4],b=Math.max(E,w,R),_=Math.min(E,w,R);b>.9&&_<.1&&(E<.2&&(o[v+0]+=1),w<.2&&(o[v+2]+=1),R<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,E){let w=v*3;E.x=e[w+0],E.y=e[w+1],E.z=e[w+2]}function p(){let v=new N,E=new N,w=new N,R=new N,b=new Ue,_=new Ue,A=new Ue;for(let P=0,I=0;P<r.length;P+=9,I+=6){v.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),w.set(r[P+6],r[P+7],r[P+8]),b.set(o[I+0],o[I+1]),_.set(o[I+2],o[I+3]),A.set(o[I+4],o[I+5]),R.copy(v).add(E).add(w).divideScalar(3);let F=g(R);y(b,I+0,v,F),y(_,I+2,E,F),y(A,I+4,w,F)}}function y(v,E,w,R){R<0&&v.x===1&&(o[E]=v.x-1),w.x===0&&w.z===0&&(o[E]=R/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Ql=class i extends jl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ao=class i extends jl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ln=class i extends nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],p=[],y=[],g=[];for(let x=0;x<h;x++){let v=x*u-o;for(let E=0;E<c;E++){let w=E*f-r;p.push(w,-v,0),y.push(0,0,1),g.push(E/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let E=v+c*x,w=v+c*(x+1),R=v+1+c*(x+1),b=v+1+c*x;d.push(E,w,b),d.push(w,R,b)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(y,3)),this.setAttribute("uv",new Wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function No(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Cx(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Cx(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Kn(i){let e={};for(let t=0;t<i.length;t++){let n=No(i[t]);for(let s in n)e[s]=n[s]}return e}function Cx(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function eM(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var b_={clone:No,merge:Kn},tM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tM,this.fragmentShader=nM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=No(e.uniforms),this.uniformsGroups=eM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gh=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yn=class extends ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yf,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ai=class extends Yn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Zi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Zi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var xh=class extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_h=class extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Or(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Dl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function iM(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ix(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function sM(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Cs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yh=class extends Cs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xo,endingEnd:xo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _o:r=e,a=2*t-n;break;case Fl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _o:o=e,l=2*n-t;break;case Fl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),y=p*p,g=y*p,x=-u*g+2*u*y-u*p,v=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*p+1,E=(-1-d)*g+(1.5+d)*y+.5*p,w=d*g-d*y;for(let R=0;R!==a;++R)r[R]=x*o[h+R]+v*o[c+R]+E*o[l+R]+w*o[f+R];return r}},ec=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},vh=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mh=class extends Cs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(s-t),y=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*p;return r}let u=a*2,d=e-1;for(let p=0;p!==a;++p){let y=o[c+p],g=o[l+p],x=d*u+p*2,v=f[x],E=f[x+1],w=e*u+p*2,R=h[w],b=h[w+1],_=oM(n,t,v,R,s);r[p]=S_(_,y,E,b,g)}return r}};function S_(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function rM(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function oM(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=S_(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=rM(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var vi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Or(t,this.TimeBufferType),this.values=Or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Or(e.times,Array),values:Or(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Dl(e.settings)&&(n.settings={inTangents:Or(e.settings.inTangents,Array),outTangents:Or(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yo:t=this.InterpolantFactoryMethodDiscrete;break;case vo:t=this.InterpolantFactoryMethodLinear;break;case th:t=this.InterpolantFactoryMethodSmooth;break;case vp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return th;case this.InterpolantFactoryMethodBezier:return vp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Dl(this.settings)&&(Lx(this.settings.inTangents,e),Lx(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Dl(this.settings)&&(Px(this.settings.inTangents,e),Px(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ve("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&x1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===th,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let y=t[f+p];if(y!==t[u+p]||y!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Dl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lx(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Px(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=vo;var ur=class extends vi{constructor(e,t,n){super(e,t,n)}};ur.prototype.ValueTypeName="bool";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=yo;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}};tc.prototype.ValueTypeName="color";var hr=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}};hr.prototype.ValueTypeName="number";var bh=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)rt.slerpFlat(r,0,o,c-a,o,c,l);return r}},fr=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new bh(this.times,this.values,this.getValueSize(),e)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends vi{constructor(e,t,n){super(e,t,n)}};dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=yo;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gr=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}};Gr.prototype.ValueTypeName="vector";var wo=class{constructor(e="",t=-1,n=[],s=_f){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ds(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(lM(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(vi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=iM(l);l=Ix(l,1,h),c=Ix(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new hr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function aM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hr;case"vector":case"vector2":case"vector3":case"vector4":return Gr;case"color":return tc;case"quaternion":return fr;case"bool":case"boolean":return ur;case"string":return dr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function lM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=aM(i.type);if(i.times===void 0){let n=[],s=[];sM(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Dl(i.settings)&&(t.settings={inTangents:Or(i.settings.inTangents,Float32Array),outTangents:Or(i.settings.outTangents,Float32Array)}),t}var Es={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Nx(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Nx(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Nx(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Sh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},T_=new Sh,Is=class{constructor(e){this.manager=e!==void 0?e:T_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Is.DEFAULT_MATERIAL_NAME="__DEFAULT";var or={},bp=class extends Error{constructor(e,t){super(e),this.response=t}},Oa=class extends Is{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Es.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(or[e]!==void 0){or[e].push({onLoad:t,onProgress:n,onError:s});return}or[e]=[],or[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=or[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,y=0,g=new ReadableStream({start(x){v();function v(){f.read().then(({done:E,value:w})=>{if(E)x.close();else{y+=w.byteLength;let R=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:d});for(let b=0,_=h.length;b<_;b++){let A=h[b];A.onProgress&&A.onProgress(R)}x.enqueue(w),v()}},E=>{x.error(E)})}}});return new Response(g)}else throw new bp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Es.add(`file:${e}`,c);let h=or[e];delete or[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=or[e];if(h===void 0)throw this.manager.itemError(e),c;delete or[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pa=new WeakMap,Th=class extends Is{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Es.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=pa.get(o);f===void 0&&(f=[],pa.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Ma("img");function l(){h(),t&&t(this);let f=pa.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}pa.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Es.remove(`image:${e}`);let u=pa.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}pa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Es.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Hr=class extends Is{constructor(e){super(e)}load(e,t,n,s){let r=new bn,o=new Th(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Eo=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},nc=class extends Eo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xp=new Be,Dx=new N,Ox=new N,Ua=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kr,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Dx.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dx),Ox.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ox),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){xp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xp,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===va||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(xp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ju=new N,Qu=new rt,ws=new N,ic=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=$i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ju,Qu,ws),ws.x===1&&ws.y===1&&ws.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ju,Qu,ws.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ju,Qu,ws),ws.x===1&&ws.y===1&&ws.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ju,Qu,ws.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Dr=new N,Ux=new Ue,Fx=new Ue,Mn=class extends ic{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ol*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(Ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z),Dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z)}getViewSize(e,t){return this.getViewBounds(e,Ux,Fx),t.subVectors(Fx,Ux)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ol*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sp=class extends Ua{constructor(){super(new Mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Mo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ro=class extends Eo{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Sp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Tp=class extends Ua{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},Vr=class extends Eo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Tp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},pr=class extends ic{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ap=class extends Ua{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Eo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new Ap}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var mr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},sc=class extends nn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var _p=new WeakMap,rc=class extends Is{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Es.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{_p.has(o)===!0?(s&&s(_p.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Es.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),_p.set(l,c),Es.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Es.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ma=-90,ga=1,Fa=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(ma,ga,e,t);s.layers=this.layers,this.add(s);let r=new Mn(ma,ga,e,t);r.layers=this.layers,this.add(r);let o=new Mn(ma,ga,e,t);o.layers=this.layers,this.add(o);let a=new Mn(ma,ga,e,t);a.layers=this.layers,this.add(a);let l=new Mn(ma,ga,e,t);l.layers=this.layers,this.add(l);let c=new Mn(ma,ga,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===$i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===va)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ah=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var wh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){rt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;rt.multiplyQuaternionsFlat(e,o,e,t,e,n),rt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},nm="\\[\\]\\.:\\/",cM=new RegExp("["+nm+"]","g"),im="[^"+nm+"]",uM="[^"+nm.replace("\\.","")+"]",hM=/((?:WC+[\/:])*)/.source.replace("WC",im),fM=/(WCOD+)?/.source.replace("WCOD",uM),dM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",im),pM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",im),mM=new RegExp("^"+hM+fM+dM+pM+"$"),gM=["material","materials","bones","map"],eh=["__proto__","constructor","prototype"],wp=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cM,"")}static parseTrackName(e){let t=mM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(eh.includes(n)||eh.includes(t.objectIndex)||eh.includes(s)||eh.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=wp;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Eh=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:xo,endingEnd:xo};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=xf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case a_:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case _f:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===o_;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===gf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=_o,s.endingEnd=_o):(e?s.endingStart=this.zeroSlopeAtStart?_o:xo:s.endingStart=Fl,t?s.endingEnd=this.zeroSlopeAtEnd?_o:xo:s.endingEnd=Fl),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},xM=new Float32Array(1),oc=class extends ms{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let f=0;f!==r;++f){let u=s[f],d=u.name,p=h.get(d);if(p!==void 0)++p.referenceCount,o[f]=p;else{if(p=o[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let y=t&&t._propertyBindings[f].binding.parsedPath;p=new wh(At.create(n,d,y),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[f]=p}a[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let f=a.actionByRoot,u=(e._localRoot||this._root).uuid;f.delete(u),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ec(new Float32Array(2),new Float32Array(2),1,xM),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?wo.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=_f),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Eh(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?wo.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var cm=class cm{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};cm.prototype.isMatrix2=!0;var Ep=cm;function sm(i,e,t,n){let s=_M(n);switch(t){case Wp:return i*e;case Oh:return i*e/s.components*s.byteLength;case Uh:return i*e/s.components*s.byteLength;case Yr:return i*e*2/s.components*s.byteLength;case Fh:return i*e*2/s.components*s.byteLength;case Xp:return i*e*3/s.components*s.byteLength;case Qi:return i*e*4/s.components*s.byteLength;case Bh:return i*e*4/s.components*s.byteLength;case fc:case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pc:case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zh:case Hh:return Math.max(i,16)*Math.max(e,8)/4;case kh:case Gh:return Math.max(i,8)*Math.max(e,8)/2;case Vh:case Wh:case qh:case Yh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xh:case gc:case Kh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $h:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ef:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case tf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sf:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rf:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case of:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case af:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case lf:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cf:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case uf:case hf:case ff:return Math.ceil(i/4)*Math.ceil(e/4)*16;case df:case pf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xc:case mf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _M(i){switch(i){case Mi:case zp:return{byteLength:1,components:1};case za:case Gp:case bi:return{byteLength:2,components:1};case Nh:case Dh:return{byteLength:2,components:4};case gs:case Ph:case ci:return{byteLength:4,components:1};case Hp:case Vp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function q_(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function vM(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let y=u[d],g=u[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,y=u.length;p<y;p++){let g=u[p];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var MM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bM=`#ifdef USE_ALPHAHASH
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
#endif`,SM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,TM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,AM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,EM=`#ifdef USE_AOMAP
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
#endif`,RM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,CM=`#ifdef USE_BATCHING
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
#endif`,IM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,LM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,PM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,NM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,DM=`#ifdef USE_IRIDESCENCE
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
#endif`,OM=`#ifdef USE_BUMPMAP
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
#endif`,UM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,FM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,BM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,GM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,HM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,VM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,WM=`#define PI 3.141592653589793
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
} // validated`,XM=`vec3 transformedNormal = objectNormal;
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
#endif`,qM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,YM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,KM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$M=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ZM="gl_FragColor = linearToOutputTexel( gl_FragColor );",JM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jM=`#ifdef USE_ENVMAP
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
#endif`,QM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,eb=`#ifdef USE_ENVMAP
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
#endif`,tb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nb=`#ifdef USE_ENVMAP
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
#endif`,ib=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ob=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ab=`#ifdef USE_GRADIENTMAP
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
}`,lb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ub=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fb=`#ifdef USE_ANISOTROPY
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
#endif`,db=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xb=`PhysicalMaterial material;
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
#endif`,_b=`uniform sampler2D dfgLUT;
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
}`,yb=`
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
#endif`,vb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ab=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ib=`#if defined( USE_POINTS_UV )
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
#endif`,Lb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Db=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ob=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ub=`#ifdef USE_MORPHTARGETS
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
#endif`,Fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vb=`#ifdef USE_NORMALMAP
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
#endif`,Wb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$b=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rS=`float getShadowMask() {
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
}`,oS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aS=`#ifdef USE_SKINNING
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
#endif`,lS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cS=`#ifdef USE_SKINNING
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
#endif`,uS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pS=`#ifdef USE_TRANSMISSION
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
#endif`,mS=`#ifdef USE_TRANSMISSION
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
#endif`,gS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_S=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,MS=`uniform sampler2D t2D;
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
}`,bS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SS=`uniform float backgroundBlurriness;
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
}`,TS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wS=`#include <common>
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
}`,ES=`#if DEPTH_PACKING == 3200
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
}`,RS=`#define DISTANCE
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
}`,CS=`#define DISTANCE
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
}`,IS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PS=`uniform float scale;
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
}`,NS=`uniform vec3 diffuse;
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
}`,DS=`#include <common>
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
}`,OS=`uniform vec3 diffuse;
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
}`,US=`#define LAMBERT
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
}`,FS=`#define LAMBERT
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
}`,BS=`#define MATCAP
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
}`,kS=`#define MATCAP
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
}`,zS=`#define NORMAL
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
}`,GS=`#define NORMAL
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
}`,HS=`#define PHONG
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
}`,VS=`#define PHONG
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
}`,WS=`#define STANDARD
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
}`,XS=`#define STANDARD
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
}`,qS=`#define TOON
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
}`,YS=`#define TOON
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
}`,KS=`uniform float size;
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
}`,$S=`uniform vec3 diffuse;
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
}`,ZS=`#include <common>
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
}`,JS=`uniform vec3 color;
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
}`,jS=`uniform float rotation;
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
}`,QS=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:MM,alphahash_pars_fragment:bM,alphamap_fragment:SM,alphamap_pars_fragment:TM,alphatest_fragment:AM,alphatest_pars_fragment:wM,aomap_fragment:EM,aomap_pars_fragment:RM,batching_pars_vertex:CM,batching_vertex:IM,begin_vertex:LM,beginnormal_vertex:PM,bsdfs:NM,iridescence_fragment:DM,bumpmap_pars_fragment:OM,clipping_planes_fragment:UM,clipping_planes_pars_fragment:FM,clipping_planes_pars_vertex:BM,clipping_planes_vertex:kM,color_fragment:zM,color_pars_fragment:GM,color_pars_vertex:HM,color_vertex:VM,common:WM,defaultnormal_vertex:XM,displacementmap_pars_vertex:qM,displacementmap_vertex:YM,emissivemap_fragment:KM,emissivemap_pars_fragment:$M,colorspace_fragment:ZM,colorspace_pars_fragment:JM,envmap_fragment:jM,envmap_common_pars_fragment:QM,envmap_pars_fragment:eb,envmap_pars_vertex:tb,envmap_physical_pars_fragment:fb,envmap_vertex:nb,fog_vertex:ib,fog_pars_vertex:sb,fog_fragment:rb,fog_pars_fragment:ob,gradientmap_pars_fragment:ab,lightmap_pars_fragment:lb,lights_lambert_fragment:cb,lights_lambert_pars_fragment:ub,lights_pars_begin:hb,lights_toon_fragment:db,lights_toon_pars_fragment:pb,lights_phong_fragment:mb,lights_phong_pars_fragment:gb,lights_physical_fragment:xb,lights_physical_pars_fragment:_b,lights_fragment_begin:yb,lights_fragment_maps:vb,lights_fragment_end:Mb,lightprobes_pars_fragment:bb,logdepthbuf_fragment:Sb,logdepthbuf_pars_fragment:Tb,logdepthbuf_pars_vertex:Ab,logdepthbuf_vertex:wb,map_fragment:Eb,map_pars_fragment:Rb,map_particle_fragment:Cb,map_particle_pars_fragment:Ib,metalnessmap_fragment:Lb,metalnessmap_pars_fragment:Pb,morphinstance_vertex:Nb,morphcolor_vertex:Db,morphnormal_vertex:Ob,morphtarget_pars_vertex:Ub,morphtarget_vertex:Fb,normal_fragment_begin:Bb,normal_fragment_maps:kb,normal_pars_fragment:zb,normal_pars_vertex:Gb,normal_vertex:Hb,normalmap_pars_fragment:Vb,clearcoat_normal_fragment_begin:Wb,clearcoat_normal_fragment_maps:Xb,clearcoat_pars_fragment:qb,iridescence_pars_fragment:Yb,opaque_fragment:Kb,packing:$b,premultiplied_alpha_fragment:Zb,project_vertex:Jb,dithering_fragment:jb,dithering_pars_fragment:Qb,roughnessmap_fragment:eS,roughnessmap_pars_fragment:tS,shadowmap_pars_fragment:nS,shadowmap_pars_vertex:iS,shadowmap_vertex:sS,shadowmask_pars_fragment:rS,skinbase_vertex:oS,skinning_pars_vertex:aS,skinning_vertex:lS,skinnormal_vertex:cS,specularmap_fragment:uS,specularmap_pars_fragment:hS,tonemapping_fragment:fS,tonemapping_pars_fragment:dS,transmission_fragment:pS,transmission_pars_fragment:mS,uv_pars_fragment:gS,uv_pars_vertex:xS,uv_vertex:_S,worldpos_vertex:yS,background_vert:vS,background_frag:MS,backgroundCube_vert:bS,backgroundCube_frag:SS,cube_vert:TS,cube_frag:AS,depth_vert:wS,depth_frag:ES,distance_vert:RS,distance_frag:CS,equirect_vert:IS,equirect_frag:LS,linedashed_vert:PS,linedashed_frag:NS,meshbasic_vert:DS,meshbasic_frag:OS,meshlambert_vert:US,meshlambert_frag:FS,meshmatcap_vert:BS,meshmatcap_frag:kS,meshnormal_vert:zS,meshnormal_frag:GS,meshphong_vert:HS,meshphong_frag:VS,meshphysical_vert:WS,meshphysical_frag:XS,meshtoon_vert:qS,meshtoon_frag:YS,points_vert:KS,points_frag:$S,shadow_vert:ZS,shadow_frag:JS,sprite_vert:jS,sprite_frag:QS},bc=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pa(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:No(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:li,blending:Io});r.uniforms.tEquirect.value=t;let o=new ut(s,r),a=t.minFilter;return t.minFilter===Ps&&(t.minFilter=Jt),new Fa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Tf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Fa(1,10,null),this._boxMesh=new ut(new Pa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===gr||e.mapping===qr?(this._cubemapMaterial===null&&(this._cubemapMaterial=w_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=A_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=A_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Af(i,e,t){return new bc(i,{minFilter:Ps,generateMipmaps:e,type:bi,colorSpace:si,depthBuffer:t})}function Wa(i,e,t){return new jt({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:li,blending:Io,depthTest:!1,depthWrite:!1})}function A_(i){return Wa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function w_(i){return Wa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var eT=256,E_=256,tT=512,fm=class{constructor(e){this._cubeMapGenerator=new Tf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(yc(6/r),16),eT),a=Math.min(2*o,E_),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Af(o,!1,!1),n.texture.minFilter=Jt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=nT());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===gr||e.mapping===qr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yc(s),E_),tT);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Af(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function nT(){return Wa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Us={basic:{uniforms:Kn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Kn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Kn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Kn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Kn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Te(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Kn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Kn([_e.points,_e.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Kn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Kn([_e.common,_e.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Kn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Kn([_e.sprite,_e.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Kn([_e.common,_e.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Kn([_e.lights,_e.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Us.physical={uniforms:Kn([Us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var bf={r:0,b:0,g:0},iT=new Be,Y_=new Ze;Y_.set(-1,0,0,0,1,0,0,0,1);function sT(i,e,t,n,s,r){let o=new Te(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function y(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let _=b.mapping;(_===gr||_===qr||_===cc||_===uc)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(R):b=e.get(b)}return b}function g(R){let b=R.background,_=d.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(R,_));let A=R.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==A){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new fm(i)),_.renderTarget=p.fromTexture(b,A,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=A}return _.renderTarget.texture}function x(R){let b=!1,_=y(R);_===null?E(o,a):_&&_.isColor&&(E(_,1),b=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,b){let _=y(b);_&&_.isCubeTexture?(c===void 0&&(c=new ut(new Pa(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:No(Us.backgroundCube.uniforms),vertexShader:Us.backgroundCube.vertexShader,fragmentShader:Us.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(iT.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Y_),c.material.toneMapped=st.getTransfer(_.colorSpace)!==bt,(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ut(new Ln(2,2),new jt({name:"BackgroundMaterial",uniforms:No(Us.background.uniforms),vertexShader:Us.background.vertexShader,fragmentShader:Us.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==bt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function E(R,b){R.getRGB(bf,tm(i)),t.buffers.color.setClear(bf.r,bf.g,bf.b,b,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(R,b=1){o.set(R),a=b,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,E(o,a)},render:x,addToRenderList:v,dispose:w}}function rT(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(F,B,O,G,X){let j=!1,W=f(F,G,O,B);r!==W&&(r=W,c(r.object)),j=d(F,G,O,X),j&&p(F,G,O,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,w(F,B,O,G),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function f(F,B,O,G){let X=G.wireframe===!0,j=n[B.id];j===void 0&&(j={},n[B.id]=j);let W=F.isInstancedMesh===!0?F.id:0,ee=j[W];ee===void 0&&(ee={},j[W]=ee);let q=ee[O.id];q===void 0&&(q={},ee[O.id]=q);let te=q[X];return te===void 0&&(te=u(l()),q[X]=te),te}function u(F){let B=[],O=[],G=[];for(let X=0;X<t;X++)B[X]=0,O[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:O,attributeDivisors:G,object:F,attributes:{},index:null}}function d(F,B,O,G){let X=r.attributes,j=B.attributes,W=0,ee=O.getAttributes();for(let q in ee)if(ee[q].location>=0){let Se=X[q],we=j[q];if(we===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(we=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(we=F.instanceColor)),Se===void 0||Se.attribute!==we||we&&Se.data!==we.data)return!0;W++}return r.attributesNum!==W||r.index!==G}function p(F,B,O,G){let X={},j=B.attributes,W=0,ee=O.getAttributes();for(let q in ee)if(ee[q].location>=0){let Se=j[q];Se===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(Se=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(Se=F.instanceColor));let we={};we.attribute=Se,Se&&Se.data&&(we.data=Se.data),X[q]=we,W++}r.attributes=X,r.attributesNum=W,r.index=G}function y(){let F=r.newAttributes;for(let B=0,O=F.length;B<O;B++)F[B]=0}function g(F){x(F,0)}function x(F,B){let O=r.newAttributes,G=r.enabledAttributes,X=r.attributeDivisors;O[F]=1,G[F]===0&&(i.enableVertexAttribArray(F),G[F]=1),X[F]!==B&&(i.vertexAttribDivisor(F,B),X[F]=B)}function v(){let F=r.newAttributes,B=r.enabledAttributes;for(let O=0,G=B.length;O<G;O++)B[O]!==F[O]&&(i.disableVertexAttribArray(O),B[O]=0)}function E(F,B,O,G,X,j,W){W===!0?i.vertexAttribIPointer(F,B,O,X,j):i.vertexAttribPointer(F,B,O,G,X,j)}function w(F,B,O,G){y();let X=G.attributes,j=O.getAttributes(),W=B.defaultAttributeValues;for(let ee in j){let q=j[ee];if(q.location>=0){let te=X[ee];if(te===void 0&&(ee==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),ee==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),te!==void 0){let Se=te.normalized,we=te.itemSize,ht=e.get(te);if(ht===void 0)continue;let J=ht.buffer,ye=ht.type,Ce=ht.bytesPerElement,He=ye===i.INT||ye===i.UNSIGNED_INT||te.gpuType===Ph;if(te.isInterleavedBufferAttribute){let ve=te.data,et=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,ln=te.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let We=0;We<q.locationSize;We++)x(q.location+We,ve.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let We=0;We<q.locationSize;We++)g(q.location+We);i.bindBuffer(i.ARRAY_BUFFER,J);for(let We=0;We<q.locationSize;We++)E(q.location+We,we/q.locationSize,ye,Se,et*Ce,(ln+we/q.locationSize*We)*Ce,He)}else{if(te.isInstancedBufferAttribute){for(let ve=0;ve<q.locationSize;ve++)x(q.location+ve,te.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ve=0;ve<q.locationSize;ve++)g(q.location+ve);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ve=0;ve<q.locationSize;ve++)E(q.location+ve,we/q.locationSize,ye,Se,we*Ce,we/q.locationSize*ve*Ce,He)}}else if(W!==void 0){let Se=W[ee];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(q.location,Se);break;case 3:i.vertexAttrib3fv(q.location,Se);break;case 4:i.vertexAttrib4fv(q.location,Se);break;default:i.vertexAttrib1fv(q.location,Se)}}}}v()}function R(){P();for(let F in n){let B=n[F];for(let O in B){let G=B[O];for(let X in G){let j=G[X];for(let W in j)h(j[W].object),delete j[W];delete G[X]}}delete n[F]}}function b(F){if(n[F.id]===void 0)return;let B=n[F.id];for(let O in B){let G=B[O];for(let X in G){let j=G[X];for(let W in j)h(j[W].object),delete j[W];delete G[X]}}delete n[F.id]}function _(F){for(let B in n){let O=n[B];for(let G in O){let X=O[G];if(X[F.id]===void 0)continue;let j=X[F.id];for(let W in j)h(j[W].object),delete j[W];delete X[F.id]}}}function A(F){for(let B in n){let O=n[B],G=F.isInstancedMesh===!0?F.id:0,X=O[G];if(X!==void 0){for(let j in X){let W=X[j];for(let ee in W)h(W[ee].object),delete W[ee];delete X[j]}delete O[G],Object.keys(O).length===0&&delete n[B]}}}function P(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:A,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function oT(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function aT(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Qi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let A=_===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Mi&&_!==ci&&!A&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:w,maxSamples:R,samples:b}}function lT(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ps,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,E=v*4,w=x.clippingState||null;l.value=w,w=h(p,u,E,d);for(let R=0;R!==E;++R)w[R]=t[R];x.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let x=d+y*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<x)&&(g=new Float32Array(x));for(let E=0,w=d;E!==y;++E,w+=4)o.copy(f[E]).applyMatrix4(v,a),o.normal.toArray(g,w),g[w+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var R_=256,cT=3,uT=20,K_=256,$_=16,hT=3,fT=new N,dT=new Te,Va=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=fT}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(dT));let g=new Fa(n,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(R_,yc(e))}_fromTexture(e,t){e.mapping===gr||e.mapping===qr?this._setSize(e.image.length===0?R_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Af(e,!1,!1),n=Math.log2(e)-cT;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Af(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=pT(),this._integrationMaterial=mT());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$_);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-hT)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(K_*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gT());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function pT(){return Wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${K_}u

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
	`)}function mT(){return Wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$_}},`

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
	`)}function gT(){return Wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uT}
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
	`)}function xT(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===cc||d===uc)if(e.has(u)){let p=e.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let y=new bc(p.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===cc||d===uc,y=d===gr||d===qr;if(p||y){let g=t.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Va(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return p&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Va(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,d){return d===cc?u.mapping=gr:d===uc&&(u.mapping=qr),u}function l(u){let d=0,p=6;for(let y=0;y<p;y++)u[y]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function _T(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zi("WebGLRenderer: "+n+" extension not supported."),s}}}function yT(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function f(p){let y=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let v=y!==null?y.count:g.count-1,E=g.count>=65535?Ea:wa,w=new E(Math.ceil(v/3)*6,1),R=w.array;if(y!==null){let _=y.array;x=y.version;for(let A=0,P=0;A<v;A+=3){let I=_[A+0],F=_[A+1],B=_[A+2];R[P++]=I,R[P++]=F,R[P++]=F,R[P++]=B,R[P++]=B,R[P++]=I}}else{x=g.version;for(let _=0,A=0;_<v;_+=3){let P=_+0,I=_+1,F=_+2;R[A++]=P,R[A++]=I,R[A++]=I,R[A++]=F,R[A++]=F,R[A++]=P}}w.version=x;let b=r.get(p);b&&e.remove(b),r.set(p,w)}function u(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function vT(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let y=0;for(let g=0;g<d;g++)y+=u[g];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function MT(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bT(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let P=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),y===!0&&(E=3);let w=a.attributes.position.count*E,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let b=new Float32Array(w*R*4*f),_=new zl(b,w,R,f);_.type=ci,_.needsUpdate=!0;let A=E*4;for(let I=0;I<f;I++){let F=g[I],B=x[I],O=v[I],G=w*R*4*I;for(let X=0;X<F.count;X++){let j=X*A;d===!0&&(s.fromBufferAttribute(F,X),b[G+j+0]=s.x,b[G+j+1]=s.y,b[G+j+2]=s.z,b[G+j+3]=0),p===!0&&(s.fromBufferAttribute(B,X),b[G+j+4]=s.x,b[G+j+5]=s.y,b[G+j+6]=s.z,b[G+j+7]=0),y===!0&&(s.fromBufferAttribute(O,X),b[G+j+8]=s.x,b[G+j+9]=s.y,b[G+j+10]=s.z,b[G+j+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new Ue(w,R)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ST(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var TT={[Np]:"LINEAR_TONE_MAPPING",[Dp]:"REINHARD_TONE_MAPPING",[Op]:"CINEON_TONE_MAPPING",[lc]:"ACES_FILMIC_TONE_MAPPING",[Fp]:"AGX_TONE_MAPPING",[Bp]:"NEUTRAL_TONE_MAPPING",[Up]:"CUSTOM_TONE_MAPPING"};function AT(i,e,t,n,s,r){let o=new Bn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new nn;h.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let f=new gh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ut(h,f),d=new pr(-1,1,1,-1,0,1),p=null,y=null,g=!1,x,v=null,E=[],w=!1,R=performance.now();this.setSize=function(b,_){o.setSize(b,_),a!==null&&a.setSize(b,_),l!==null&&l.setSize(b,_);for(let A=0;A<E.length;A++){let P=E[A];P.setSize&&P.setSize(b,_)}},this.setEffects=function(b){E=b,w=E.length>0&&E[0].isRenderPass===!0;let _=o.width,A=o.height;E.length>0&&a===null&&(a=new Bn(_,A,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new Bn(_,A,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&E.some(I=>I.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new cr(_,A),r===!0&&(c.format=Ns,c.type=Po)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let I=0;I<E.length;I++){let F=E[I];F.setSize&&F.setSize(_,A),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(b,_){if(g||b.toneMapping===Ls&&E.length===0)return!1;if(v=_,_!==null){let A=_.width,P=_.height;(o.width!==A||o.height!==P)&&this.setSize(A,P)}return w===!1&&b.setRenderTarget(o),x=b.toneMapping,b.toneMapping=Ls,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=x,g=!0;let _=performance.now(),A=(_-R)/1e3;R=_;let P=o,I=a;for(let F=0;F<E.length;F++){let B=E[F];B.enabled!==!1&&(B.render(b,I,P,A),B.needsSwap!==!1&&(P=I,I=I===a?l:a))}if(p!==b.outputColorSpace||y!==b.toneMapping){p=b.outputColorSpace,y=b.toneMapping,f.defines={},st.getTransfer(p)===bt&&(f.defines.SRGB_TRANSFER="");let F=TT[y];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(v),b.render(u,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Z_=new bn,J_=new cr(1,1),j_=new $l(1),Q_=new zl,ey=new fh,ty=new Kl,C_=[],I_=[],L_=new Float32Array(16),P_=new Float32Array(9),N_=new Float32Array(4);function Xa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=C_[s];if(r===void 0&&(r=new Float32Array(s),C_[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ef(i,e){let t=I_[e];t===void 0&&(t=new Int32Array(e),I_[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ET(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2fv(this.addr,e),Tn(t,e)}}function RT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;i.uniform3fv(this.addr,e),Tn(t,e)}}function CT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4fv(this.addr,e),Tn(t,e)}}function IT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(Sn(t,n))return;N_.set(n),i.uniformMatrix2fv(this.addr,!1,N_),Tn(t,n)}}function LT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(Sn(t,n))return;P_.set(n),i.uniformMatrix3fv(this.addr,!1,P_),Tn(t,n)}}function PT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(Sn(t,n))return;L_.set(n),i.uniformMatrix4fv(this.addr,!1,L_),Tn(t,n)}}function NT(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function DT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2iv(this.addr,e),Tn(t,e)}}function OT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3iv(this.addr,e),Tn(t,e)}}function UT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4iv(this.addr,e),Tn(t,e)}}function FT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function BT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2uiv(this.addr,e),Tn(t,e)}}function kT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3uiv(this.addr,e),Tn(t,e)}}function zT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4uiv(this.addr,e),Tn(t,e)}}function Rf(i){return i.version===0&&(i.compareFunction=$p,i.needsUpdate=!0),i}function GT(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rf(J_):r=Z_,t.setTexture2D(e||r,s)}function HT(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ey,s)}function VT(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rf(j_):r=ty,t.setTextureCube(e||r,s)}function WT(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Q_,s)}function XT(i){switch(i){case 5126:return wT;case 35664:return ET;case 35665:return RT;case 35666:return CT;case 35674:return IT;case 35675:return LT;case 35676:return PT;case 5124:case 35670:return NT;case 35667:case 35671:return DT;case 35668:case 35672:return OT;case 35669:case 35673:return UT;case 5125:return FT;case 36294:return BT;case 36295:return kT;case 36296:return zT;case 35678:case 36198:case 36298:case 36306:case 35682:return GT;case 35679:case 36299:case 36307:return HT;case 35680:case 36300:case 36308:case 36293:return VT;case 36289:case 36303:case 36311:case 36292:return WT}}function qT(i,e){i.uniform1fv(this.addr,e)}function YT(i,e){let t=Xa(e,this.size,2);i.uniform2fv(this.addr,t)}function KT(i,e){let t=Xa(e,this.size,3);i.uniform3fv(this.addr,t)}function $T(i,e){let t=Xa(e,this.size,4);i.uniform4fv(this.addr,t)}function ZT(i,e){let t=Xa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function JT(i,e){let t=Xa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jT(i,e){let t=Xa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function QT(i,e){i.uniform1iv(this.addr,e)}function eA(i,e){i.uniform2iv(this.addr,e)}function tA(i,e){i.uniform3iv(this.addr,e)}function nA(i,e){i.uniform4iv(this.addr,e)}function iA(i,e){i.uniform1uiv(this.addr,e)}function sA(i,e){i.uniform2uiv(this.addr,e)}function rA(i,e){i.uniform3uiv(this.addr,e)}function oA(i,e){i.uniform4uiv(this.addr,e)}function aA(i,e,t){let n=this.cache,s=e.length,r=Ef(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Rf(J_):o=Z_;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function lA(i,e,t){let n=this.cache,s=e.length,r=Ef(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ey,r[o])}function cA(i,e,t){let n=this.cache,s=e.length,r=Ef(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Rf(j_):o=ty;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function uA(i,e,t){let n=this.cache,s=e.length,r=Ef(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Q_,r[o])}function hA(i){switch(i){case 5126:return qT;case 35664:return YT;case 35665:return KT;case 35666:return $T;case 35674:return ZT;case 35675:return JT;case 35676:return jT;case 5124:case 35670:return QT;case 35667:case 35671:return eA;case 35668:case 35672:return tA;case 35669:case 35673:return nA;case 5125:return iA;case 36294:return sA;case 36295:return rA;case 36296:return oA;case 35678:case 36198:case 36298:case 36306:case 35682:return aA;case 35679:case 36299:case 36307:return lA;case 35680:case 36300:case 36308:case 36293:return cA;case 36289:case 36303:case 36311:case 36292:return uA}}var dm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=XT(t.type)}},pm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hA(t.type)}},mm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},um=/(\w+)(\])?(\[|\.)?/g;function D_(i,e){i.seq.push(e),i.map[e.id]=e}function fA(i,e,t){let n=i.name,s=n.length;for(um.lastIndex=0;;){let r=um.exec(n),o=um.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){D_(t,c===void 0?new dm(a,i,e):new pm(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new mm(a),D_(t,f)),t=f}}}var Ha=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);fA(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function O_(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dA=37297,pA=0;function mA(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var U_=new Ze;function gA(i){st._getMatrix(U_,st.workingColorSpace,i);let e=`mat3( ${U_.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Bl:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function F_(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+mA(i.getShaderSource(e),a)}else return r}function xA(i,e){let t=gA(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _A={[Np]:"Linear",[Dp]:"Reinhard",[Op]:"Cineon",[lc]:"ACESFilmic",[Fp]:"AgX",[Bp]:"Neutral",[Up]:"Custom"};function yA(i,e){let t=_A[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sf=new N;function vA(){st.getLuminanceCoefficients(Sf);let i=Sf.x.toFixed(4),e=Sf.y.toFixed(4),t=Sf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mc).join(`
`)}function bA(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function SA(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Mc(i){return i!==""}function B_(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function k_(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var TA=/^[ \t]*#include +<([\w\d./]+)>/gm;function gm(i){return i.replace(TA,AA)}function AA(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gm(t)}var wA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function z_(i){return i.replace(wA,EA)}function EA(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function G_(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var RA={[Co]:"SHADOWMAP_TYPE_PCF",[Ba]:"SHADOWMAP_TYPE_VSM"};function CA(i){return RA[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var IA={[qr]:"ENVMAP_MODE_REFRACTION"};function LA(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":IA[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var PA={[Pp]:"ENVMAP_BLENDING_MULTIPLY",[i_]:"ENVMAP_BLENDING_MIX",[s_]:"ENVMAP_BLENDING_ADD"};function NA(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":PA[i.combine]||"ENVMAP_BLENDING_NONE"}function DA(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=CA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=LA(t),f=NA(t),u=MA(t),d=bA(r),p=s.createProgram(),y,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Mc).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Mc).join(`
`),g.length>0&&(g+=`
`)):(y=[G_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mc).join(`
`),g=[G_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ls?"#define TONE_MAPPING":"",t.toneMapping!==Ls?it.tonemapping_pars_fragment:"",t.toneMapping!==Ls?yA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,xA("linearToOutputTexel",t.outputColorSpace),vA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mc).join(`
`)),o=gm(o),o=B_(o,t),o=k_(o,t),a=gm(a),a=B_(a,t),a=k_(a,t),o=z_(o),a=z_(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Jp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+y+o,E=x+g+a,w=O_(s,s.VERTEX_SHADER,v),R=O_(s,s.FRAGMENT_SHADER,E);s.attachShader(p,w),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(I){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(w)||"",O=s.getShaderInfoLog(R)||"",G=F.trim(),X=B.trim(),j=O.trim(),W=!0,ee=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,R);else{let q=F_(s,w,"vertex"),te=F_(s,R,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+q+`
`+te)}else G!==""?Oe("WebGLProgram: Program Info Log:",G):(X===""||j==="")&&(ee=!1);ee&&(I.diagnostics={runnable:W,programLog:G,vertexShader:{log:X,prefix:y},fragmentShader:{log:j,prefix:g}})}s.deleteShader(w),s.deleteShader(R),_=new Ha(s,p),A=SA(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let A;this.getAttributes=function(){return A===void 0&&b(this),A};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,dA)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pA++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=R,this}var OA=0,xm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _m(e),t.set(e,n)),n}},_m=class{constructor(e){this.id=OA++,this.code=e,this.usedTimes=0}};function UA(i){return i===Yr||i===gc||i===xc}function FA(i,e,t,n,s,r){let o=new Gl,a=new xm,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,A,P,I,F,B){let O=I.fog,G=F.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,j=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=e.get(_.envMap||X,j),ee=u[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&Oe("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let te=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Se=te!==void 0?te.length:0,we=0;G.morphAttributes.position!==void 0&&(we=1),G.morphAttributes.normal!==void 0&&(we=2),G.morphAttributes.color!==void 0&&(we=3);let ht,J,ye,Ce;if(ee){let xe=Us[ee];ht=xe.vertexShader,J=xe.fragmentShader}else{ht=_.vertexShader,J=_.fragmentShader;let xe=a.getVertexShaderStage(_),nt=a.getFragmentShaderStage(_);a.update(_,xe,nt),ye=xe.id,Ce=nt.id}let He=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),et=F.isInstancedMesh===!0,ln=F.isBatchedMesh===!0,We=!!_.map,St=!!_.matcap,kt=!!W,ft=kt&&W.isPMREMTexture===!0,Un=!!_.aoMap,$t=!!_.lightMap,Vi=!!_.bumpMap&&_.wireframe===!1,zt=!!_.normalMap,as=!!_.displacementMap,Fn=!!_.emissiveMap,Ni=!!_.metalnessMap,Wi=!!_.roughnessMap,Xi=_.anisotropy>0,U=_.clearcoat>0,qi=_.diffuseRoughness>0,Gt=_.dispersion>0,Ht=_.retroreflectivity>0,he=_.iridescence>0,yn=_.sheen>0,Xe=_.transmission>0,je=Xi&&!!_.anisotropyMap,C=U&&!!_.clearcoatMap,S=U&&!!_.clearcoatNormalMap,k=U&&!!_.clearcoatRoughnessMap,se=qi&&!!_.diffuseRoughnessMap,Q=he&&!!_.iridescenceMap,ce=he&&!!_.iridescenceThicknessMap,fe=yn&&!!_.sheenColorMap,K=yn&&!!_.sheenRoughnessMap,$=!!_.specularMap,ue=!!_.specularColorMap,Ee=!!_.specularIntensityMap,L=Xe&&!!_.transmissionMap,Y=Xe&&!!_.thicknessMap,re=!!_.gradientMap,ae=!!_.alphaMap,me=_.alphaTest>0,ge=!!_.alphaHash,qe=!!_.extensions,oe=Ls;_.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(oe=i.toneMapping);let tt=ft?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,De={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:ht,fragmentShader:J,defines:_.defines,customVertexShaderID:ye,customFragmentShaderID:Ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:ln,batchingColor:ln&&F._colorsTexture!==null,instancing:et,instancingColor:et&&F.instanceColor!==null,instancingMorph:et&&F.morphTexture!==null,outputColorSpace:He===null?i.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:We,matcap:St,envMap:kt,envMapMode:kt&&W.mapping,envMapPMREM:ft,envMapMaxLod:ft?tt.length-1:null,envMapSize:ft?tt[0].width:null,aoMap:Un,lightMap:$t,bumpMap:Vi,normalMap:zt,displacementMap:as,emissiveMap:Fn,normalMapObjectSpace:zt&&_.normalMapType===c_,normalMapTangentSpace:zt&&_.normalMapType===yf,packedNormalMap:zt&&_.normalMapType===yf&&UA(_.normalMap.format),metalnessMap:Ni,roughnessMap:Wi,anisotropy:Xi,anisotropyMap:je,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:qi,diffuseRoughnessMap:se,dispersion:Gt,retroreflection:Ht,iridescence:he,iridescenceMap:Q,iridescenceThicknessMap:ce,sheen:yn,sheenColorMap:fe,sheenRoughnessMap:K,specularMap:$,specularColorMap:ue,specularIntensityMap:Ee,transmission:Xe,transmissionMap:L,thicknessMap:Y,gradientMap:re,opaque:_.transparent===!1&&_.blending===Xr&&_.alphaToCoverage===!1,alphaMap:ae,alphaTest:me,alphaHash:ge,combine:_.combine,mapUv:We&&d(_.map.channel),aoMapUv:Un&&d(_.aoMap.channel),lightMapUv:$t&&d(_.lightMap.channel),bumpMapUv:Vi&&d(_.bumpMap.channel),normalMapUv:zt&&d(_.normalMap.channel),displacementMapUv:as&&d(_.displacementMap.channel),emissiveMapUv:Fn&&d(_.emissiveMap.channel),metalnessMapUv:Ni&&d(_.metalnessMap.channel),roughnessMapUv:Wi&&d(_.roughnessMap.channel),anisotropyMapUv:je&&d(_.anisotropyMap.channel),clearcoatMapUv:C&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(_.sheenRoughnessMap.channel),specularMapUv:$&&d(_.specularMap.channel),specularColorMapUv:ue&&d(_.specularColorMap.channel),specularIntensityMapUv:Ee&&d(_.specularIntensityMap.channel),transmissionMapUv:L&&d(_.transmissionMap.channel),thicknessMapUv:Y&&d(_.thicknessMap.channel),alphaMapUv:ae&&d(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(zt||Xi),vertexNormals:!!G.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(We||ae),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||G.attributes.normal===void 0&&zt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:we,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:We&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===bt,decodeVideoTextureEmissive:Fn&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===bt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ft,flipSided:_.side===li,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:qe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&_.extensions.multiDraw===!0||ln)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function y(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)A.push(P),A.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(g(A,_),x(A,_)),A.push(_.customProgramCacheKey),A.join()}function g(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapPMREM),_.push(A.envMapMaxLod),_.push(A.envMapSize),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.diffuseRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbeGrids),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function x(_,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let A=u[_.type],P;if(A){let I=Us[A];P=b_.clone(I.uniforms)}else P=_.uniforms;return P}function E(_,A){let P=h.get(A);return P!==void 0?++P.usedTimes:(P=new DA(i,A,_,s),c.push(P),h.set(A,P)),P}function w(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){a.remove(_)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:E,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:b}}function BA(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function kA(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function H_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function V_(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,y,g,x){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:x},i[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=o(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=g,v.group=x),e++,v}function l(u,d,p,y,g,x,v){v.reversedDepth===!0&&(g=-g);let E=a(u,d,p,y,g,x);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):t.push(E)}function c(u,d,p,y,g,x){let v=a(u,d,p,y,g,x);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||kA),n.length>1&&n.sort(d||H_),s.length>1&&s.sort(d||H_)}function f(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function zA(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new V_,i.set(n,[o])):s>=r.length?(o=new V_,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function GA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Te};break;case"SpotLight":t={position:new N,direction:new N,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function HA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var VA=0;function WA(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function XA(i){let e=new GA,t=HA(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Be,o=new Be;function a(c){let h=0,f=0,u=0,d=0,p=0,y=0,g=0,x=0,v=0,E=0,w=0,R=0,b=0,_=0,A=0,P=0;c.sort(WA);for(let F=0,B=c.length;F<B;F++){let O=c[F],G=O.color,X=O.intensity,j=O.distance,W=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Yr?W=O.shadow.map.texture:W=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=G.r*X,f+=G.g*X,u+=G.b*X;else if(O.isSunLight){let ee=e.get(O);if(ee.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let q=O.shadow,te=t.get(O);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=te,n.sunShadowMap[p]=W;let Se=q.getViewportCount();for(let we=0;we<Se;we++)n.sunShadowMatrix[y+we]=q.getMatrix(we),n.sunShadowCascade[y+we]=q._cascadeData[we];y+=Se,p++}n.sun[d]=ee,d++}else if(O.isDirectionalLight){let ee=e.get(O);if(ee.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let q=O.shadow,te=t.get(O);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,n.directionalShadow[g]=te,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=O.shadow.matrix,R++}n.directional[g]=ee,g++}else if(O.isSpotLight){let ee=e.get(O);ee.position.setFromMatrixPosition(O.matrixWorld),ee.color.copy(G).multiplyScalar(X),ee.distance=j,ee.coneCos=Math.cos(O.angle),ee.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ee.decay=O.decay,n.spot[v]=ee;let q=O.shadow;if(O.map&&(n.spotLightMap[A]=O.map,A++,q.updateMatrices(O),O.castShadow&&P++),n.spotLightMatrix[v]=q.matrix,O.castShadow){let te=t.get(O);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,n.spotShadow[v]=te,n.spotShadowMap[v]=W,_++}v++}else if(O.isRectAreaLight){let ee=e.get(O);ee.color.copy(G).multiplyScalar(X),ee.halfWidth.set(O.width*.5,0,0),ee.halfHeight.set(0,O.height*.5,0),n.rectArea[E]=ee,E++}else if(O.isPointLight){let ee=e.get(O);if(ee.color.copy(O.color).multiplyScalar(O.intensity),ee.distance=O.distance,ee.decay=O.decay,O.castShadow){let q=O.shadow,te=t.get(O);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,te.shadowCameraNear=q.camera.near,te.shadowCameraFar=q.camera.far,n.pointShadow[x]=te,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=O.shadow.matrix,b++}n.point[x]=ee,x++}else if(O.isHemisphereLight){let ee=e.get(O);ee.skyColor.copy(O.color).multiplyScalar(X),ee.groundColor.copy(O.groundColor).multiplyScalar(X),n.hemi[w]=ee,w++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.sunLength!==d||I.directionalLength!==g||I.pointLength!==x||I.spotLength!==v||I.rectAreaLength!==E||I.hemiLength!==w||I.numSunShadows!==p||I.numDirectionalShadows!==R||I.numPointShadows!==b||I.numSpotShadows!==_||I.numSpotMaps!==A)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=E,n.point.length=x,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+A-P,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=P,I.sunLength=d,I.directionalLength=g,I.pointLength=x,I.spotLength=v,I.rectAreaLength=E,I.hemiLength=w,I.numSunShadows=p,I.numDirectionalShadows=R,I.numPointShadows=b,I.numSpotShadows=_,I.numSpotMaps=A,n.version=VA++)}function l(c,h){let f=0,u=0,d=0,p=0,y=0,g=0,x=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let w=c[v];if(w.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(x),f++}else if(w.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),u++}else if(w.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),p++}else if(w.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(x),o.identity(),r.copy(w.matrixWorld),r.premultiply(x),o.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),y++}else if(w.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(x),d++}else if(w.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function W_(i){let e=new XA(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function qA(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new W_(i),e.set(s,[a])):r>=o.length?(a=new W_(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var YA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KA=`uniform sampler2D shadow_pass;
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
}`,$A=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],ZA=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],X_=new Be,vc=new N,hm=new N;function JA(i,e,t){let n=new kr,s=new Ue,r=new Ue,o=new gt,a=new xh,l=new _h,c={},h=t.maxTextureSize,f={[Ji]:li,[li]:Ji,[Ft]:Ft},u=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:YA,fragmentShader:KA}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new nn;p.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ut(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Co;let x=this.type;this.render=function(b,_,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===zx&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Co);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Io),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let O=x!==this.type;O&&_.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(X=>X.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,X=b.length;G<X;G++){let j=b[G],W=j.shadow;if(W===void 0){Oe("WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ee=W.getFrameExtents();s.multiply(ee),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,W.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||O===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ba){if(j.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Bn(s.x,s.y,{format:Yr,type:bi,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),W.map.texture.name=j.name+".shadowMap",W.map.depthTexture=new cr(s.x,s.y,ci),W.map.depthTexture.name=j.name+".shadowMapDepth",W.map.depthTexture.format=Rs,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=It,W.map.depthTexture.magFilter=It}else j.isPointLight?(W.map=new bc(s.x),W.map.depthTexture=new $l(s.x,gs)):(W.map=new Bn(s.x,s.y),W.map.depthTexture=new cr(s.x,s.y,gs)),W.map.depthTexture.name=j.name+".shadowMap",W.map.depthTexture.format=Rs,this.type===Co?(W.map.depthTexture.compareFunction=q?Kp:Yp,W.map.depthTexture.minFilter=Jt,W.map.depthTexture.magFilter=Jt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=It,W.map.depthTexture.magFilter=It);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let te=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();j.isPointLight!==!0&&W.updateMatrices(j,A);let Se=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:A.layers;for(let we=0;we<te;we++){let ht=W.getCamera(we);if(j.isPointLight){let J=W.camera,ye=W.matrix,Ce=j.distance||J.far;Ce!==J.far&&(J.far=Ce,J.updateProjectionMatrix()),vc.setFromMatrixPosition(j.matrixWorld),J.position.copy(vc),hm.copy(J.position),hm.add($A[we]),J.up.copy(ZA[we]),J.lookAt(hm),J.updateMatrixWorld(),ye.makeTranslation(-vc.x,-vc.y,-vc.z),X_.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),W._frustum.setFromProjectionMatrix(X_,J.coordinateSystem,J.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,we),i.clear();else{we===0&&(i.setRenderTarget(W.map),i.clear());let J=W.getViewport(we);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),B.viewport(o)}n=W.getFrustum(we),w(_,A,ht,j,Se,this.type)}W.isPointLightShadow!==!0&&this.type===Ba&&v(W,A),W.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(P,I,F)};function v(b,_){let A=e.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Bn(s.x,s.y,{format:Yr,type:bi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,A,u,y,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,A,d,y,null)}function E(b,_,A,P){let I=null,F=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)I=F;else if(I=A.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=I.uuid,O=_.uuid,G=c[B];G===void 0&&(G={},c[B]=G);let X=G[O];X===void 0&&(X=I.clone(),G[O]=X,_.addEventListener("dispose",R)),I=X}if(I.visible=_.visible,I.wireframe=_.wireframe,P===Ba?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:f[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=i.properties.get(I);B.light=A}return I}function w(b,_,A,P,I,F){if(b.visible===!1)return;if(b.layers.test(I)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===Ba)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let G=e.update(b),X=b.material;if(Array.isArray(X)){let j=G.groups;for(let W=0,ee=j.length;W<ee;W++){let q=j[W],te=X[q.materialIndex];if(te&&te.visible){let Se=E(b,te,P,F);b.onBeforeShadow(i,b,_,A,G,Se,q),i.renderBufferDirect(A,null,G,Se,b,q),b.onAfterShadow(i,b,_,A,G,Se,q)}}}else if(X.visible){let j=E(b,X,P,F);b.onBeforeShadow(i,b,_,A,G,j,null),i.renderBufferDirect(A,null,G,j,b,null),b.onAfterShadow(i,b,_,A,G,j,null)}}let O=b.children;for(let G=0,X=O.length;G<X;G++)w(O[G],_,A,P,I,F)}function R(b){b.target.removeEventListener("dispose",R);for(let A in c){let P=c[A],I=b.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function jA(i,e){function t(){let L=!1,Y=new gt,re=null,ae=new gt(0,0,0,0);return{setMask:function(me){re!==me&&!L&&(i.colorMask(me,me,me,me),re=me)},setLocked:function(me){L=me},setClear:function(me,ge,qe,oe,tt){tt===!0&&(me*=oe,ge*=oe,qe*=oe),Y.set(me,ge,qe,oe),ae.equals(Y)===!1&&(i.clearColor(me,ge,qe,oe),ae.copy(Y))},reset:function(){L=!1,re=null,ae.set(-1,0,0,0)}}}function n(){let L=!1,Y=!1,re=null,ae=null,me=null;return{setReversed:function(ge){if(Y!==ge){let qe=e.get("EXT_clip_control");ge?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),Y=ge;let oe=me;me=null,this.setClear(oe)}},getReversed:function(){return Y},setTest:function(ge){ge?ve(i.DEPTH_TEST):et(i.DEPTH_TEST)},setMask:function(ge){re!==ge&&!L&&(i.depthMask(ge),re=ge)},setFunc:function(ge){if(Y&&(ge=y_[ge]),ae!==ge){switch(ge){case ih:i.depthFunc(i.NEVER);break;case sh:i.depthFunc(i.ALWAYS);break;case rh:i.depthFunc(i.LESS);break;case _a:i.depthFunc(i.LEQUAL);break;case oh:i.depthFunc(i.EQUAL);break;case ah:i.depthFunc(i.GEQUAL);break;case lh:i.depthFunc(i.GREATER);break;case ch:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=ge}},setLocked:function(ge){L=ge},setClear:function(ge){me!==ge&&(me=ge,Y&&(ge=1-ge),i.clearDepth(ge))},reset:function(){L=!1,re=null,ae=null,me=null,Y=!1}}}function s(){let L=!1,Y=null,re=null,ae=null,me=null,ge=null,qe=null,oe=null,tt=null;return{setTest:function(De){L||(De?ve(i.STENCIL_TEST):et(i.STENCIL_TEST))},setMask:function(De){Y!==De&&!L&&(i.stencilMask(De),Y=De)},setFunc:function(De,xe,nt){(re!==De||ae!==xe||me!==nt)&&(i.stencilFunc(De,xe,nt),re=De,ae=xe,me=nt)},setOp:function(De,xe,nt){(ge!==De||qe!==xe||oe!==nt)&&(i.stencilOp(De,xe,nt),ge=De,qe=xe,oe=nt)},setLocked:function(De){L=De},setClear:function(De){tt!==De&&(i.clearStencil(De),tt=De)},reset:function(){L=!1,Y=null,re=null,ae=null,me=null,ge=null,qe=null,oe=null,tt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],y=null,g=!1,x=null,v=null,E=null,w=null,R=null,b=null,_=null,A=new Te(0,0,0),P=0,I=!1,F=null,B=null,O=null,G=null,X=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ee=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=ee>=1):q.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=ee>=2);let te=null,Se={},we=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),J=new gt().fromArray(we),ye=new gt().fromArray(ht);function Ce(L,Y,re,ae){let me=new Uint8Array(4),ge=i.createTexture();i.bindTexture(L,ge),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<re;qe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(Y+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ge}let He={};He[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),He[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),He[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(i.DEPTH_TEST),o.setFunc(_a),zt(!1),as(Rp),ve(i.CULL_FACE),$t(Io);function ve(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function et(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function ln(L,Y){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[L]===Y?!1:(i.bindFramebuffer(L,Y),u[L]=Y,!0)}function We(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function St(L,Y){let re=p,ae=!1;if(L){re=d.get(Y),re===void 0&&(re=[],d.set(Y,re));let me=L.textures;if(re.length!==me.length||re[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,qe=me.length;ge<qe;ge++)re[ge]=i.COLOR_ATTACHMENT0+ge;re.length=me.length,ae=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,ae=!0);ae&&i.drawBuffers(re)}function kt(L){return y!==L?(i.useProgram(L),y=L,!0):!1}let ft={[Lo]:i.FUNC_ADD,[Gx]:i.FUNC_SUBTRACT,[Hx]:i.FUNC_REVERSE_SUBTRACT};ft[Vx]=i.MIN,ft[Wx]=i.MAX;let Un={[Xx]:i.ZERO,[Ih]:i.ONE,[qx]:i.SRC_COLOR,[Lp]:i.SRC_ALPHA,[jx]:i.SRC_ALPHA_SATURATE,[Zx]:i.DST_COLOR,[Kx]:i.DST_ALPHA,[Yx]:i.ONE_MINUS_SRC_COLOR,[ac]:i.ONE_MINUS_SRC_ALPHA,[Jx]:i.ONE_MINUS_DST_COLOR,[$x]:i.ONE_MINUS_DST_ALPHA,[Qx]:i.CONSTANT_COLOR,[e_]:i.ONE_MINUS_CONSTANT_COLOR,[t_]:i.CONSTANT_ALPHA,[n_]:i.ONE_MINUS_CONSTANT_ALPHA};function $t(L,Y,re,ae,me,ge,qe,oe,tt,De){if(L===Io){g===!0&&(et(i.BLEND),g=!1);return}if(g===!1&&(ve(i.BLEND),g=!0),L!==Ch){if(L!==x||De!==I){if((v!==Lo||R!==Lo)&&(i.blendEquation(i.FUNC_ADD),v=Lo,R=Lo),De)switch(L){case Xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFunc(i.ONE,i.ONE);break;case Cp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ip:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",L);break}else switch(L){case Xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cp:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ip:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",L);break}E=null,w=null,b=null,_=null,A.set(0,0,0),P=0,x=L,I=De}return}me=me||Y,ge=ge||re,qe=qe||ae,(Y!==v||me!==R)&&(i.blendEquationSeparate(ft[Y],ft[me]),v=Y,R=me),(re!==E||ae!==w||ge!==b||qe!==_)&&(i.blendFuncSeparate(Un[re],Un[ae],Un[ge],Un[qe]),E=re,w=ae,b=ge,_=qe),(oe.equals(A)===!1||tt!==P)&&(i.blendColor(oe.r,oe.g,oe.b,tt),A.copy(oe),P=tt),x=L,I=!1}function Vi(L,Y){L.side===Ft?et(i.CULL_FACE):ve(i.CULL_FACE);let re=L.side===li;Y&&(re=!re),zt(re),L.blending===Xr&&L.transparent===!1?$t(Io):$t(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ae=L.stencilWrite;a.setTest(ae),ae&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ni(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):et(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(L){F!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),F=L)}function as(L){L!==Bx?(ve(i.CULL_FACE),L!==B&&(L===Rp?i.cullFace(i.BACK):L===kx?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):et(i.CULL_FACE),B=L}function Fn(L){L!==O&&(W&&i.lineWidth(L),O=L)}function Ni(L,Y,re){L?(ve(i.POLYGON_OFFSET_FILL),(G!==Y||X!==re)&&(G=Y,X=re,o.getReversed()&&(Y=-Y,re=-re),i.polygonOffset(Y,re))):et(i.POLYGON_OFFSET_FILL)}function Wi(L){L?ve(i.SCISSOR_TEST):et(i.SCISSOR_TEST)}function Xi(L){L===void 0&&(L=i.TEXTURE0+j-1),te!==L&&(i.activeTexture(L),te=L)}function U(L,Y,re){re===void 0&&(te===null?re=i.TEXTURE0+j-1:re=te);let ae=Se[re];ae===void 0&&(ae={type:void 0,texture:void 0},Se[re]=ae),(ae.type!==L||ae.texture!==Y)&&(te!==re&&(i.activeTexture(re),te=re),i.bindTexture(L,Y||He[L]),ae.type=L,ae.texture=Y)}function qi(){let L=Se[te];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Gt(){try{i.compressedTexImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Ht(){try{i.compressedTexImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function he(){try{i.texSubImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function yn(){try{i.texSubImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Xe(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function C(){try{i.texStorage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function S(){try{i.texStorage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function k(){try{i.texImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function se(){try{i.texImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Q(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function ce(L,Y){f[L]!==Y&&(i.pixelStorei(L,Y),f[L]=Y)}function fe(L){J.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),J.copy(L))}function K(L){ye.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ye.copy(L))}function $(L,Y){let re=c.get(Y);re===void 0&&(re=new WeakMap,c.set(Y,re));let ae=re.get(L);ae===void 0&&(ae=i.getUniformBlockIndex(Y,L.name),i.uniformBlockBinding(Y,ae,ae),re.set(L,ae))}function ue(L,Y,re){let me=c.get(Y).get(L);l[me]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,re),l[me]=re)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},te=null,Se={},u={},l={},d=new WeakMap,p=[],y=null,g=!1,x=null,v=null,E=null,w=null,R=null,b=null,_=null,A=new Te(0,0,0),P=0,I=!1,F=null,B=null,O=null,G=null,X=null,J.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:et,bindFramebuffer:ln,getBoundFramebuffer:We,drawBuffers:St,useProgram:kt,setBlending:$t,setMaterial:Vi,setFlipSided:zt,setCullFace:as,setLineWidth:Fn,setPolygonOffset:Ni,setScissorTest:Wi,activeTexture:Xi,bindTexture:U,unbindTexture:qi,compressedTexImage2D:Gt,compressedTexImage3D:Ht,texImage2D:k,texImage3D:se,pixelStorei:ce,getParameter:Q,updateUBOMapping:$,uniformBlockBinding:ue,texStorage2D:C,texStorage3D:S,texSubImage2D:he,texSubImage3D:yn,compressedTexSubImage2D:Xe,compressedTexSubImage3D:je,scissor:fe,viewport:K,reset:Ee}}function QA(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,y=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,S){return g?new OffscreenCanvas(C,S):Ma("canvas")}function v(C,S,k){let se=1,Q=je(C);if((Q.width>k||Q.height>k)&&(se=k/Math.max(Q.width,Q.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ce=Math.floor(se*Q.width),fe=Math.floor(se*Q.height);u===void 0&&(u=x(ce,fe));let K=S?x(ce,fe):u;return K.width=ce,K.height=fe,K.getContext("2d").drawImage(C,0,0,ce,fe),Oe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ce+"x"+fe+")."),K}else return"data"in C&&Oe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function E(C){return C.type===ci&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function w(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,S,k,se,Q,ce=!1){if(C!==null){if(i[C]!==void 0)return i[C];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let fe;se&&(fe=e.get("EXT_texture_norm16"),fe||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=S;if(S===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8),k===i.UNSIGNED_SHORT&&fe&&(K=fe.R16_EXT),k===i.SHORT&&fe&&(K=fe.R16_SNORM_EXT)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),S===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8),k===i.UNSIGNED_SHORT&&fe&&(K=fe.RG16_EXT),k===i.SHORT&&fe&&(K=fe.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),S===i.RGB&&(k===i.UNSIGNED_SHORT&&fe&&(K=fe.RGB16_EXT),k===i.SHORT&&fe&&(K=fe.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),S===i.RGBA){let $=ce?Bl:st.getTransfer(Q);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=$===bt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&fe&&(K=fe.RGBA16_EXT),k===i.SHORT&&fe&&(K=fe.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(C,S){let k;return C?S===null||S===gs||S===Po?k=i.DEPTH24_STENCIL8:S===ci?k=i.DEPTH32F_STENCIL8:S===za&&(k=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===gs||S===Po?k=i.DEPTH_COMPONENT24:S===ci?k=i.DEPTH_COMPONENT32F:S===za&&(k=i.DEPTH_COMPONENT16),k}function A(C,S){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==It&&C.minFilter!==Jt?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function P(C){let S=new WeakRef(C);n.get(C).__ref=S,p.add(S),y.register(C,S,S)}function I(C){let S=n.get(C).__ref;S!==void 0&&(p.delete(S),y.unregister(S))}function F(C){O(C.target)}function B(C){G(C.target)}function O(C){C.removeEventListener("dispose",F),I(C),j(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function G(C){C.removeEventListener("dispose",B),I(C),ee(C)}function X(){for(let C of p){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?G(S):O(S))}p.clear(),f.clear()}function j(C){let S=n.get(C);if(S.__webglInit===void 0)return;let k=C.source,se=d.get(k);if(se){let Q=se[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&W(C),Object.keys(se).length===0&&d.delete(k)}n.remove(C)}function W(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let k=C.source,se=d.get(k);delete se[S.__cacheKey],o.memory.textures--}function ee(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C&&O(k),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ce=0;ce<S.__webglFramebuffer[Q].length;ce++)i.deleteFramebuffer(S.__webglFramebuffer[Q][ce]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let se=C.textures;for(let Q=0,ce=se.length;Q<ce;Q++){let fe=n.get(se[Q]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),o.memory.textures--),n.remove(se[Q])}n.remove(C)}let q=0;function te(){q=0}function Se(){return q}function we(C){q=C}function ht(){let C=q;return C>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,C}function J(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function ye(C,S){let k=n.get(C);if(C.isVideoTexture&&yn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let se=C.image;if(se===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(k,C,S);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function Ce(C,S){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){$t(k,C,S);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function He(C,S){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){$t(k,C,S);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function ve(C,S){let k=n.get(C);if(C.version>0&&k.__version!==C.version){Vi(k,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let et={[Ur]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[ya]:i.MIRRORED_REPEAT},ln={[It]:i.NEAREST,[ka]:i.NEAREST_MIPMAP_NEAREST,[hc]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[Lh]:i.LINEAR_MIPMAP_NEAREST,[Ps]:i.LINEAR_MIPMAP_LINEAR},We={[h_]:i.NEVER,[$p]:i.ALWAYS,[f_]:i.LESS,[Yp]:i.LEQUAL,[d_]:i.EQUAL,[Kp]:i.GEQUAL,[p_]:i.GREATER,[m_]:i.NOTEQUAL};function St(C,S){let k=S.magFilter,se=S.minFilter;if(S.type===ci&&S.format!==Rs&&S.format!==Ns&&e.has("OES_texture_float_linear")===!1&&((k!==It||se!==It&&se!==ka)&&Zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=It,se=se!==It&&se!==Jt&&S.mipmaps.length>0?ka:It),i.texParameteri(C,i.TEXTURE_WRAP_S,et[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,et[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,et[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ln[k]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ln[se]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,We[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===It||S.minFilter!==hc&&S.minFilter!==Ps||S.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function kt(C,S){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",F),P(S));let se=S.source,Q=d.get(se);Q===void 0&&(Q={},d.set(se,Q));let ce=J(S);if(ce!==C.__cacheKey){Q[ce]===void 0&&(Q[ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Q[ce].usedTimes++;let fe=Q[C.__cacheKey];fe!==void 0&&(Q[C.__cacheKey].usedTimes--,fe.usedTimes===0&&W(S)),C.__cacheKey=ce,C.__webglTexture=Q[ce].texture}return k}function ft(C,S,k){return Math.floor(Math.floor(C/k)/S)}function Un(C,S,k,se){let ce=C.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,k,se,S.data);else{ce.sort((Ee,L)=>Ee.start-L.start);let fe=0;for(let Ee=1;Ee<ce.length;Ee++){let L=ce[fe],Y=ce[Ee],re=L.start+L.count,ae=ft(Y.start,S.width,4),me=ft(L.start,S.width,4);Y.start<=re+1&&ae===me&&ft(Y.start+Y.count-1,S.width,4)===ae?L.count=Math.max(L.count,Y.start+Y.count-L.start):(++fe,ce[fe]=Y)}ce.length=fe+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Ee=0,L=ce.length;Ee<L;Ee++){let Y=ce[Ee],re=Math.floor(Y.start/4),ae=Math.ceil(Y.count/4),me=re%S.width,ge=Math.floor(re/S.width),qe=ae,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,me,ge,qe,oe,k,se,S.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function $t(C,S,k){let se=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(se=i.TEXTURE_3D);let Q=kt(C,S),ce=S.source;t.bindTexture(se,C.__webglTexture,i.TEXTURE0+k);let fe=n.get(ce);if(ce.version!==fe.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let oe=st.getPrimaries(st.workingColorSpace),tt=S.colorSpace===xr?null:st.getPrimaries(S.colorSpace),De=S.colorSpace===xr||oe===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let $=v(S.image,!1,s.maxTextureSize);$=Xe(S,$);let ue=r.convert(S.format,S.colorSpace),Ee=r.convert(S.type),L=b(S.internalFormat,ue,Ee,S.normalized,S.colorSpace,S.isVideoTexture);St(se,S);let Y,re=S.mipmaps,ae=S.isVideoTexture!==!0,me=fe.__version===void 0||Q===!0,ge=ce.dataReady,qe=A(S,$);if(S.isDepthTexture)L=_(S.format===Ns,S.type),me&&(ae?t.texStorage2D(i.TEXTURE_2D,1,L,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,L,$.width,$.height,0,ue,Ee,null));else if(S.isDataTexture)if(re.length>0){ae&&me&&t.texStorage2D(i.TEXTURE_2D,qe,L,re[0].width,re[0].height);for(let oe=0,tt=re.length;oe<tt;oe++)Y=re[oe],ae?ge&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,ue,Ee,Y.data):t.texImage2D(i.TEXTURE_2D,oe,L,Y.width,Y.height,0,ue,Ee,Y.data);S.generateMipmaps=!1}else ae?(me&&t.texStorage2D(i.TEXTURE_2D,qe,L,$.width,$.height),ge&&Un(S,$,ue,Ee)):t.texImage2D(i.TEXTURE_2D,0,L,$.width,$.height,0,ue,Ee,$.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ae&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,L,re[0].width,re[0].height,$.depth);for(let oe=0,tt=re.length;oe<tt;oe++)if(Y=re[oe],S.format!==Qi)if(ue!==null)if(ae){if(ge)if(S.layerUpdates.size>0){let De=sm(Y.width,Y.height,S.format,S.type);for(let xe of S.layerUpdates){let nt=Y.data.subarray(xe*De/Y.data.BYTES_PER_ELEMENT,(xe+1)*De/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,xe,Y.width,Y.height,1,ue,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Y.width,Y.height,$.depth,ue,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,L,Y.width,Y.height,$.depth,0,Y.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Y.width,Y.height,$.depth,ue,Ee,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,L,Y.width,Y.height,$.depth,0,ue,Ee,Y.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ae&&me&&t.texStorage2D(i.TEXTURE_2D,qe,L,re[0].width,re[0].height);for(let oe=0,tt=re.length;oe<tt;oe++)Y=re[oe],S.format!==Qi?ue!==null?ae?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,ue,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,L,Y.width,Y.height,0,Y.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ge&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,ue,Ee,Y.data):t.texImage2D(i.TEXTURE_2D,oe,L,Y.width,Y.height,0,ue,Ee,Y.data)}else if(S.isDataArrayTexture)if(ae){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,L,$.width,$.height,$.depth),ge)if(S.layerUpdates.size>0){let oe=sm($.width,$.height,S.format,S.type);for(let tt of S.layerUpdates){let De=$.data.subarray(tt*oe/$.data.BYTES_PER_ELEMENT,(tt+1)*oe/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,$.width,$.height,1,ue,Ee,De)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ue,Ee,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,$.width,$.height,$.depth,0,ue,Ee,$.data);else if(S.isData3DTexture)ae?(me&&t.texStorage3D(i.TEXTURE_3D,qe,L,$.width,$.height,$.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ue,Ee,$.data)):t.texImage3D(i.TEXTURE_3D,0,L,$.width,$.height,$.depth,0,ue,Ee,$.data);else if(S.isFramebufferTexture){if(me)if(ae)t.texStorage2D(i.TEXTURE_2D,qe,L,$.width,$.height);else{let oe=$.width,tt=$.height;for(let De=0;De<qe;De++)t.texImage2D(i.TEXTURE_2D,De,L,oe,tt,0,ue,Ee,null),oe>>=1,tt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==oe){oe.appendChild($),f.add(S),oe.onpaint=nt=>{let cn=nt.changedElements;for(let ls of f)cn.includes(ls.image)&&(ls.needsUpdate=!0)},oe.requestPaint();return}let tt;try{tt=oe.getElementImageDefaultSize($)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;oe.requestPaint();return}let De=Math.ceil(tt.width),xe=Math.ceil(tt.height);if(De===0||xe===0)return;(me||C.__width!==De||C.__height!==xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,De,xe,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=De,C.__height=xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:De,height:xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(ae&&me){let oe=je(re[0]);t.texStorage2D(i.TEXTURE_2D,qe,L,oe.width,oe.height)}for(let oe=0,tt=re.length;oe<tt;oe++)Y=re[oe],ae?ge&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ue,Ee,Y):t.texImage2D(i.TEXTURE_2D,oe,L,ue,Ee,Y);S.generateMipmaps=!1}else if(ae){if(me){let oe=je($);t.texStorage2D(i.TEXTURE_2D,qe,L,oe.width,oe.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Ee,$)}else t.texImage2D(i.TEXTURE_2D,0,L,ue,Ee,$);E(S)&&S.mipmapsAutoUpdate===!0&&w(se),fe.__version=ce.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Vi(C,S,k){if(S.image.length!==6)return;let se=kt(C,S),Q=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let ce=n.get(Q);if(Q.version!==ce.__version||se===!0){t.activeTexture(i.TEXTURE0+k);let fe=st.getPrimaries(st.workingColorSpace),K=S.colorSpace===xr?null:st.getPrimaries(S.colorSpace),$=S.colorSpace===xr||fe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ue=S.isCompressedTexture||S.image[0].isCompressedTexture,Ee=S.image[0]&&S.image[0].isDataTexture,L=[];for(let xe=0;xe<6;xe++)!ue&&!Ee?L[xe]=v(S.image[xe],!0,s.maxCubemapSize):L[xe]=Ee?S.image[xe].image:S.image[xe],L[xe]=Xe(S,L[xe]);let Y=L[0],re=r.convert(S.format,S.colorSpace),ae=r.convert(S.type),me=b(S.internalFormat,re,ae,S.normalized,S.colorSpace),ge=S.isVideoTexture!==!0,qe=ce.__version===void 0||se===!0,oe=Q.dataReady,tt=A(S,Y);St(i.TEXTURE_CUBE_MAP,S);let De;if(S.isDepthTexture){if(me=_(S.format===Ns,S.type),qe)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,Y.width,Y.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,Y.width,Y.height,0,re,ae,null)}else if(ue){ge&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,me,Y.width,Y.height);for(let xe=0;xe<6;xe++){De=L[xe].mipmaps;for(let nt=0;nt<De.length;nt++){let cn=De[nt];S.format!==Qi?re!==null?ge?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt,0,0,cn.width,cn.height,re,cn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt,me,cn.width,cn.height,0,cn.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt,0,0,cn.width,cn.height,re,ae,cn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt,me,cn.width,cn.height,0,re,ae,cn.data)}}}else{if(De=S.mipmaps,ge&&qe){De.length>0&&tt++;let xe=je(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,me,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ee){ge?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,L[xe].width,L[xe].height,re,ae,L[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,L[xe].width,L[xe].height,0,re,ae,L[xe].data);for(let nt=0;nt<De.length;nt++){let ls=De[nt].image[xe].image;ge?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt+1,0,0,ls.width,ls.height,re,ae,ls.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt+1,me,ls.width,ls.height,0,re,ae,ls.data)}}else{ge?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,re,ae,L[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,re,ae,L[xe]);for(let nt=0;nt<De.length;nt++){let cn=De[nt];ge?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt+1,0,0,re,ae,cn.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt+1,me,re,ae,cn.image[xe])}}}E(S)&&S.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ce.__version=Q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function zt(C,S,k,se,Q,ce){let fe=r.convert(k.format,k.colorSpace),K=r.convert(k.type),$=b(k.internalFormat,fe,K,k.normalized,k.colorSpace),ue=n.get(S),Ee=n.get(k);if(Ee.__renderTarget=S,!ue.__hasExternalTextures){let L=Math.max(1,S.width>>ce),Y=Math.max(1,S.height>>ce);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ce,$,L,Y,S.depth,0,fe,K,null):t.texImage2D(Q,ce,$,L,Y,0,fe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),he(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,Q,Ee.__webglTexture,0,Ht(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,Q,Ee.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function as(C,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let se=S.depthTexture,Q=se&&se.isDepthTexture?se.type:null,ce=_(S.stencilBuffer,Q),fe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(S),ce,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(S),ce,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ce,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,C)}else{let se=S.textures;for(let Q=0;Q<se.length;Q++){let ce=se[Q],fe=r.convert(ce.format,ce.colorSpace),K=r.convert(ce.type),$=b(ce.internalFormat,fe,K,ce.normalized,ce.colorSpace);he(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(S),$,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(S),$,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,$,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fn(C,S,k){let se=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(S.depthTexture);Q.__renderTarget=S;let ce=se?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||ce.width!==S.width||ce.height!==S.height)&&(ce.width=S.width,ce.height=S.height,S.depthTexture.needsUpdate=!0),se?ve(S.depthTexture,0):ye(S.depthTexture,0);let fe=Q.__webglTexture,K=Ht(S),$=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ue=S.depthTexture.format===Ns?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Rs)he(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,$,fe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ue,$,fe,0);else if(S.depthTexture.format===Ns)he(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,$,fe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ue,$,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ni(C){let S=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let se=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),se){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,se.removeEventListener("dispose",Q)};se.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=se}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let se=0;se<6;se++)Fn(S.__webglFramebuffer[se],C,se);else C.texture.mipmaps.length>0?Fn(S.__webglFramebuffer[0],C,0):Fn(S.__webglFramebuffer,C,0);else if(k){S.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[se]),S.__webglDepthbuffer[se]===void 0)S.__webglDepthbuffer[se]=i.createRenderbuffer(),as(S.__webglDepthbuffer[se],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ce)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),as(S.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Wi(C,S,k){let se=n.get(C);S!==void 0&&zt(se.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ni(C)}function Xi(C){let S=C.texture,k=n.get(C),se=n.get(S);C.addEventListener("dispose",B),P(C);let Q=C.textures,ce=C.isWebGLCubeRenderTarget===!0,fe=Q.length>1;if(fe||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=S.version,o.memory.textures++),ce){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(S.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let $=0;$<S.mipmaps.length;$++)k.__webglFramebuffer[K][$]=i.createFramebuffer()}else k.__webglFramebuffer[K]=i.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<S.mipmaps.length;K++)k.__webglFramebuffer[K]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(fe)for(let K=0,$=Q.length;K<$;K++){let ue=n.get(Q[K]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&he(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let $=Q[K];k.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let ue=r.convert($.format,$.colorSpace),Ee=r.convert($.type),L=b($.internalFormat,ue,Ee,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),Y=Ht(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,L,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,k.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),as(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),St(i.TEXTURE_CUBE_MAP,S);for(let K=0;K<6;K++)if(S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)zt(k.__webglFramebuffer[K][$],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else zt(k.__webglFramebuffer[K],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(S)?w(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let K=0,$=Q.length;K<$;K++){let ue=Q[K],Ee=n.get(ue),L=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Ee.__webglTexture),St(L,ue),zt(k.__webglFramebuffer,C,ue,i.COLOR_ATTACHMENT0+K,L,0),E(ue)&&w(L)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,se.__webglTexture),St(K,S),S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)zt(k.__webglFramebuffer[$],C,S,i.COLOR_ATTACHMENT0,K,$);else zt(k.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,K,0);E(S)?w(K):S.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Ni(C)}function U(C){let S=C.textures;for(let k=0,se=S.length;k<se;k++){let Q=S[k];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let ce=R(C),fe=n.get(Q).__webglTexture;t.bindTexture(ce,fe),w(ce),t.unbindTexture()}}}let qi=[];function Gt(C){if(C.samples>0){if(he(C)===!1){let S=C.textures,k=C.width,se=C.height,Q=i.COLOR_BUFFER_BIT,ce=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(C),K=S.length>1;if(K)for(let ue=0;ue<S.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ue=0;ue<S.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Ee=n.get(S[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,k,se,0,0,k,se,Q,i.NEAREST),l===!0&&(qi.length=0,qi.push(i.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&qi.push(ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qi))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ue=0;ue<S.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Ee=n.get(S[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,Ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ht(C){return Math.min(s.maxSamples,C.samples)}function he(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function yn(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Xe(C,S){let k=C.colorSpace,se=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==si&&k!==xr&&(st.getTransfer(k)===bt?(se!==Qi||Q!==Mi)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",k)),S}function je(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ht,this.resetTextureUnits=te,this.getTextureUnits=Se,this.setTextureUnits=we,this.setTexture2D=ye,this.setTexture2DArray=Ce,this.setTexture3D=He,this.setTextureCube=ve,this.rebindTextures=Wi,this.setupRenderTarget=Xi,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=Ni,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=he,this.dispose=X}function ew(i,e){function t(n,s=xr){let r,o=st.getTransfer(s);if(n===Mi)return i.UNSIGNED_BYTE;if(n===Nh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zp)return i.BYTE;if(n===Gp)return i.SHORT;if(n===za)return i.UNSIGNED_SHORT;if(n===Ph)return i.INT;if(n===gs)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===bi)return i.HALF_FLOAT;if(n===Wp)return i.ALPHA;if(n===Xp)return i.RGB;if(n===Qi)return i.RGBA;if(n===Rs)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===Oh)return i.RED;if(n===Uh)return i.RED_INTEGER;if(n===Yr)return i.RG;if(n===Fh)return i.RG_INTEGER;if(n===Bh)return i.RGBA_INTEGER;if(n===fc||n===dc||n===pc||n===mc)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kh||n===zh||n===Gh||n===Hh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vh||n===Wh||n===Xh||n===qh||n===Yh||n===gc||n===Kh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vh||n===Wh)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qh)return r.COMPRESSED_R11_EAC;if(n===Yh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===gc)return r.COMPRESSED_RG11_EAC;if(n===Kh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$h||n===Zh||n===Jh||n===jh||n===Qh||n===ef||n===tf||n===nf||n===sf||n===rf||n===of||n===af||n===lf||n===cf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$h)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ef)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===of)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===af)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cf)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uf||n===hf||n===ff)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===uf)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ff)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===df||n===pf||n===xc||n===mf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===df)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Po?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var tw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nw=`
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

}`,ym=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:tw,fragmentShader:nw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vm=class extends ms{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,y=typeof XRWebGLBinding<"u",g=new ym,x={},v=t.getContextAttributes(),E=null,w=null,R=[],b=[],_=new Ue,A=null,P=null,I=new Mn;I.viewport=new gt;let F=new Mn;F.viewport=new gt;let B=[I,F],O=new Ah,G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ye=R[J];return ye===void 0&&(ye=new Ta,R[J]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(J){let ye=R[J];return ye===void 0&&(ye=new Ta,R[J]=ye),ye.getGripSpace()},this.getHand=function(J){let ye=R[J];return ye===void 0&&(ye=new Ta,R[J]=ye),ye.getHandSpace()};function j(J){let ye=b.indexOf(J.inputSource);if(ye===-1)return;let Ce=R[ye];Ce!==void 0&&(Ce.update(J.inputSource,J.frame,c||o),Ce.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ee);for(let J=0;J<R.length;J++){let ye=b[J];ye!==null&&(b[J]=null,R[J].disconnect(ye))}G=null,X=null,g.reset();for(let J in x)delete x[J];if(e.setRenderTarget(E),d=null,u=null,f=null,s=null,w=null,ht.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(_.width,_.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,He=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=v.stencil?Ns:Rs,He=v.stencil?Po:gs);let et={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(et),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Bn(u.textureWidth,u.textureHeight,{format:Qi,type:Mi,depthTexture:new cr(u.textureWidth,u.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ce={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Bn(d.framebufferWidth,d.framebufferHeight,{format:Qi,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(J){for(let ye=0;ye<J.removed.length;ye++){let Ce=J.removed[ye],He=b.indexOf(Ce);He>=0&&(b[He]=null,R[He].disconnect(Ce))}for(let ye=0;ye<J.added.length;ye++){let Ce=J.added[ye],He=b.indexOf(Ce);if(He===-1){for(let et=0;et<R.length;et++)if(et>=b.length){b.push(Ce),He=et;break}else if(b[et]===null){b[et]=Ce,He=et;break}if(He===-1)break}let ve=R[He];ve&&ve.connect(Ce)}}function q(J,ye){ye===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ye.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ye=J.near,Ce=J.far;g.texture!==null&&(g.depthNear>0&&(ye=g.depthNear),g.depthFar>0&&(Ce=g.depthFar)),O.near=F.near=I.near=ye,O.far=F.far=I.far=Ce,(G!==O.near||X!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),G=O.near,X=O.far),O.layers.mask=J.layers.mask|6,I.layers.mask=O.layers.mask&-5,F.layers.mask=O.layers.mask&-3;let He=J.parent,ve=O.cameras;q(O,He);for(let et=0;et<ve.length;et++)q(ve[et],He);O.projectionMatrix.copy(I.projectionMatrix),O.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),te(J,O,He)};function te(J,ye,Ce){Ce===null?J.matrix.copy(ye.matrixWorld):(J.matrix.copy(Ce.matrixWorld),J.matrix.invert(),J.matrix.multiply(ye.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ye.projectionMatrix),J.projectionMatrixInverse.copy(ye.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Mo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(J){return x[J]};let Se=null;function we(J,ye){if(h=ye.getViewerPose(c||o),p=ye,h!==null){let Ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let He=!1;Ce.length!==O.cameras.length&&(O.cameras.length=0,He=!0);for(let We=0;We<Ce.length;We++){let St=Ce[We],kt=null;if(d!==null)kt=d.getViewport(St);else{let Un=f.getViewSubImage(u,St);kt=Un.viewport,We===0&&(e.setRenderTargetTextures(w,Un.colorTexture,Un.depthStencilTexture),e.setRenderTarget(w))}let ft=B[We];ft===void 0&&(ft=new Mn,ft.layers.enable(We),ft.viewport=new gt,B[We]=ft),ft.matrix.fromArray(St.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(St.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(kt.x,kt.y,kt.width,kt.height),We===0&&(O.matrix.copy(ft.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),He===!0&&O.cameras.push(ft)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let We=f.getDepthInformation(Ce[0]);We&&We.isValid&&We.texture&&g.init(We,s.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let We=0;We<Ce.length;We++){let St=Ce[We].camera;if(St){let kt=x[St];kt||(kt=new Zl,x[St]=kt);let ft=f.getCameraImage(St);kt.sourceTexture=ft}}}}for(let Ce=0;Ce<R.length;Ce++){let He=b[Ce],ve=R[Ce];He!==null&&ve!==void 0&&ve.update(He,ye,c||o)}Se&&Se(J,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),p=null}let ht=new q_;ht.setAnimationLoop(we),this.setAnimationLoop=function(J){Se=J},this.dispose=function(){}}},iw=new Be,ny=new Ze;ny.set(-1,0,0,0,1,0,0,0,1);function sw(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,tm(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,v,E,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),u(g,x),x.isMeshPhysicalMaterial&&d(g,x,w)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,v,E):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===li&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===li&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let v=e.get(x),E=v.envMap,w=v.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(iw.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ny),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,v,E){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*v,g.scale.value=E*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,v){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===li&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let v=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rw(i,e,t,n){let s={},r={};function o(v,E){let w=E.program;n.uniformBlockBinding(v,w,s[v.id])}function a(v,E){let w=s[v.id];w===void 0&&(p(v),w=l(v),s[v.id]=w,v.addEventListener("dispose",g));let R=E.program;n.updateUBOMapping(v,R);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let E=i.createBuffer(),w=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],w=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,_=w.length;b<_;b++){let A=w[b];if(Array.isArray(A))for(let P=0,I=A.length;P<I;P++)h(A[P],b,P,R);else h(A,b,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,w,R){if(u(v,E,w,R)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let A=0;for(let P=0;P<_.length;P++){let I=_[P],F=y(I,!0);f(I,v.__data,A),A+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function f(v,E,w){typeof v=="number"||typeof v=="boolean"?E[w]=v:v.isMatrix3?(E[w]=v.elements[0],E[w+1]=v.elements[1],E[w+2]=v.elements[2],E[w+3]=0,E[w+4]=v.elements[3],E[w+5]=v.elements[4],E[w+6]=v.elements[5],E[w+7]=0,E[w+8]=v.elements[6],E[w+9]=v.elements[7],E[w+10]=v.elements[8],E[w+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-w),w):v.toArray(E,w)}function u(v,E,w,R){let b=v.value,_=E+"_"+w;if(Array.isArray(b)){R[_]===void 0&&(R[_]=[]);let A=R[_],P=!1;for(let I=0;I<b.length;I++)d(b[I],A,I)===!0&&(P=!0);return P}return d(b,R,_)}function d(v,E,w){if(E[w]===void 0)return typeof v=="number"||typeof v=="boolean"?E[w]=v:ArrayBuffer.isView(v)?E[w]=v.slice():E[w]=v.clone(),!0;{let R=E[w];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return E[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function p(v){let E=v.uniforms,w=0,R=16;for(let _=0,A=E.length;_<A;_++){let P=Array.isArray(E[_])?E[_]:[E[_]];for(let I=0,F=P.length;I<F;I++){let B=P[I],O=Array.isArray(B.value)?B.value:[B.value],G=Array.isArray(E[_])||Array.isArray(B.value),X=w;for(let W=0,ee=O.length;W<ee;W++){let q=O[W],te=y(q,G),Se=w%R,we=Se%te.boundary,ht=Se+we;w+=we,ht!==0&&R-ht<te.storage&&(w+=R-ht),W===0&&(X=w),w+=te.storage}let j=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new j((w-X)/Float32Array.BYTES_PER_ELEMENT),B.__offset=X}}let b=w%R;return b>0&&(w+=R-b),v.__size=w,v.__cache={},this}function y(v,E){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(v){let E=v.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:x}}var ow=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Os=null;function aw(){return Os===null&&(Os=new Ca(ow,16,16,Yr,bi),Os.name="DFG_LUT",Os.minFilter=Jt,Os.magFilter=Jt,Os.wrapS=Ki,Os.wrapT=Ki,Os.generateMipmaps=!1,Os.needsUpdate=!0),Os}var wf=class{constructor(e={}){let{canvas:t=g_(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Mi}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=d,g=new Set([Bh,Fh,Uh]),x=new Set([Mi,gs,za,Po,Nh,Dh]),v=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,_=[],A=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,B=null,O=null,G=null,X=null;this._outputColorSpace=Ct;let j=0,W=0,ee=null,q=-1,te=null,Se=new gt,we=new gt,ht=null,J=new Te(0),ye=0,Ce=t.width,He=t.height,ve=1,et=null,ln=null,We=new gt(0,0,Ce,He),St=new gt(0,0,Ce,He),kt=!1,ft=new kr,Un=new dh,$t=!1,Vi=!1,zt=new Be,as=new N,Fn=new gt,Ni={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wi=!1;function Xi(){return ee===null?ve:1}let U=n;function qi(T,D){return t.getContext(T,D)}let Gt,Ht,he,yn,Xe,je,C,S,k,se,Q,ce,fe,K,$,ue,Ee,L,Y,re,ae,me,ge;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",xe,!1),U===null){let D="webgl2";if(U=qi(D,T),U===null)throw qi(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(T){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ve("WebGLRenderer: "+T.message),T}function qe(){Gt=new _T(U),Gt.init(),ae=new ew(U,Gt),Ht=new aT(U,Gt,e,ae),he=new jA(U,Gt),Ht.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),O=U.createFramebuffer(),G=U.createFramebuffer(),X=U.createFramebuffer(),yn=new MT(U),Xe=new BA,je=new QA(U,Gt,he,Xe,Ht,ae,yn),C=new xT(I),S=new vM(U),me=new rT(U,S),k=new yT(U,S,yn,me),se=new ST(U,k,S,me,yn),L=new bT(U,Ht,je),$=new lT(Xe),Q=new FA(I,C,Gt,Ht,me,$),ce=new sw(I,Xe),fe=new zA,K=new qA(Gt),Ee=new sT(I,C,he,se,p,l),ue=new JA(I,se,Ht),ge=new rw(U,yn,Ht,he),Y=new oT(U,Gt,yn),re=new vT(U,Gt,yn),yn.programs=Q.programs,I.capabilities=Ht,I.extensions=Gt,I.properties=Xe,I.renderLists=fe,I.shadowMap=ue,I.state=he,I.info=yn}y!==Mi&&(P=new AT(y,t.width,t.height,a,s,r));let oe=new vm(I,U);this.xr=oe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=Gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(T){T===void 0||T===ve||(ve=T,this.setSize(Ce,He,!1))},this.getSize=function(T){return T.set(Ce,He)},this.setSize=function(T,D,V=!0){if(oe.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=T,He=D,t.width=Math.floor(T*ve),t.height=Math.floor(D*ve),V===!0&&(t.style.width=T+"px",t.style.height=D+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,D)},this.getDrawingBufferSize=function(T){return T.set(Ce*ve,He*ve).floor()},this.setDrawingBufferSize=function(T,D,V){Ce=T,He=D,ve=V,t.width=Math.floor(T*V),t.height=Math.floor(D*V),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,D)},this.setEffects=function(T){if(y===Mi){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let D=0;D<T.length;D++)if(T[D].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Se)},this.getViewport=function(T){return T.copy(We)},this.setViewport=function(T,D,V,z){T.isVector4?We.set(T.x,T.y,T.z,T.w):We.set(T,D,V,z),he.viewport(Se.copy(We).multiplyScalar(Xi()).round())},this.getScissor=function(T){return T.copy(St)},this.setScissor=function(T,D,V,z){T.isVector4?St.set(T.x,T.y,T.z,T.w):St.set(T,D,V,z),he.scissor(we.copy(St).multiplyScalar(Xi()).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(T){he.setScissorTest(kt=T)},this.setOpaqueSort=function(T){et=T},this.setTransparentSort=function(T){ln=T},this.getClearColor=function(T){return T.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(T=!0,D=!0,V=!0){let z=0;if(T){let H=!1;if(ee!==null){let de=ee.texture.format;H=g.has(de)}if(H){let de=ee.texture.type,Ie=x.has(de),pe=Ee.getClearColor(),be=Ee.getClearAlpha(),ze=pe.r,Ye=pe.g,dt=pe.b;Ie?(v[0]=ze,v[1]=Ye,v[2]=dt,v[3]=be,U.clearBufferuiv(U.COLOR,0,v)):(E[0]=ze,E[1]=Ye,E[2]=dt,E[3]=be,U.clearBufferiv(U.COLOR,0,E))}else z|=U.COLOR_BUFFER_BIT}D&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),P!==null&&P.dispose(),Ee.dispose(),fe.dispose(),K.dispose(),je.dispose(),Xe.dispose(),C.dispose(),se.dispose(),k.dispose(),me.dispose(),ge.dispose(),Q.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Fg),oe.removeEventListener("sessionend",Bg),lo.stop()};function tt(T){T.preventDefault(),kl("WebGLRenderer: Context Lost."),F=!0}function De(){kl("WebGLRenderer: Context Restored."),F=!1;let T=yn.autoReset,D=ue.enabled,V=ue.autoUpdate,z=ue.needsUpdate,H=ue.type;qe(),yn.autoReset=T,ue.enabled=D,ue.autoUpdate=V,ue.needsUpdate=z,ue.type=H}function xe(T){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function nt(T){let D=T.target;D.removeEventListener("dispose",nt),cn(D)}function cn(T){ls(T),Xe.remove(T)}function ls(T){let D=Xe.get(T).programs;D!==void 0&&(D.forEach(function(V){Q.releaseProgram(V)}),(T.isShaderMaterial||T.isNodeMaterial)&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,D,V,z,H,de){D===null&&(D=Ni);let Ie=H.isMesh&&H.matrixWorld.determinantAffine()<0,pe=h1(T,D,V,z,H);he.setMaterial(z,Ie);let be=V.index,ze=1;if(z.wireframe===!0){if(be=k.getWireframeAttribute(V),be===void 0)return;ze=2}let Ye=V.drawRange,dt=V.attributes.position,Ne=Ye.start*ze,lt=(Ye.start+Ye.count)*ze;de!==null&&(Ne=Math.max(Ne,de.start*ze),lt=Math.min(lt,(de.start+de.count)*ze)),be!==null?(Ne=Math.max(Ne,0),lt=Math.min(lt,be.count)):dt!=null&&(Ne=Math.max(Ne,0),lt=Math.min(lt,dt.count));let Zt=lt-Ne;if(Zt<0||Zt===1/0)return;me.setup(H,z,pe,V,be);let Rt,Et=Y;if(be!==null&&(Rt=S.get(be),Et=re,Et.setIndex(Rt)),H.isMesh)z.wireframe===!0?(he.setLineWidth(z.wireframeLinewidth*Xi()),Et.setMode(U.LINES)):Et.setMode(U.TRIANGLES);else if(H.isLine){let Hn=z.linewidth;Hn===void 0&&(Hn=1),he.setLineWidth(Hn*Xi()),H.isLineSegments?Et.setMode(U.LINES):H.isLineLoop?Et.setMode(U.LINE_LOOP):Et.setMode(U.LINE_STRIP)}else H.isPoints?Et.setMode(U.POINTS):H.isSprite&&Et.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))Et.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Hn=H._multiDrawStarts,Le=H._multiDrawCounts,ni=H._multiDrawCount,Mt=be?S.get(be).bytesPerElement:1,co=Xe.get(z).currentProgram.getUniforms();for(let Vn=0;Vn<ni;Vn++)co.setValue(U,"_gl_DrawID",Vn),Et.render(Hn[Vn]/Mt,Le[Vn])}else if(H.isInstancedMesh)Et.renderInstances(Ne,Zt,H.count);else if(V.isInstancedBufferGeometry){let Hn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Le=Math.min(V.instanceCount,Hn);Et.renderInstances(Ne,Zt,Le)}else Et.render(Ne,Zt)};function Ug(T,D,V,z){B!==null&&T.isNodeMaterial&&B.setObject(z,T),$t===!0&&$.setState(T,V,!1),T.transparent===!0&&T.side===Ft&&T.forceSinglePass===!1?(T.side=li,T.needsUpdate=!0,Ml(T,D,z),T.side=Ji,T.needsUpdate=!0,Ml(T,D,z),T.side=Ft):Ml(T,D,z)}this.compile=function(T,D,V=null){V===null&&(V=T),B!==null&&B.renderStart(T,D,V),b=K.get(V),b.init(D),A.push(b),V.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),T!==V&&T.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),Vi=this.localClippingEnabled,$t=$.init(this.clippingPlanes,Vi),$t===!0&&$.setGlobalState(this.clippingPlanes,D),B!==null&&ue.render(b.state.shadowsArray,V,D);let z=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let de=H.material;if(de)if(Array.isArray(de))for(let Ie=0;Ie<de.length;Ie++){let pe=de[Ie];Ug(pe,V,D,H),z.add(pe)}else Ug(de,V,D,H),z.add(de)}),b=A.pop(),B!==null&&B.renderEnd(),z},this.compileAsync=function(T,D,V=null){let z=this.compile(T,D,V);return new Promise(H=>{function de(){if(z.forEach(function(Ie){let be=Xe.get(Ie).currentProgram;(be===void 0||be.isReady())&&z.delete(Ie)}),z.size===0){H(T);return}setTimeout(de,10)}Gt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Vd=null;function c1(T){Vd&&Vd(T)}function Fg(){lo.stop()}function Bg(){lo.start()}let lo=new q_;lo.setAnimationLoop(c1),typeof self<"u"&&lo.setContext(self),this.setAnimationLoop=function(T){Vd=T,oe.setAnimationLoop(T),T===null?lo.stop():lo.start()},oe.addEventListener("sessionstart",Fg),oe.addEventListener("sessionend",Bg),this.render=function(T,D){if(D!==void 0&&D.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(T,D);let V=oe.enabled===!0&&oe.isPresenting===!0,z=P!==null&&(ee===null||V)&&P.begin(I,ee);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(D),D=oe.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,D,ee),b=K.get(T,A.length),b.init(D),b.state.textureUnits=je.getTextureUnits(),A.push(b),zt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Un.setFromArrayCamera(D):ft.setFromProjectionMatrix(zt,$i,D.reversedDepth),Vi=this.localClippingEnabled,$t=$.init(this.clippingPlanes,Vi),R=fe.get(T,_.length),R.init(),_.push(R),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ie=I.xr.getDepthSensingMesh();Ie!==null&&Wd(Ie,D,-1/0,I.sortObjects)}Wd(T,D,0,I.sortObjects),R.finish(),B!==null&&B.updateLights(b.state.lightsArray),I.sortObjects===!0&&R.sort(et,ln),Wi=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Wi&&Ee.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),$t===!0&&$.beginShadows();let H=b.state.shadowsArray;if(ue.render(H,T,D),$t===!0&&$.endShadows(),(z&&P.hasRenderPass())===!1){let Ie=R.opaque,pe=R.transmissive;if(b.setupLights(),D.isArrayCamera){let be=D.cameras;if(pe.length>0)for(let ze=0,Ye=be.length;ze<Ye;ze++){let dt=be[ze];zg(Ie,pe,T,dt)}Wi&&Ee.render(T);for(let ze=0,Ye=be.length;ze<Ye;ze++){let dt=be[ze];kg(R,T,dt,dt.viewport)}}else pe.length>0&&zg(Ie,pe,T,D),Wi&&Ee.render(T),kg(R,T,D)}ee!==null&&W===0&&(je.updateMultisampleRenderTarget(ee),je.updateRenderTargetMipmap(ee)),z&&P.end(I),T.isScene===!0&&T.onAfterRender(I,T,D),me.resetDefaultState(),q=-1,te=null,A.pop(),A.length>0?(b=A[A.length-1],je.setTextureUnits(b.state.textureUnits),$t===!0&&$.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,B!==null&&B.renderEnd()};function Wd(T,D,V,z){if(T.visible===!1)return;if(T.layers.test(D.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(D);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Ie=D.isArrayCamera?Un:ft;if(!T.frustumCulled||T.intersectsFrustum(Ie)){z&&Fn.setFromMatrixPosition(T.matrixWorld).applyMatrix4(zt);let pe=se.update(T),be=T.material;be.visible&&R.push(T,pe,be,V,Fn.z,null,D)}}else if(T.isMesh||T.isLine||T.isPoints){let Ie=D.isArrayCamera?Un:ft;if(!T.frustumCulled||T.intersectsFrustum(Ie)){let pe=se.update(T),be=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Fn.copy(T.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Fn.copy(pe.boundingSphere.center)),Fn.applyMatrix4(T.matrixWorld).applyMatrix4(zt)),Array.isArray(be)){let ze=pe.groups;for(let Ye=0,dt=ze.length;Ye<dt;Ye++){let Ne=ze[Ye],lt=be[Ne.materialIndex];lt&&lt.visible&&R.push(T,pe,lt,V,Fn.z,Ne,D)}}else be.visible&&R.push(T,pe,be,V,Fn.z,null,D)}}}let de=T.children;for(let Ie=0,pe=de.length;Ie<pe;Ie++)Wd(de[Ie],D,V,z)}function kg(T,D,V,z){let{opaque:H,transmissive:de,transparent:Ie}=T;b.setupLightsView(V),$t===!0&&$.setGlobalState(I.clippingPlanes,V),z&&he.viewport(Se.copy(z)),H.length>0&&vu(H,D,V),de.length>0&&vu(de,D,V),Ie.length>0&&vu(Ie,D,V),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function zg(T,D,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){let Ne=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new Bn(1,1,{generateMipmaps:!0,type:Ne?bi:Mi,minFilter:Ps,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let de=b.state.transmissionRenderTarget[z.id],Ie=z.viewport||Se;de.setSize(Ie.z*I.transmissionResolutionScale,Ie.w*I.transmissionResolutionScale);let pe=I.getRenderTarget(),be=I.getActiveCubeFace(),ze=I.getActiveMipmapLevel();I.setRenderTarget(de),I.getClearColor(J),ye=I.getClearAlpha(),ye<1&&I.setClearColor(16777215,.5),I.clear(),Wi&&Ee.render(V);let Ye=I.toneMapping;I.toneMapping=Ls;let dt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),$t===!0&&$.setGlobalState(I.clippingPlanes,z),vu(T,V,z),je.updateMultisampleRenderTarget(de),je.updateRenderTargetMipmap(de),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let lt=0,Zt=D.length;lt<Zt;lt++){let Rt=D[lt],{object:Et,geometry:Hn,material:Le,group:ni}=Rt;if(Le.side===Ft&&Et.layers.test(z.layers)){let Mt=Le.side;Le.side=li,Le.needsUpdate=!0,Gg(Et,V,z,Hn,Le,ni),Le.side=Mt,Le.needsUpdate=!0,Ne=!0}}Ne===!0&&(je.updateMultisampleRenderTarget(de),je.updateRenderTargetMipmap(de))}I.setRenderTarget(pe,be,ze),I.setClearColor(J,ye),dt!==void 0&&(z.viewport=dt),I.toneMapping=Ye}function vu(T,D,V){let z=D.isScene===!0?D.overrideMaterial:null;for(let H=0,de=T.length;H<de;H++){let Ie=T[H],{object:pe,geometry:be,group:ze}=Ie,Ye=Ie.material;Ye.allowOverride===!0&&z!==null&&(Ye=z),pe.layers.test(V.layers)&&Gg(pe,D,V,be,Ye,ze)}}function Gg(T,D,V,z,H,de){B!==null&&H.isNodeMaterial&&B.setObject(T,H),T.onBeforeRender(I,D,V,z,H,de),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(I,D,V,z,T,de),H.transparent===!0&&H.side===Ft&&H.forceSinglePass===!1?(H.side=li,H.needsUpdate=!0,I.renderBufferDirect(V,D,z,H,T,de),H.side=Ji,H.needsUpdate=!0,I.renderBufferDirect(V,D,z,H,T,de),H.side=Ft):I.renderBufferDirect(V,D,z,H,T,de),T.onAfterRender(I,D,V,z,H,de)}function Hg(T){let D=0;for(let V of T)V.texture!==null&&D++;return D}function Ml(T,D,V){D.isScene!==!0&&(D=Ni);let z=Xe.get(T),H=b.state.lights,de=b.state.shadowsArray,Ie=H.state.version,pe=Q.getParameters(T,H.state,de,D,V,b.state.lightProbeGridArray),be=Q.getProgramCacheKey(pe),ze=z.programs;z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let Ye=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;z.envMap=C.get(T.envMap||z.environment,Ye),z.envMapRotation=z.environment!==null&&T.envMap===null?D.environmentRotation:T.envMapRotation,ze===void 0&&(T.addEventListener("dispose",nt),ze=new Map,z.programs=ze,z.programVariants=new Map);let dt=ze.get(be);if(dt!==void 0){if(z.currentProgram===dt&&z.lightsStateVersion===Ie)return Wg(T,pe),dt}else pe.uniforms=Q.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,V,pe),T.onBeforeCompile(pe,I),dt=Q.acquireProgram(pe,be),ze.set(be,dt),z.uniforms=pe.uniforms;let Ne=z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=$.uniform),Wg(T,pe),z.needsLights=d1(T),z.lightsStateVersion=Ie,z.needsLights&&(Ne.ambientLightColor.value=H.state.ambient,Ne.sunLights.value=H.state.sun,Ne.sunLightShadows.value=H.state.sunShadow,Ne.directionalLights.value=H.state.directional,Ne.directionalLightShadows.value=H.state.directionalShadow,Ne.spotLights.value=H.state.spot,Ne.spotLightShadows.value=H.state.spotShadow,Ne.rectAreaLights.value=H.state.rectArea,Ne.ltc_1.value=H.state.rectAreaLTC1,Ne.ltc_2.value=H.state.rectAreaLTC2,Ne.pointLights.value=H.state.point,Ne.pointLightShadows.value=H.state.pointShadow,Ne.hemisphereLights.value=H.state.hemi,Ne.sunShadowMatrix.value=H.state.sunShadowMatrix,Ne.sunShadowCascade.value=H.state.sunShadowCascade,Ne.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ne.spotLightMatrix.value=H.state.spotLightMatrix,Ne.spotLightMap.value=H.state.spotLightMap,Ne.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Hg(b.state.lightProbeGridArray),z.currentProgram=dt,z.uniformsList=null,dt}function u1(T,D,V,z,H){let de=Xe.get(T),Ie=de.currentProgram.id+","+z+","+H,pe=de.programVariants.get(Ie);return pe===void 0?(pe=Ml(T,D,V),de.programVariants.set(Ie,pe)):(de.currentProgram=pe,de.uniformsList=null,de.outputColorSpace=z,de.toneMapping=H),pe}function Vg(T){if(T.uniformsList===null){let D=T.currentProgram.getUniforms();T.uniformsList=Ha.seqWithValue(D.seq,T.uniforms)}return T.uniformsList}function Wg(T,D){let V=Xe.get(T);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function h1(T,D,V,z,H){D.isScene!==!0&&(D=Ni),je.resetTextureUnits();let de=D.fog,Ie=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,pe=ee===null?I.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:st.workingColorSpace,be=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,ze=C.get(z.envMap||Ie,be),Ye=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,dt=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ne=!!V.morphAttributes.position,lt=!!V.morphAttributes.normal,Zt=!!V.morphAttributes.color,Rt=Ls;z.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Rt=I.toneMapping);let Et=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Hn=Et!==void 0?Et.length:0,Le=Xe.get(z),ni=b.state.lights;if($t===!0&&(Vi===!0||T!==te)){let Ut=T===te&&z.id===q;$.setState(z,T,Ut)}let Mt=!1,co=!1;z.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==ni.state.version||H.isBatchedMesh&&Le.batching===!1||!H.isBatchedMesh&&Le.batching===!0||H.isBatchedMesh&&Le.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Le.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Le.instancing===!1||!H.isInstancedMesh&&Le.instancing===!0||H.isSkinnedMesh&&Le.skinning===!1||!H.isSkinnedMesh&&Le.skinning===!0||H.isInstancedMesh&&Le.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Le.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Le.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Le.instancingMorph===!1&&H.morphTexture!==null||Le.envMap!==ze||z.fog===!0&&Le.fog!==de||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==$.numPlanes||Le.numIntersection!==$.numIntersection)||Le.vertexAlphas!==Ye||Le.vertexTangents!==dt||Le.morphTargets!==Ne||Le.morphNormals!==lt||Le.morphColors!==Zt||Le.morphTargetsCount!==Hn||Le.numLightProbeGrids!==Hg(b.state.lightProbeGridArray)?Mt=!0:(Le.outputColorSpace!==pe||Le.toneMapping!==Rt)&&(co=!0):(Mt=!0,Le.__version=z.version);let Vn=Le.currentProgram;(Mt===!0||co===!0)&&(Vn=co===!0?u1(z,D,H,pe,Rt):Ml(z,D,H),B&&z.isNodeMaterial&&B.onUpdateProgram(z,Vn,Le));let Mu=!1,Ir=!1,uo=!1,yt=Vn.getUniforms(),In=Le.uniforms;if(he.useProgram(Vn.program)&&(Mu=!0,Ir=!0,uo=!0),z.id!==q&&(q=z.id,Ir=!0),Mu||te!==T){he.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),yt.setValue(U,"projectionMatrix",T.projectionMatrix),yt.setValue(U,"viewMatrix",T.matrixWorldInverse);let vn=yt.map.cameraPosition;vn!==void 0&&vn.setValue(U,as.setFromMatrixPosition(T.matrixWorld)),Ht.logarithmicDepthBuffer&&yt.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&yt.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),te!==T&&(te=T,Ir=!0,uo=!0)}if(Le.needsLights&&(ni.state.sunShadowMap.length>0&&yt.setValue(U,"sunShadowMap",ni.state.sunShadowMap,je),ni.state.directionalShadowMap.length>0&&yt.setValue(U,"directionalShadowMap",ni.state.directionalShadowMap,je),ni.state.spotShadowMap.length>0&&yt.setValue(U,"spotShadowMap",ni.state.spotShadowMap,je),ni.state.pointShadowMap.length>0&&yt.setValue(U,"pointShadowMap",ni.state.pointShadowMap,je)),H.isSkinnedMesh){yt.setOptional(U,H,"bindMatrix"),yt.setOptional(U,H,"bindMatrixInverse");let Ut=H.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),yt.setValue(U,"boneTexture",Ut.boneTexture,je))}H.isBatchedMesh&&(yt.setOptional(U,H,"batchingTexture"),yt.setValue(U,"batchingTexture",H._matricesTexture,je),yt.setOptional(U,H,"batchingIdTexture"),yt.setValue(U,"batchingIdTexture",H._indirectTexture,je),yt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&yt.setValue(U,"batchingColorTexture",H._colorsTexture,je));let cs=V.morphAttributes;if((cs.position!==void 0||cs.normal!==void 0||cs.color!==void 0)&&L.update(H,V,Vn),(Ir||Le.receiveShadow!==H.receiveShadow)&&(Le.receiveShadow=H.receiveShadow,yt.setValue(U,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(In.envMapIntensity.value=D.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=aw()),Ir){if(yt.setValue(U,"toneMappingExposure",I.toneMappingExposure),Le.needsLights&&f1(In,uo),de&&z.fog===!0&&ce.refreshFogUniforms(In,de),ce.refreshMaterialUniforms(In,z,ve,He,b.state.transmissionRenderTarget[T.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Ut=w,vn=0;for(let Ts of b.state.lightProbeGridArray)Ts.texture!==null&&(Ut.textures[vn]=Ts.texture,Ut.min[vn]=Ts.boundingBox.min,Ut.max[vn]=Ts.boundingBox.max,Ut.resolution[vn]=Ts.resolution,Ut.intensity[vn]=Ts.intensity,vn++);for(let Ts in Ut)Ut[Ts].length=vn;In.probesSH.value=Ut.textures,In.probesMin.value=Ut.min,In.probesMax.value=Ut.max,In.probesResolution.value=Ut.resolution,In.probesIntensity.value=Ut.intensity}Ha.upload(U,Vg(Le),In,je)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ha.upload(U,Vg(Le),In,je),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&yt.setValue(U,"center",H.center),yt.setValue(U,"modelViewMatrix",H.modelViewMatrix),yt.setValue(U,"normalMatrix",H.normalMatrix),yt.setValue(U,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let Ut=z.uniformsGroups;for(let vn=0,Ts=Ut.length;vn<Ts;vn++){let qg=Ut[vn];ge.update(qg,Vn),ge.bind(qg,Vn)}}return Vn}function f1(T,D){T.ambientLightColor.needsUpdate=D,T.sunLights.needsUpdate=D,T.sunLightShadows.needsUpdate=D,T.directionalLights.needsUpdate=D,T.directionalLightShadows.needsUpdate=D,T.pointLights.needsUpdate=D,T.pointLightShadows.needsUpdate=D,T.spotLights.needsUpdate=D,T.spotLightShadows.needsUpdate=D,T.rectAreaLights.needsUpdate=D,T.hemisphereLights.needsUpdate=D}function d1(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(T,D,V){let z=Xe.get(T);z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Xe.get(T.texture).__webglTexture=D,Xe.get(T.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,D){let V=Xe.get(T);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(T,D=0,V=0){ee=T,j=D,W=V;let z=null,H=!1,de=!1;if(T){let pe=Xe.get(T);if(pe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(U.FRAMEBUFFER,pe.__webglFramebuffer),Se.copy(T.viewport),we.copy(T.scissor),ht=T.scissorTest,he.viewport(Se),he.scissor(we),he.setScissorTest(ht),q=-1;return}else if(pe.__webglFramebuffer===void 0)je.setupRenderTarget(T);else if(pe.__hasExternalTextures)je.rebindTextures(T,Xe.get(T.texture).__webglTexture,Xe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ye=T.depthTexture;if(pe.__boundDepthTexture!==Ye){if(Ye!==null&&Xe.has(Ye)&&(T.width!==Ye.image.width||T.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(T)}}let be=T.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(de=!0);let ze=Xe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ze[D])?z=ze[D][V]:z=ze[D],H=!0):T.samples>0&&je.useMultisampledRTT(T)===!1?z=Xe.get(T).__webglMultisampledFramebuffer:Array.isArray(ze)?z=ze[V]:z=ze,Se.copy(T.viewport),we.copy(T.scissor),ht=T.scissorTest}else Se.copy(We).multiplyScalar(ve).round(),we.copy(St).multiplyScalar(ve).round(),ht=kt;if(V!==0&&(z=O),he.bindFramebuffer(U.FRAMEBUFFER,z)&&he.drawBuffers(T,z),he.viewport(Se),he.scissor(we),he.setScissorTest(ht),H){let pe=Xe.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,pe.__webglTexture,V)}else if(de){let pe=D;for(let be=0;be<T.textures.length;be++){let ze=Xe.get(T.textures[be]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+be,ze.__webglTexture,V,pe)}}else if(T!==null&&V!==0){let pe=Xe.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pe.__webglTexture,V)}q=-1};function Xg(T){let D=Xe.get(T);return(D.__readFormat!==T.format||D.__readType!==T.type)&&(D.__readFormat=T.format,D.__readType=T.type,D.__formatReadable=Ht.textureFormatReadable(T.format),D.__typeReadable=Ht.textureTypeReadable(T.type)),D}this.readRenderTargetPixels=function(T,D,V,z,H,de,Ie,pe=0){if(!(T&&T.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(be=be[Ie]),Array.isArray(be)&&(be=be[0]),be){let ze=he.getBoundFramebuffer(U.READ_FRAMEBUFFER);he.bindFramebuffer(U.READ_FRAMEBUFFER,be);try{let Ye=T.textures[pe],dt=Ye.format,Ne=Ye.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pe);let lt=Xg(Ye);if(lt.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=T.width-z&&V>=0&&V<=T.height-H&&U.readPixels(D,V,z,H,ae.convert(dt),ae.convert(Ne),de)}finally{he.bindFramebuffer(U.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(T,D,V,z,H,de,Ie,pe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(be=be[Ie]),Array.isArray(be)&&(be=be[0]),be)if(D>=0&&D<=T.width-z&&V>=0&&V<=T.height-H){let ze=he.getBoundFramebuffer(U.READ_FRAMEBUFFER);he.bindFramebuffer(U.READ_FRAMEBUFFER,be);let Ye=T.textures[pe],dt=Ye.format,Ne=Ye.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pe);let lt=Xg(Ye);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Zt),U.bufferData(U.PIXEL_PACK_BUFFER,de.byteLength,U.STREAM_READ),U.readPixels(D,V,z,H,ae.convert(dt),ae.convert(Ne),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(U.READ_FRAMEBUFFER,ze);let Rt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await __(U,Rt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Zt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,de),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Zt),U.deleteSync(Rt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,D=null,V=0){let z=Math.pow(2,-V),H=Math.floor(T.image.width*z),de=Math.floor(T.image.height*z),Ie=D!==null?D.x:0,pe=D!==null?D.y:0;je.setTexture2D(T,0),he.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,Ie,pe,H,de),he.unbindTexture()},this.copyTextureToTexture=function(T,D,V=null,z=null,H=0,de=0){let Ie,pe,be,ze,Ye,dt,Ne,lt,Zt,Rt=T.isCompressedTexture?T.mipmaps[de]:T.image;if(V!==null)Ie=V.max.x-V.min.x,pe=V.max.y-V.min.y,be=V.isBox3?V.max.z-V.min.z:1,ze=V.min.x,Ye=V.min.y,dt=V.isBox3?V.min.z:0;else{let yt=Math.pow(2,-H);Ie=Math.floor(T.width*yt),pe=Math.floor(T.height*yt),T.isDataArrayTexture?be=Rt.depth:T.isData3DTexture?be=Math.floor(Rt.depth*yt):be=1,ze=0,Ye=0,dt=0}z!==null?(Ne=z.x,lt=z.y,Zt=z.z):(Ne=0,lt=0,Zt=0);let Et=ae.convert(D.format),Hn=ae.convert(D.type),Le;D.isData3DTexture?(je.setTexture3D(D,0),Le=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(je.setTexture2DArray(D,0),Le=U.TEXTURE_2D_ARRAY):(je.setTexture2D(D,0),Le=U.TEXTURE_2D),he.activeTexture(U.TEXTURE0),he.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),he.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),he.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let ni=he.getParameter(U.UNPACK_ROW_LENGTH),Mt=he.getParameter(U.UNPACK_IMAGE_HEIGHT),co=he.getParameter(U.UNPACK_SKIP_PIXELS),Vn=he.getParameter(U.UNPACK_SKIP_ROWS),Mu=he.getParameter(U.UNPACK_SKIP_IMAGES);he.pixelStorei(U.UNPACK_ROW_LENGTH,Rt.width),he.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Rt.height),he.pixelStorei(U.UNPACK_SKIP_PIXELS,ze),he.pixelStorei(U.UNPACK_SKIP_ROWS,Ye),he.pixelStorei(U.UNPACK_SKIP_IMAGES,dt);let Ir=T.isDataArrayTexture||T.isData3DTexture,uo=D.isDataArrayTexture||D.isData3DTexture;if(T.isDepthTexture){let yt=Xe.get(T),In=Xe.get(D),cs=Xe.get(yt.__renderTarget),Ut=Xe.get(In.__renderTarget);he.bindFramebuffer(U.READ_FRAMEBUFFER,cs.__webglFramebuffer),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let vn=0;vn<be;vn++)Ir&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(T).__webglTexture,H,dt+vn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(D).__webglTexture,de,Zt+vn)),U.blitFramebuffer(ze,Ye,ze+Ie,Ye+pe,Ne,lt,Ne+Ie,lt+pe,U.DEPTH_BUFFER_BIT,U.NEAREST);he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||Xe.has(T)){let yt=Xe.get(T),In=Xe.get(D);he.bindFramebuffer(U.READ_FRAMEBUFFER,G),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,X);for(let cs=0;cs<be;cs++)Ir?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.__webglTexture,H,dt+cs):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yt.__webglTexture,H),uo?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,In.__webglTexture,de,Zt+cs):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,In.__webglTexture,de),H!==0?U.blitFramebuffer(ze,Ye,ze+Ie,Ye+pe,Ne,lt,Ne+Ie,lt+pe,U.COLOR_BUFFER_BIT,U.NEAREST):uo?U.copyTexSubImage3D(Le,de,Ne,lt,Zt+cs,ze,Ye,Ie,pe):U.copyTexSubImage2D(Le,de,Ne,lt,ze,Ye,Ie,pe);he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else uo?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Le,de,Ne,lt,Zt,Ie,pe,be,Et,Hn,Rt.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Le,de,Ne,lt,Zt,Rt.width,Rt.height,be,Et,Rt.data):U.texSubImage3D(Le,de,Ne,lt,Zt,Ie,pe,be,Et,Hn,Rt):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,de,Ne,lt,Ie,pe,Et,Hn,Rt.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,de,Ne,lt,Rt.width,Rt.height,Et,Rt.data):U.texSubImage2D(U.TEXTURE_2D,de,Ne,lt,Ie,pe,Et,Hn,Rt);he.pixelStorei(U.UNPACK_ROW_LENGTH,ni),he.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Mt),he.pixelStorei(U.UNPACK_SKIP_PIXELS,co),he.pixelStorei(U.UNPACK_SKIP_ROWS,Vn),he.pixelStorei(U.UNPACK_SKIP_IMAGES,Mu),de===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Le),he.unbindTexture()},this.initRenderTarget=function(T){Xe.get(T).__webglFramebuffer===void 0&&je.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?je.setTextureCube(T,0):T.isData3DTexture?je.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?je.setTexture2DArray(T,0):je.setTexture2D(T,0),he.unbindTexture()},this.resetState=function(){j=0,W=0,ee=null,he.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var lw=new Float64Array(1),CC=new Int32Array(lw.buffer);function Mm(i,e){if(e===qp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ga||e===_c){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ga)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function If(i){let e=new Map,t=new Map,n=i.clone();return iy(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function iy(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)iy(i.children[n],e.children[n],t)}var Ya=class extends Is{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Rm(t)}),this.register(function(t){return new Cm(t)}),this.register(function(t){return new Im(t)}),this.register(function(t){return new km(t)}),this.register(function(t){return new zm(t)}),this.register(function(t){return new Gm(t)}),this.register(function(t){return new Pm(t)}),this.register(function(t){return new Nm(t)}),this.register(function(t){return new Dm(t)}),this.register(function(t){return new Om(t)}),this.register(function(t){return new Em(t)}),this.register(function(t){return new Um(t)}),this.register(function(t){return new Lm(t)}),this.register(function(t){return new Bm(t)}),this.register(function(t){return new Fm(t)}),this.register(function(t){return new Am(t)}),this.register(function(t){return new Lf(t,ot.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Lf(t,ot.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Hm(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=mr.extractUrlBase(e);o=mr.resolveURL(c,this.path)}else o=mr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Oa(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ly){try{o[ot.KHR_BINARY_GLTF]=new Vm(e)}catch(f){s&&s(f);return}r=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Zm(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case ot.KHR_MATERIALS_UNLIT:o[f]=new wm;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[f]=new Wm(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[f]=new Xm;break;case ot.KHR_MESH_QUANTIZATION:o[f]=new qm;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function cw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Kt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Am=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Te(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],si);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Wr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Vr(h),c.distance=f;break;case"spot":c=new Ro(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Fs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},wm=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return sn}extendParams(e,t,n){let s=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],si),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(s)}},Em=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Rm=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(r,r)}return Promise.all(s)}},Cm=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Im=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Lm=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Pm=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],si)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ct)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Nm=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Dm=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(r[0],r[1],r[2],si),Promise.all(s)}},Om=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Um=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(r[0],r[1],r[2],si),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ct)),Promise.all(s)}},Fm=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Bm=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},km=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},zm=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Gm=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Lf=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}},Hm=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==es.TRIANGLES&&c.mode!==es.TRIANGLE_STRIP&&c.mode!==es.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,d=[];for(let p of f){let y=new Be,g=new N,x=new rt,v=new N(1,1,1),E=new qn(p.geometry,p.material,u);for(let R=0;R<u;R++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,R),l.SCALE&&v.fromBufferAttribute(l.SCALE,R),E.setMatrixAt(R,y.compose(g,x,v));let w=null;for(let R in l)if(R==="_COLOR_0"){let b=l[R];E.instanceColor=new oi(b.array,b.itemSize,b.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(w===null){let _=E.geometry;w=new nn,w.name=_.name;for(let A in _.attributes)w.setAttribute(A,_.attributes[A]);for(let A in _.morphAttributes)w.morphAttributes[A]=_.morphAttributes[A];_.index!==null&&w.setIndex(_.index),w.morphTargetsRelative=_.morphTargetsRelative;for(let A of _.groups)w.addGroup(A.start,A.count,A.materialIndex);_.boundingBox!==null&&(w.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(w.boundingSphere=_.boundingSphere.clone()),w.drawRange.start=_.drawRange.start,w.drawRange.count=_.drawRange.count,w.userData=Object.assign({},_.userData),E.geometry=w}let b=l[R];w.setAttribute(R,new oi(b.array,b.itemSize,b.normalized))}Yt.prototype.copy.call(E,p),this.parser.assignFinalMaterial(E),d.push(E)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},ly="glTF",Sc=12,sy={JSON:1313821514,BIN:5130562},Vm=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Sc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ly)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Sc,r=new DataView(e,Sc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===sy.JSON){let c=new Uint8Array(e,Sc+o,a);this.content=n.decode(c)}else if(l===sy.BIN){let c=Sc+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wm=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let f=Km[h]||h.toLowerCase();a[f]=o[h]}for(let h in e.attributes){let f=Km[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[e.attributes[h]],d=qa[u.componentType];c[f]=d.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let y=d.attributes[p],g=l[p];g!==void 0&&(y.normalized=g)}f(d)},a,c,si,u)})})}},Xm=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},qm=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},Pf=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,f=(n-t)/h,u=f*f,d=u*f,p=e*c,y=p-c,g=-2*d+3*u,x=d-u,v=1-g,E=x-u+f;for(let w=0;w!==a;w++){let R=o[y+w+a],b=o[y+w+l]*h,_=o[p+w+a],A=o[p+w]*h;r[w]=v*R+E*b+g*_+x*A}return r}},uw=new rt,Ym=class extends Pf{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return uw.fromArray(r).normalize().toArray(r),r}},es={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ry={9728:It,9729:Jt,9984:ka,9985:Lh,9986:hc,9987:Ps},oy={33071:Ki,33648:ya,10497:Ur},bm={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Km={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Kr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},hw={CUBICSPLINE:void 0,LINEAR:vo,STEP:yo},Sm={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function fw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Yn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ji})),i.DefaultMaterial}function Do(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function dw(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function pw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function mw(i){let e,t=i.extensions&&i.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tm(t.attributes):e=i.indices+":"+Tm(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Tm(i.targets[n]);return e}function Tm(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function $m(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var xw=new Be,Zm=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new cw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Hr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new rc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Oa(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Do(r,a,s),Fs(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(mr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=bm[s.type],a=qa[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new hn(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=bm[s.type],c=qa[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,g;if(d&&d!==f){let x=Math.floor(u/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,E=t.cache.get(v);E||(y=new c(a,x*d,s.count*d/h),E=new bo(y,d/h),t.cache.add(v,E)),g=new Br(E,l,u%d/h,p)}else a===null?y=new c(s.count*l):y=new c(a,u,s.count*l),g=new hn(y,l,p);if(s.sparse!==void 0){let x=bm.SCALAR,v=qa[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,R=new v(o[1],E,s.sparse.count*x),b=new c(o[2],w,s.sparse.count*l);a!==null&&(g=new hn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,A=R.length;_<A;_++){let P=R[_];if(g.setX(P,b[_*l]),l>=2&&g.setY(P,b[_*l+1]),l>=3&&g.setZ(P,b[_*l+2]),l>=4&&g.setW(P,b[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=ry[u.magFilter]||Jt,h.minFilter=ry[u.minFilter]||Ps,h.wrapS=oy[u.wrapS]||Ur,h.wrapT=oy[u.wrapT]||Ur,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==It&&h.minFilter!==Jt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(d,p){t.parse(u,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let y=d;t.isImageBitmapLoader===!0&&(y=function(g){let x=new bn(g);x.needsUpdate=!0,d(x)}),t.load(mr.resolveURL(u,r.path),y,void 0,p)})})}let f=h.then(function(u){return c===!0&&a.revokeObjectURL(l),Fs(u,o),u.userData.mimeType=o.mimeType||gw(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new La,ri.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ia,ri.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Yn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ot.KHR_MATERIALS_UNLIT]){let f=s[ot.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new Te(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],si),a.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,Ct)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ft);let h=r.alphaMode||Sm.OPAQUE;if(h===Sm.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Sm.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==sn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ue(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==sn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==sn){let f=r.emissiveFactor;a.emissive=new Te().setRGB(f[0],f[1],f[2],si)}return r.emissiveTexture!==void 0&&o!==sn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),Fs(f,r),t.associations.set(f,{materials:e}),r.extensions&&Do(s,f,r),f})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ay(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=mw(c),f=s[h];if(f)o.push(f.promise);else{let u;c.extensions&&c.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=ay(new nn,c,t),c.mode===es.TRIANGLE_STRIP?u=u.then(d=>Mm(d,_c)):c.mode===es.TRIANGLE_FAN&&(u=u.then(d=>Mm(d,Ga))),s[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?fw(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let d=0,p=h.length;d<p;d++){let y=h[d],g=o[d],x,v=c[d];if(g.mode===es.TRIANGLES||g.mode===es.TRIANGLE_STRIP||g.mode===es.TRIANGLE_FAN||g.mode===void 0){let E=r.isSkinnedMesh===!0,w=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");E&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=E&&w?new Vl(y,v):new ut(y,v),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===es.LINES)x=new Xl(y,v);else if(g.mode===es.LINE_STRIP)x=new To(y,v);else if(g.mode===es.LINE_LOOP)x=new ql(y,v);else if(g.mode===es.POINTS)x=new Yl(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&pw(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Fs(x,r),g.extensions&&Do(s,x,g),t.assignFinalMaterial(x),f.push(x)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Do(s,f[0],r),f[0];let u=new Vt;r.extensions&&Do(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Mn(Mf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new pr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let f=o[c];if(f){a.push(f);let u=new Be;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Wl(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let d=s.channels[f],p=s.samplers[d.sampler],y=d.target,g=y.node,x=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],p=f[2],y=f[3],g=f[4],x=[];for(let E=0,w=u.length;E<w;E++){let R=u[E],b=d[E],_=p[E],A=y[E],P=g[E];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let I=n._createAnimationTracks(R,b,_,A,P);if(I)for(let F=0;F<I.length;F++)x.push(I[F])}let v=new wo(r,void 0,x);return Fs(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,xw)});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,p=f[0];h.pivot=new N().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Ra:c.length>1?h=new Vt:c.length===1?h=c[0]:h=new Yt,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=o),Fs(h,r),r.extensions&&Do(n,h,r),r.matrix!==void 0){let f=new Be;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Vt;n.name&&(r.name=s.createUniqueName(n.name)),Fs(r,n),n.extensions&&Do(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,f=l.length;h<f;h++){let u=l[h];u.parent!==null?r.add(If(u)):r.add(u)}let c=h=>{let f=new Map;for(let[u,d]of s.associations)(u instanceof ri||u instanceof bn)&&f.set(u,d);return h.traverse(u=>{let d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Kr[r.path]===Kr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Kr[r.path]){case Kr.weights:h=hr;break;case Kr.rotation:h=fr;break;case Kr.translation:case Kr.scale:h=Gr;break;default:n.itemSize===1?h=hr:h=Gr;break}let f=s.interpolation!==void 0?hw[s.interpolation]:vo,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let y=new h(l[d]+"."+Kr[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=$m(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof fr?Ym:Pf;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _w(i,e,t){let n=e.attributes,s=new kn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let h=$m(qa[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,p=u.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),u.normalized){let y=$m(qa[u.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new yi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function ay(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Km[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return st.workingColorSpace!==si&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Fs(i,e),_w(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?dw(i,e.targets,t):i})}var x0={};Xd(x0,{ALL:()=>Mr,BUS_IN:()=>ts,BUS_RUN:()=>f0,DIFF:()=>Ec,FETCH:()=>Iy,FOLK:()=>at,FULL:()=>Za,HOME:()=>Ey,INTRO:()=>bw,KOL:()=>yw,LOOT:()=>my,MINI:()=>Oo,MOL:()=>yr,NIGHT:()=>gy,ODDS:()=>Nf,RANK:()=>Fi,S:()=>m,SAVED:()=>wy,SCALE:()=>vw,SNAP:()=>Df,STOPS:()=>Zr,STREET:()=>Mw,ammo:()=>Si,busZ:()=>kf,crew3:()=>s0,depthZ:()=>zn,draw:()=>Of,flytt:()=>Ja,gun:()=>Ic,guns:()=>Cc,liv:()=>Rc,mPerTick:()=>n0,onEvent:()=>a0,refill:()=>Ff,reset:()=>Uo,restore:()=>o0,seed:()=>c0,setCrew:()=>Uf,setSolid:()=>l0,setSpare:()=>r0,setWish:()=>h0,special:()=>Bf,tick:()=>g0,zDepth:()=>i0});var yw=5,vw=20,Mw=.35,Za=18,bw=2100;var ks=.8181818181818181,t0=Math.log(1+.034*.55*.35),n0=20*t0,zn=i=>20*Math.log(Math.max(.06,i+ks)/(1+ks)),i0=i=>(1+ks)*Math.exp(i/20)-ks,Sw=(i,e,t)=>(i+ks)*Math.pow(1+.034*(t||1)*.55,e)-ks,Ac=.86,$r=1.1,Tw=.4,cy=650,$a=1.16,Aw=.2,ww=.93,dy=1.04,py={walker:[.58,.32,1,2],runner:[1.12,.38,1,3],brute:[.46,.18,2,5],crawler:[.4,.12,1,2],inspector:[.66,.2,1,4],guard:[.55,.14,1,5],bride:[.62,.06,1,3],groom:[.62,.06,1,3],courier:[1.75,.3,1,5],gasser:[.54,.18,1,4],tyre:[1.55,.15,1,1]},Zr=[{name:"CENTRUM",theme:"city",song:"s1",len:58,lanes:[0,1,2,3,4],iv:[168,138],next:[18,26],mix:{runner:.1,crawler:.1,brute:.05,inspector:.06}},{name:"TUNNEL",theme:"tunnel",song:"s2",len:68,lanes:[0,1,2,3,4],iv:[148,116],next:[14,20],mix:{runner:.12,crawler:.18,brute:.07,inspector:.08,gasser:.12}},{name:"THE BRIDGE",theme:"bridge",song:"s3",len:78,lanes:[0,1,2,3,4],side:.24,iv:[156,126],next:[20,28],mix:{runner:.14,brute:.08,inspector:.1,guard:.14,courier:.1}},{name:"SUBURBIA",theme:"suburb",song:"s4",len:76,lanes:[0,1,2,3,4],iv:[142,112],next:[15,21],side:.42,mix:{runner:.14,crawler:.08,brute:.08,couple:.16,gasser:.08,courier:.08}},{name:"THE DEPOT",theme:"depot",song:"s5",len:46,lanes:[0,1,2,3,4],iv:[146,122],next:[16,22],boss:!0,mix:{runner:.16,brute:.1,inspector:.08,guard:.12,gasser:.1,courier:.07}}],my={CENTRUM:{hagle:35,flare:15,rifle:10,kaffe:20,spray:10,kniv:10},TUNNEL:{hagle:23,flare:17,rifle:15,kaffe:18,spray:15,kniv:10,mini:2},"THE BRIDGE":{hagle:22,flare:20,rifle:12,kaffe:8,spray:20,kniv:15,mini:3},SUBURBIA:{hagle:22,flare:18,rifle:12,kaffe:15,spray:12,kniv:10,stopp:8,mini:3},"THE DEPOT":{hagle:21,flare:25,rifle:10,spray:15,kniv:15,stopp:10,mini:4},"NIGHT BUS":{hagle:25,flare:18,rifle:10,kaffe:14,spray:14,kniv:10,stopp:6,mini:3}},gy={name:"NIGHT BUS",night:!0,song:"s6",len:56,lanes:[0,1,2,3,4],iv:[150,52],next:[15,20],side:0,mix:{runner:.15,crawler:.09,brute:.09,inspector:.08,guard:.08,couple:.08,courier:.08,gasser:.09}},xy=["city","tunnel","bridge","suburb","depot"],Mr=["oldman","raincoat","nurse","butcher","bouncer","cop","punk","hunter","ronin","prepper","collector","tourist"],at=["oldman","raincoat","nurse"],Fi={oldman:"COMMON",raincoat:"COMMON",nurse:"COMMON",collector:"COMMON",tourist:"COMMON",butcher:"RARE",bouncer:"RARE",cop:"RARE",punk:"RARE",hunter:"RARE",ronin:"LEGENDARY",prepper:"LEGENDARY"},Nf={COMMON:55,RARE:37,LEGENDARY:8};function Of(i,e=[]){let t=i.filter(a=>!e.includes(a)&&!(Fi[a]==="LEGENDARY"&&e.some(l=>Fi[l]==="LEGENDARY"))),n=Object.keys(Nf).filter(a=>t.some(l=>Fi[l]===a)),s=Math.random()*n.reduce((a,l)=>a+Nf[l],0),r=n[0];for(let a of n)if(r=a,(s-=Nf[a])<0)break;let o=t.filter(a=>Fi[a]===r);return o[Math.random()*o.length|0]||null}var s0=i=>{let e=[];for(let t=0;t<3;t++){let n=Of(i,e);n&&e.push(n)}return e.sort(()=>Math.random()-.5)},Uf=i=>at.splice(0,3,...i),_y=()=>null,r0=i=>{_y=i},zs=i=>m.folk[i]==="ok";function Ff(i){let e=at.findIndex(n=>i[n]==="lost");if(e<0)return null;let t=_y()||at[e];return delete i[at[e]],at[e]=t,i[t]="ok",t}var Ec=[{name:"EASY",sp:1.2,gap:.95},{name:"NORMAL",sp:1.5,gap:.87},{name:"HARD",sp:1.9,gap:.78}],m=null,o0=i=>{m=i},Me=()=>{},yy=0,a0=i=>{Me=i},vy=()=>!1,l0=i=>{vy=i},Bs=(i,e,t)=>{for(let n=e;;n+=.4){if(vy(i,Math.min(n,t)))return!0;if(n>=t)return!1}},wc=(i,e,t,n)=>m.lanes.filter(s=>s!==i&&!Bs(s,e,t)&&!(n&&n(s))).sort((s,r)=>Math.abs(s-i)-Math.abs(r-i)||Math.abs(s-2)-Math.abs(r-2))[0];function Ew(){if(!(m.over||m.done)){if(Bs(m.kol,-1.1,.55)){let i=wc(m.kol,-1.1,.55);i!==void 0&&(m.kol=i,Me("bump"),p0())}for(let i of m.z){let e=zn(i.d);if(i.d\u00F8d||e>1.2||!Bs(i.kol,e-.3,e+2.2))continue;let t=wc(i.kol,e-.3,e+2.2,n=>m.z.some(s=>s!==i&&!s.d\u00F8d&&s.kol===n&&Math.abs(s.d-i.d)<.1))??wc(i.kol,e-.3,e+2.2);t!==void 0&&Math.abs(t-i.kol)<=2&&(i.home??=i.kol,i.kol=t)}for(let i of m.z){if(i.d\u00F8d||i.home===void 0)continue;if(i.home===i.kol){i.home=void 0;continue}let e=zn(i.d),t=i.kol+Math.sign(i.home-i.kol);e>-5||!m.lanes.includes(t)||Bs(t,e-1.6,e+4.6)||m.z.some(n=>n!==i&&!n.d\u00F8d&&n.kol===t&&Math.abs(n.d-i.d)<.1)||(i.kol=t)}for(let i of m.z)if(i.type==="bride"&&!i.d\u00F8d){let e=m.z.find(t=>t.id===i.mate&&!t.d\u00F8d);e&&e.kol===i.kol&&Math.abs(e.d-i.d)<.13&&(i.d=Math.max(-.2,e.d-.13))}for(let i of m.drop){let e=zn(i.d);if(e<-4&&Bs(i.kol,e-.7,e+.7)){let t=wc(i.kol,e-.7,e+.7);t!==void 0&&(i.kol=t)}}}}var Qt=Math.random,vr=i=>i[Math.floor(Qt()*i.length)];function Uo(i,e,t=0,n=0){let s=Ec[n],r=i==="night"?gy:Zr[i],o={...r,len:r.len*s.sp**.8,iv:r.iv.map(a=>a/s.sp)};return m={lv:i,L:o,diff:n,sp:s.sp,gap:s.gap,perfRow:0,quick:[],theme:o.theme||xy[0],leg:0,kol:2,paused:!1,z:[],drop:[],elapsed:0,combo:0,bestCombo:0,kills:0,perfects:0,movedAt:-9999,moveSerial:0,usedMove:-1,hitStop:0,killTimes:[],goreUntil:0,score:0,total:t,tick:0,meter:0,nesteZ:4,nesteDrop:44,hugg:0,rifleAmmo:0,rifleCd:0,shells:0,shotCd:0,flares:0,flareCd:0,shot:null,guns:[],berserk:0,intro:4,pressure:0,interval:o.iv[0],over:!1,done:!1,acc:0,road:0,walk:1,phase:"walk",holdT:0,folk:e||Object.fromEntries(at.map(a=>[a,"ok"])),copT:7e3,copShot:null,molT:5e3,mol:null,fire:null,fetch:null,flashT:9e3,flash:null,mini:0,miniCd:0,miniZ:null,held:null,charge:0,bus:null,slow:0,pass:!1,tossT:24e3,boss:null,nextLightning:2e4+Qt()*2e4},m.lanes=o.lanes,zs("butcher")&&(m.pass=!0),m}var Rc=()=>at.filter(i=>m.folk[i]!=="lost").length,My=(i,e,t)=>{let n={id:++yy,type:i,kol:t,d:(1+ks)*Math.exp(-e*t0)-ks};m.drop.push(n),Me("drop",n)};function uy(){let i=m.L.mix,e=Math.min(1,m.elapsed/6e4)*.25,t=Qt();for(let n in i){let s=i[n]*(1+e);if(t<s)return n;t-=s}return"walker"}function Ka(i,e,t,n){let s=zn(t);home=e,i!=="tyre"&&Bs(e,s-.5,s+2.6)&&(e=wc(e,s-.5,s+2.6)??e);let[r,o,a]=py[i],l={id:++yy,type:i,kol:e,d:t,hp:a,maks:a,fart:(r+Qt()*o)*(m.L.night?1+Math.min(.7,m.leg*.06):1),sl\u00E5tt:0,d\u00F8d:!1,home:home===e?void 0:home,...n};return i==="guard"&&(l.shield=!0),i==="inspector"&&(l.swap=.4+Qt()*.18),m.z.push(l),Me("spawn",l),l}function c0(i){let e=i.map(([t,n,s])=>Ka(t,n,i0(s)));return m.nesteZ=46,e}function Rw(){let i=new Set(m.z.filter(c=>c.d<.4).map(c=>c.kol)),e=m.lanes.filter(c=>!i.has(c));if(e.length<2)return;let t=vr(e);Qt()<.38+m.pressure*.25&&e.includes(m.kol)&&(t=m.kol);let n=e.filter(c=>c!==t),s=n.filter(c=>Math.abs(c-t)>1),r=n.filter(c=>Math.abs(c-t)===1),o=uy();if(o==="couple"){let c=-.08-Qt()*.06,h=zn(c),f=p=>e.includes(p)&&!Bs(p,h-.5,h+2.6),u=[0,1,2,3].filter(p=>f(p)&&f(p+1)),d=u.includes(t)?t:u.includes(t-1)?t-1:vr(u);if(u.length){let p=Qt()<.5?1:0,y=Ka("groom",d+p,c),g=Ka("bride",d+1-p,c);g.fart=y.fart,y.mate=g.id,g.mate=y.id;return}o="walker"}s.length&&Qt()<.65&&(n=s);let a=uy();(a==="couple"||a===o&&o!=="walker")&&(a="walker");let l=(c,h,f)=>{let u=m.L.side||{suburb:.42,bridge:.24}[m.theme]||0;Qt()<u&&c!=="courier"?Ka(c,h,.1+Qt()*.16,{side:h<2?-1:h>2?1:Qt()<.5?-1:1,d0:0}):Ka(c,h,f)};l(o,t,-.04-Qt()*.06),m.phase!=="boss"&&l(a,vr(n),-.15-Qt()*.1)}function u0(i){let e=m.charge;zs("punk")&&(i*=1.5),m.charge=Math.min(18,m.charge+i),e<18&&m.charge>=18&&Me("charged")}function Ti(i,e){if(i.d\u00F8d)return;i.d\u00F8d=!0,m.killTimes=m.killTimes.filter(s=>m.elapsed-s<=5e3);let t=m.boss&&m.boss.hp<=0;t||m.killTimes.push(m.elapsed);let n=!t&&m.killTimes.length>=4;if(n&&(m.goreUntil<=m.elapsed&&Me("gorefeast"),m.goreUntil=m.elapsed+3e3),m.score+=e==="shotgun"?5:e==="rifle"||e==="mini"?3:py[i.type][3],e!=="bus"&&e!=="mini"&&i.type!=="tyre"&&u0(e==="perfect"?2:1),i.type==="tyre"&&m.boss&&(e==="bat"||e==="perfect")&&(m.back={t:420,n:e==="perfect"?3:2}),Me("kill",i,e,n),i.type!=="tyre"){if(m.kills++,m.combo++,m.bestCombo=Math.max(m.bestCombo,m.combo),m.combo>=100&&m.combo%50===0){m.berserk=m.combo===100?8e3:1e4;for(let s of m.z)!s.d\u00F8d&&s!==i&&s.type!=="tyre"&&_r(s,.34,11)}([5,10,20,30,50,75].includes(m.combo)||m.combo>=100&&m.combo%50===0)&&Me("combo",m.combo),m.quick=m.quick.filter(s=>m.elapsed-s<420),m.quick.push(m.elapsed),e!=="bus"&&m.quick.length===4&&Me("multi",4),e!=="bus"&&m.quick.length===5&&Me("multi",5),e==="bus"&&m.bus&&++m.bus.n===6&&Me("multi",6),e==="perfect"?(m.perfRow++,[3,5,8,12].includes(m.perfRow)&&Me("perfects",m.perfRow)):e==="bat"&&(m.perfRow=0)}if(i.mate){let s=m.z.find(r=>r.id===i.mate&&!r.d\u00F8d);s&&!s.mad&&(s.mad=!0,s.fart=1.45,Me("mad",s))}if(i.type==="gasser"&&e!=="knife"&&e!=="bus"){Me("boom",i);for(let s of m.z)!s.d\u00F8d&&Math.abs(s.kol-i.kol)<=1&&Math.abs(s.d-i.d)<.3&&Ti(s,"blast");m.boss&&Math.abs(m.boss.kol-i.kol)<=1&&Math.abs(m.boss.d-i.d)<.3&&xs(4,"blast")}}var _r=(i,e=Aw,t=7)=>{i.d=Math.max(-.06,i.d-e),i.sl\u00E5tt=t,Me("push",i)},hy=i=>at.indexOf(i)+1,by=i=>at.filter(e=>m.folk[e]==="ok").sort((e,t)=>Math.abs(hy(e)-i.kol)-Math.abs(hy(t)-i.kol))[0],Cw=2600,Sy=i=>m.knifeT>0&&by(i)===m.knifeF;function Ty(i){if(m.over||m.done)return;let e=by(i);if(e&&Sy(i))return Me("slip",i);let t=Qt()<(e==="bouncer"?.2:e==="ronin"?.6:0);if((m.pass||t)&&e){t||(m.pass=!1),m.knifeT=Cw,m.knifeF=e,m.hitStop=110,Me("stab",i,e,t),i.type==="boss"?xs(4,"knife"):Ti(i,"knife");return}if(m.combo=0,m.killTimes=[],m.goreUntil=0,!e)return Me("slip",i);m.folk[e]="lost",m.hitStop=90,Rc()||(m.over=!0),Me("lost",i,e)}var Si=()=>zs("hunter")?{rifle:20,hagle:3,flare:3,max:6}:{rifle:14,hagle:2,flare:2,max:4},Iw=[104,128,146];function Lw(){if(Qm&&!m.wished)return m.wished=!0,Qm;let i=Object.entries(my[m.L.name]).filter(([n])=>n!==m.lastLoot&&!(n==="rifle"&&m.rifled===m.leg+1)&&!(n==="kniv"&&m.pass)&&!(n==="stopp"&&m.charge>=18)),e=Qt()*i.reduce((n,[,s])=>n+s,0),t=i[0][0];for(let[n,s]of i)if(t=n,(e-=s)<0)break;return m.lastLoot=t,t==="rifle"&&(m.rifled=m.leg+1),t}var Pw=i=>i==="mini"?m.mini:i==="rifle"?m.rifleAmmo:i==="shotgun"?m.shells:m.flares,Cc=()=>m.guns.filter(i=>Pw(i)>0),Ic=()=>Cc()[0]||null,Jm={rifle:"rifle",hagle:"shotgun",flare:"flare",mini:"mini"},Oo={rounds:180,gap:50,per:7,spin:420},Qm=null,h0=i=>{Qm=i};function Ay(i){let e=i.type;if(Jm[e]&&(m.guns=Cc(),m.guns.includes(Jm[e])||m.guns.push(Jm[e])),e==="rifle")m.rifleAmmo=Math.min(2*Si().rifle,m.rifleAmmo+Si().rifle),m.rifleCd=0;else if(e==="mini")m.mini=Math.min(2*Oo.rounds,m.mini+Oo.rounds);else if(e==="hagle")m.shells=Math.min(Si().max,m.shells+Si().hagle);else if(e==="flare")m.flares=Math.min(2*Si().flare,m.flares+Si().flare);else if(e==="liv"){let t=at.find(n=>m.folk[n]==="lost");t&&(m.folk[t]="ok",Me("back",t))}else if(e==="kaffe")m.slow=6500;else if(e==="spray"){for(let t of m.z)t.type==="tyre"?Ti(t,"spray"):_r(t,.34,11);m.boss&&m.boss.state==="charge"&&d0(),kw()}else e==="kniv"?m.pass=!0:e==="stopp"&&u0(18);m.score+=2,Me("pickup",i)}function Bf(){return!m||m.charge<18||m.over||m.paused||m.done?!1:m.bus||m.intro>0?(m.want=!0,!0):(m.want=!1,m.charge=0,m.bus={t:0,boss:!1,n:0},Me("bus"),!0)}var ts=480,f0=950,kf=i=>1.5-34*Math.min(1,Math.max(0,(i-ts)/f0));function Nw(i){let e=m.bus;if(e){if(e.t+=i,e.t>ts){let t=i0(kf(e.t));for(let n of m.z)!n.d\u00F8d&&n.d>=t&&n.d<$a&&Ti(n,"bus");m.boss&&!e.boss&&m.boss.d>=t&&(e.boss=!0,xs(9,"bus"))}e.t>ts+f0+250&&(m.bus=null)}}function d0(){m.boss.state="stun",m.boss.t=0}function xs(i,e){let t=m.boss;if(!(!t||t.hp<=0)&&(t.hp-=i,u0(1),Me("bosshit",t,e),(e==="bat"||e==="perfect"||e==="bus"||e==="blast")&&d0(),t.hp<=0)){t.hp=0;for(let n of m.z)Ti(n,"bus");m.boss=null,m.score+=100,m.phase="dawn",m.holdT=0,m.lanes=m.lanes.filter(n=>n>1),m.kol<2&&(m.kol=2),Me("bossdead",t)}}function Dw(i){let e=m.boss;if(!e)return;e.t+=i;let t=e.hp<e.max/2,n=(r,o)=>{e.d+=(r-e.d)*(1-Math.exp(-i/o))},s=r=>{e.state=r,e.t=0,Me("boss",e,r)};if(e.state==="enter")n(.34,900),e.t>2600&&s("roar");else if(e.state==="roar")e.t>1700&&s("aim");else if(e.state==="aim")n(.32,500),e.pick||(e.pick=!0,e.kol=Qt()<.5?m.kol:vr(m.lanes),Me("aim",e.kol)),e.t>(t?480:720)&&(e.pick=!1,e.thrown=!1,s("throw"));else if(e.state==="throw")!e.thrown&&e.t>560&&(e.thrown=!0,Ka("tyre",e.kol,e.d+.05)),e.t>(t?780:1e3)&&(e.n++,e.n>=(t?4:3)?(e.n=0,e.kol=Qt()<.35?m.kol:vr(m.lanes),Me("aim",e.kol,!0),s("windup")):s("aim"));else if(e.state==="windup")e.t>(t?750:1e3)&&s("charge");else if(e.state==="charge")if(e.d+=i*(t?8e-4:66e-5),e.d>=Ac&&e.d<=$r&&e.kol===m.kol&&m.hugg<=0){let r=m.elapsed-m.movedAt<=380&&m.usedMove!==m.moveSerial;r&&(m.usedMove=m.moveSerial,m.perfects++),m.hugg=7,m.hitStop=r?120:80,Me("swing",e,r),xs(r?6:4,r?"perfect":"bat")}else e.d>=$a&&(Ty({id:-1,type:"boss",kol:e.kol,d:e.d}),m.boss&&s("retreat"));else e.state==="stun"?(n(.36,380),e.t>1500&&s("aim")):e.state==="retreat"&&(n(.32,420),e.t>1500&&s("aim"))}function Ow(){if(m.tick++,m.meter++,m.pressure=m.elapsed/(m.elapsed+(m.L.night?15e4:6e4)),m.interval=m.L.iv[0]-(m.L.iv[0]-m.L.iv[1])*m.pressure*(m.L.night?1:1.4),m.meter%6===0&&m.phase!=="dawn"&&m.score++,!(m.intro>0||m.phase==="dawn")){if(m.tick>=m.nesteDrop&&m.phase==="walk"&&m.L.len-m.road>16){let i=Rc()<3&&m.folk.nurse==="ok"&&!m.healed&&Qt()<.5?(m.healed=m.lv!=="night","liv"):Lw(),e=new Set([...m.z.filter(n=>n.d<.1),...m.drop.filter(n=>n.d<.15)].map(n=>n.kol)),t=m.lanes.filter(n=>!e.has(n));t.length&&My(i,123,vr(t)),m.nesteDrop=m.tick+Iw[m.diff]+Math.floor(Qt()*48)}if(m.tick>=m.nesteZ){Rw();let[i,e]=m.L.next,t=Math.floor(m.pressure*(m.L.night?7:5)),n=m.phase==="boss"?2.1:m.phase==="hold"?.82:1;m.nesteZ=m.tick+Math.max(9,Math.round((i-t+Math.floor(Qt()*(e-i)))*n*m.gap))}}}function Uw(i){if(m.phase!=="walk")return m.walk=0,0;let e=m.L.len-m.road;m.walk=m.L.night?1:Math.min(1,.12+e/2.2);let t=n0*i*m.walk;if(m.road+=t,e<=.02||m.road>=m.L.len)if(m.L.night){m.road=0,m.leg++,m.theme=xy[m.leg%5];let n=Ff(m.folk);zs("butcher")&&(m.pass=!0),m.score+=25,m.z=[],m.drop=[],m.nesteZ=m.tick+8,Me("leg",m.theme,n)}else m.L.boss?(m.phase="boss",m.boss={hp:32,max:32,kol:2,d:-.1,state:"enter",t:0,n:0},Me("boss",m.boss,"enter")):(m.phase="hold",m.holdT=0,Me("hold"));return t}var wy=25,Ey=100;function Fw(i){if(m.phase!=="hold"&&m.phase!=="dawn")return;m.holdT+=i;let[e,t]=m.phase==="dawn"?[4500,1100]:[3800,3800],n=at.filter(zs),s=at.filter(r=>m.folk[r]==="aboard").length;if(n.length&&m.holdT>=e+t*s){let r=n.shift();m.folk[r]="aboard";let o=m.L.boss?Ey:wy;m.score+=o,m.saved=(m.saved||0)+o,Me("board",r,o)}n.length!==m.waiting&&(m.waiting=n.length,m.lastT=m.holdT),!n.length&&m.holdT>=m.lastT+1500&&(m.done=!0,m.score+=20,Me("cleared"))}function p0(){m.drop=m.drop.filter(i=>i.d>=ww&&i.d<=dy&&i.kol===m.kol?(Ay(i),!1):m.fetch&&m.fetch.d===i||i.d<$a&&!(i.life<=0)?!0:(Me("dropgone",i),!1))}var Tc=(i,e)=>m.z.filter(t=>!t.d\u00F8d&&t.type!=="tyre"&&t.kol===m.kol&&t.d>=i&&t.d<=e).sort((t,n)=>n.d-t.d)[0],jm=i=>m.boss&&m.boss.kol===m.kol&&m.boss.d>=i&&m.boss.d<=$r&&!["enter","roar","retreat"].includes(m.boss.state)?m.boss:null,Ry=.36,Bw=240,Cy=.115,e0=[420,560];function kw(){let i=t=>m.z.filter(n=>!n.d\u00F8d&&Math.abs(n.kol-t.kol)<=1&&Math.abs(n.d-t.d)<Cy).length,e=m.z.filter(t=>!t.d\u00F8d&&t.type!=="tyre").sort((t,n)=>i(n)-i(t)||n.d-t.d)[0];m.can={can:!0,t:0,z:e||null,kol:m.kol,d:.3},Me("can",m.can,e0)}function fy(i){let e=i.z?i.z.kol:i.kol,t=i.z?i.z.d:m.boss?m.boss.d:i.d;m.hitStop=i.can?45:70,Me(i.can?"canboom":"flareboom",{kol:e,d:t});let n=i.can?Cy:Ry;for(let s of[...m.z])!s.d\u00F8d&&Math.abs(s.kol-e)<=1&&Math.abs(s.d-t)<n&&Ti(s,"blast");m.boss&&Math.abs(m.boss.kol-e)<=1&&Math.abs(m.boss.d-t)<n&&xs(i.can?2:5,"blast"),m.z=m.z.filter(s=>!s.d\u00F8d)}function m0(){if(m.paused||m.over||m.intro>0||m.hitStop>0||m.done)return;let i=Ic();if(i!==m.held&&(m.held=i,i==="mini"&&(m.miniCd=Oo.spin,m.miniZ=null,Me("spinup"))),i==="mini"){if(m.miniCd>0)return;(a=>a&&!a.d\u00F8d&&m.z.includes(a)&&a.d<$a)(m.miniZ)||(m.miniZ=m.z.filter(a=>!a.d\u00F8d&&a.d>.24).sort((a,l)=>l.d-a.d)[0]||null);let s=m.miniZ,r=!s&&m.boss&&!["enter","roar","retreat"].includes(m.boss.state)&&m.boss.hp>0?m.boss:null;if(!s&&!r)return;m.mini--,m.miniCd+=Oo.gap;let o=s||r;o.lead=(o.lead||0)+1,Me("mini",o,m.mini),r?o.lead%9===0&&xs(1,"rifle"):o.lead>=Oo.per&&(o.lead=0,s.shield?(s.shield=!1,Me("unshield",s)):--s.hp<=0?Ti(s,"mini"):Me("hurt",s),m.z=m.z.filter(a=>!a.d\u00F8d)),m.mini<=0&&Me("spindown");return}if(i==="flare"&&!m.shot&&m.flareCd<=0){let n=Tc(.3,$r),s=n?m.z.filter(o=>!o.d\u00F8d&&Math.abs(o.kol-n.kol)<=1&&Math.abs(o.d-n.d)<Ry).length:0,r=jm(.3);if(n&&(s>=2||n.d>.8||n.hp>1)||r){let o=n||r;m.flares--,m.flareCd=900,m.shot={ms:Bw,z:n||null,kol:o.kol,d:o.d},Me("flare",o);return}}if(i==="rifle"){if(m.rifleCd===0){let n=Tc(0,$r),s=!n&&jm(0);if(n||s){m.rifleAmmo--,m.rifleCd=160,Me("rifle",n||s),s?xs(1,"rifle"):n.shield&&n.d>=.72?(n.shield=!1,Me("unshield",n),_r(n)):n.shield?Me("clang",n):--n.hp<=0?Ti(n,"rifle"):(n.sl\u00E5tt=1,Me("hurt",n)),m.z=m.z.filter(r=>!r.d\u00F8d);return}}if(Tc(Ac,$r))return}else if(i==="shotgun"){let n=Tc(Ac,$r);if(m.shotCd>(n?cy-220:0)){if(n)return}else{let s=Tc(Tw,$r),r=!s&&jm(.3);if(s||r){m.shells--,m.shotCd=cy,m.hitStop=45,Me("shotgun",s||r),r?xs(3,"shotgun"):(s.shield&&(s.shield=!1,Me("unshield",s)),--s.hp<=0?Ti(s,"shotgun"):_r(s)),m.z=m.z.filter(o=>!o.d\u00F8d);return}}}if(m.hugg>0)return;let e=m.z.filter(n=>!n.d\u00F8d&&n.sl\u00E5tt<=0&&n.kol===m.kol&&n.d>=Ac&&n.d<=$r).sort((n,s)=>s.d-n.d)[0];if(!e)return;let t=m.elapsed-m.movedAt<=320&&m.usedMove!==m.moveSerial&&e.d<=.99;if(t&&(m.usedMove=m.moveSerial,m.perfects++,m.score+=2),m.hugg=7,m.hitStop=t?60:32,Me("swing",e,t),e.shield&&!t?(e.shield=!1,Me("unshield",e),_r(e)):(e.shield&&(e.shield=!1,Me("unshield",e)),e.hp-=t?2:1,e.hp<=0?Ti(e,t?"perfect":"bat"):_r(e)),m.berserk>0){m.hugg=4;for(let n of[...m.z])!n.d\u00F8d&&n.type!=="tyre"&&Math.abs(n.kol-m.kol)===1&&n.d>=Ac-.16&&n.d<=$a&&(n.shield=!1,n.hp-=2,n.hp<=0?Ti(n,"bat"):_r(n))}m.z=m.z.filter(n=>!n.d\u00F8d)}function zw(i,e){if(m.hitStop>0)return;let t=Math.min(i,250);for(;t>0&&!m.over&&m.hitStop===0;){let n=Math.min(t,8.333333333333334),s=n/m.interval,r=s*(m.slow>0?.48:1);t-=n,e(Uw(s));for(let o of m.drop)o.d=(o.d+ks)*Math.exp(t0*s*m.walk)-ks,o.life!==void 0&&(o.life-=n);p0();for(let o of m.z){if(o.daze>0){o.daze-=n;continue}if(o.sl\u00E5tt>0){o.sl\u00E5tt=Math.max(0,o.sl\u00E5tt-r);continue}if(o.d=Sw(o.d,r,o.fart),o.swap&&o.d>o.swap){o.swap=0;let a=zn(o.d),l=[o.kol-1,o.kol+1].filter(f=>m.lanes.includes(f)&&!Bs(f,a-.3,a+2.2)&&!m.z.some(u=>u!==o&&u.kol===f&&Math.abs(u.d-o.d)<.14)),c=l.filter(f=>f!==m.kol),h=vr(c.length?c:l);h!==void 0&&(o.kol=h,o.home=void 0,Me("swap",o))}}m0(),m.z=m.z.filter(o=>o.d\u00F8d?!1:o.d>=$a?o.type!=="tyre"&&Sy(o)?(_r(o,.3,11),!0):(Ty(o),!1):!0)}}function Ja(i){if(!m||m.over||m.paused||m.done)return;let e=m.lanes.indexOf(m.kol),t=m.lanes[Math.max(0,Math.min(m.lanes.length-1,e+i))];if(t!==m.kol&&Bs(t,-.5,.5))return Me("bump");t!==m.kol&&(m.kol=t,m.movedAt=m.elapsed,m.moveSerial++,Me("move",i),p0(),m0())}var Iy=760;function Gw(i){if(m.fetch){if(!zs("collector")||!m.drop.includes(m.fetch.d)){m.drop=m.drop.filter(t=>t!==m.fetch.d),Me("dropgone",m.fetch.d),m.fetch=null;return}if((m.fetch.ms+=i)>=Iy){let t=m.fetch.d;m.drop=m.drop.filter(n=>n!==t),m.fetch=null,Me("fetched",t),Ay(t)}return}if(!zs("collector")||m.phase==="dawn"||m.knifeT>0&&m.knifeF==="collector")return;let e=m.drop.find(t=>t.d>dy&&t.life===void 0);e&&(m.fetch={d:e,ms:0},Me("fetch",e))}var Df={every:15e3,wait:470,daze:1900};function Hw(i){if(m.flash){if(!m.hitStop&&(m.flash.ms+=i)>=Df.wait){m.flash=null;let e=m.z.filter(t=>!t.d\u00F8d&&t.type!=="tyre"&&t.d>.3);for(let t of e)t.daze=Df.daze;Me("flashed",e),m.boss&&m.boss.state==="charge"&&d0()}return}!zs("tourist")||m.intro>0||m.phase==="dawn"||(m.flashT-=i)>0||(m.z.some(e=>!e.d\u00F8d&&e.type!=="tyre"&&e.d>.66&&e.d<1.02&&e.kol!==m.kol)||m.boss&&m.boss.state==="charge"?(m.flashT=Df.every,m.flash={ms:0},Me("snap")):m.flashT=200)}var yr={every:8e3,wind:740,fly:520,burn:5600,reach:1.7};function Vw(i){if(m.fire){let r=m.fire;if(r.ms-=i,r.z+=Math.max(0,m.road-r.road),r.road=m.road,r.ms<=0||r.z>-.6||r.theme!==m.theme)m.fire=null,Me("fireout");else for(let o of[...m.z])if(!o.d\u00F8d&&o.type!=="tyre"&&o.kol===r.kol&&Math.abs(zn(o.d)-r.z)<yr.reach&&!(o.burnt>m.elapsed)&&(o.burnt=m.elapsed+420,o.shield&&(o.shield=!1,Me("unshield",o)),--o.hp<=0?Ti(o,"fire"):Me("hurt",o),m.over))return;m.z=m.z.filter(o=>!o.d\u00F8d)}if(m.mol){let r=m.mol;if(m.hitStop||(r.ms+=i)<yr.wind+yr.fly)return;m.mol=null;let o=r.t,a=o&&!o.d\u00F8d&&m.z.includes(o),l=a?o.kol:m.boss&&r.boss?m.boss.kol:r.kol,c=a?zn(o.d):m.boss&&r.boss?zn(m.boss.d):r.z;m.fire={kol:l,z:Math.min(c,-1.8),ms:yr.burn,road:m.road,theme:m.theme},Me("molhit",m.fire);for(let h of[...m.z])if(!h.d\u00F8d&&h.type!=="tyre"&&Math.abs(h.kol-l)<=1&&Math.abs(zn(h.d)-c)<3&&(h.shield=!1,h.burnt=m.elapsed+420,--h.hp<=0?Ti(h,"fire"):Me("hurt",h),m.over))return;m.z=m.z.filter(h=>!h.d\u00F8d),m.boss&&m.boss.kol===l&&Math.abs(zn(m.boss.d)-c)<2.2&&xs(3,"blast");return}if(!zs("prepper")||m.intro>0||m.phase==="dawn"||m.fire||m.hitStop||(m.molT-=i)>0)return;let e=m.z.filter(r=>!r.d\u00F8d&&r.type!=="tyre"&&r.d>.3&&r.d<.84),t=r=>e.filter(o=>Math.abs(o.kol-r.kol)<=1&&Math.abs(zn(o.d)-zn(r.d))<3).length*2+r.hp+3*r.d-(r.kol===m.kol?2:0),n=e.sort((r,o)=>t(o)-t(r)||o.d-r.d)[0],s=!n&&m.boss&&m.boss.state!=="enter";if(!n&&!s){m.molT=700;return}m.molT=yr.every,m.mol={ms:0,t:n,boss:!!s,kol:n?n.kol:m.boss.kol,z:zn(n?n.d:m.boss.d)},Me("molotov",m.mol)}function g0(i,e){if(m.over||m.paused||m.done)return;m.elapsed+=i;let t=Math.min(i,m.hitStop);m.hitStop=Math.max(0,m.hitStop-i);let n=i-t;for(m.acc+=Math.min(1e3,n);m.acc>=m.interval&&!m.over&&m.hitStop===0;)m.acc-=m.interval,Ow();if(zw(n,e),Ew(),m.over)return;if(m.want&&!m.bus&&m.intro===0&&Bf(),Nw(i),m.back&&(m.back.t-=n)<=0){let r=m.back.n;if(m.back=null,xs(r,"tyre"),m.over)return}if(m.hitStop===0&&Dw(Math.min(n,100)*(m.slow>0?.6:1)*m.sp**.6),m.over)return;if(Fw(n),m.z=m.z.filter(r=>!r.d\u00F8d),m.can&&!m.hitStop&&(m.can.t+=Math.min(i,100))>=e0[0]+e0[1]){let r=m.can;if(m.can=null,fy(r),m.over)return}let s=Math.min(i,100);if(m.rifleCd=Math.max(0,m.rifleCd-s),m.miniCd=Math.max(-Oo.gap,m.miniCd-s),m.miniCd<0&&m.held!=="mini"&&(m.miniCd=0),m.shotCd=Math.max(0,m.shotCd-s),m.flareCd=Math.max(0,m.flareCd-s),m.knifeT>0&&(m.knifeT-=s),m.berserk>0&&(m.berserk-=s)<=0&&(m.berserk=0,Me("calm")),m.shot&&!m.hitStop&&(m.shot.ms-=s)<=0){let r=m.shot;if(m.shot=null,fy(r),m.over)return}if(m.hugg=Math.max(0,m.hugg-s/23),m.slow>0&&(m.slow=Math.max(0,m.slow-s),m.slow||Me("slowend")),m.intro>0&&m.elapsed>=2100&&(m.intro=0,Me("go")),m.folk.raincoat==="ok"&&m.intro===0&&m.phase!=="dawn"&&(m.tossT-=s)<=0&&(m.tossT=m.phase==="boss"?24e3:52e3,!m.rifleAmmo&&!m.shells&&!m.flares&&!m.drop.some(r=>r.type==="hagle"&&r.d>.3))){let r=m.phase==="walk",o=r?-6:0,a=m.lanes.filter(l=>l!==m.kol&&Math.abs(l-m.kol)<=2&&!Bs(l,o-.7,o+.7));a.length&&(My("hagle",r?6/n0:0,vr(a)),Me("toss",m.drop[m.drop.length-1]))}if(m.copShot){if(!m.hitStop&&(m.copShot.ms-=s)<=0){let r=m.copShot.z;if(m.copShot=null,r.type===void 0?m.boss&&xs(1,"rifle"):!r.d\u00F8d&&m.z.includes(r)&&(Me("copshot",r),r.shield?(r.shield=!1,Me("unshield",r)):--r.hp<=0?(Ti(r,"cop"),m.z=m.z.filter(o=>!o.d\u00F8d)):(_r(r,.06,3),Me("hurt",r))),m.over)return}}else if(zs("cop")&&m.intro===0&&m.phase!=="dawn"&&!m.hitStop&&(m.copT-=s)<=0){let r=m.z.filter(a=>!a.d\u00F8d&&a.type!=="tyre"&&a.d>.18&&a.d<1),o=!r.length&&m.boss&&m.boss.state!=="enter"?m.boss:null;r.length||o?(m.copT=6500,m.copShot={z:o||vr(r),ms:480},Me("cop",m.copShot.z)):m.copT=700}Vw(s),!m.over&&(Gw(s),Hw(s),m.elapsed>m.nextLightning&&(m.nextLightning=m.elapsed+26e3+Qt()*24e3,Me("lightning")),m0())}var w0={};Xd(w0,{ambience:()=>A0,awake:()=>S0,cutFilm:()=>Nc,film:()=>Kf,load:()=>b0,play:()=>Z,prepare:()=>qf,readyReel:()=>Yf,scene:()=>An,setHeat:()=>$f,unlock:()=>is,wantsMusic:()=>T0});var Ny="?v=15";var Ly={s1:99.3103448275862,s2:68.57142857142857,s3:55.65217391304348,s4:55.38461538461539,s5:63.1578947368421,s6:65.08474576271186,music_menu:58.18181818181818,rain:7.5,wind:7.5},Qe,Pc,Qa,ja,zf=null,Gf=null,_0=null,Hf=-1,Lc=null,Dy={},ns={},$n={},Wf=()=>window.BASound?BASound.mode():"all",_s=(i,e,t)=>i.gain.setTargetAtTime(e,Qe.currentTime,t),Ww=i=>Ly[i]||Ly[i.slice(0,2)],Jr=i=>ns[i]&&ns[i]!=="loading",Xf=i=>Dy[i]||=fetch("assets/"+i+".mp3"+(i==="sfx"?Ny:"")).then(e=>{if(!e.ok)throw new Error(i);return e.arrayBuffer()}),v0=null;function b0(){try{v0=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,44100,44100),["sfx","music_intro","intro_amb","music_menu"].forEach(Bo)}catch{v0=null}["sfx","music_menu","music_intro","intro_amb","s1_base","s1_heat","rain"].forEach(Xf),fetch("assets/sfx.json"+Ny).then(i=>i.json()).then(i=>{zf=i})}function qf(i){[i+"_base",i+"_heat"].forEach(e=>{Xf(e),Qe&&Bo(e)})}function Bo(i){ns[i]||(ns[i]="loading",Xf(i).then(e=>new Promise((t,n)=>(Qe||v0).decodeAudioData(e.slice(0),t,n))).then(e=>{ns[i]=e,Gf&&Qe&&An(Gf.s,Gf.song,!0)}).catch(()=>{delete ns[i],delete Dy[i]}))}function is(){if(!Qe){Qe=new(window.AudioContext||window.webkitAudioContext);let i=Qe.createDynamicsCompressor();i.threshold.value=-9,i.ratio.value=5,i.release.value=.18,i.connect(Qe.destination),Pc=Qe.createGain(),Pc.connect(i),Qa=Qe.createGain(),Qa.connect(Pc),ja=Qe.createGain(),ja.gain.value=.85,ja.connect(Pc),Py(),window.BASound&&BASound.onChange(Py),["sfx","music_intro","intro_amb","music_menu","rain","s1_base","s1_heat","music_over","music_stop","wind"].forEach(Bo)}if(Qe.state!=="running"&&!document.hidden)return Qe.resume()}var S0=()=>!!Qe&&Qe.state==="running",T0=()=>Wf()==="all";function Py(){Qe&&(_s(Pc,Wf()==="off"?0:1,.04),_s(Qa,Wf()==="all"?.8:0,.06))}document.addEventListener("visibilitychange",()=>{Qe&&(document.hidden?Qe.suspend():Qe.resume())});function Vf(i,e,t,n){let s=Qe.createBufferSource(),r=Qe.createGain();return s.buffer=ns[i],s.loop=!0,s.loopStart=.15,s.loopEnd=.15+Ww(i),r.gain.value=0,s.connect(r).connect(n||Qa),s.start(t||Qe.currentTime,.15),_s(r,e,.25),$n[i]={s,g:r}}function Oy(i,e){let t=$n[i];t&&(_s(t.g,0,e),t.s.stop(Qe.currentTime+e*6),delete $n[i])}var y0=i=>{for(let e of Object.keys($n))/^s\d/.test(e)&&e.slice(0,2)!==i&&Oy(e,.25)};function An(i,e,t){if(Gf={s:i,song:e},!Qe)return;let n=i+(e||"");if(n===_0&&!t)return;let s=n!==_0;if(_0=n,s&&Lc&&i!=="quiet"&&(Lc(),Lc=null),i==="menu"?(y0(),Jr("music_menu")&&!$n.music_menu&&Vf("music_menu",.9)):Oy("music_menu",.3),i==="game"){y0(e);let o=e+"_base",a=e+"_heat";for(let l of Object.keys(ns))/^s\d_/.test(l)&&l.slice(0,2)!==e&&!$n[l]&&delete ns[l];if(Bo(o),Bo(a),Jr(o)&&Jr(a)&&!$n[o]){let l=Qe.currentTime+.06;Vf(o,.85,l),Vf(a,0,l),Hf=-1}$n[o]&&_s($n[o].g,.85,.15)}if(i==="pause")for(let o in $n)/^s\d/.test(o)&&_s($n[o].g,o.endsWith("base")?.25:0,.15);(i==="quiet"||i==="over"||i==="stop"||i==="dawn")&&y0();let r={over:"music_over",stop:"music_stop",dawn:"music_dawn"}[i];r&&(Jr(r)?Lc||(Lc=Xw(r,.9)):Bo(r))}function Xw(i,e){let t=Qe.createBufferSource(),n=Qe.createGain();return t.buffer=ns[i],n.gain.value=e,t.connect(n).connect(Qa),t.start(),()=>{try{_s(n,0,.2),t.stop(Qe.currentTime+1.4)}catch{}}}var Fo=null,M0={in:["music_intro","intro_amb"],out:["music_outro","outro_amb"]},Yf=i=>{M0[i].forEach(Xf),Qe&&M0[i].forEach(e=>Bo(e))};function Kf(i,e="in"){let[t,n]=M0[e];if(!Qe||Qe.state!=="running"||!Jr(t)||!Jr(n)||Fo&&Math.abs(Qe.currentTime-Fo.t0-i)<.3)return;Fo&&Nc(.05);let s=[t,n].map((r,o)=>{let a=Qe.createBufferSource(),l=Qe.createGain();return a.buffer=ns[r],l.gain.value=0,a.connect(l).connect(o?ja:Qa),a.start(0,Math.min(i,a.buffer.duration-.05)),_s(l,o?.62:.72,.04),{s:a,g:l}});Fo={t0:Qe.currentTime-i,src:s}}function Nc(i=.5){if(Fo){for(let{s:e,g:t}of Fo.src){_s(t,0,i/3);try{e.stop(Qe.currentTime+i*2)}catch{}}Fo=null}}function A0(i,e){if(Qe)for(let[t,n]of[["rain",i],["wind",e]])n>0&&!$n[t]&&Jr(t)?Vf(t,n,0,ja):$n[t]&&_s($n[t].g,n,.5)}function $f(i){let e=Object.keys($n).find(t=>t.endsWith("_heat"));!Qe||!e||Math.abs(i-Hf)<.02||(_s($n[e].g,i*.85,i>Hf?.5:1.1),Hf=i)}function Z(i,e={}){if(!Qe||!Jr("sfx")||!zf||!zf[i]||Wf()==="off")return;let[t,n]=zf[i],s=Qe.createBufferSource(),r=Qe.createGain();s.buffer=ns.sfx,s.playbackRate.value=e.rate||.94+Math.random()*.12,r.gain.value=e.vol??1;let o=r;if(e.pan&&Qe.createStereoPanner){let a=Qe.createStereoPanner();a.pan.value=Math.max(-1,Math.min(1,e.pan)),r.connect(a),o=a}s.connect(r),o.connect(ja),s.start(Qe.currentTime+(e.delay||0),t,n+.05)}var qw={A:"7C1211127C",B:"7F49494936",C:"3E41414122",D:"7F4141413E",E:"7F49494941",F:"7F09090901",G:"3E41415173",H:"7F0808087F",I:"00417F4100",J:"2040413F01",K:"7F08142241",L:"7F40404040",M:"7F021C027F",N:"7F0408107F",O:"3E4141413E",P:"7F09090906",Q:"3E4151215E",R:"7F09192946",S:"2649494932",T:"03017F0103",U:"3F4040403F",V:"1F2040201F",W:"3F4038403F",X:"6314081463",Y:"0304780403",Z:"6159494D43",0:"3E5149453E",1:"00427F4000",2:"7249494946",3:"2141494D33",4:"1814127F10",5:"2745454539",6:"3C4A494931",7:"4121110907",8:"3649494936",9:"464949291E","!":"00005F0000",".":"0060600000",":":"0000140000","-":"0808080808","+":"08083E0808","/":"2010080402","'":"0008070300","?":"0201590906","&":"3649562050","%":"2313086462","\xB7":"0000080000",">":"0041221408",",":"0080703000"},ko=i=>i.length*6-1;function Ai(i,e,t,n,s){e=String(e).toUpperCase();for(let r of e){let o=qw[r];if(o)for(let a=0;a<5;a++){let l=parseInt(o.substr(a*2,2),16);for(let c=0;c<8;c++)l>>c&1&&i(t+a,n+c,s)}t+=6}}function Dc(i,e,t,n,s="rgba(255,190,90,.07)"){let r=Math.min(3,window.devicePixelRatio||1),o=i.clientWidth;if(!o)return;let a=Math.max(1,Math.floor(o*r/e));(i.width!==a*e||i.height!==a*t)&&(i.width=a*e,i.height=a*t);let l=i.getContext("2d");l.clearRect(0,0,i.width,i.height);let c=Math.max(1,a*.8),h=(a-c)/2;l.fillStyle=s;for(let f=0;f<t;f++)for(let u=0;u<e;u++)l.fillRect(u*a+h,f*a+h,c,c);n((f,u,d)=>{f>=0&&f<e&&u>=0&&u<t&&(l.fillStyle=d||"#ffb52e",l.fillRect(f*a+h,u*a+h,c,c))})}var U0={};Xd(U0,{alive:()=>Jf,bump:()=>D0,burst:()=>ed,clock:()=>Kw,setup:()=>P0,start:()=>Qf,tick:()=>O0,warm:()=>jf});var pt=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i),Zf=(i,e,t)=>Math.min(t,Math.max(e,i)),Fy='Impact,"Haettenschweiler","Anton","Arial Black","Roboto Condensed",sans-serif',I0={meat:{grad:["#ff5340","#d8141f","#8c0811","#5a040a"],edge:"#170103",dark:"60,0,6",lite:"255,150,120",wet:"255,232,220",drip:"#a90c15",drops:["#b80f19","#7a0910"]},gold:{grad:["#fff6c8","#ffc62a","#f2660c","#8e1c04"],edge:"#1c0500",dark:"120,30,0",lite:"255,246,190",wet:"255,255,240",drip:"#ff7a12",drops:["#ffb42a","#ff5a10"]}},Gs=1.15,zo=2.05,Oc=I0.meat,Uc={},pn,vt,ys=null,E0=0,dn=9,el=0,jr=[],L0=[],R0=0,C0=()=>{};function P0(i,e){pn=i,C0=e}var Jf=()=>dn<zo,Kw=()=>dn;function $w(i,e,t){let n=document.createElement("canvas").getContext("2d");n.font=`900 ${e}px ${Fy}`;let s=Math.ceil(n.measureText(i).width),r=Math.ceil(e*.2),o=s+r*2,a=Math.ceil(e*1.05)+r*2,l=()=>{let b=document.createElement("canvas");return b.width=o,b.height=a,b},c=l(),h=c.getContext("2d",{willReadFrequently:!0});h.font=n.font,h.textBaseline="alphabetic",h.fillStyle="#fff",h.fillText(i,r,r+e*.9);let f=h.getImageData(0,0,o,a).data,u=(b,_)=>b>=0&&_>=0&&b<o&&_<a&&f[(_*o+b)*4+3]>120,d=[],p=[];for(let b=1;b<a-1;b+=2)for(let _=1;_<o-1;_+=2)u(_,b)&&(!u(_-2,b)||!u(_+2,b)||!u(_,b-2)||!u(_,b+2))&&(d.push([_,b]),!u(_,b+3)&&b>r+e*.5&&p.push([_,b]));for(let b=0;b<54;b++){let[_,A]=d[Math.random()*d.length|0];h.globalCompositeOperation=Math.random()<.5?"source-over":"destination-out",h.beginPath(),h.ellipse(_,A,pt(e*.008,e*.026),pt(e*.008,e*.022),pt(3),0,7),h.fill()}h.globalCompositeOperation="source-atop";let y=h.createLinearGradient(0,r,0,r+e);y.addColorStop(0,t.grad[0]),y.addColorStop(.3,t.grad[1]),y.addColorStop(.75,t.grad[2]),y.addColorStop(1,t.grad[3]),h.fillStyle=y,h.fillRect(0,0,o,a);for(let b=0;b<46;b++){h.strokeStyle=b%3?`rgba(${t.dark},${pt(.18,.5)})`:`rgba(${t.lite},${pt(.12,.4)})`,h.lineWidth=pt(e*.006,e*.022);let _=pt(o),A=pt(a),P=pt(e*.12,e*.4);h.beginPath(),h.moveTo(_,A),h.quadraticCurveTo(_+pt(-P,P)*.4,A+P*.5,_+pt(-P,P)*.5,A+P),h.stroke()}for(let b=0;b<16;b++)h.fillStyle=`rgba(${t.wet},${pt(.35,.9)})`,h.beginPath(),h.ellipse(pt(o),r+pt(e*.75),pt(e*.01,e*.04),pt(e*.006,e*.016),pt(-.6,.1),0,7),h.fill();let g=l(),x=g.getContext("2d"),v=l(),E=v.getContext("2d");E.drawImage(c,0,0),E.globalCompositeOperation="source-in",E.fillStyle=t.edge,E.fillRect(0,0,o,a);let w=e*.034;for(let b=0;b<14;b++)x.drawImage(v,Math.cos(b*.449)*w,Math.sin(b*.449)*w+w*.35);x.drawImage(c,0,0);let R=[];for(let b=0;b<4&&p.length;b++){let[_,A]=p[Math.random()*p.length|0];R.push({x:_-o/2,y:A-a/2-e*.02,w:pt(e*.022,e*.05),l:pt(e*.25,e*.95),s:pt(.05,.4)})}return{c:g,w:s,W:o,H:a,drips:R}}function By(i,e){let t=pn.clientWidth,n=Math.min(2,window.devicePixelRatio||1);(E0!==t||pn.height!==Math.round(pn.clientHeight*n))&&(Uc={},pn.width=Math.round(t*n),pn.height=Math.round(pn.clientHeight*n),E0=t,vt=pn.getContext("2d"));let s=i+e;if(Uc[s])return Uc[s];let r=Math.min(pn.width*.94,620*n),o=document.createElement("canvas").getContext("2d"),a=[];o.font=`900 100px ${Fy}`;let l=i.split("|"),c=pn.height*(l.length>1?.3:.4);return l.forEach((h,f)=>{let u=Math.min(pn.height*(f?.24:.42),r/([...h].reduce((g,x)=>g+o.measureText(x).width,0)*1.02)*100),d=[...h].map(g=>g===" "?{gap:u*.26}:$w(g,u,I0[e])),p=d.reduce((g,x)=>g+(x.gap||x.w*1.02),0),y=(pn.width-p)/2;f&&(c+=a[0].h*.52+u*.62);for(let g of d){if(g.gap){y+=g.gap;continue}g.x=y+g.w*.51,g.y=c,g.h=u,y+=g.w*1.02,a.push(g)}}),Uc[s]=a}function jf(i="GOREFEAST",e="meat"){dn<zo||!pn.clientWidth||(!Uc[i+e]||E0!==pn.clientWidth)&&By(i,e)}function N0(i,e,t,n){let s=ys[0].h;for(let r=0;r<t;r++){let o=pt(6.3),a=pt(.4,1)*n*s;jr.push({x:i,y:e,vx:Math.cos(o)*a,vy:Math.sin(o)*a-s*1.2,r:pt(s*.012,s*.05),l:pt(.5,1.1)})}jr.length>260&&jr.splice(0,jr.length-260)}function Qf(i="GOREFEAST",e="meat",t=1.15){if(pn.clientWidth){dn=zo,ys=By(i,e),Oc=I0[e],Gs=Math.max(t,ys.length*.055+.75),zo=Gs+.9,dn=0,R0=0,el=0,jr=[],L0=[];for(let n of ys)n.a=pt(-.1,.1),n.dy=pt(-.07,.07)*n.h,n.from=pt(-.9,.9),n.beat=pt(6.3);pn.style.visibility="visible"}}function D0(){if(dn>Gs)return;el=1;let i=ys[Math.random()*ys.length|0];N0(i.x,i.y,18,7)}function ed(){dn<Gs&&(dn=Gs)}function Zw(){for(let i of ys){let n=i.W/3,s=i.H/4;for(let r=0;r<3;r++)for(let o=0;o<4;o++){let a=(r-1)*n,l=(o-1.5)*s,c=pt(3,9)*i.h;L0.push({c:i.c,sx:r*n,sy:o*s,w:n,h:s,x:i.x+a,y:i.y+i.dy+l,vx:a*pt(3,9)+pt(-1,1)*c*.5,vy:l*pt(2,7)-pt(.2,1)*c*.7,a:i.a,va:pt(-14,14)})}N0(i.x,i.y,12,10)}}function O0(i){if(dn>=zo||!ys)return;let e=dn;dn+=i;let t=ys[0].h;if(vt.clearRect(0,0,pn.width,pn.height),dn>=zo){pn.style.visibility="hidden";return}el=Math.max(0,el-i*5),ys.forEach((s,r)=>{R0<=r&&dn>=r*.055+.1&&(R0=r+1,N0(s.x,s.y,16,8),C0(r))}),e<Gs&&dn>=Gs&&(Zw(),C0(-1));let n=Zf((dn-Gs)/(zo-Gs),0,1);dn<Gs&&ys.forEach((s,r)=>{let o=(dn-r*.055)/.1;if(o<=0)return;let a=1-Zf(o,0,1),l=Math.max(0,dn-r*.055-.1),c=Math.exp(-l*13)*Math.cos(l*46)*.32,h=Math.max(0,Math.sin(dn*15+r*.35))**6*.1,f=1+a*a*3.4+h+el*.14,u=(Math.exp(-l*9)+el)*t*.05;if(vt.save(),vt.globalAlpha=Zf(o*1.5,0,1),vt.translate(s.x+s.from*t*2*a+pt(-1,1)*u,s.y+s.dy+pt(-1,1)*u-a*t*.8),vt.rotate(s.a+s.from*a*1.2+Math.sin(dn*9+s.beat)*.018),vt.scale(f*(1+c),f*(1-c)),l>0)for(let d of s.drips){let p=d.l*Zf((l-d.s)*1.25,0,1)**1.4;p<=0||(vt.fillStyle=Oc.edge,Uy(d.x,d.y,d.w*1.5,p+d.w*.5),vt.fillStyle=Oc.drip,Uy(d.x,d.y,d.w,p),vt.fillStyle="rgba(255,170,150,.7)",vt.fillRect(d.x-d.w*.35,d.y+p*.35,d.w*.22,p*.45))}vt.drawImage(s.c,-s.W/2,-s.H/2),vt.restore()});for(let s of L0)s.vy+=26*t*i,s.x+=s.vx*i,s.y+=s.vy*i,s.a+=s.va*i,vt.save(),vt.globalAlpha=1-n*n,vt.translate(s.x,s.y),vt.rotate(s.a),vt.drawImage(s.c,s.sx,s.sy,s.w,s.h,-s.w/2,-s.h/2,s.w,s.h),vt.restore();for(let s=jr.length-1;s>=0;s--){let r=jr[s];if(r.l-=i,r.vy+=24*t*i,r.x+=r.vx*i,r.y+=r.vy*i,r.l<=0||r.y>pn.height+20){jr.splice(s,1);continue}let o=Math.hypot(r.vx,r.vy),a=Math.min(3.2,1+o/(t*9));vt.save(),vt.translate(r.x,r.y),vt.rotate(Math.atan2(r.vy,r.vx)),vt.fillStyle=s%3?Oc.drops[0]:Oc.drops[1],vt.beginPath(),vt.ellipse(0,0,r.r*a,r.r/Math.sqrt(a),0,0,7),vt.fill(),vt.restore()}}function Uy(i,e,t,n){vt.beginPath(),vt.moveTo(i-t,e-t),vt.quadraticCurveTo(i-t*.45,e+n*.5,i-t*.6,e+n),vt.arc(i,e+n,t*.72,Math.PI,0,!0),vt.quadraticCurveTo(i+t*.45,e+n*.5,i+t,e-t),vt.fill()}var ky={city:{lift:[-.012,0,.02],gain:[1.05,1,.95],sat:1.12,con:1.1,glow:.62},tunnel:{lift:[.006,-.004,-.008],gain:[1.04,.99,.92],sat:1.06,con:1.08,glow:.55},bridge:{lift:[-.012,.002,.016],gain:[.98,1.01,1.03],sat:1,con:1.08,glow:.45},suburb:{lift:[.006,-.006,.014],gain:[1.04,.98,1],sat:1.08,con:1.08,glow:.45},depot:{lift:[.004,-.002,.004],gain:[1.05,1,.93],sat:1.06,con:1.06,glow:.45},base:{lift:[.004,0,-.004],gain:[1.03,1,.95],sat:1.04,con:1.04,glow:.35}},Jw="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",td=(i,e)=>new jt({vertexShader:Jw,fragmentShader:"varying vec2 v; "+i,uniforms:e,depthTest:!1,depthWrite:!1});function zy(i){let e=i.getContext();if(!!!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float")))return null;let n={type:bi,depthBuffer:!1,magFilter:Jt,minFilter:Jt},s=new Bn(4,4,{type:bi,samples:4}),r=5,o=Array.from({length:r},()=>new Bn(4,4,n)),a=Array.from({length:r-1},()=>new Bn(4,4,n)),l=()=>({value:null}),c=()=>({value:new Ue}),h=td("uniform sampler2D a; uniform vec2 p; vec3 s(vec2 o){ return min(texture2D(a, v+o*p).rgb, vec3(7.)); } void main(){ vec3 c = (s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.25; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c*smoothstep(.75, 1.9, l), 1.); }",{a:l(),p:c()}),f=td("uniform sampler2D a; uniform vec2 p; void main(){ vec3 c = texture2D(a, v).rgb*4.; c += texture2D(a, v+p).rgb+texture2D(a, v-p).rgb+texture2D(a, v+vec2(p.x,-p.y)).rgb+texture2D(a, v+vec2(-p.x,p.y)).rgb; gl_FragColor = vec4(c/8., 1.); }",{a:l(),p:c()}),u=td("uniform sampler2D a, b; uniform vec2 p; void main(){ vec3 c = texture2D(a, v+vec2(p.x*2.,0.)).rgb+texture2D(a, v-vec2(p.x*2.,0.)).rgb+texture2D(a, v+vec2(0.,p.y*2.)).rgb+texture2D(a, v-vec2(0.,p.y*2.)).rgb; c += 2.*(texture2D(a, v+p).rgb+texture2D(a, v-p).rgb+texture2D(a, v+vec2(p.x,-p.y)).rgb+texture2D(a, v+vec2(-p.x,p.y)).rgb); gl_FragColor = vec4(c/12.+texture2D(b, v).rgb, 1.); }",{a:l(),b:l(),p:c()}),d=td(`uniform sampler2D a, b; uniform vec3 lift, gain; uniform float sat, con, glow, t; float h(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
    void main(){ gl_FragColor = vec4(texture2D(a, v).rgb+texture2D(b, v).rgb*glow*.22, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
    vec3 c = gl_FragColor.rgb; float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat); c = c*mix(vec3(1.), gain, smoothstep(.15,.8,l))+lift*(1.-smoothstep(0.,.55,l)); c = mix(c, c*c*(3.-2.*c), con-1.); c += (h(v*913.+fract(t)*7.)-.5)*.022*(1.-l*.6); gl_FragColor = vec4(clamp(c, 0., 1.), 1.); }`,{a:l(),b:l(),lift:{value:new N},gain:{value:new N(1,1,1)},sat:{value:1},con:{value:1},glow:{value:.5},t:{value:0}}),p=new ut(new Ln(2,2),h),y=new Fr,g=new pr(-1,1,1,-1,0,1);p.frustumCulled=!1,y.add(p);let x=(R,b)=>{p.material=R,i.setRenderTarget(b),i.render(y,g)},v=0,E=0,w=new Ue;return{place(R){let b=ky[R]||ky.city,_=d.uniforms;_.lift.value.set(...b.lift),_.gain.value.set(...b.gain),_.sat.value=b.sat,_.con.value=b.con,_.glow.value=b.glow},render(R,b,_){i.getDrawingBufferSize(w),(w.x!==v||w.y!==E)&&(v=w.x,E=w.y,s.setSize(v,E),o.forEach((I,F)=>I.setSize(Math.max(2,v>>F+1),Math.max(2,E>>F+1))),a.forEach((I,F)=>I.setSize(Math.max(2,v>>F+1),Math.max(2,E>>F+1)))),i.setRenderTarget(s),i.render(R,b);let A=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1,h.uniforms.a.value=s.texture,h.uniforms.p.value.set(1/v,1/E),x(h,o[0]);for(let I=1;I<r;I++)f.uniforms.a.value=o[I-1].texture,f.uniforms.p.value.set(1/o[I-1].width,1/o[I-1].height),x(f,o[I]);let P=o[r-1];for(let I=r-2;I>=0;I--)u.uniforms.a.value=P.texture,u.uniforms.b.value=o[I].texture,u.uniforms.p.value.set(.5/P.width,.5/P.height),x(u,a[I]),P=a[I];d.uniforms.a.value=s.texture,d.uniforms.b.value=P.texture,d.uniforms.t.value=_,x(d,null),i.shadowMap.autoUpdate=A}}}var Zn={wet:{value:0},rain:{value:1},scroll:{value:0},time:{value:0},lp:{value:Array.from({length:10},()=>new gt(0,-99,0,1))},lc:{value:Array.from({length:10},()=>new Te(0,0,0))}},jw="float rh(vec2 p){ p = fract(p*vec2(233.34, 851.73)); p += dot(p, p+23.45); return fract(p.x*p.y); } float rn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(rh(i), rh(i+vec2(1,0)), f.x), mix(rh(i+vec2(0,1)), rh(i+vec2(1,1)), f.x), f.y); }";function F0(i,e=1){i.onBeforeCompile=t=>{Object.assign(t.uniforms,{rWet:Zn.wet,rRain:Zn.rain,rScroll:Zn.scroll,rTime:Zn.time,rLP:Zn.lp,rLC:Zn.lc}),t.vertexShader=`varying vec3 rW;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vec4 rw_ = vec4(transformed, 1.);
 #ifdef USE_INSTANCING
 rw_ = instanceMatrix*rw_;
 #endif
 rW = (modelMatrix*rw_).xyz;`),t.fragmentShader=`varying vec3 rW; uniform float rWet, rRain, rScroll, rTime; uniform vec4 rLP[10]; uniform vec3 rLC[10]; float rP, rF;
`+jw+`
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        vec2 rq = vec2(rW.x, rW.z-rScroll); float rb = rn(rq*.30+3.)*.52+rn(rq*.85)*.30+rn(rq*2.6)*.18;
        diffuseColor.rgb *= .74+.52*rn(rq*.09+9.)+.16*(rn(rq*3.7)-.5);                       // no two stretches of road alike
        rF = rWet*${e.toFixed(2)}; rP = smoothstep(.55, .70, rb)*rF; diffuseColor.rgb *= mix(1.-.34*rF, .38, rP);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor*(1.-.16*rF), .06, rP);`).replace("#include <normal_fragment_maps>",`vec3 rm = texture2D(normalMap, vNormalMapUv).xyz*2.-1.; rm.xy *= normalScale*(1.-.60*rF)*(1.-.97*rP);
        { vec2 g = rq*2.6, c = floor(g); float rt = rTime*1.1+rh(c)*7.; vec2 o = g-c-.5-(vec2(rh(c+floor(rt)), rh(c.yx+floor(rt)+4.))-.5)*.5; float d = length(o), f = fract(rt), w = sin((d-f*.5)*42.)*smoothstep(.07, 0., abs(d-f*.5))*(1.-f); rm.xy += rRain*rP*w*.06*o/max(d, .01); }   // rain rings
        vec3 rNw = normalize(vec3(rm.x, max(rm.z, .2), -rm.y)); normal = normalize((viewMatrix*vec4(rNw, 0.)).xyz);`).replace("#include <opaque_fragment>",`if (rF > .01){ vec3 rV = normalize(rW-cameraPosition), rR = reflect(rV, normalize(mix(rNw, vec3(0.,1.,0.), .55))); rR.y = abs(rR.y); float rfr = .085+.90*pow(1.-clamp(-dot(rV, vec3(0.,1.,0.)), 0., 1.), 3.); vec3 rs = vec3(0.); float rr = mix(1.0, .30, rP);
          for (int i=0;i<10;i++){ vec3 d = rLP[i].xyz-rW; float t = dot(d, rR); if (t < 0.) continue; vec3 e = d-rR*t; float w = rLP[i].w*.5+t*.10*rr; float a = exp(-(e.x*e.x+e.z*e.z*.35)/(w*w)-e.y*e.y/(w*w*(3.+9.*rr))); rs += rLC[i]*a*(.45+.55*rP); }
          outgoingLight += rs*rfr*rF*mix(.55, 3.0, rP)+rP*vec3(.006,.008,.012)*(1.+5.*rfr); }
        #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"road"+e,i.needsUpdate=!0}function Gy(i){let e=i.filter(t=>t.z()<5&&t.z()>-34).sort((t,n)=>n.z()-t.z()).slice(0,10);for(let t=0;t<10;t++){let n=e[t];if(!n){Zn.lp.value[t].set(0,-99,0,1),Zn.lc.value[t].setRGB(0,0,0);continue}Zn.lp.value[t].set(n.x,n.y,n.z(),n.r),Zn.lc.value[t].copy(n.c).multiplyScalar(n.k())}}function Hy(i,e,t,n=110){let s=e.clone(),r=new oi(new Float32Array(n),1);s.setAttribute("k",r);let o=new jt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,uniforms:{map:{value:t}},vertexShader:"attribute float k; varying vec2 v; varying float q; void main(){ v = uv; q = k; gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position, 1.); }",fragmentShader:"varying vec2 v; varying float q; void main(){ float d = length(v-.5)*2.; gl_FragColor = vec4(0., 0., .004, q*pow(max(0., 1.-d), 1.5)); }"}),a=new qn(s,o,n);a.frustumCulled=!1,a.renderOrder=1,a.count=0,i.add(a);let l=new Be,c=0;return{start(){c=0},add(h,f,u,d,p,y){c>=n||(l.makeScale(d,1,p).setPosition(h,f+.012,u),a.setMatrixAt(c,l),r.array[c++]=y)},end(){a.count=c,a.instanceMatrix.needsUpdate=r.needsUpdate=!0}}}var Qw=["thighL","thighR","uarmL","uarmR","neck","head","farmL","farmR","handL","handR","shinL","shinR","footL","footR"],eE=[.12,.12,.11,.11,.1,.11,.055,.055,.045,.045,.075,.075,.06,.06],nd=[.5,.5,.6,.6,.7,.9,1.3,1.3,1.6,1.6,1,1,1.3,1.3],tE=[[0,1],[2,3],[0,2],[1,3],[0,3],[1,2],[4,2],[4,3],[4,0],[4,1]],nE=[[2,6],[6,8],[3,7],[7,9],[0,10],[10,12],[1,11],[11,13],[4,5]],Gn=N,Bc=new Gn,z0=new Gn,B0=new Gn,iE=new Gn,G0=new rt,sE=new rt,rE=new Be,Gc=(i,e,t)=>(Bc.copy(i).normalize(),B0.crossVectors(Bc,e).normalize(),z0.crossVectors(B0,Bc),t.setFromRotationMatrix(rE.makeBasis(Bc,z0,B0)));function Xy(i,e){let t=i.o,n=i.b;t.updateMatrixWorld(!0);let s=t.position,r=t.scale.y,o=Qw.map(d=>new Gn().setFromMatrixPosition(n[d].matrixWorld).sub(s)),a=new Gn(0,.17*r,0).applyQuaternion(n.head.getWorldQuaternion(G0));o[5].add(a);let l={P:o,S:r,t:0,still:0,acc:0,off:0,C:[],W0:{},d0:{},f:new Gn(Math.sin(t.rotation.y),0,Math.cos(t.rotation.y))},c=(d,p,y,g)=>l.C.push([d,p,o[d].distanceTo(o[p])*(g||1),y,!!g]);for(let[d,p]of tE)c(d,p,.95);for(let[d,p]of nE)c(d,p,1);c(5,2,.35,.86),c(5,3,.35,.86),c(0,12,.4,.42),c(1,13,.4,.42),c(2,8,.3,.35),c(3,9,.3,.35),c(10,11,.3,.5),l.bones=["hips","spine","chest","neck","head","uarmL","farmL","handL","uarmR","farmR","handR","thighL","shinL","footL","thighR","shinR","footR"].filter(d=>n[d]);for(let d of l.bones)l.W0[d]=n[d].getWorldQuaternion(new rt);l.root=n.hips.parent,l.rq=l.root.getWorldQuaternion(new rt).invert(),l.inv=new Be;let h=o[0].clone().add(o[1]).multiplyScalar(.5),f=o[2].clone().add(o[3]).multiplyScalar(.5);l.h0=new Gn().setFromMatrixPosition(n.hips.matrixWorld).sub(s).sub(h),l.H0=Gc(new Gn().subVectors(o[0],o[1]),new Gn().subVectors(f,h),new rt).invert(),l.K0=Gc(new Gn().subVectors(o[2],o[3]),new Gn().subVectors(f,h),new rt).invert(),l.fl=l.f.clone().applyQuaternion(G0.copy(l.H0));let u=(d,p,y)=>{l.d0[d]=new Gn().subVectors(o[y],o[p]).normalize()};return u("uarmL",2,6),u("farmL",6,8),u("uarmR",3,7),u("farmR",7,9),u("thighL",0,10),u("shinL",10,12),u("thighR",1,11),u("shinR",11,13),u("neck",4,5),l.O=o.map((d,p)=>d.clone().addScaledVector(e(p,d),-1/90)),i.rag=l,l}var zc=1/90;function oE(i,e,t,n,s){let{P:r,O:o,C:a,S:l}=i;for(let h=0;h<14;h++){let f=r[h],u=o[h],d=.996,p=f.x+(f.x-u.x)*d,y=f.y+(f.y-u.y)*d-s*zc*zc,g=f.z+(f.z-u.z)*d;u.copy(f),f.set(p,y,g)}let c=iE.copy(i.fl).applyQuaternion(Gc(Bc.clone().subVectors(r[0],r[1]),z0.clone().addVectors(r[2],r[3]).sub(r[0]).sub(r[1]),G0));for(let h=0;h<7;h++){for(let[f,u,d,p,y]of a){let g=r[f],x=r[u],v=x.x-g.x,E=x.y-g.y,w=x.z-g.z,R=Math.sqrt(v*v+E*E+w*w)||1e-5;if(y&&R>d)continue;let b=nd[f]+nd[u],_=(R-d)/R*p/b,A=_*nd[f],P=_*nd[u];g.x+=v*A,g.y+=E*A,g.z+=w*A,x.x-=v*P,x.y-=E*P,x.z-=w*P}for(let[f,u,d,p]of[[0,10,12,1],[1,11,13,1],[2,6,8,-1],[3,7,9,-1]]){let y=r[u],g=((y.x-(r[f].x+r[d].x)*.5)*c.x+(y.y-(r[f].y+r[d].y)*.5)*c.y+(y.z-(r[f].z+r[d].z)*.5)*c.z)*p;if(g<0){let x=-g*p*.35;y.x+=c.x*x,y.y+=c.y*x,y.z+=c.z*x}}for(let f=0;f<14;f++){let u=r[f],d=e(u.x+t)-n+eE[f]*l;if(u.y<d){u.y=d;let p=o[f];p.x+=(u.x-p.x)*.34,p.z+=(u.z-p.z)*.34,p.y>d&&(p.y=Math.min(p.y,d+(p.y-d)*.25))}}}}function qy(i,e,t,n=13){let s=i.rag;if(s.off)return 0;s.t+=e,s.acc=Math.min(s.acc+e,.07);let r=0,o=s.P[4].y-s.O[4].y;for(;s.acc>=zc;)s.acc-=zc,oE(s,t,i.o.position.x,i.o.position.y,n);let a=s.P[4].y-s.O[4].y;o<-.018&&a>o*.4&&(r=-o/zc);let l=0;for(let c=0;c<14;c++)l=Math.max(l,s.P[c].distanceToSquared(s.O[c]));return s.still=l<4e-6?s.still+e:0,(s.still>.35||s.t>4.5)&&(s.off=1),aE(i),r}var kc={},vs=i=>kc[i]||=new rt,Fc=new rt,tl=new rt,Vy=new rt,Ms={uL:new rt,uR:new rt,tL:new rt,tR:new rt,l:new rt},k0=new Gn,Wy=new Gn,Go=new Gn,id=new Gn;function aE(i){let e=i.rag,t=i.b,n=e.P;k0.addVectors(n[0],n[1]).multiplyScalar(.5),Wy.addVectors(n[2],n[3]).multiplyScalar(.5),Go.subVectors(Wy,k0),Gc(id.subVectors(n[0],n[1]),Go,Fc).multiply(e.H0),Gc(id.subVectors(n[2],n[3]),Go,tl).multiply(e.K0),Vy.slerpQuaternions(Fc,tl,.5),vs("hips").multiplyQuaternions(Fc,e.W0.hips),vs("spine").multiplyQuaternions(Vy,e.W0.spine),vs("chest").multiplyQuaternions(tl,e.W0.chest);let s=(r,o,a,l,c)=>{id.copy(e.d0[r]).applyQuaternion(o),Go.subVectors(n[l],n[a]).normalize(),c.setFromUnitVectors(id,Go).multiply(o)};s("neck",tl,4,5,Ms.l),vs("neck").multiplyQuaternions(sE.slerpQuaternions(tl,Ms.l,.5),e.W0.neck),vs("head").multiplyQuaternions(Ms.l,e.W0.head);for(let r of["L","R"]){let o=r==="L"?0:1,a=Ms["u"+r],l=Ms["t"+r];s("uarm"+r,tl,2+o,6+o,a),vs("uarm"+r).multiplyQuaternions(a,e.W0["uarm"+r]),s("farm"+r,a,6+o,8+o,Ms.l),vs("farm"+r).multiplyQuaternions(Ms.l,e.W0["farm"+r]),vs("hand"+r).multiplyQuaternions(Ms.l,e.W0["hand"+r]),s("thigh"+r,Fc,o,10+o,l),vs("thigh"+r).multiplyQuaternions(l,e.W0["thigh"+r]),s("shin"+r,l,10+o,12+o,Ms.l),vs("shin"+r).multiplyQuaternions(Ms.l,e.W0["shin"+r]),vs("foot"+r).multiplyQuaternions(Ms.l,e.W0["foot"+r])}for(let r of e.bones){let o=t[r],a=o.parent;r==="hips"?o.quaternion.multiplyQuaternions(e.rq,kc.hips):o.quaternion.copy(kc[a.name]||kc.chest).invert().multiply(kc[r])}i.o.updateMatrixWorld(),Go.copy(e.h0).applyQuaternion(Fc).add(k0).add(i.o.position),t.hips.position.copy(e.root.worldToLocal(Go))}var M=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i),Bi=30,lE=new N(0,1,0),Yy=new Be,Ky=new rt,cE=new N,uE=new N;function Hs(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new zr(s);return n&&(r.colorSpace=Ct),r}var wi=Hs(128,128,(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"#fff"),t.addColorStop(.35,"rgba(255,255,255,.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}),rd=Hs(64,256,(i,e,t)=>{let n=i.createImageData(e,t);for(let s=0;s<t;s++)for(let r=0;r<e;r++){let o=Math.abs(r/e-.5)*2,a=s/t,l=Math.pow(1-o,1.7)*Math.sin(Math.PI*Math.pow(a,.6))*(.65+.35*Math.sin(s*.55+Math.sin(s*.13)*3));n.data.set([255,255,255,Math.min(1,Math.max(0,l))*255],(s*e+r)*4)}i.putImageData(n,0,0)}),jy=.42,il=(i,e,t=1)=>new sn({map:i,color:new Te(e).multiplyScalar(jy),transparent:!0,opacity:t,blending:ji,depthWrite:!1}),Ws=(i,e,t=1)=>new Ui({map:i,color:new Te(e).multiplyScalar(jy),transparent:!0,opacity:t,blending:ji,depthWrite:!1}),Vs=new Ln(1,1);Vs.rotateX(-Math.PI/2);var $y=(i,e)=>new jt({transparent:!0,depthWrite:!1,side:Ft,blending:ji,uniforms:{c:{value:new Te(i)},k:{value:e}},vertexShader:"varying float h; varying vec3 n; varying vec3 e; void main(){ h = uv.y; vec4 p = modelViewMatrix*vec4(position,1.); n = normalMatrix*normal; e = -p.xyz; gl_Position = projectionMatrix*p; }",fragmentShader:"uniform vec3 c; uniform float k; varying float h; varying vec3 n; varying vec3 e; void main(){ float f = pow(abs(dot(normalize(n),normalize(e))),2.2); float d = smoothstep(55.,14.,length(e)); gl_FragColor = vec4(c,k*f*h*h*d); }"}),Hc=(i,e,t,n,s,r,o)=>{for(let a=0;a<t;a++){let l=M(e),c=M(n,s),h=M(50,170),f=i.createRadialGradient(l,c,0,l,c,h);f.addColorStop(0,M()<.5?r:o),f.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=f,i.setTransform(1,0,0,.38,0,c*.62),i.fillRect(0,-200,e,1600)}i.setTransform(1,0,0,1,0,0)},nl=(i,e,t,n)=>{let s=i.createLinearGradient(0,0,0,t);n.forEach(([r,o])=>s.addColorStop(r,o)),i.fillStyle=s,i.fillRect(0,0,e,t)},Zy=(i,e,t,n,s,r=1)=>{let o=i.createRadialGradient(n,s,0,n,s,240);o.addColorStop(0,`rgba(214,226,240,${.95*r})`),o.addColorStop(.12,`rgba(200,216,236,${.85*r})`),o.addColorStop(.135,`rgba(150,176,210,${.28*r})`),o.addColorStop(1,"rgba(90,120,160,0)"),i.fillStyle=o,i.fillRect(0,0,e,t)},Vc=(i,e,t,n,s,r,o)=>{i.fillStyle=r,i.fillRect(t,s,n,e-s);for(let a=s+14;a<e;a+=17)for(let l=t+7;l<t+n-9;l+=13)Math.random()<o&&(i.fillStyle=Math.random()<.8?`rgba(255,${180+M(40)|0},110,${M(.25,.8)})`:"rgba(150,200,255,.5)",i.fillRect(l,a,6,8))},hE={city:(i,e,t)=>{nl(i,e,t,[[0,"#070a14"],[.55,"#141c2b"],[.86,"#2b3546"],[1,"#3a3b45"]]),Zy(i,e,t,715,250),Hc(i,e,150,60,620,"rgba(12,16,27,.22)","rgba(66,82,108,.09)");for(let n=0;n<20;n++)Vc(i,t,n*54-20,M(40,72),M(600,760),"#141b28",.07);for(let n=0;n<16;n++)Vc(i,t,n*68-20,M(48,80),M(690,820),"#0f1520",.11);Vc(i,t,405,214,452,"#111724",.3),i.fillStyle="#0d121d",i.fillRect(440,424,144,30),i.fillRect(508,330,6,96),i.fillStyle="#ff4a3a",i.beginPath(),i.arc(511,330,5,0,7),i.fill()},tunnel:(i,e,t)=>{nl(i,e,t,[[0,"#050505"],[1,"#0a0807"]])},bridge:(i,e,t)=>{nl(i,e,t,[[0,"#060b16"],[.5,"#13233a"],[.74,"#2c4a66"],[.8,"#54707f"],[.805,"#0d1a26"],[1,"#132433"]]),Zy(i,e,t,330,330,.9),Hc(i,e,190,40,700,"rgba(10,18,32,.26)","rgba(96,124,150,.10)");for(let n=0;n<30;n++)Vc(i,824,n*36-20,M(18,40),M(760,806),"#0c1622",.1);for(let n=0;n<240;n++)i.fillStyle=`rgba(150,190,215,${M(.03,.16)})`,i.fillRect(M(e),M(828,t),M(10,70),1.5)},suburb:(i,e,t)=>{nl(i,e,t,[[0,"#0b1430"],[.45,"#27325c"],[.72,"#59527e"],[.88,"#9a6a7c"],[1,"#c78f78"]]);for(let n=0;n<130;n++)i.fillStyle=`rgba(255,255,255,${M(.1,.7)})`,i.fillRect(M(e),M(480),2,2);Hc(i,e,80,240,760,"rgba(26,28,58,.26)","rgba(190,130,150,.10)");for(let n=0;n<3;n++){i.fillStyle=["#2c2c4a","#20223c","#15182c"][n],i.beginPath(),i.moveTo(0,t);for(let s=0;s<=e;s+=8)i.lineTo(s,780+n*48-34*Math.sin(s/140+n*2)-15*Math.sin(s/47+n)-(n?M(9):0));i.lineTo(e,t),i.fill()}},base:(i,e,t)=>{nl(i,e,t,[[0,"#3a5684"],[.36,"#7f8fae"],[.6,"#e0a98a"],[.74,"#ffcf86"],[.82,"#fff0c4"],[.9,"#ffdc9a"],[1,"#d99a68"]]);let n=i.createRadialGradient(560,830,0,560,830,420);n.addColorStop(0,"rgba(255,255,236,1)"),n.addColorStop(.1,"rgba(255,248,206,1)"),n.addColorStop(.13,"rgba(255,228,160,.65)"),n.addColorStop(1,"rgba(255,190,110,0)"),i.fillStyle=n,i.fillRect(0,0,e,t),Hc(i,e,60,300,720,"rgba(190,110,100,.13)","rgba(255,226,180,.16)");for(let s=0;s<3;s++){i.fillStyle=["#a98a86","#7d6c74","#4d4a55"][s],i.beginPath(),i.moveTo(0,t);for(let r=0;r<=e;r+=6)i.lineTo(r,856+s*30-40*Math.sin(r/170+s*2.3)-16*Math.sin(r/52+s)-(s>1?M(12):0));i.lineTo(e,t),i.fill()}},depot:(i,e,t)=>{nl(i,e,t,[[0,"#24355e"],[.4,"#6a5a86"],[.62,"#d17a5c"],[.76,"#ffb95e"],[.82,"#ffe6a6"],[.9,"#ffc873"],[1,"#c8794c"]]);let n=i.createRadialGradient(512,800,0,512,800,300);n.addColorStop(0,"rgba(255,252,226,1)"),n.addColorStop(.16,"rgba(255,240,180,1)"),n.addColorStop(.2,"rgba(255,214,130,.6)"),n.addColorStop(1,"rgba(255,170,90,0)"),i.fillStyle=n,i.fillRect(0,0,e,t),Hc(i,e,46,360,740,"rgba(150,70,80,.2)","rgba(255,210,150,.16)");for(let s=0;s<30;s++)Vc(i,t,s*36-20,M(20,44),M(850,930),"#3c2a3c",0)}},H0={city:{fog:"#141d2a",near:12,far:58,hemi:["#8fb0d8","#2a2420",1.15],moon:["#a9c6f2",2.3,[-6,12,8]],back:["#ffb070",1,[3,5,-12]],env:.62,exp:1.42,rain:1,wind:0,wet:1,lamp:["#ffb866",12],torch:0},tunnel:{fog:"#0b0908",near:6,far:46,hemi:["#8a7360","#241a14",1],moon:["#ffc79a",.75,[-2,14,7]],back:["#ff5a30",.9,[0,4,-14]],env:.34,exp:1.5,rain:0,wind:.12,wet:.5,lamp:["#ff8a48",30],torch:90},bridge:{fog:"#22384c",near:13,far:66,hemi:["#9cc0de","#26323c",1.35],moon:["#c2dcf6",2.6,[-8,11,4]],back:["#7fa8c8",.9,[4,5,-12]],env:.7,exp:1.38,rain:1.5,wind:1,wet:1,lamp:["#ffd9a0",14],torch:14},suburb:{fog:"#4d4866",near:15,far:72,hemi:["#b0aee0","#3a3026",1.5],moon:["#d9c2ea",1.9,[7,10,6]],back:["#ff9a78",1.7,[-4,4,-14]],env:.75,exp:1.3,rain:0,wind:.25,wet:.12,lamp:["#ffc07a",15],torch:8,leaves:1},base:{fog:"#cfa98c",near:26,far:120,hemi:["#ffe3c4","#4a4438",1.5],moon:["#ffdcae",2.6,[7,9,-10]],back:["#ffc27a",2.2,[2,5,-16]],env:.8,exp:1.16,rain:0,wind:.12,wet:0,lamp:["#ffe6b8",0],torch:0},depot:{fog:"#4a3a3c",near:16,far:84,hemi:["#b9a8a8","#33302e",1.35],moon:["#e6d8d4",1.7,[-5,13,7]],back:["#ffa458",3.4,[1,5,-16]],env:.7,exp:1.28,rain:0,wind:0,wet:0,lamp:["#fff0d0",22],torch:0}},Jy={h_hotel:["GRAV|HOTEL","THE GRIEF","HOTEL|PLAGA"],h_bar:["DEADDYS|SOFTBAR","LAST|BRAIN","HJERNEKOK","BL\xC5MERKE"],h_cafe:["D\xD8DT|BR\xD8D","KAFFE-|BEINERIET","TERROR-|CAFEEN"],h_apotek:["VIRUS-|APOTEK","APOTEK 0","SMERTE-|APOTEK"],h_kino:["KLINGEN-|BLOD","GRIMLE|KINO","KOLLAPSEUM"],h_flats:["LIKFUGLEN","LUMPA"]},fE={h_hotel:'900 $px "Arial Narrow","Roboto Condensed",Arial,sans-serif',h_bar:'italic 900 $px "Trebuchet MS","Segoe UI",Arial,sans-serif',h_cafe:'italic 700 $px Georgia,"Times New Roman",serif',h_apotek:"700 $px Arial,Helvetica,sans-serif",h_kino:'900 $px Impact,"Arial Black",sans-serif',h_flats:'italic 700 $px "Segoe Script","Snell Roundhand",Georgia,serif'};function dE(i,e,t){return Hs(512,224,(n,s,r)=>{n.fillStyle="#0b0a0d",n.fillRect(0,0,s,r),n.strokeStyle="#2b2830",n.lineWidth=10,n.strokeRect(5,5,s-10,r-10);let o=e.split("|"),a=s-70,c=o.length>1?94:118,h=u=>fE[i].replace("$",u);n.font=h(c);let f=Math.max(...o.map(u=>n.measureText(u).width));if(f>a&&(c=Math.floor(c*a/f)),n.font=h(c),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",i==="h_kino")for(let u=0;u<22;u++)for(let d of[22,r-22])n.fillStyle=u%7===3?"#4a3a20":"#ffe2a0",n.beginPath(),n.arc(26+u*(s-52)/21,d,6,0,7),n.fill();else n.strokeStyle=t,n.lineWidth=4,n.shadowColor=t,n.shadowBlur=16,n.strokeRect(20,20,s-40,r-40);o.forEach((u,d)=>{let p=r/2+(d-(o.length-1)/2)*c*.98+c*.04;n.shadowColor=t,n.shadowBlur=22,n.strokeStyle=t,n.lineWidth=c*.1,n.strokeText(u,s/2,p),n.shadowBlur=12,n.fillStyle="#fff6ea",n.fillText(u,s/2,p)}),n.shadowBlur=0})}var sd={h_hotel:"#ff4a3a",h_bar:"#55e0c0",h_cafe:"#ffa040",h_apotek:"#50d870",h_kino:"#ff5aa0",h_flats:"#7ab8ff"},pE=/^(car_|bus_|barrier|drum|tyres|pump|bin|postbox|trash)/;function V0(i,e,t,n,s,r,o){let a=s-e,l=r-t;if(a*a+l*l>90)return!1;let c=Math.cos(n),h=Math.sin(n),f=a*c-l*h,u=a*h+l*c;return f>i.min.x-o&&f<i.max.x+o&&u>i.min.z-o&&u<i.max.z+o}function Qy(i,e){class t{constructor(f,u,d){this.items=[],this.meshes=[],this.box=new kn,i[f].updateMatrixWorld(!0);let p=new Be().copy(i[f].matrixWorld).invert();i[f].traverse(y=>{if(!y.isMesh)return;let g=y.geometry.clone();g.applyMatrix4(new Be().multiplyMatrices(p,y.matrixWorld));let x=new qn(g,y.material,u);x.frustumCulled=!1,x.receiveShadow=!0,x.count=0,d.add(x),g.computeBoundingBox(),this.box.union(g.boundingBox),this.meshes.push(x)})}flush(){let f=0;for(let u of this.items)if(!u.off){Ky.setFromAxisAngle(lE,u.ry),Yy.compose(cE.set(u.x,u.y,u.z),Ky,uE.setScalar(u.s||1));for(let d of this.meshes)d.setMatrixAt(f,Yy);f++}for(let u of this.meshes)u.count=f,u.instanceMatrix.needsUpdate=!0}}class n{constructor(f){this.name=f,this.root=new Vt,this.inst={},this.scroll=[],this.solids=[],this.lamps=[],e.add(this.root),this.sky=Hs(1024,1024,hE[f]),l[f](this),this.glows=[];for(let u of this.scroll)for(let[d,p,y,g]of u.parts||[])d.userData.glow&&this.glows.push({x:p,y,z:()=>u.it.z+g,c:d.userData.glow.c,r:d.userData.glow.r,k:()=>u.it.off?0:(d.userData.glow.r>1,1.5)});this.root.visible=!1}put(f,u,d,p={}){let y=this.inst[f]||=new t(f,40,this.root);for(let[g,x,v,E]of u){let w={x:g,z:x,y:p.y??(p.flat?.002:Math.abs(g)>1.9?.13:.002),ry:v||0,s:E||1,big:p.big};y.items.push(w),this.scroll.push({it:w,span:d,parts:p.parts?p.parts(g):null}),pE.test(f)&&this.solids.push({it:w,box:y.box})}}hit(f,u,d){return this.solids.some(p=>!p.it.off&&V0(p.box,p.it.x,p.it.z,p.it.ry,f,u,d))}fx(f){return f.renderOrder=3,this.root.add(f),f}lamp(f,u,d,p=0){this.lamps.push({it:f,x:u,y:d,dz:p})}move(f,u,d){for(let p of this.scroll){let y=p.it;if(y.z+=f,y.z>Bi&&p.span<1e8&&(y.z-=p.span),d||(y.off=y.big&&u!==null&&y.x<0&&Math.abs(y.z-u)<y.big),p.parts)for(let[g,x,v,E]of p.parts)g.position.set(x,v,y.z+E),g.visible=!y.off}for(let p in this.inst)this.inst[p].flush()}}let s=(h,f,u,d,p)=>{let y=new ut(Vs,il(wi,f,p));return y.scale.set(u,1,d),h.fx(y)},r=(h,f,u,d,p)=>{let y=new ut(Vs,il(rd,f,p));return y.scale.set(u,1,d),h.fx(y)},o=(h,f,u,d)=>{let p=new fn(Ws(wi,f,d));return p.scale.set(u,u,1),p.userData.glow={c:new Te(f),r:u>3?1.1:.5},h.fx(p)},a=(h,f,u,d,p,y=.13)=>{let g=$y(p,.17);h.inst.lamp=new t("lamp",12,h.root);for(let x=0;x<d;x++){let v=x%2?1:-1,E={x:v*f,y,z:20-x*u,ry:v<0?Math.PI/2:-Math.PI/2,s:1},w=v*(f-1.15),R=h.fx(new ut(new Da(1.9,4.1,20,1,!0),g));h.inst.lamp.items.push(E),h.lamp(E,w,3.9),h.scroll.push({it:E,span:u*d,parts:[[s(h,p,5.2,5.2,.3),w,.16,0],[r(h,p,1,7.5,.4),w*.8,.17,2.2],[o(h,p,2.3,.75),w,4.2,0],[R,w,2.15,0]]})}},l={city(h){h.put("street",Array.from({length:8},(y,g)=>[0,Bi-6-12*g]),96,{y:0});let f=["h_hotel","h_bar","h_cafe","h_apotek","h_flats","h_kino"],u=[[0,2,4,1,3,5,0,2,1],[3,5,1,0,2,4,3,1,5]],d=9.35,p={};[-1,1].forEach((y,g)=>{for(let x=0;x<9;x++){let v=f[u[g][x]],E=Bi-2-x*d-(g?3.5:0);h.put(v,[[y*5.2,E,y<0?Math.PI/2:-Math.PI/2]],d*9,{big:7.6,parts:()=>{if(!sd[v])return null;let w=y<0?-3.5:3.5,R=o(h,sd[v],4.6,.3),b=p[v]=(p[v]??-1)+1,_=h.fx(new ut(new Ln(2.5,1.09),new sn({map:dE(v,Jy[v][b%Jy[v].length],sd[v]),side:Ft}))),A=(b+g)%3===0;_.renderOrder=0;let P=h.fx(new ut(_.geometry,_.material));return P.renderOrder=0,P.rotation.y=Math.PI,_.material.side=Ji,_.onBeforeRender=P.onBeforeRender=()=>{let I=performance.now()/1e3+b*3.1;_.material.color.setScalar(A&&Math.sin(I*2.3)+Math.sin(I*5.1)>1.2&&Math.sin(I*61)>-.2?.25:2.6)},[[r(h,sd[v],1.5,8,.32),y*3,.15,w+1.4],[R,y*4,5.5,w],[_,y*4.02,5.4,w+.14],[P,y*4.02,5.4,w-.14]]}})}}),a(h,3.75,10.5,8,"#ffb45e"),h.put("car_red",[[4.05,-27,.12],[-4,-61,3.3]],92),h.put("car_blue",[[-4.05,-12,3.02],[4,-49,.2]],92),h.put("bin",[[4.3,-7,-1.57],[-4.35,-24,1.57],[4.3,-58,-1.57]],92),h.put("hydrant",[[-3.45,-3],[3.45,-36],[-3.45,-53,2]],92),h.put("bike",[[4.25,-17,.35],[-4.3,-47,2.8]],92),h.put("barrier",[[-4.2,-68,1.2],[4.1,-40,-1.1]],92),h.put("manhole",[[-.9,-6],[1.1,-31,1],[-1.2,-55,2]],92,{flat:1})},tunnel(h){let f=Array.from({length:8},(u,d)=>[0,Bi-6-12*d]);h.put("tunnel",f,96,{y:0});for(let u of h.scroll)for(let d of[-1,1]){let p=d*-3,y=d*4.5;u.parts=[...u.parts||[],[s(h,"#ff7a38",4.6,5,.34),y*.82,.05,p],[r(h,"#ff8a48",.9,7,.34),y*.6,.06,p+1.6],[o(h,"#ff8a50",2,.8),d*4.55,3.7,p]],h.lamp(u.it,d*4,3.5,p)}h.put("car_blue",[[-3.95,-16,3],[4,-55,.15]],92,{y:.002}),h.put("car_red",[[4,-33,-.2]],92,{y:.002}),h.put("barrier",[[-3.7,-44,.5],[3.8,-8,-.6]],92,{y:.002}),h.put("drum",[[3.7,-20],[4.1,-20.6],[-3.9,-62],[3.9,-68]],92,{y:.002}),h.put("manhole",[[.9,-24],[-1.1,-50]],92,{flat:1})},bridge(h){h.put("bridge",Array.from({length:8},(d,p)=>[0,Bi-6-12*p]),96,{y:0}),h.put("tower",[[0,-8],[0,-56]],96,{y:0}),h.put("cable",[[0,16],[0,-32]],96,{y:0});let f=[];for(let d=0;d<13;d++)for(let p of[-1,1])f.push([p*(4.28+M(-.05,.05)),Bi-3-d*7.1-(p>0?3:0),(p<0?Math.PI:0)+M(-.05,.05)]);let u=[[-3.1,-15.5,.07],[3.1,-50,-.07]];h.put("car_red",f.filter((d,p)=>p%3===0),92.3,{y:.002,big:6.6}),h.put("car_blue",f.filter((d,p)=>p%3===1),92.3,{y:.002,big:6.6}),h.put("barrier",f.filter((d,p)=>p%9===5).map(([d,p])=>[d,p,1.4]),92.3,{y:.002,big:6.6});for(let d of h.scroll)if(d.it.big&&M()<.45){let p=d.it.ry>1?-1:1;d.parts=[[o(h,"#ff3a24",1.1,.8),d.it.x,.85,p>0?-2.2:2.2],[r(h,"#ff4a30",1.2,4,.28),d.it.x*.8,.03,3]]}a(h,5,12,8,"#ffd9a0",.4),h.sea=new ut(new Ln(260,260).rotateX(-Math.PI/2),new Yn({color:"#0d2030",roughness:.28,metalness:.1})),h.sea.position.y=-14,h.root.add(h.sea)},suburb(h){h.put("lawn",Array.from({length:8},(g,x)=>[0,Bi-6-12*x]),96,{y:0});let f=["v_red","v_white","v_yellow"];[-1,1].forEach((g,x)=>{for(let v=0;v<7;v++)h.put(f[(v*2+x)%3],[[g*8.2,Bi-6-v*13.7-(x?6:0),g<0?Math.PI/2:-Math.PI/2]],95.9,{y:.12,big:9})});let u=[],d=[],p=[],y=[];for(let g=0;g<24;g++)for(let x of[-1,1]){let v=Bi-2-g*4;(g+(x>0?1:0))%7!==3&&(((g>>2)+(x>0?1:0))%3===2?d.push([x*3.75,v,Math.PI/2]):u.push([x*3.7,v,Math.PI/2]))}h.put("fence",u,96,{y:.12,big:6}),h.put("hedge",d,96,{y:.1,big:6});for(let g=0;g<7;g++)p.push([(g%2?1:-1)*M(5.2,6.2),Bi-9-g*13.7,M(6),M(.8,1.1)]),y.push([(g%2?-1:1)*M(5.4,6.4),Bi-3-g*13.7,M(6),M(.8,1.15)]);h.put("tree",p,95.9,{big:5}),h.put("tree2",y,95.9,{big:5}),h.put("postbox",[[-3.42,-4],[3.42,-19],[-3.42,-33],[3.42,-52]],96),h.put("trash",[[3.42,-9],[-3.42,-22],[-3.42,-46],[3.42,-60]],96),h.put("car_red",[[-1.95,-46,.12]],96,{y:.002}),h.put("bike",[[3.1,-28,1.3],[-3.2,-64,1.8]],96),a(h,3.2,16,6,"#ffc07a")},base(h){let f=(x,v,E=0)=>h.put(x,v,1e9,{y:E});f("b_field",Array.from({length:14},(x,v)=>[0,-18+12*v])),f("b_yard",[0,1,2,3,4].flatMap(x=>[-18,0,18].map(v=>[v,-30-12*x])),-.01);let u=[];for(let x=0;x<7;x++)for(let v of[-1,1])u.push([v*(6.2+4*x),-24]);f("b_wall",u),f("b_posts",[[0,-24]]),f("b_tower",[[-7.4,-28.2,0],[7.4,-28.2,0]]),f("b_tent",[[-9.6,-40,Math.PI/2],[9.8,-42,-Math.PI/2],[-10.4,-50,Math.PI/2],[10.4,-52,-Math.PI/2],[-9.8,-60,Math.PI/2]]),f("b_truck",[[5.6,-34,.35],[-6.2,-66,2.9],[2.2,-70,3.3]]),f("b_sand",[[-5.6,-20.6,.1],[5.8,-20.4,-.12],[-4.6,-33,1.4],[7,-47.6,1.5]]),f("b_crate",[[-5.4,-36.2,.4],[-5.9,-37.8,1.3],[6,-49,.2]]),f("b_mast",[[-6.6,-45],[7.4,-56]]),f("b_pole",[[3.6,-61]]),f("tree",[[-9,2,1,1.2],[10,-8,2,1.1],[-12,26,.4,1.3],[8.5,20,4,1],[-8,48,3,1.1],[11,44,5,1.2]]),f("tree2",[[8,34,1,1.1],[-10,-10,2,1],[-9.5,62,2,1.2],[9.5,64,3,1]]),f("car_red",[[6.2,9,1.2]]),f("car_blue",[[-5.9,31,.5]]),h.leaf=[["b_leafL",-3.3],["b_leafR",3.3]].map(([x,v])=>{let E=i[x].clone();return E.position.set(v,0,-24),h.root.add(E),E});let d=new ut(new Ln(6,1.3),new Yn({roughness:.7,map:Hs(1024,222,(x,v,E)=>{x.fillStyle="#e9e4d2",x.fillRect(0,0,v,E),x.strokeStyle="#2c3322",x.lineWidth=12,x.strokeRect(12,12,v-24,E-24),x.fillStyle="#2c3322",x.font='900 118px "Arial Narrow","Roboto Condensed",Arial,sans-serif',x.textAlign="center",x.textBaseline="middle",x.fillText("SAFE ZONE",v/2,92),x.font='700 42px "Arial Narrow",Arial,sans-serif',x.fillText("SURVIVORS THIS WAY",v/2,176);for(let w=0;w<60;w++)x.fillStyle=`rgba(90,60,34,${M(.04,.2)})`,x.fillRect(M(v),M(E),M(2,8),M(8,60))})}));d.position.set(0,7.55,-23.66),h.root.add(d);let p=new ut(new Ln(2.4,1.5,14,4),new Yn({side:Ft,roughness:.9,map:Hs(352,256,(x,v,E)=>{x.fillStyle="#ba1f2e",x.fillRect(0,0,v,E),x.fillStyle="#f4f1ea",x.fillRect(96,0,64,E),x.fillRect(0,96,v,64),x.fillStyle="#1c2d5a",x.fillRect(112,0,32,E),x.fillRect(0,112,v,32)})}));p.position.set(4.85,7.4,-61),h.root.add(p);let y=p.geometry.attributes.position,g=y.array.slice();h.wave=x=>{for(let v=0;v<y.count;v++){let E=g[v*3]+1.2;y.setZ(v,Math.sin(E*3.1-x*5.5)*.12*E),y.setY(v,g[v*3+1]-.05*E*E+.03*Math.sin(E*2-x*4))}y.needsUpdate=!0},h.halos=[-1,1].map(x=>{let v=o(h,"#ffe9c0",2,.8);return v.position.set(x*7.4,8.75,-26.1),v})},depot(h){h.put("hall",Array.from({length:8},(d,p)=>[0,Bi-6-12*p]),96,{y:0});for(let d of h.scroll)for(let p of[-1,1]){let y=h.fx(new ut(new Da(3.2,8.4,20,1,!0),h.cm||=$y("#ffe6c0",.1)));d.parts=[...d.parts||[],[s(h,"#ffe6c0",7,7,.16),p*4.5,.02,0],[y,p*4.5,4.3,0]],h.lamp(d.it,p*4,6.5)}let f=[],u=[];for(let d=0;d<8;d++)for(let p of[-1,1])((d+(p>0))%2?f:u).push([p*6,Bi-6-d*11.6-(p>0?4:0),p<0?.12:Math.PI-.12]);h.put("bus_blue",f,92.8,{y:0,big:8}),h.put("bus_green",u,92.8,{y:0,big:8}),h.put("pump",[[-3.75,-16],[3.8,-46]],92,{y:0}),h.put("tyres",[[3.7,-9,.4],[-3.7,-31,2],[3.6,-34],[-3.7,-60,1]],92,{y:0}),h.put("drum",[[-3.7,-10],[-3.9,-10.8],[3.8,-23],[3.7,-61]],92,{y:0}),h.gate=i.gate.clone(),h.gate.position.set(0,0,-60),h.root.add(h.gate)}},c={};return h=>c[h]||=new n(h)}var ne=i=>document.getElementById(i),_t=(i,e,t)=>Math.min(t,Math.max(e,i)),Ge=(i,e,t,n)=>e+(i-e)*Math.exp(-t*n),Ke=(i,e,t)=>i+(e-i)*t,xn=i=>(i=_t(i,0,1),i*i*(3-2*i)),mE=1.25,Xt=i=>(i-2)*mE,zi=zn,Cn=matchMedia("(pointer: coarse)").matches,Er=.1,yv=ne("view"),On=new wf({canvas:yv,antialias:!0,powerPreference:"high-performance"});On.toneMapping=lc;On.shadowMap.enabled=!0;On.shadowMap.type=Co;var j0=zy(On),Re=new Fr,Nt=new Mn(50,1,.3,190);Re.fog=new Hl("#141d2a",12,58);Re.background=new Te("#141d2a");var bd=new nc("#fff","#222",1),Li=new Wr("#fff",2);Li.target.position.set(0,0,-4);Li.castShadow=!0;Li.shadow.mapSize.set(Cn?1024:2048,Cn?1024:2048);Object.assign(Li.shadow.camera,{left:-8,right:8,top:13,bottom:-12,near:1,far:34});Li.shadow.bias=-.0012;Li.shadow.normalBias=.03;var Sd=new Wr("#fff",1),Tt=new Vr("#ffcf86",0,14,1.6),Ss=new Ro("#ffe9c4",0,34,.42,.6,1.3),_g=[0,1].map(()=>{let i=new Vr("#ffb866",16,12,1.7);return Re.add(i),i});Ss.position.set(0,1.7,0);Re.add(bd,Li,Li.target,Sd,Tt,Ss,Ss.target);var vv=Hs(256,256,(i,e)=>{for(let t=0;t<46;t++){let n=M(6.3),s=M(70),r=M(22,54),o=e/2+Math.cos(n)*s,a=e/2+Math.sin(n)*s,l=i.createRadialGradient(o,a,0,o,a,r);l.addColorStop(0,"rgba(255,255,255,.12)"),l.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=l,i.fillRect(0,0,e,e)}}),gE=Hs(1024,512,i=>{i.fillStyle="#fff";let e=(s,r,o,a=M(.75,1.2),l=M(3))=>{i.beginPath(),i.ellipse(s,r,Math.max(.4,o),Math.max(.4,o*a),l,0,7),i.fill()},t=(s,r)=>{i.save(),i.beginPath(),i.rect(s%4*256+2,(s>>2)*256+2,252,252),i.clip(),i.translate(s%4*256+128,(s>>2)*256+128),r(),i.restore()},n=(s,r,o,a)=>{for(let l=0;l<s;l++){let c=M(6.3),h=M(34);e(Math.cos(c)*h,Math.sin(c)*h,M(12,34))}for(let l=0;l<r;l++){let c=M(6.3),h=M(45,o);e(Math.cos(c)*h,Math.sin(c)*h,M(1.5,a)*(1.25-h/150))}};t(0,()=>n(13,46,118,8)),t(1,()=>{n(9,20,110,6);for(let s=0;s<11;s++){let r=s*.571+M(.3),o=M(58,112);i.lineWidth=M(3,8),i.strokeStyle="#fff",i.lineCap="round",i.beginPath(),i.moveTo(Math.cos(r)*22,Math.sin(r)*22),i.lineTo(Math.cos(r)*o,Math.sin(r)*o),i.stroke(),e(Math.cos(r)*o,Math.sin(r)*o,M(4,9))}}),t(2,()=>{for(let s=0;s<4;s++){let r=M(-62,62),o=M(-62,62);for(let a=0;a<5;a++)e(r+M(-15,15),o+M(-15,15),M(8,22))}for(let s=0;s<34;s++)e(M(-112,112),M(-112,112),M(1.5,6))}),t(3,()=>{for(let s=0;s<6;s++)e(M(-12,12),104+M(-10,8),M(8,16));for(let s=0;s<120;s++){let r=Math.random()**.8*216,o=M(-.42,.42),a=M(1.4,8.5)*(1.1-r/300);e(Math.sin(o)*r,104-Math.cos(o)*r,a*M(1.2,2.6),M(.3,.6),o-Math.PI/2)}}),t(4,()=>{let s=0;for(let r=112;r>-112;r-=5)s+=M(-2.2,2.2),e(s,r,Math.max(1.6,15*((r+118)/230)**.8*M(.6,1.2))),Math.random()<.5&&e(s+M(-26,26),r+M(-8,8),M(1.2,4.5))}),t(5,()=>{for(let s=0;s<30;s++){let r=s*.21,o=52+13*Math.sin(r*3+1)+8*Math.sin(r*7);e(Math.cos(r)*o,Math.sin(r)*o*.86,M(24,38))}e(0,0,62,.9)}),t(6,()=>{for(let s=0;s<230;s++){let r=M(6.3),o=Math.random()**.7*120;e(Math.cos(r)*o,Math.sin(r)*o,M(.8,3.6))}}),t(7,()=>{for(let s=0;s<7;s++){let r=-34+s*11+M(-4,4),o=M(70,112),a=M(-112,-40);i.strokeStyle=`rgba(255,255,255,${M(.45,1)})`,i.lineWidth=M(4,13),i.lineCap="round",i.beginPath(),i.moveTo(r,o);for(let l=o;l>a;l-=16)r+=M(-4,4),i.lineTo(r,l);i.stroke()}for(let s=0;s<7;s++)e(M(-34,34),88+M(-18,18),M(12,24))})},!1),Zs=new ut(new Ln(170,124),new sn({fog:!1,depthWrite:!1}));Zs.position.set(0,30,-112);Zs.renderOrder=-10;Re.add(Zs);var $s=new ut(Zs.geometry,new sn({fog:!1,depthWrite:!1,color:"#5a6473"}));$s.position.set(0,30,96);$s.rotation.y=Math.PI;$s.renderOrder=-10;Re.add($s);{let i=new Fr;i.background=new Te("#0c1220");let e=(t,n,s,r,o,a,l)=>{let c=new ut(new Ln(a,l),new sn({color:new Te(t).multiplyScalar(n),side:Ft}));c.position.set(s,r,o),c.lookAt(0,0,0),i.add(c)};e("#a8c4f0",7,-4,14,6,9,5),e("#ffb060",9,-9,4,-6,2,3),e("#ffb060",9,9,3,-9,2,3),e("#ff5a4a",5,8,5,-3,2.5,1.4),e("#6fe0c8",4,-8,6,-12,2.5,1.4),e("#34445e",2.2,0,3,-16,26,9),e("#ffc98a",2,0,5,16,14,3),e("#1a1512",1,0,-8,0,40,40),Re.environment=new Va(On).fromScene(i,.03).texture}var pd=["hero","walker","runner","brute","crawler","inspector","guard","bride","boss"],pi={},qo={},ei={},Q0={walker:.6,runner:3.3,brute:.7,crawler:1,inspector:.78,guard:.72,bride:.52,boss:1},ev=null,Mv=!1;function bv(){return ev||=(async()=>{let i=new Ya,[e,t,n]=await Promise.all([i.loadAsync("assets/base.glb"),i.loadAsync("assets/soldier.glb"),new Hr().loadAsync("assets/soldier_1.webp")]);pi.base=e,pi.soldier=t;for(let a of[...e.scene.children])qo[a.name]=a;let s=Math.min(8,On.capabilities.getMaxAnisotropy());e.scene.traverse(a=>{if(!a.isMesh)return;a.receiveShadow=!0;let l=a.material;for(let c of["map","normalMap","roughnessMap"])l[c]&&(l[c].anisotropy=s);["canvas","army","grass"].includes(l.name)&&(l.side=Ft)});for(let a of Object.keys(qo))a.startsWith("b_")&&qo[a].traverse(l=>{l.isMesh&&["canvas","army"].includes(l.material.name)&&(l.material.side=Ft)});n.flipY=!1,n.colorSpace=Ct,n.anisotropy=s;let r;t.scene.traverse(a=>{a.isMesh&&(r=a.material,r.color.setScalar(.86),a.castShadow=a.receiveShadow=!0)}),r.envMapIntensity=1.15;let o=r.clone();o.map=n,ei.soldier=[r,o],Mv=!0})().catch(i=>{ev=null,console.warn(i)})}var xE=["oldman","raincoat","nurse"],_E=(new URLSearchParams(location.search).get("crew")||"").split(",").filter(i=>Mr.includes(i)).slice(0,3);h0(["mini","rifle","hagle","flare","kaffe","spray","kniv","stopp"].find(i=>i===new URLSearchParams(location.search).get("boost"))||null);var Sv=i=>{let e=_E.filter(t=>i.includes(t));return[...e,...s0(i.filter(t=>!e.includes(t)))].slice(0,3)},Tv=async i=>{let e=new Ya;[pi[i],yg[i]]=await Promise.all([e.loadAsync(`assets/${i}.glb`),xE.includes(i)?e.loadAsync(`assets/stab_${i}.glb`).then(t=>t.animations):[]])},Av=i=>pi[i].scene.traverse(e=>{e.isMesh&&e.material.color.setScalar(i==="boss"?1.15:pd.includes(i)&&i!=="hero"?1.02:.86)});async function tv(){for(let i of Mr)if(!pi[i])try{await Tv(i),pi[i].scene.traverse(e=>{if(e.isMesh){e.frustumCulled=!1,e.castShadow=e.receiveShadow=!0,e.material.envMapIntensity=1.15;for(let t of["map","normalMap","roughnessMap"])e.material[t]&&(e.material[t].anisotropy=Math.min(8,On.capabilities.getMaxAnisotropy()))}}),Av(i),Cv(i)}catch(e){delete pi[i],console.warn(e)}}var Fd=()=>{let i=Sv(Mr.filter(e=>$e[e]));i.length===3&&Uf(i)};async function yE(){let i=new Ya,e=new Hr,t={walker:3,runner:3,brute:1,crawler:1},n=0,s=pd.length+2+8+3,r=Sv(Mr);Uf(r);let o=()=>{ne("bar").style.width=100*++n/s+"%"};await Promise.all([...["world","extra",...pd].map(async c=>{pi[c]=await i.loadAsync(`assets/${c}.glb`),o()}),...Object.entries(t).flatMap(([c,h])=>Array.from({length:h},async(f,u)=>{let d=await e.loadAsync(`assets/${c}_${u+1}.webp`);d.flipY=!1,d.colorSpace=Ct,(ei[c]||=[])[u]=d,o()})),...r.map(async c=>{await Tv(c),o()}),i.loadAsync("assets/hero_moves.glb").then(c=>{yg.hero=c.animations})]);for(let c of Mr)new Image().src=`assets/card_${c}.webp`;for(let c of[...pi.world.scene.children,...pi.extra.scene.children])qo[c.name]=c;let a=Math.min(8,On.capabilities.getMaxAnisotropy()),l=new Set;for(let c in pi)pi[c].scene.traverse(h=>{if(!h.isMesh)return;let f=h.material;if(h.frustumCulled=!1,h.castShadow=c!=="world",h.receiveShadow=!0,l.has(f))return;l.add(f);for(let d of["map","normalMap","roughnessMap","emissiveMap"])f[d]&&(f[d].anisotropy=a);c!=="world"&&(f.envMapIntensity=Q0[c]?1.7:1.15,Q0[c]&&f.color.setScalar(c==="boss"?1.9:1.35),f.emissiveMap&&(f.emissiveIntensity=c==="hero"?.8:c==="boss"?3.2:2.6));let u={windows:.85,signs:2.1}[f.name];u&&(f.emissiveIntensity=u),f.name==="asphalt"&&(f.normalScale.set(.8,.8),f.color.set("#c8d2de"),F0(f,1)),f.name==="paving"&&(f.color.set("#b9c2cc"),F0(f,.62)),f.name==="glassd"&&(f.envMapIntensity=1.6),(f.name==="leaf"||f.name==="roof")&&(f.side=Ft)});for(let c of[...pd,...r])Av(c);for(let c in ei){let h;pi[c].scene.traverse(f=>{f.isMesh&&(h=f.material)}),ei[c]=ei[c].map(f=>{let u=h.clone();return u.map=f,f.anisotropy=a,u}),ei[c].unshift(h)}}var Rn=(i,e=!0)=>{let t=qo[i].clone();return t.position.set(0,0,0),t.traverse(n=>{n.isMesh&&(n.castShadow=e,n.frustumCulled=!1)}),t},Bt=null,wv,fi=H0.city;var Hi=new Be,Js=new rt,$o=new N(0,1,0),_n=new N,Ci=new N;function Zo(i){let e=wv(i);Bt&&Bt!==e&&(Bt.root.visible=!1),Bt=e,e.root.visible=!0,fi=H0[i];let t=fi;j0?.place(i),Zn.wet.value={city:1,bridge:1,tunnel:.5}[i]||0,Zn.rain.value=i==="tunnel"?0:1,Re.fog.color.set(t.fog),Re.background.set(t.fog),Re.fog.near=t.near,Re.fog.far=t.far,bd.color.set(t.hemi[0]),bd.groundColor.set(t.hemi[1]),Li.color.set(t.moon[0]),Li.position.set(...t.moon[2]),Sd.color.set(t.back[0]),Sd.position.set(...t.back[2]),Re.environmentIntensity=t.env,On.toneMappingExposure=t.exp,Zs.material.map=$s.material.map=e.sky,Zs.material.needsUpdate=$s.material.needsUpdate=!0,$s.scale.set(i==="base"?3.4:1,i==="base"?1.25:1,1),$s.material.color.set(i==="base"?"#b4aab2":"#5a6473"),Zs.visible=i!=="tunnel",$s.visible=i!=="tunnel",Zs.position.y=i==="bridge"?24:30,_g.forEach(n=>n.color.set(t.lamp[0])),og.uniforms.o.value=t.rain,ag.uniforms.o.value=t.rain?.75:0,ag.uniforms.k.value=i==="city"?1:0,BE.visible=t.rain>0,og.uniforms.w.value=t.wind,Bv.uniforms.o.value=t.leaves?1:0,kv.forEach(n=>{n.material.color.set(t.fog).lerp(new Te("#c8d4e4"),.42),n.material.opacity=i==="tunnel"?.1:i==="depot"?.08:.19}),Xs=0,A0(t.rain?.3:0,t.wind*.6)}var Xs=0,yl=!1;function Ev(i){Zn.scroll.value+=i,Zn.time.value=Ot.value,Zn.wet.value&&Gy(Bt.glows),Bt.move(i,Ae.o.visible&&Ae.o.position.x<-1&&!(Bt.name==="depot"&&!Ae.wreck)?Ae.o.position.z:null,yl);let e=Bt.lamps.slice().sort((t,n)=>Math.abs(t.it.z+t.dz+4)-Math.abs(n.it.z+n.dz+4));_g.forEach((t,n)=>{let s=e[n];if(!s)return t.intensity=0;let r=s.it.z+s.dz;t.position.set(s.x,s.y,r),t.intensity=fi.lamp[1]*_t(1.5-Math.abs(r+4)/14,0,1)*(Bt.name==="tunnel"?.82+.18*Math.sin(Ot.value*31+n*2)*Math.sin(Ot.value*7):1)})}function nv(){let i=new Vt,e=Rn("bus"),t=document.createElement("canvas");t.width=384,t.height=72;let n=new zr(t);n.flipY=!1,n.colorSpace=Ct;let s=new sn({map:n,side:Ft}),r=new sn({color:"#ff9a2a"});e.traverse(h=>{h.isMesh&&h.material.name==="blind"&&(h.material=s),h.isMesh&&h.material.name==="blinkl"&&(h.material=r)}),i.add(e);let o=[-.86,.86].map(h=>{let f=new fn(Ws(wi,"#ffe9c0",.9));return f.scale.set(1.5,1.5,1),f.position.set(h,.72,4.95),i.add(f),f}),a=new ut(Vs,il(rd,"#ffe6b8",.5));a.scale.set(4.6,1,15),a.position.set(0,.05,12),a.renderOrder=3,i.add(a);let l=[-1.04,1.04].map(h=>{let f=new fn(Ws(wi,"#ff3a24",.7));return f.scale.set(.9,.9,1),f.position.set(h,1,-4.85),i.add(f),f});Re.add(i),i.visible=!1;let c="";return{o:i,blind(h){if(h===c)return;c=h;let f=t.getContext("2d"),u=96,d=4;f.fillStyle="#0a0806",f.fillRect(0,0,384,72);let p=Math.round((u-ko(h))/2);f.fillStyle="rgba(255,180,60,.09)";for(let y=0;y<18;y++)for(let g=0;g<u;g++)f.fillRect(g*d,y*d,3,3);Ai((y,g,x)=>{f.fillStyle="#ffc04a",f.fillRect(y*d,g*d,3.4,3.4)},h,p,5),n.needsUpdate=!0},lights(h,f){o.forEach(u=>u.visible=h),a.visible=h,r.color.set(f&&Math.sin(Ot.value*8)>0?"#ffb040":"#5a3410")}}}var Ae,qt,Qs,au=class{constructor(e){this.name=e,this.o=If(pi[e].scene),this.b={},this.o.traverse(t=>{t.isMesh&&(t.frustumCulled=!1,t.castShadow=!0,this.mesh=t),t.isBone&&(this.b[t.name]=t)}),this.mx=new oc(this.o),this.c={};for(let t of[...pi[e].animations,...yg[e]||[]])this.c[t.name]=this.mx.clipAction(t);this.ex={},Re.add(this.o)}go(e,{fade:t=.12,once:n=!1,rate:s=1,from:r=0}={}){let o=this.c[e];if(o)return this.cur===o&&!n?(o.timeScale=s,o):(o.reset(),o.time=r,o.timeScale=s,o.setLoop(n?gf:xf),o.clampWhenFinished=n,this.cur&&this.cur!==o&&o.crossFadeFrom(this.cur,t,!1),o.play(),this.cur=o,o)}reset(){this.mx.stopAllAction(),this.cur=null,this.o.visible=!0,this.o.scale.setScalar(1),this.o.rotation.set(0,0,0);for(let e in this.b)this.b[e].scale.setScalar(1);for(let e in this.ex)this.ex[e].visible=!1;for(let e of["shootT","grab","held","jet","push","stun","v","spray","clip","warnT","fell","rag","kick","lean","near"])delete this[e]}wear(e,t){return this.ex[e]?(this.ex[e].visible=!0,this.ex[e]):this.ex[e]=t(this)}},yg={},Rv={},gl=i=>{let e=(Rv[i]||=[]).pop()||new au(i);return e.reset(),e},Pi=i=>{i.o.visible=!1,i.mx.stopAllAction(),(Rv[i.name]||=[]).push(i)},vE={groom:"walker",gasser:"walker",courier:"runner"},ME={walker:[.95,1.07],runner:[.95,1.04],brute:[.96,1.05],crawler:[.96,1.04],guard:[1,1.04],inspector:[1,1.05],bride:[1,1],boss:[1.12,1.12]},ie,ul,Kc,$c,Zc,qs,Je=null,$e={},bE=[[-1.05,2.75],[.05,3.3],[1.1,2.6]],xt=new Map,gn=new Map,Qn=new Map,Ii=[],cl=(i,e=1.35,t=.06,n=0)=>s=>{let r=new Vt;return r.add(Rn(i)),r.position.set(0,t,0),r.rotation.y=n,r.scale.setScalar(e),s.b.handR.add(r),r};function vg(i){if(i.name==="bouncer"&&i.wear("bat",cl("bat",1.05,.075)),i.name==="cop"&&i.wear("pistol",cl("pistol",1.5,.05,Math.PI)),i.name==="hunter"&&i.wear("sling",e=>{let t=new Vt,n=Rn("rifle");return t.add(n),n.rotation.y=Math.PI/2,t.rotation.z=-.62,t.position.set(-.13,-.1,-.2),t.scale.setScalar(1.45),e.b.chest.add(t),t}),i.name==="ronin"){let e=(...t)=>n=>{let s=new Vt;for(let a of t)s.add(Rn(a));n.b.hips.add(s),n.o.updateMatrixWorld(!0);let r=n.b.hips.getWorldQuaternion(new rt).invert(),o=n.o.getWorldQuaternion(new rt);return s.quaternion.copy(r).multiply(o).multiply(new rt().setFromUnitVectors($o,Ci.set(.1,-.46,-1).normalize())),_n.set(.185,.1,.13).applyQuaternion(o),s.position.copy(_n.applyQuaternion(r)),s.scale.setScalar(1.12),s};i.wear("saya",e("saya")),i.wear("hilt",e("katana_in"))}i.name==="tourist"&&i.wear("camera",cl("camera",1.25,.07)),i.name==="prepper"&&(i.wear("bottle",cl("molotov",1.55,.06)),i.ex.bottle.visible=!1)}function Cv(i){let e=$e[i]=new au(i);return e.state="gone",e.o.visible=!1,vg(e),e}function Bd(){for(let i in $e)at.includes(i)||($e[i].state="gone",$e[i].o.visible=!1,$e[i].mx.stopAllAction());at.forEach((i,e)=>{[$e[i].slot,$e[i].z0]=bE[e]})}r0(()=>Of(Mr.filter(i=>$e[i]),at));var Iv=()=>{let i=new Vt,e=Rn("mini_b");return i.add(Rn("mini"),e),i.b=e,i};function SE(){ie=new au("hero");let i=(e,t)=>{let n=new Vt;return n.add(Rn(e)),n.position.set(0,.075,0),n.rotation.y=t,n.scale.setScalar(1.12),ie.b.handR.add(n),n};ul=i("bat",0),Kc=i("shotgun",Math.PI),$c=i("rifle",Math.PI),Zc=i("flaregun",Math.PI),Zc.scale.setScalar(2.1),Kc.scale.setScalar(1.7),$c.scale.setScalar(1.7),qs=Iv(),qs.position.set(0,.075,0),qs.rotation.y=Math.PI,qs.scale.setScalar(1.5),ie.b.handR.add(qs),Kc.visible=$c.visible=Zc.visible=qs.visible=!1;for(let e of at)Cv(e);Bd(),Ae=nv(),qt=nv(),Qs=Rn("stop"),Qs.visible=!1,Re.add(Qs)}function TE(i,e){let t=ei[i.name];if(t){let r=e.type==="groom"?2:e.type==="courier"?1:e.type==="gasser"?3:i.name==="walker"?[0,0,1,3][Math.random()*4|0]:i.name==="runner"?[0,2,3][Math.random()*3|0]:Math.random()*t.length|0;i.mesh.material=t[r]}e.shield&&i.wear("shield",r=>{let o=Rn("shield");return o.position.set(.12,1.16,.5),r.o.add(o),o}),e.type==="courier"&&i.wear("bike",r=>{let o=Rn("bike");return r.o.add(o),o}),e.type==="gasser"&&i.wear("jerry",r=>{let o=Rn("jerry");o.position.set(0,.16,-.2),r.b.chest.add(o);let a=new fn(Ws(wi,"#ff7a2a",.55));return a.scale.set(1.1,1.1,1),a.position.set(0,.2,-.2),o.add(a),o});let[n,s]=ME[i.name];i.size=M(n,s),i.o.scale.setScalar(i.size),i.clip=e.type==="courier"?"ride":"walk"}function gu(){for(let i of xt.values())Pi(i);xt.clear();for(let i of gn.values())Re.remove(i.o);gn.clear();for(let i of Ii)Pi(i);Ii.length=0;for(let i of Qn.values())Re.remove(i.o);Qn.clear();for(let i of pl)Re.remove(i.o);pl.length=Ks.length=0;for(let i in $e)$e[i].fetch=null;for(let i of oo)i.life=0;zd(),Je&&(Pi(Je),Je=null),os.length=0,ie.reset(),ie.o.rotation.y=Math.PI,ie.o.position.set(0,0,Er),ie.go("walk"),ie.busy=0,ie.gun="bat",wt=0,br=null,qt.o.visible=Ae.o.visible=Qs.visible=!1,Bd(),at.forEach((i,e)=>{let t=$e[i],n=m.folk[i];t.reset(),vg(t),t.o.rotation.y=Math.PI,t.state=n==="lost"?"gone":"ok",t.o.visible=n!=="lost",t.o.position.set(t.slot,0,t.z0),t.go("walk",{from:e*.31})})}var wt=0,od=0,br=null,Mg=Cn?560:1e3,Jc=new qn((()=>{let i=new Ao(1,Cn?1:2),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getY(t),s=e.getX(t),r=e.getZ(t),o=(n>0?1:Math.pow(1+n,.55)*.9+.1)*(1+.16*Math.sin(s*5+r*4+n*3));e.setXYZ(t,s*o,n<0?n*1.7:n*.8,r*o)}return i.computeVertexNormals(),i})(),new Yn({color:"#5c0307",roughness:.1,envMapIntensity:1.5}),Mg),Gi=[];Jc.frustumCulled=!1;Re.add(Jc);var kd=Cn?100:170,gi=new qn(Vs,new Yn({color:"#6a0307",alphaMap:gE,transparent:!0,roughness:.36,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,envMapIntensity:.6}),kd),_i=[];gi.frustumCulled=!1;gi.receiveShadow=!0;gi.renderOrder=2;Re.add(gi);var eg=new oi(new Float32Array(kd),1);gi.geometry=Vs.clone();gi.geometry.setAttribute("aKind",eg);gi.setColorAt(0,new Te(1,1,1));var iv=new Te;gi.material.onBeforeCompile=i=>{i.vertexShader=`attribute float aKind;
`+i.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vAlphaMapUv = vec2((uv.x+mod(aKind,4.))*.25, (uv.y+1.-floor(aKind/4.))*.5);`),i.fragmentShader=i.fragmentShader.replace("#include <alphamap_fragment>","vec2 bp = vec2(1./1024., 1./512.)*3.; float b0 = texture2D(alphaMap, vAlphaMapUv).g, bx = texture2D(alphaMap, vAlphaMapUv+vec2(bp.x,0.)).g-texture2D(alphaMap, vAlphaMapUv-vec2(bp.x,0.)).g, by = texture2D(alphaMap, vAlphaMapUv+vec2(0.,bp.y)).g-texture2D(alphaMap, vAlphaMapUv-vec2(0.,bp.y)).g; float bt = (texture2D(alphaMap, vAlphaMapUv+bp*3.).g+texture2D(alphaMap, vAlphaMapUv-bp*3.).g+texture2D(alphaMap, vAlphaMapUv+vec2(bp.x,-bp.y)*3.).g+texture2D(alphaMap, vAlphaMapUv+vec2(-bp.x,bp.y)*3.).g)*.25; diffuseColor.a *= smoothstep(.15,.7,b0)*.96; diffuseColor.rgb *= mix(1.7, .62, bt);").replace("#include <normal_fragment_maps>","normal = normalize(normal+(viewMatrix*vec4(-bx*.42, 0., by*.42, 0.)).xyz);")};var AE=new Be().makeScale(0,0,0);function zd(){_i.length=Gi.length=0;for(let i=0;i<kd;i++)gi.setMatrixAt(i,AE);gi.instanceMatrix.needsUpdate=!0}var Lv=()=>Bt&&(Bt.name==="city"||Bt.name==="suburb"),an=i=>Lv()&&Math.abs(i)>1.96?.135:.008,tg=3,Pv=4,lu=5,Nv=6,ng=7,jc=(i,e)=>Math.atan2(-i,-e)+M(-.35,.35);function wn(i,e,t,n=0,s=[0,0,1,1,2,2,Nv,lu][Math.random()*8|0],r=M(6.3)){_i.push({x:i,z:e,s:t*M(.8,1.3),r,g:-n*7,kind:s,c:M(.72,1.3)}),_i.length>kd&&_i.shift()}function ti(i,e,t,n,s,r=[0,.5,-1],o=1){for(let a=0;a<n;a++){let l=M(6.3),c=M(-.4,1),h=s*M(.25,1);Gi.push({x:i+M(-.1,.1),y:e+M(-.12,.12),z:t+M(-.1,.1),vx:(Math.cos(l)*.8+r[0]*1.2)*h,vy:(c*.9+r[1])*h+.8,vz:(Math.sin(l)*.8+r[2]*1.2)*h,s:M(.012,.042)*o,l:1.4}),Gi.length>Mg&&Gi.shift()}}var Wc=(i,e,t,n,s,r,o,a)=>{Gi.push({x:i,y:e,z:t,vx:n,vy:s,vz:r,s:o,l:1.5,g:a}),Gi.length>Mg&&Gi.shift()},bg={arc(i,e,t){let n=44*t,s=M(.25,.7);for(let r=0;r<n;r++){let o=Math.random();Wc(i.x+M(-.05,.05),i.y+o*.25,i.z,e*(1.6+6.2*o)+M(-s,s),4.6-2.8*o*o+M(-s,s),-1.2-1.4*o+M(-s,s),M(.014,.042)*(1.25-o*.5))}wn(i.x+e*1.1,i.z-.9,M(1.3,2.4)*t**.4,.16,Pv,jc(e,-.5))},spit(i,e,t){ti(i.x,i.y,i.z,20*t,6,[e*.8,.35,-.8],1.15);for(let n=0;n<2;n++)wn(i.x+e*M(.2,1.2),i.z-M(.3,1.4),M(.3,.7),.12)},jet(i,e,t,n){ti(i.x,i.y,i.z,14*t,4,[e*.5,.6,-.3],1),n&&(n.spray=M(.6,1.5),n.jet=M(2.2,4.6)),wn(i.x+e*.3,i.z-.6,M(1.2,2)*t**.3,.5,lu)},clot(i,e,t){for(let n=0;n<8*t;n++)Wc(i.x+M(-.12,.12),i.y+M(-.1,.2),i.z,e*M(1,4)+M(-1.4,1.4),M(1.2,4.4),M(-4,.4),M(.03,.066),1.15);ti(i.x,i.y,i.z,18*t,4.5,[e*.6,.5,-.5],1);for(let n=0;n<3;n++)wn(i.x+e*M(0,1.3)+M(-.4,.4),i.z-M(.1,1.3),M(.5,1.2),.2,n%3)},sheet(i,e,t){for(let n=0;n<62*t;n++){let s=M(-.95,.95)+e*.5,r=M(3,8.5);Wc(i.x,i.y+M(-.2,.2),i.z,Math.sin(s)*r,M(.2,2.6),-Math.cos(s)*r,M(.014,.036))}wn(i.x+e*.6,i.z-1.3,M(2,3)*t**.35,.1,tg,jc(e*.6,-1))},mist(i,e,t){for(let n=0;n<38*t;n++)Wc(i.x+M(-.15,.15),i.y+M(-.2,.3),i.z,e*M(0,4)+M(-2.6,2.6),M(-.8,3),M(-5,1),M(.007,.018),.3);for(let n=0;n<3;n++)Dt(i.x+e*.25*n,i.y+M(-.1,.3),i.z-.25*n,M(.8,1.7)*t**.3,M(.35,.7),.55,n%2?"#a3141e":"#7c0a12",e*.8,-1.2);wn(i.x+e*.5,i.z-.7,M(1.3,2.1),.25,Nv)},pop(i,e,t){ti(i.x,i.y,i.z,74*t,6.4,[e*.3,.6,0],1.3),Dt(i.x,i.y,i.z,1.2,.4,.5,"#a01820");for(let n=0;n<4;n++){let s=n*1.57+M(1),r=M(.6,1.6);wn(i.x+Math.cos(s)*r,i.z+Math.sin(s)*r,M(.5,1.4),.08+r*.09,n%2?tg:void 0,n%2?jc(Math.cos(s),Math.sin(s)):void 0)}},drip(i,e,t){for(let n=0;n<16*t;n++)Wc(i.x+M(-.16,.16),i.y+M(-.3,.1),i.z+.1,M(-.5,.5)+e*.5,M(-.5,1),M(-.5,.5),M(.024,.044));wn(i.x+M(-.2,.2),i.z-.2,M(.7,1.4),.3,2)}},sv={bat:"arc arc spit jet clot sheet mist pop",perfect:"arc sheet pop clot jet",shotgun:"sheet sheet pop clot mist",blast:"pop clot sheet",cop:"spit jet mist drip arc",mini:"spit mist jet arc clot",fire:"mist drip pop",rifle:"spit spit mist jet drip arc",bus:"pop clot sheet",knife:"jet drip arc clot"},wE={brute:1.35,guard:1.1,crawler:.65,courier:.9},rv="";function qc(i,e,t,n,s,r,o){let a,l=(sv[s]||sv.bat).split(" ");do a=l[Math.random()*l.length|0];while(a===rv&&l.some(c=>c!==a));return rv=a,s!=="bat"&&s!=="perfect"&&s!=="knife"&&(n=n||M(-.7,.7)),bg[a]({x:i,y:e,z:t},n*M(.55,1.15),[.4,.65,.9,1,1.25,1.7,2.3][Math.random()*7|0]*(wE[r]||1)*(Cn?.65:1),o),a}var EE=(i,e)=>{i.b[e]?.scale.setScalar(.001)};function RE(i,e,t){ti(i,e,t,Cn?95:160,8,[0,.8,0],2.3),ti(i,e+.3,t,Cn?30:52,8.5,[0,.55,1.1],2.2),t<-2&&ti(i,1.5,-1.6,Cn?24:42,6.5,[0,.8,0],1.9);for(let n=0;n<10;n++){let s=M(6.3),r=M(.4,3.6);wn(_t(i+Math.cos(s)*r,-4.2,4.2),t+Math.sin(s)*r,M(.6,1.7),.08+r*.09,n%3===0?tg:n%3===1?Pv:void 0,n%3<2?jc(Math.cos(s),Math.sin(s)):void 0)}["g_arm","g_leg","g_chest","g_arm","g_head"].forEach(n=>{let s=M(6.3),r=M(3,7);hi(n,i,e+M(-.2,.5),t,Math.cos(s)*r,M(4,8.5),Math.sin(s)*r)});for(let n=0;n<3;n++)Dt(i+M(-.6,.6),e+M(-.3,.8),t+M(-.5,.5),M(2,3.6),M(.45,.9),.75,n%2?"#a0101a":"#6a0810")}var ov=ne("gore"),av=18,CE=0,W0=null;function ig(i){if(!W0){W0=[0,1,2,3,4,5,6].map(e=>{let t=document.createElement("canvas");t.width=220,t.height=340;let n=t.getContext("2d"),s=(r,o,a,l=1)=>{n.beginPath(),n.ellipse(r,o,a,a*l,M(3),0,7),n.fill()};if(n.fillStyle="#7d0a10",e===4)for(let r=0;r<150;r++){let o=M(6.3),a=Math.random()**.7*106;s(110+Math.cos(o)*a,110+Math.sin(o)*a,M(.8,4.2))}else if(e===5)for(let r=0;r<70;r++){let o=M(190),a=-.75+M(-.22,.22);s(34+Math.cos(a)*o,190+Math.sin(a)*o,M(2,9)*(1.1-o/260),.45)}else if(e===6)for(let r=0;r<4;r++)n.lineCap="round",n.strokeStyle=`rgba(125,10,16,${M(.5,1)})`,n.lineWidth=M(9,17),n.beginPath(),n.moveTo(62+r*26,70+M(16)),n.quadraticCurveTo(70+r*25,130,56+r*27+M(16),196+M(50)),n.stroke(),s(62+r*26,66+M(12),M(9,14));else for(let r=0;r<12;r++){let o=M(6.3),a=M(30);s(110+Math.cos(o)*a,110+Math.sin(o)*a,M(12,34),M(.7,1.2))}for(let r=0;r<40;r++){let o=M(6.3),a=M(44,104);s(110+Math.cos(o)*a,110+Math.sin(o)*a,M(1.5,9))}for(let r=0;r<4;r++){let o=110+M(-42,42),a=M(3,7),l=M(70,185);n.beginPath(),n.moveTo(o-a,110),n.lineTo(o-a*.45,110+l),n.arc(o,110+l,a*.95,Math.PI,0,!0),n.lineTo(o+a,110),n.fill()}n.globalCompositeOperation="source-atop",n.fillStyle="rgba(255,120,110,.28)";for(let r=0;r<9;r++)s(110+M(-46,46),100+M(-46,40),M(2,7),.5);return t.toDataURL()});for(let e=0;e<av;e++)ov.appendChild(document.createElement("i"))}for(let e=0;e<i;e++){let t=ov.children[CE++%av],n=Math.random()<.7,s=n?Math.random()<.5?M(-8,20):M(80,108):M(20,80),r=n?M(110,230):M(46,96);t.style.cssText=`left:${s}%;top:${M(2,72)}%;width:${r}px;height:${r*1.545}px;background-image:url(${W0[Math.random()*7|0]});--r:${M(-24,24)}deg;--t:${M(1.1,2.1).toFixed(2)}s`,t.className="",t.offsetWidth,t.className="on"}}var IE={100:"BERSERKER",150:"MEGA BERSERKER",200:"BLOODBATH",250:"INHUMAN",300:"LEGEND OF LINE 13"},Dv=i=>`${i}!!|${IE[i]||"MEGA BERSERKER"}`;function Ov(i){Qf(Dv(i),"gold",1.7),ne("slam").classList.remove("on"),Td=Ot.value,md=3,so=620,Ri=11,ss=2.6,Qc=12,Fe=7,nu=1,Pt([40,30,40,30,160]),document.body.classList.add("rage"),Z("slam2",{vol:1.1}),Z("roar",{vol:.75,rate:1.25}),Z("thunder",{vol:.7,delay:.1}),Z("slam1",{vol:.8,delay:.75});for(let e=0;e<60;e++){let t=e%2?1:-1;di.push({x:t*M(.6,3.8),y:M(0,.6),z:M(-10,2),vx:-t*M(0,1.6),vy:M(3,9),l:M(.8,1.9)})}for(let e=0;e<12;e++)Dt((e%2?1:-1)*M(1.6,3.8),M(.1,.8),M(-9,1),M(1.8,3.4),M(.5,1),.9,e%3?"#ff7a1a":"#ffd05a",0,0,!0)}var so=0,Ri=0,ss=0,Td=-9,md=0,Qc=0;function ad(i,e,t){let n=Ot.value-Td;if(!(md===3&&n<3)&&!(n<(i>md?1:[8,5,1.5][i]))){Td=Ot.value,md=i,so=[160,260,420][i],Ri=[3.5,6,9][i],ss=[.7,1.1,1.7][i],Qc=[3,6,10][i],Fe=Math.max(Fe,2.5+i*2),Pt([25,20,40+i*40]),Z("slam"+i,{vol:[.7,.85,1][i],rate:1}),ed(),ne("slam").className="shout t"+i,Ei("slam",`<b>${e}</b><i>${t}</i>`);for(let s=0;s<10+i*8;s++){let r=s%2?1:-1;di.push({x:r*M(2.1,3.6),y:M(0,.5),z:M(-9,2),vx:-r*M(.1,1.4),vy:M(2.5,6.5),l:M(.7,1.5)})}for(let s=0;s<4+i*3;s++)Dt((s%2?1:-1)*M(2.2,3.6),M(.2,.9),M(-7,1),M(1.4,2.8),M(.35,.7),.8,s%3?"#ff9a3a":"#ffd27a",0,0,!0)}}var rn={t:9,z:null,from:new N,o:new Vt};{let i=new fn(Ws(wi,"#ff4a2a",1)),e=new fn(Ws(wi,"#fff2d8",1));i.scale.set(1.5,1.5,1),e.scale.set(.42,.42,1),rn.o.add(i,e),rn.o.visible=!1,Re.add(rn.o)}var hl=[],Ar=null,Ad=()=>{Ar&&(Re.remove(Ar.o),Ar=null)};function LE(i){if(!Ar)return;if(!m?.can){(Ar.late+=i)>.4&&Ad();return}let e=Ar,t=e.o,n=m.can.t,[s,r]=e.at;if(n<s){let p=n/s;t.position.set(e.x+Math.sin(n*.09)*.05,.25+Math.abs(Math.sin(p*9))*.3,Er-.75),t.rotation.set(-p*1.45,n*.012,Math.sin(n*.07)*.35);for(let y=0;y<2;y++)Dt(t.position.x+M(-.3,.3),t.position.y+.3,t.position.z-M(.2,1),M(.8,1.5),.5,.9,"#ffffff",M(-1.5,1.5),-3);return}e.gone||(e.gone=!0,Z("flare",{vol:.8,rate:.8}),Fe=Math.max(Fe,3));let o=Math.min(1,(n-s)/r),a=o*o*(1.6-.6*o),l=m.can.z,c=l&&xt.get(l.id)?.o.position||!l&&Je?.o.position||_n.set(e.x,0,-9),h=.55*Math.sin(Math.PI*o);o<.97&&(e.to=[c.x,c.z]);let f=t.position.x,u=t.position.y,d=t.position.z;t.position.set(Ke(e.x,e.to[0],a)+Math.cos(o*21)*h*.6,Ke(.55,.9,o)+Math.sin(o*21)*h*.6+Math.sin(Math.PI*o)*.9,Ke(Er-.75,e.to[1],a)),t.up.set(0,1,0),t.quaternion.setFromUnitVectors($o,Ci.set(t.position.x-f,t.position.y-u,t.position.z-d).normalize()),t.rotateY(o*26);for(let p=0;p<3;p++)Dt(Ke(f,t.position.x,p/3),Ke(u,t.position.y,p/3),Ke(d,t.position.z,p/3),M(.6,1.15),M(.6,1),1,p%2?"#ffffff":"#e8eff6",M(-.6,.6),1.2)}function Uv(i,e){if(mn){let r=$e.prepper,o=mn.m,a=_t((o.ms-yr.wind)/yr.fly,0,1);if(!m?.mol||m.mol!==o)mn.o&&(mn.o.visible=!1),r&&(r.ex.bottle.visible=!1),mn=null;else if(a>0){mn.out||(mn.out=!0,r.ex.bottle.visible=!1,mn.o=Uv.o||=(()=>{let f=Rn("molotov");return f.scale.setScalar(1.7),Re.add(f),f})(),mn.o.visible=!0,mn.from=r.b.handR.getWorldPosition(new N),Z("swing",{vol:.55,rate:.9}));let l=o.t&&xt.get(o.t.id)?.o.position||o.boss&&Je?.o.position,c=mn.o;l&&(mn.to=[l.x,l.z]);let h=mn.to||[Xt(o.kol),o.z];c.position.set(Ke(mn.from.x,h[0],a),Ke(mn.from.y,.15,a)+Math.sin(Math.PI*a)*2.1,Ke(mn.from.z,h[1],a)),c.rotation.set(-a*15,a*3,0),Dt(c.position.x,c.position.y+.1,c.position.z,.5,.3,.9,"#ff9a3a",0,0,!0)}else if(r?.ex.bottle.visible&&Math.random()<i*30){let l=r.b.handR.getWorldPosition(_n);Dt(l.x,l.y+.3,l.z,.32,.22,.7,"#ffb04a",0,0,!0)}}let t=ol;if(!t.o.visible)return;t.t+=i;let n=t.q,s=n&&le!=="menu"?Math.min(1,t.t*5)*_t(n.ms/700,0,1):0;if(t.k=n?s:Ge(t.k,0,9,i),n?t.z=n.z:t.z+=e,t.m.uniforms.t.value=Ot.value,t.m.uniforms.k.value=t.k*(1+.35*Math.exp(-t.t*5)),t.o.position.set(t.x,an(t.x),t.z),t.k<.02&&!n){t.o.visible=!1;return}Tt.intensity<34*t.k&&(Tt.position.set(t.x,1.1,t.z),Tt.intensity=(30+8*Math.sin(Ot.value*23))*t.k),Math.random()<i*9&&Dt(t.x+M(-.4,.4),M(1.3,1.9),t.z+M(-.6,.6),M(.9,1.6),M(.8,1.3),.38,"#241f1c",M(-.2,.3)),Math.random()<i*12&&di.push({x:t.x+M(-.5,.5),y:M(.2,1),z:t.z+M(-.9,.9),vx:M(-.5,.5),vy:M(1.5,3.6),l:M(.4,.9)})}function PE(i,e){if(jE(i),n2(i,e),LE(i),Uv(i,e),DE(i,e),rn.o.visible){rn.t+=i/.24;let t=rn.z&&(xt.get(rn.z.id)?.o.position||rn.z.hp!==void 0&&!rn.z.type&&Je?.o.position)||_n.set(rn.from.x,0,-9),n=Math.min(1,rn.t),s=rn.o.position;s.set(Ke(rn.from.x,t.x,n),Ke(1.55,1.1,n)+Math.sin(Math.PI*n)*.35,Ke(rn.from.z,t.z,n)),Tt.position.copy(s),Tt.intensity=Math.max(Tt.intensity,90),Dt(s.x,s.y,s.z,.55,.55,.55,"#ff9a7a",0,0,!1),rn.t>1.6&&(rn.o.visible=!1)}for(let t=hl.length-1;t>=0;t--){let n=hl[t];if(n.l-=i,n.z+=e,n.l<=0||n.z>8){hl.splice(t,1);continue}Math.random()<i*26&&Dt(n.x+M(-1.1,1.1),M(.1,.5),n.z+M(-.8,.8),M(.7,1.5)*_t(n.l,.3,1),M(.3,.6),.8,Math.random()<.5?"#ff7a22":"#ffc04a",0,0,!0)}if(m&&m.berserk>0&&le==="play"){let t=ie.b.handR.getWorldPosition(Ci);for(let n=0;n<2;n++)di.push({x:t.x+M(-.2,.2),y:t.y+M(0,.7),z:t.z+M(-.2,.2),vx:M(-.6,.6),vy:M(.5,2.4),l:M(.25,.6)});Math.random()<i*22&&Dt(wt+M(-.5,.5),M(.1,1.7),Er+.25,M(.7,1.4),M(.25,.5),.5,Math.random()<.5?"#ff6a1a":"#ffb63a",0,0,!0)}}var di=[],fl=new qn(new Ao(1,0),new sn({color:"#ffb347"}),150);fl.frustumCulled=!1;fl.count=0;Re.add(fl);function NE(i){for(;di.length>150;)di.shift();for(let e=di.length-1;e>=0;e--){let t=di[e];t.l-=i,t.vy-=5*i,t.x+=t.vx*i,t.y+=t.vy*i,t.z+=(t.vz||0)*i+(t.z<3?1.5*i:0),(t.l<=0||t.y<0)&&di.splice(e,1)}di.forEach((e,t)=>{let n=.03*_t(e.l*(e.k?4:2),0,1);if(e.k){Ci.set(e.vx,e.vy,e.vz);let s=Ci.length();Js.setFromUnitVectors($o,Ci.divideScalar(s||1)),Hi.compose(_n.set(e.x,e.y,e.z),Js,Ci.set(n*.42,n*(.9+s*.55),n*.42))}else Hi.compose(_n.set(e.x,e.y,e.z),Js.identity(),Ci.set(n,n*(1+Math.abs(e.vy)*.45),n));fl.setMatrixAt(t,Hi)}),fl.count=di.length,fl.instanceMatrix.needsUpdate=!0}var oo=[];function hi(i,e,t,n,s,r,o,a){let l=oo.find(c=>c.life<=0&&c.n===i);if(!l){if(oo.length>(Cn?60:90))return;let c=Rn(i);Re.add(c),l={o:c,n:i},oo.push(l)}l.o.visible=!0,l.o.position.set(e,t,n),l.o.rotation.set(M(6),M(6),M(6)),Object.assign(l,{v:new N(s,r,o),w:new N(M(-11,11),M(-8,8),M(-11,11)),life:5,rest:!1,hits:0,dry:a})}var eu=[];function X0(){let i=eu.find(e=>e.life<=0);if(!i){if(eu.length>(m?.mini>0?26:14))return;i={o:Rn("casing")},Re.add(i.o),eu.push(i)}i.o.visible=!0,i.o.position.set(wt+.22,1.3,-.35),i.v=new N(M(1.2,2.2),M(1.6,2.6),M(.1,.8)),i.life=1.6}var jn=new fn(Ws(wi,"#ffd68a",0));Re.add(jn);var er=new ut(new Na(.012,.012,1,5).rotateX(Math.PI/2),new sn({color:"#ffe9a8",transparent:!0,opacity:0,blending:ji,depthWrite:!1}));Re.add(er);var ro=er.clone();ro.material=er.material.clone();Re.add(ro);var Fv=Array.from({length:40},()=>{let i=new fn(new Ui({map:vv,color:"#9aa6b4",transparent:!0,opacity:0,depthWrite:!1}));return i.life=0,Re.add(i),i});function Dt(i,e,t,n,s,r,o="#9aa6b4",a=0,l=0,c){let h=Fv.reduce((f,u)=>f.life<u.life?f:u);h.position.set(i,e,t),Object.assign(h,{s:n,life:s,max:s,k:r,vx:a,vz:l}),h.material.color.set(o),h.material.rotation=M(6),h.material.blending=c?ji:Xr}var sg="float h3(vec3 p){ p = fract(p*.3183099+.1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); } float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); } float fb(vec3 p){ return .55*n3(p)+.28*n3(p*2.1+3.)+.17*n3(p*4.3+7.); }",mn=null,ol=(()=>{let i=new jt({transparent:!0,depthWrite:!1,side:Ft,blending:Ch,blendSrc:Ih,blendDst:ac,uniforms:{t:{value:0},k:{value:0}},vertexShader:"attribute float seed; uniform float t; varying vec2 v; varying float sd; void main(){ v = uv; sd = seed; vec4 p = instanceMatrix*vec4(position,1.); p.x += sin(t*3.1+seed*9.)*.09*uv.y; gl_Position = projectionMatrix*modelViewMatrix*p; }",fragmentShader:`uniform float t,k; varying vec2 v; varying float sd; ${sg} void main(){ vec2 p = vec2(v.x*2.-1., v.y); float n = fb(vec3(p.x*1.9+sd*7., p.y*2.3-t*2.6, t*.7+sd*3.)); float w = (1.-p.y)*.86*k; float a = smoothstep(0.,.34, w-abs(p.x)*(.55+.9*p.y)-(1.-n)*.62+.26)*smoothstep(0.,.10+.22*n,p.y+.02-abs(p.x)*.05); float h = a*(1.15-p.y)+(n-.5)*.5; vec3 c = mix(vec3(.75,.10,.01), vec3(1.6,.50,.05), smoothstep(.2,.55,h)); c = mix(c, vec3(1.7,1.12,.36), smoothstep(.70,1.15,h)); a *= .92; if (a < .01) discard; gl_FragColor = vec4(c*a*.72, a*.72);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`}),e=new Ln(1,1).translate(0,.5,0),t=9,n=new qn(e,i,t),s=new Float32Array(t);for(let r=0;r<t;r++){s[r]=r*.618%1;let o=Math.floor(r/3),a=r%3;Hi.compose(_n.set((a-1)*.34+(o-1)*.07,-.02,(o-1)*.92+a%2*.22),Js.setFromAxisAngle($o,(a-1)*.22),Ci.set(.95+s[r]*.35,1.15+s[r]*.75,1)),n.setMatrixAt(r,Hi)}return e.setAttribute("seed",new oi(s,1)),n.frustumCulled=!1,n.renderOrder=5,n.visible=!1,Re.add(n),{o:n,m:i,q:null,t:0,x:0,k:0}})(),os=[],ld=(i,e,t=1)=>{t*=1+_t((-e-5)/20,0,.7),Tt.position.set(i,1.8,e),Tt.intensity=105*t;let n=rg.find(s=>s.t>=1)||rg[0];n.t=0,n.k=t,n.o.position.set(i,.9*t,e),n.o.rotation.set(M(6),M(6),M(6)),n.o.visible=!0,n.m.uniforms.s.value=M(50),Nn.position.set(i,1.2*t,e),Nn.life=1,Nn.k=t,gd.push({x:i,z:e,k:t,t:0});for(let s=0;s<(Cn?16:30)*t;s++){let r=M(6.3),o=M(2,9)*t;di.push({x:i,y:M(.3,1.4),z:e,vx:Math.cos(r)*o,vy:M(3,10),vz:Math.sin(r)*o,l:M(.5,1.5)})}for(let s=0;s<(Cn?10:22)*t;s++){let r=M(6.3),o=M(1.5,7);Sr.push({x:i+Math.cos(r)*.4,y:.2,z:e+Math.sin(r)*.4,vx:Math.cos(r)*o,vy:M(4,11)*t**.5,vz:Math.sin(r)*o+1.5,s:M(.03,.11),r:M(6),w:M(-12,12),l:2.2})}_i.push({x:i,z:e,s:3.4*t,r:M(6.3),g:0,kind:1,c:1,soot:!0},{x:i+M(-.4,.4),z:e+M(-.4,.4),s:2.2*t,r:M(6.3),g:0,kind:5,c:1,soot:!0}),Fe=Math.max(Fe,8.5*t),Ri=Math.max(Ri,5.5*t),ss=Math.max(ss,.75*t)},rg=Array.from({length:4},()=>{let i=new jt({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},s:{value:0}},vertexShader:`uniform float t,s; varying vec3 q; varying float up; varying vec3 vn, ve; ${sg} void main(){ q = position*1.5+s; float n = fb(q+vec3(0.,-t*1.6,0.)); vec3 p = position*(.40+1.15*n); vec4 w = modelMatrix*vec4(p,1.); up = p.y; vn = normalize(mat3(modelMatrix)*position); ve = normalize(cameraPosition-w.xyz); gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float t,s; varying vec3 q; varying float up; varying vec3 vn, ve; ${sg} void main(){ float n = fb(q*1.7+vec3(0.,-t*2.2,0.)); float rim = clamp(dot(normalize(vn), normalize(ve)), 0., 1.); float heat = n*1.25-t*1.05+.10+.22*rim; vec3 c = mix(vec3(.05,.035,.03), vec3(.85,.13,.02), smoothstep(.12,.42,heat)); c = mix(c, vec3(1.7,.55,.06), smoothstep(.38,.68,heat)); c = mix(c, vec3(2.6,1.9,.8), smoothstep(.72,1.02,heat)); float a = smoothstep(t*1.02-.30, t*1.02-.06, n)*(1.-smoothstep(.7,1.,t))*smoothstep(.02, .42, rim+(n-.5)*.9); if (a < .02) discard; gl_FragColor = vec4(c*1.12, a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`}),e=new ut(new Ao(1,Cn?4:6),i);return e.visible=!1,e.renderOrder=6,e.frustumCulled=!1,Re.add(e),{o:e,m:i,t:1,k:1}}),gd=[],Nn=new fn(new Ui({map:wi,color:"#fff0cc",transparent:!0,opacity:0,depthWrite:!1,blending:ji,fog:!1}));Nn.life=0;Nn.renderOrder=7;Re.add(Nn);var Sr=[],dl=new qn(new Ql(1,0),new Yn({color:"#34302e",roughness:.95}),70);dl.frustumCulled=!1;dl.count=0;Re.add(dl);function DE(i,e){for(let t of rg)if(t.t<1){t.t+=i/.62;let n=1-Math.pow(1-Math.min(1,t.t),4);t.m.uniforms.t.value=Math.min(1,t.t),t.o.position.z+=e,t.o.position.y+=i*1.5*t.k,t.o.scale.setScalar(t.k*(.5+1.15*n)),t.t>=1&&(t.o.visible=!1)}Nn.life=Math.max(0,Nn.life-i/.09),Nn.material.opacity=Nn.life,Nn.scale.setScalar(Nn.k*(3.5+5*(1-Nn.life))||1),Nn.visible=Nn.life>0;for(let t=gd.length-1;t>=0;t--){let n=gd[t],s=n.t;if(n.t+=i,n.z+=e,n.t>.85){gd.splice(t,1);continue}if(Math.floor(s*22)!==Math.floor(n.t*22)){let r=n.t/.85;Dt(n.x+M(-.5,.5)*n.k,.8+3.1*r*n.k,n.z+M(-.4,.4),M(1.9,3.1)*n.k*(1-.35*r),M(1,1.8),.72,r<.35&&Math.random()<.5?"#6a3a20":"#1d1a19",M(-.5,.5),M(0,.7))}}for(;Sr.length>70;)Sr.shift();for(let t=Sr.length-1;t>=0;t--){let n=Sr[t];n.l-=i,n.vy-=17*i,n.x+=n.vx*i,n.y+=n.vy*i,n.z+=n.vz*i+e,n.y<n.s*.6&&(n.y=n.s*.6,n.vy*=-.32,n.vx*=.55,n.vz*=.55,n.w*=.4),n.r+=n.w*i,(n.l<=0||n.z>9)&&Sr.splice(t,1)}Sr.forEach((t,n)=>{Hi.compose(_n.set(t.x,t.y,t.z),Js.setFromAxisAngle(Ci.set(.6,.3,.74),t.r),Ci.set(t.s*1.3,t.s,t.s*.9)),dl.setMatrixAt(n,Hi)}),dl.count=Sr.length,dl.instanceMatrix.needsUpdate=!0}function OE(i){for(let e=Gi.length-1;e>=0;e--){let t=Gi[e];if(t.vy-=13*(t.g??1)*i,t.g<1){let n=Math.exp(-3.5*i);t.vx*=n,t.vy*=n,t.vz*=n}t.x+=t.vx*i,t.y+=t.vy*i,t.z+=t.vz*i,t.l-=i,le!=="load"&&(t.x-Nt.position.x)**2+(t.y-Nt.position.y)**2+(t.z-Nt.position.z)**2<22&&(t.l=0),t.y<an(t.x)&&(t.l=0,Math.random()<.13&&wn(t.x,t.z,.22+t.s*7)),t.l<=0&&Gi.splice(e,1)}Gi.forEach((e,t)=>{_n.set(e.vx,e.vy,e.vz);let n=_n.length();Js.setFromUnitVectors($o,_n.normalize());let s=e.s>.045;Hi.compose(_n.set(e.x,e.y,e.z),Js,Ci.set(e.s*(s?.5+.2*Math.sin(t*2.4):.5),e.s*(s?.62+Math.min(n,4)*.2:.6+Math.min(n,9)*.3),e.s*(s?.5+.2*Math.cos(t*1.7):.5))),Jc.setMatrixAt(t,Hi)}),Jc.count=Gi.length,Jc.instanceMatrix.needsUpdate=!0,_i.forEach((e,t)=>{e.g=Math.min(1,e.g+i*7),Js.setFromAxisAngle($o,e.r);let n=e.g<0?0:e.s*(.5+.5*e.g);Hi.compose(_n.set(e.x,an(e.x)+.004+t*25e-5,e.z),Js,Ci.set(n,1,n)),gi.setMatrixAt(t,Hi),eg.array[t]=e.kind,gi.setColorAt(t,e.soot?iv.setRGB(.1,.62,.55):iv.setRGB(e.c,e.c*e.c*.9,e.c*e.c*.9))}),gi.count=_i.length,gi.instanceMatrix.needsUpdate=eg.needsUpdate=gi.instanceColor.needsUpdate=!0;for(let e of oo){if(e.life<=0){e.o.visible=!1;continue}if(e.life-=i,e.rest)continue;e.v.y-=12*i,e.o.position.addScaledVector(e.v,i),e.o.rotation.x+=e.w.x*i,e.o.rotation.y+=e.w.y*i,e.o.rotation.z+=e.w.z*i;let t=an(e.o.position.x)+.08;!e.dry&&Math.random()<i*20&&ti(e.o.position.x,e.o.position.y,e.o.position.z,1,.6,[0,0,0]),e.o.position.y<t&&(e.o.position.y=t,e.hits++===0&&(e.dry||wn(e.o.position.x,e.o.position.z,.7),Z(e.dry?"clang":"thud",{vol:.18,rate:1.5})),e.v.multiplyScalar(.42),e.v.y=Math.abs(e.v.y)*.6,e.w.multiplyScalar(.45),e.v.length()<.5&&(e.rest=!0))}for(let e of eu){if(e.life<=0){e.o.visible=!1;continue}e.life-=i,e.v.y-=11*i,e.o.position.addScaledVector(e.v,i),e.o.rotation.x+=18*i,e.o.position.y<.03&&(e.o.position.y=.03,e.v.y=Math.abs(e.v.y)*.4,e.v.multiplyScalar(.6))}le==="menu"?(Tt.position.set(eo.x-.9,2.3,eo.z+1.1),Tt.intensity=22):Tt.intensity=Ge(Tt.intensity,0,Tt.intensity>120?9:15,i),jn.material.opacity=Ge(jn.material.opacity,0,20,i),er.material.opacity=Ge(er.material.opacity,0,22,i),ro.material.opacity=Ge(ro.material.opacity,0,13,i);for(let e of Fv){e.life>0&&(e.life-=i);let t=_t(e.life/(e.max||1),0,1);e.material.opacity=e.k?e.k*Math.sin(Math.PI*Math.sqrt(t)):0,e.position.y+=i*.6,e.position.x+=(e.vx||0)*i,e.position.z+=(e.vz||0)*i,e.scale.setScalar((e.s||1)*(1.9-t))}for(let e of os)Math.random()<i*9&&Dt(e.o.position.x+M(-.5,.5),M(1.6,2.6),e.o.position.z+e.dz,M(1.2,2),M(1,1.8),.5,"#26221f",M(-.2,.5))}var Ot={value:0},Sg=(i,e,t,n,s)=>{let r=new sc,o=new Ln(1,1);r.index=o.index,r.setAttribute("position",o.attributes.position),r.setAttribute("uv",o.attributes.uv);let a=new Float32Array(i*4);for(let c=0;c<i;c++)a.set([Math.random(),Math.random(),Math.random(),M(e,t)],c*4);r.setAttribute("s",new oi(a,4)),r.instanceCount=i;let l=new ut(r,n);return l.frustumCulled=!1,l.renderOrder=s,l.onBeforeRender=()=>{},Re.add(l),l},og=new jt({transparent:!0,depthWrite:!1,uniforms:{t:Ot,o:{value:1},w:{value:0}},vertexShader:"attribute vec4 s; uniform float t,w; varying float a; void main(){ float f = fract(s.y - t*s.w); vec3 p = vec3((s.x-.5)*19., f*11., -s.z*27.+8.); p += vec3(.035+w*.13,.34,0.)*position.y*(.8+s.w); p.x += f*(.9+w*4.); vec4 m = viewMatrix*vec4(p,1.); m.x += position.x*.010*(1.+ -m.z*.055); a = (.12+.26*position.y)*smoothstep(30.,8.,-m.z)*smoothstep(1.2,3.,-m.z); gl_Position = projectionMatrix*m; }",fragmentShader:"varying float a; uniform float o; void main(){ gl_FragColor = vec4(.40,.50,.64,a*o*.85); }"}),UE=Sg(Cn?520:900,.9,1.35,og,8),Bv=new jt({transparent:!0,depthWrite:!1,side:Ft,uniforms:{t:Ot,o:{value:0}},vertexShader:"attribute vec4 s; uniform float t; varying vec2 u; varying float c; void main(){ float f = fract(s.y - t*.07*s.w); vec3 p = vec3((s.x-.5)*16.+sin(t*1.3+s.z*30.)*.7+f*2., f*7., -s.z*24.+6.); float a = t*3.*s.w+s.x*40.; vec2 q = mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*.17; p += vec3(q.x, q.y*sin(a*.7), q.y*cos(a*.7)); u = uv; c = s.x; gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"varying vec2 u; varying float c; uniform float o; void main(){ vec2 q = u*2.-1.; if (abs(q.x) > 1.-q.y*q.y) discard; gl_FragColor = vec4(mix(vec3(.62,.32,.10),vec3(.74,.52,.16),c),.9*o); }"}),FE=Sg(Cn?50:90,.7,1.4,Bv,8),ag=new jt({transparent:!0,depthWrite:!1,uniforms:{t:Ot,o:{value:0},k:{value:1}},vertexShader:"attribute vec4 s; uniform float t, k; varying vec2 v; varying float a, f, q; void main(){ float c = t*(2.6+s.w*1.6)+s.x*17., n = floor(c); f = fract(c)*1.5; vec3 h = fract(sin(vec3(n*12.99+s.y*78.2, n*39.3+s.z*41.7, n*7.7+s.x*93.1))*43758.5); q = h.z*40.; float x = (h.x-.5)*13., z = 5.-pow(h.y, 1.25)*24., y = k > .5 && abs(x) > 1.96 ? .135 : .01, g = .13+.13*h.z; v = vec2(uv.x*2.-1., uv.y); vec4 p = viewMatrix*vec4(x, y, z, 1.); p.xy += vec2(position.x*g*1.7, (position.y+.5)*g); a = step(f, 1.)*smoothstep(26., 9., -p.z)*(.55+.45*h.x); gl_Position = projectionMatrix*p; }",fragmentShader:"varying vec2 v; varying float a, f, q; uniform float o; void main(){ float k = 0.; for (int i=0;i<6;i++){ float j = float(i), r = fract(sin(j*37.7+q)*913.1), x = (j/5.-.5)*1.7*(.5+.6*r)*(.25+f), y = (1.5+1.7*r)*f-(2.2+.9*r)*f*f; vec2 e = (v-vec2(x, y+.05))*vec2(1.7, 1.); k += smoothstep(.115, .02, length(e))*step(0., y+.04); } k += smoothstep(.55, 0., length((v-vec2(0.,.03))*vec2(1.,5.)))*(1.-f)*.6; if (k < .02) discard; gl_FragColor = vec4(vec3(.46,.56,.70), min(k, 1.)*a*o*(1.-f*.55)); }"}),BE=Sg(Cn?300:460,0,1,ag,3),kv=Array.from({length:7},(i,e)=>{let t=new fn(new Ui({map:vv,color:"#8fa6c0",transparent:!0,opacity:.2,depthWrite:!1,fog:!1}));return t.scale.set(17,5.5,1),t.position.set(M(-6,6),1.4,-15-e*5),t.renderOrder=5,Re.add(t),t}),kE=(()=>{let i=document.createElement("canvas");i.width=64,i.height=128;let e=i.getContext("2d");e.font="900 122px Arial",e.textAlign="center",e.lineJoin="round",e.lineWidth=16,e.strokeStyle="#140a08",e.strokeText("!",32,108),e.fillStyle="#fff",e.fillText("!",32,108);let t=new zr(i);return t.colorSpace=Ct,t})(),zE=Array.from({length:5},()=>{let i=new fn(new Ui({map:kE,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,fog:!1}));return i.renderOrder=9,i.visible=!1,Re.add(i),i}),GE={brute:2.45,guard:2.2,crawler:1.05,courier:2.15,tyre:1.5},to=new ut(Vs,il(rd,"#ff4a30",0));to.scale.set(1.15,1,17);to.renderOrder=5;Re.add(to);var zv=-1,cu=0,Fe=0,wd=0,le="load",xi=0,ao=!0,tu=1,xd=9,uu=50,sl=new N(0,1,0),eo=new N(0,3,-5),Dn=new N,En=new N;function Tg(){let i=innerWidth,e=innerHeight,t=i/e;On.setPixelRatio(Math.min(devicePixelRatio||1,Cn?1.75:2)*tu),On.setSize(i,e,!1),Zs.scale.x=$s.scale.x=t>1.2?1.6:1,Nt.aspect=t,uu=t<.8?58:46,xd=Math.max(3.25/(Math.tan(uu*Math.PI/360)*t),8.6),Nt.updateProjectionMatrix(),Pd(),Id=""}addEventListener("resize",Tg);var _d=i=>{let e=Nt.aspect>1;return En.set(wd+wt*.6*i,xd*((e?.55:.6)-.18*i)+(m?.bus&&e?1.5:0),xd*(.8-.22*i)),Dn.set(wd*.7+wt*.6*i,.3+.3*i+(Je?.5:0),-(e?4.6:xd*.17)*(1-i)),uu};function HE(i){let e=Nt.aspect<.8,t=uu,n=4.5;if(wd=Ge(wd,wt*.16,5,i),le==="intro")t=a2(),eo.copy(En),sl.copy(Dn),Nt.fov=t;else if(le==="menu"){let r=Math.sin(xi*.16)*.42-.18,o=e?5:4.6;En.set(Math.sin(r)*o+(e?0:-1.1),1.2+.12*Math.sin(xi*.3),.1-Math.cos(r)*o),Dn.set(e?0:1.35,e?.78:1.18,.1),t=e?44:38,n=3}else if(le==="leave"){_d(0);let r=xn(xi/3.2);En.x-=1.6*r,En.y-=1.2*r,En.z-=1.2*r,Dn.x-=1.6*r,Dn.z-=7*r,n=2.4}else if(le==="title"){t=_d(0);let r=1-xn(xi/1.9);En.lerp(_n.set(2.2,.9,-3.6),r*.9),Dn.lerp(_n.set(0,1.35,2),r*.9),n=30}else t=_d(le==="over"?xn(xi/2.2):0);ao&&le!=="intro"&&(eo.copy(En),sl.copy(Dn),Nt.fov=t,ao=!1),le!=="intro"&&(eo.lerp(En,1-Math.exp(-n*i)),sl.lerp(Dn,1-Math.exp(-n*i)),Nt.fov=Ge(Nt.fov,t,5,i)),Fe=Ge(Fe,0,8,i);let s=fi.wind*.025*Math.sin(Ot.value*2.1);Nt.position.set(eo.x+M(-1,1)*Fe*.05+s,eo.y+M(-1,1)*Fe*.05,eo.z),Ri=Ge(Ri,0,5,i),le==="play"&&(Nt.fov-=Ri*.9),Nt.lookAt(sl.x+M(-1,1)*Fe*.02+s,sl.y,sl.z),Nt.rotation.z+=fi.wind*.006*Math.sin(Ot.value*1.3),Nt.updateProjectionMatrix(),le==="play"&&(Nt.fov+=Ri*.9)}var Ys=[],Lt=(i,e="#ffb52e",t=1500)=>{Ys.push({t:i,c:e,l:t,m:t}),Ys.length>3&&Ys.shift()},Pt=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}},ui=i=>(i-2)*.35,Ei=(i,e)=>{let t=ne(i);e!==void 0&&(t.innerHTML=e),t.classList.remove("on"),t.offsetWidth,t.classList.add("on")},xu={oldman:"#8fa2c8",raincoat:"#f0bd2c",nurse:"#4fb0ab",butcher:"#efe7da",bouncer:"#c6e03a",cop:"#5b9bea",punk:"#ff4fa0",hunter:"#ff7d2e",ronin:"#b98cff",prepper:"#c9a56a",collector:"#ff6a5c",tourist:"#7fe06a"},Gv={runner:"runner",brute:"brute",courier:"bikebell",guard:"muffle",bride:"wail",crawler:"wheeze",gasser:"gurgle0"},Jo={oldman:"THE OLD MAN",raincoat:"THE GIRL IN THE RAINCOAT",nurse:"THE NURSE",butcher:"THE BUTCHER",bouncer:"THE BOUNCER",cop:"THE OFFICER",punk:"THE PUNK",hunter:"THE HUNTER",ronin:"THE RONIN",prepper:"THE PREPPER",collector:"THE COLLECTOR",tourist:"THE TOURIST"},Hv={oldman:"Spots the fast ones early",raincoat:"Throws you a shotgun",nurse:"Brings back the fallen",butcher:"Brings a knife to every stop",bouncer:"Hits back one time in five",cop:"Shoots a zombie now and then",punk:"BACKUP fills faster",hunter:"More ammo in every gun",ronin:"Cuts back six times in ten",prepper:"Sets a lane on fire now and then",collector:"Picks up the crates you miss",tourist:"Stuns them with the flash"},VE=i=>i.map(e=>`<span><b style="color:${xu[e]}">${e==="raincoat"?"RAINCOAT GIRL":Jo[e]}</b> ${Hv[e]}</span>`).join(""),lv={inspector:"INSPECTOR: CHANGES LANE",guard:"GUARD: BREAK THE SHIELD",groom:"NEWLYWEDS: HIT BOTH",courier:"COURIER: VERY FAST",gasser:"PETROL: SHOOT IT"},cv=new Set,Vv=()=>Vv.b||=new kn().setFromObject(qo.bus),no=(i,e,t)=>Bt.hit(i,e,t)||Ae.o.visible&&V0(Vv(),Ae.o.position.x,Ae.o.position.z,Ae.o.rotation.y,i,e,t);l0((i,e)=>no(Xt(i),e+Er,.4));var io={flare:["FLARE GUN","2 shots. Takes everyone around it","#ff6a3a"],hagle:["SHOTGUN","+2 shells","#ffb45a"],rifle:["AUTO RIFLE","14 rounds","#7af0dc"],liv:["REVIVE","One passenger comes back","#ff8a8a"],kaffe:["SLOW MOTION","Coffee","#e2ab70"],spray:["PUSH BACK","Shoves them back, then blows up among them","#bfe6ff"],mini:["MINIGUN","180 rounds. Finds them in every lane","#ffd23a"],kniv:["KNIFE","The next one who gets grabbed stabs back","#e4edf2"],stopp:["FULL BACKUP","The bus is ready","#ff7a5a"]},WE={},XE=i=>WE[i]||=Hs(384,84,(e,t,n)=>{let[s,,r]=io[i];e.font='900 50px "Roboto Condensed","Arial Narrow",Arial,sans-serif';let o=Math.min(t-40,e.measureText(s).width),a=(t-o)/2-18;e.fillStyle="#0c0907",e.beginPath(),e.roundRect?e.roundRect(a,4,o+36,n-8,12):e.rect(a,4,o+36,n-8),e.fill(),e.lineWidth=5,e.strokeStyle=r,e.stroke(),e.fillStyle=r,e.textAlign="center",e.textBaseline="middle",e.fillText(s,t/2,n/2+3,t-40)});function Ag(i,e,t=0,n=1){if(i.rag)return;let s=i.name==="brute"||i.name==="boss"?.6:1,r=n*s,o=1.7*i.o.scale.y,a=M(-1,1),l=Math.random()<.5?10:11,c=i.name==="crawler"?.55:0,h=M(.6,1.4),f=M(-1,1)*4.5,u=M(-2,2),d=-M(7,11);i.dead=0,i.vx=i.vz=i.vy=i.spin=0,Xy(i,(p,y)=>{let g=_t(y.y/o,0,1.1)+c,x=p===2||p===6?1:p===3||p===7?-1:0,v=new N(0,0,.5*(1-g*.4)),E=M(-.25,.25);return e==="bat"?(v.x+=t*r*(.5+4.2*g*g)+E,v.y+=r*(.5+1.5*g*h),v.z-=r*(.4+1.9*g*g)+x*a*1.2):e==="smash"?(v.y-=r*4.4*g,v.x+=E*2+a*.5*g,v.z+=r*(g>.7?-1.3:.9),p===l&&(v.z+=2)):e==="gun"?(v.z-=r*(.5+3*Math.exp(-((g-.76)**2)*9))*(1+x*a*.8),v.x+=a*.9*g+E,v.y+=.3*r*g,p===l&&(v.z+=1.4)):e==="bus"?(v.x+=u+E*3,v.y+=3.4+h*2.2+f*(g-.5)*.5,v.z+=d*(1+.25*(g-.5)*f*.3)):e==="throw"?(v.x+=t*r*(1.2+1.8*g),v.y+=.8*r,v.z+=n*(.4-1.6*g)):(v.x+=a*.5*g+E,v.z-=.5*g,p===l&&(v.z+=1.2)),v})}function qE(i){for(let e of Ii)if(e.grab===i){delete e.grab;let t=e.o.position;e.dead=0,Ag(e,"throw",t.x<0?-1:1,1.7),t.z<9&&ti(t.x,.9,t.z,40,5,[0,.7,.3],1.2)}}var Xc={oldman:[[.72,"clot"],[1.03,"jet"]],raincoat:[[.32,"spit"],[.57,"arc"],[.81,"spit"],[1.05,"pop"]],nurse:[[.33,"arc"],[.81,"jet"]],butcher:[[.66,"pop"]],bouncer:[[.38,"arc","mush1"],[.99,"sheet","mush3"]],cop:[[.36,"spit"],[.78,"jet"]],punk:[[.36,null,"thud"],[.9,"jet"]],hunter:[[.78,"drip"],[1.32,"jet"]],ronin:[[.31,"arc","slice"],[.82,"sheet","slice"]],prepper:[[.35,"spit"],[.65,"arc"],[.96,"jet"]],collector:[[.48,"spit"],[.96,"jet"]],tourist:[[.22,"spit"],[.54,"spit"],[.85,"arc"],[1.16,"jet"]]},YE={oldman:1.75,raincoat:1.5,nurse:1.35,butcher:1.5,bouncer:1.5,cop:1.4,punk:1.5,hunter:1.7,ronin:1.55,prepper:1.5,collector:1.5,tourist:1.45},Wv=(i,e)=>{delete i.held,i.dead=0;let t=i.o.position;Ag(i,"throw",Math.sign(t.x-e.o.position.x)||1,M(.6,1.1))};function KE(i,e,t,n){let s=i.o.position,r=i.prey,o=i.side,a=Xc[i.name].at(-1)[0];for(i.t+=e,s.x=Ge(s.x,t-o*.12,8,e),s.z=Ge(s.z,n,8,e),i.o.rotation.y=Ge(i.o.rotation.y,Math.PI-o*(i.t<a+.3?.72:0),14,e);i.cut<Xc[i.name].length&&i.t>=Xc[i.name][i.cut][0];){let[,l,c]=Xc[i.name][i.cut++],h=r?r.o.position:i.tyre||Je?.o.position||s,f=i.low?.45:1.25;Z(c||"stab"+(Math.random()*3|0),{vol:1.05,pan:_t(s.x*.3,-1,1)}),Fe=Math.max(Fe,2.2),Pt(20),!i.tyre&&l&&bg[l]({x:h.x-o*.1,y:f,z:h.z+.15},o*.8,M(.7,1.5)*(Cn?.65:1),r?.held===i?r:null),r&&r.held===i&&(i.cut===Xc[i.name].length?(Wv(r,i),i.name==="ronin"&&!i.low&&(r.b.head.scale.setScalar(.001),hi("g_head",h.x,1.7,h.z,-o*2.2,4.6,-1.4),r.spray=1.2,r.jet=3.4),l==="jet"&&(r.spray=1.1,r.jet=3.6),Z("splat1",{vol:.5})):r.go("hit",{once:!0,fade:.03,rate:1.5}))}i.t>=YE[i.name]&&(i.state="ok",i.o.rotation.y=Math.PI,i.prey=null)}var uv="",Ed=(i,e)=>{let t;do t=i+(Math.random()*e|0);while(t===uv);return uv=t},Xv=()=>Math.random()<.16?Ed("gurgle",2):Ed("moan",10),hv=1.5;function $E(i){if((hv-=i)>0)return;let e=[...xt.values()].filter(r=>r.z.d>.02&&r.z.d<1.05&&!r.z.side||r.z.d>.3);if(hv=M(.7,1.7)*_t(1.5-e.length*.09,.6,1.5),!e.length)return;let t=e[Math.random()*e.length|0],n=t.z,s=Gv[n.type];Z(s&&!["bikebell","runner"].includes(s)&&Math.random()<.6?s:Xv(),{vol:_t(.12+n.d*.34,.1,.46),rate:(n.type==="brute"?.72:n.type==="runner"?1.14:1)*M(.88,1.12),pan:ui(n.kol)})}var fv=["splat0","splat1","splat2","mush0","mush1","mush2","mush3","mush0","mush1","mush2","mush3"],dv="",ZE=()=>{let i;do i=fv[Math.random()*fv.length|0];while(i===dv);return dv=i},jo={spawn(i){if(fd(i.type),i.type==="tyre"){let n=Rn("tyre"),s=m.boss;n.position.set(Xt(i.kol),.6,zi(i.d)),Re.add(n),gn.set(i.id,{o:n,z:i,x0:Je?Je.o.position.x:0,t:0}),Z("bounce",{pan:ui(i.kol)});return}let e=gl(vE[i.type]||i.type);e.z=i,e.off=M(-.1,.1),TE(e,i),e.x=Xt(i.kol)+e.off,e.d0=i.d,e.o.position.set(e.x+(i.side||0)*4.4,0,zi(i.d)),e.wz=e.o.position.z,e.go(e.clip,{from:M(.8)}),xt.set(i.id,e);let t=Gv[i.type]||Xv();(i.type==="courier"||i.type==="runner"||Math.random()<.5)&&Z(t,{vol:i.type==="walker"?.2:i.type==="courier"?.5:.36,pan:ui(i.kol),delay:M(.3),rate:i.type==="courier"?M(.97,1.03):void 0}),lv[i.type]&&!cv.has(i.type)&&m.intro===0&&(cv.add(i.type),Lt(lv[i.type],"#ff8a6a",2600))},push(i){let e=xt.get(i.id);e&&(e.kick=(ie.melee?ie.side||M(-1,1):M(-1,1))*.8,e.push=.3,e.go("hit",{once:!0,fade:.04}),e.stun=.42)},hurt(i){let e=xt.get(i.id);if(e){e.go("hit",{once:!0,fade:.04,rate:1.6}),e.stun=.22;let t=e.o.position;qc(t.x,1.3,t.z+.2,0,"rifle","crawler"),Z("hit1",{vol:.4})}},clang(i){let e=xt.get(i.id);Z("clang",{vol:.5,rate:M(1.1,1.4)}),e&&Dt(e.o.position.x,1.2,e.o.position.z+.6,.5,.18,.9,"#ffe6a0",0,0,!0)},unshield(i){let e=xt.get(i.id);if(!e)return;e.ex.shield&&(e.ex.shield.visible=!1);let t=e.o.position;hi("shield",t.x,1.2,t.z+.5,M(-3,3),M(3,5),M(-3,1),!0),Z("clang",{vol:.9}),Fe=Math.max(Fe,2.6),Lt("SHIELD BROKEN")},swap(i){xt.get(i.id)&&Z("whistle",{vol:.45,pan:ui(i.kol)})},mad(i){Z("scream",{vol:.6,pan:ui(i.kol)}),Lt("NOW YOU MADE IT PERSONAL","#ff8a6a")},swing(i,e){ie.melee=!0,ie.gun="bat";{let s=i.type==="crawler",r=s||e&&Math.random()<.6?"smash":["swing","back","swing","back","smash"][Math.random()*5|0],o=r===ie.last&&!s?{swing:"back",back:"swing",smash:"back"}[r]:r;ie.last=o,ie.side={swing:-1,back:1,smash:0}[o],ie.go(o,{once:!0,fade:.03,from:.095,rate:1.05}),ie.busy=o==="smash"?.4:.35,yd=.22}let t=xt.get(i.id)?.o.position||gn.get(i.id)?.o.position||Je?.o.position||ie.o.position,n=i.type!=="tyre"&&!i.shield;if(Z("swing",{vol:.4}),n){let s={pan:ui(i.kol),rate:i.type==="brute"||!i.type?.78:void 0};Z(ZE(),{...s,rate:(s.rate||1)*M(.9,1.12),vol:e?1.25:1.05}),Z("hit"+(Math.random()*3|0),{...s,vol:.5})}else Z("bounce",{vol:.8,pan:ui(i.kol)});(i.type==="brute"||!i.type)&&Z("thud",{vol:.7}),Fe=Math.max(Fe,e?3.6:1.8),n&&ti(t.x,i.type==="crawler"?.45:1.5,t.z+.2,M(5,e?34:20),5,[(ie.side??-1)*.7,.45,-.1],1.1),e?(Z("perfect",{vol:.55,rate:1}),Lt("PERFECT","#8ff0dc",900),Pt(25)):Pt(14)},flare(i){ie.melee=!1,ie.gun="flare",ie.go("fire",{once:!0,fade:.03,rate:.9}),ie.busy=.42;let e=Xt(m.kol);wt=e,rn.t=0,rn.z=i,rn.from.set(e+.28,1.55,-1.1),rn.o.visible=!0,Tt.position.set(e+.2,1.6,-1.3),Tt.intensity=120,jn.position.set(e+.3,1.55,-1.1),jn.material.opacity=1,jn.scale.setScalar(2.4),Dt(e+.3,1.55,-1.3,1.2,1,.5),Z("flare",{vol:1}),Fe=Math.max(Fe,3),Pt(30)},can(i,e){Ad();let t=Rn("p_spray");t.scale.setScalar(1.15),Re.add(t),Ar={o:t,at:e,x:Xt(m.kol)+.42,to:[0,-9],late:0}},canboom({kol:i,d:e}){let t=Ar?.to[0]??Xt(i),n=Ar?.to[1]??zi(e);Ad(),ld(t,n,.85);for(let s=0;s<7;s++){let r=s*.9;Dt(t+Math.cos(r)*.7,M(.4,1.6),n+Math.sin(r)*.7,M(1.7,3),M(.9,1.4),1,"#ffffff",Math.cos(r)*2.2,Math.sin(r)*2.2)}hi("g_arm",t,1,n,M(-3,3),M(4,6),M(-2,2)),Z("boom",{vol:1.05,rate:1.18}),Z("clang",{vol:.6,rate:.7,delay:.03}),Pt([35,20,45]),Lt("KABLAM","#ff6a5a",900),Fe=Math.max(Fe,5.5),Ri=Math.max(Ri,3),wn(t,n,1.8)},flareboom({kol:i,d:e}){let t=Xt(i),n=zi(e);rn.o.visible=!1,ld(t,n,1.45),Tt.color.set("#ff7a4a"),Tt.intensity=95,Z("bigboom",{vol:1.25}),Pt([50,30,90]),Lt("KABOOM","#ff7a3a",1100),ss=Math.max(ss,.7),Ri=Math.max(Ri,6),so=Math.max(so,130),Fe=Math.max(Fe,12),wn(t,n,2.4);for(let s=0;s<14;s++){let r=M(6.3),o=M(2,7);di.push({x:t,y:M(.3,1.2),z:n,vx:Math.cos(r)*o,vy:M(2,8),vz:Math.sin(r)*o,l:M(.6,1.5)})}for(let s=0;s<7;s++){let r=s*.9,o=M(.6,1.5);Dt(t+Math.cos(r)*o,M(.2,.9),n+Math.sin(r)*o,M(1.4,2.4),M(.5,1),.9,s%2?"#ff5a22":"#ffc45a",0,0,!0)}hl.push({x:t,z:n,l:2.6})},calm(){document.body.classList.remove("rage"),Lt("BACK TO WORK","#e0b080",900)},shotgun(i){ie.melee=!1,ie.gun="shotgun",ie.go("fire",{once:!0,fade:.03}),ie.busy=.3,pv(i,1),Z("shotgun"),Z("pump",{vol:.55,delay:.26}),setTimeout(X0,330),Fe=4.6,Pt([20,20,35])},rifle(i){ie.melee=!1,ie.gun="rifle",ie.go("fire",{once:!0,fade:.02,rate:2.2}),ie.busy=.14,pv(i,.55),Z("rifle",{vol:.62}),X0(),Fe=Math.max(Fe,1.3),Pt(8)},kill(i,e,t){if(i.type!=="tyre"&&fd(i.type,1),i.type==="tyre"){let u=gn.get(i.id);if(u&&Je&&(e==="bat"||e==="perfect")){gn.delete(i.id),gn.set("b"+i.id,u),u.back=0,u.from=u.o.position.clone();return}u&&(gn.delete(i.id),Re.remove(u.o),hi("tyre",u.o.position.x,.8,u.o.position.z,M(-5,5),M(4,7),M(-9,-4),!0));return}let n=xt.get(i.id);if(!n)return;xt.delete(i.id);let s=n.o.position,r=i.type==="crawler",o=r?.4:i.type==="brute"?1.5:1.25,a=e==="bat"||e==="perfect",l=a?ie.side??-1:0;if(Math.random()<.5&&Z(Ed("death",4),{vol:.34,rate:(i.type==="brute"?.7:1)*M(.88,1.15),pan:ui(i.kol),delay:.03}),e==="knife")return;if((t||Math.random()<.6)&&wn(s.x,s.z-.3,t?2.2:M(.7,1.8)),(e==="shotgun"||e==="rifle")&&Z("splat"+(Math.random()*3|0),{vol:.4,delay:.07,pan:ui(i.kol)}),t&&(Md++,Jf()&&D0(),RE(s.x,o,s.z),Md%2&&ig(1),Z("gore"+(Math.random()*2|0),{vol:e==="bat"||e==="perfect"?.95:.6,delay:e==="bat"||e==="perfect"?0:.08,pan:ui(i.kol)}),Fe=Math.max(Fe,3.4)),n.ex.bike?.visible&&(n.ex.bike.visible=!1,Z("bellding",{vol:.55,delay:.32,rate:M(.9,1),pan:ui(i.kol)}),hi("bike",s.x,.7,s.z,M(-3,3),M(3,6),M(-5,-1),!0)),n.ex.shield?.visible&&(n.ex.shield.visible=!1,hi("shield",s.x,1.2,s.z,M(-3,3),4,-3,!0)),e==="shotgun"||e==="blast"||i.type==="gasser"||t&&e!=="bus"||e==="bus"&&Math.random()<.45){let u=e==="bus"?2.1:e==="blast"||i.type==="gasser"?1.7:e==="shotgun"?1.35:1;["g_head","g_arm","g_arm","g_leg","g_leg","g_chest"].forEach((d,p)=>{r&&d==="g_leg"||hi(d,s.x+M(-.2,.2),o+[.45,.15,.1,-.6,-.6,0][p]*(r?.2:1),s.z,(M(-2.6,2.6)+l*2)*u,M(2,5.2)*u,M(-5.5,-1)*u)}),t&&ti(s.x,o,s.z,60,6,[l*.6,.6,-.7],1.35),qc(s.x,o,s.z,l,e,i.type),Pi(n);return}let c=e==="bus"?4:1;n.vx=(l||(e==="bus"?M(-1,1):0))*M(1.2,2.2)*(i.type==="brute"?.4:1)*c,n.vz=-M(1.4,2.4)*c,n.vy=e==="bus"?M(3,6):0;let h=n.vx,f=n.vz;if(Ag(n,e==="bus"?"bus":a?ie.side===0?"smash":"bat":["rifle","cop","mini"].includes(e)?"gun":"drop",l,e==="perfect"?M(1.5,2):e==="bat"?M(.9,1.4):e==="mini"?M(1,1.5):M(.8,1.2)),n.vx=h,n.vz=f,Ii.push(n),e==="perfect"||e==="bat"&&Math.random()<.3)n.b.head.scale.setScalar(.001),hi("g_head",s.x,r?.5:o+.4,s.z,l*M(3,5),M(3,5),M(-3.5,-1)),n.spray=M(.5,1);else if(Math.random()<.28){let u=Math.random()<.5?"L":"R";EE(n,"uarm"+u),hi("g_arm",s.x,o+.2,s.z,l*M(1,4)+M(-1,1),M(2,5),M(-4,-1))}qc(s.x,o+.2,s.z,l,e,i.type,n),wn(s.x+n.vx*.34,s.z+n.vz*.3,M(.8,1.7),.34,Math.random()<.5?ng:lu,jc(n.vx,n.vz))},growl(i){Z(Ed("growl",4),{vol:.42,rate:(i.name==="brute"?.68:i.name==="runner"?1.18:1)*M(.9,1.1),pan:ui(i.z.kol)})},boom(i){ld(Xt(i.kol),zi(i.d),1.1),Z("boom",{vol:1.15,rate:M(.92,1.06)}),so=Math.max(so,90),hl.push({x:Xt(i.kol),z:zi(i.d),l:1.8}),Pt([40,30,60]),Lt("BOOM","#ff8a4a",900)},gorefeast(){Md=0,Ot.value-Td>.9&&!Jf()&&(Qf(),Ri=Math.max(Ri,5)),Z("thunder",{vol:.35,rate:1.5}),Z("gore0",{vol:1.1,rate:.8}),ig(4),Pt([30,20,60])},combo(i){if(Lt(i+" IN A ROW","#8ff0dc"),i>=100)return Ov(i);let e={10:"ON A ROLL",20:"NO BRAKES",30:"FULL SPEED",50:"UNSTOPPABLE",75:"OUT OF CONTROL"}[i];e&&ad(i>=50?2:i>=20?1:0,e,i+" in a row")},multi(i){ad(i===4?0:1,{4:"MULTIKILL",5:"MASSACRE",6:"CLEAN SWEEP"}[i],{4:"Four at once",5:"Five at once",6:"Backup got them all"}[i])},perfects(i){ad(i>=8?2:i>=5?1:0,"PERFECT x"+i,"Dead on time")},lost(i,e){_v("f:"+e),ou("x:"+e);let t=$e[e],n=xt.get(i.id);xt.delete(i.id);let s=gn.get(i.id);if(s&&(gn.delete(i.id),s.z={d:9},s.gone=1,gn.set("x"+i.id,s)),t.state="taken",t.t=0,t.go("taken",{once:!0,fade:.1}),n){if(n.grab=t,n.dead=0,Ii.push(n),n.ex.bike&&(n.ex.bike.visible=!1),n.ex.shield?.visible){n.ex.shield.visible=!1;let r=n.o.position;hi("shield",r.x,1.1,r.z,(r.x<0?-1:1)*2.6,3.4,-1.5,!0)}n.go(n.c.grab?"grab":"walk",{fade:.1})}Z(e==="oldman"?"scream2":"scream",{vol:.95}),Z("hit2",{vol:.7,delay:.25}),Z("munch",{vol:.6,delay:.7,pan:_t(t.o.position.x*.3,-1,1)}),Fe=6,Ei("hurt"),Pt([80,40,120,40,80]),Ei("scream",Rc()?`<b>${Jo[e]}</b><i>got eaten. Hold the line!</i>`:`<b>NOBODY LEFT</b><i>${m.lv==="night"?"The bus is empty.":"The line is lost. Back to stop 1."}</i>`),m.over&&y2()},slip(i){let e=xt.get(i.id);e&&(xt.delete(i.id),e.grab=null,e.dead=0,Ii.push(e))},stab(i,e,t){let n=$e[e],s=xt.get(i.id),r=gn.get(i.id),o=n.slot>.5?-1:1;if(xt.delete(i.id),Object.assign(n,{state:"stab",t:0,cut:0,side:o,prey:s||null,low:i.type==="crawler"||!!r,tyre:null}),e!=="bouncer"&&n.wear("knife",e==="ronin"?cl("katana",1.12,.06):cl(e==="butcher"?"cleaver":"knife")),n.go(n.low?"stablow":"stab",{once:!0,fade:.08}),r&&(gn.delete(i.id),n.tyre={x:r.o.position.x,z:r.o.position.z},Re.remove(r.o),hi("tyre",r.o.position.x,.5,r.o.position.z,M(-1,1),1.5,-1,!0),Z("hiss",{vol:.7,delay:.3})),s){if(s.held=n,s.dead=0,Ii.push(s),s.ex.bike&&(s.ex.bike.visible=!1),s.ex.shield?.visible){s.ex.shield.visible=!1;let a=s.o.position;hi("shield",a.x,1.2,a.z,o*3,4,-2,!0)}s.go(s.c.idle?"idle":"walk",{fade:.1,rate:1})}e==="bouncer"?Z("swing",{vol:.8,delay:.2}):e==="ronin"?Z("katana",{vol:.95,rate:1}):Z("shing",{vol:.85}),Lt(e==="ronin"?"CUT DOWN":t?"NOT TONIGHT":e==="bouncer"?"HIT BACK":"STABBED BACK","#dfe8ee",1600),Ei("scream",`<b style="color:#9ff0c0">${Jo[e]}</b><i>${e==="bouncer"?"clubbed it":e==="butcher"?"chopped it":e==="ronin"?"cut it down":"stabbed it"} and survived</i>`),Fe=Math.max(Fe,2.5),Pt([15,30,30])},cop(i){let e=$e.cop;!e||e.state!=="ok"||(e.shootT=1.1,e.mark=i.id!==void 0?xt.get(i.id)||null:Je,e.go("shoot",{once:!0,fade:.1}))},copshot(i){let e=$e.cop,t=xt.get(i.id);if(!e?.ex.pistol||!t)return;let n=e.ex.pistol.getWorldPosition(new N),s=t.o.position,r=i.type==="crawler"?.4:1.35;Z("pistol",{vol:.9,rate:.95+Math.random()*.1,pan:_t(n.x*.3,-1,1)}),ro.position.set((n.x+s.x)/2,(n.y+r)/2,(n.z+s.z)/2),ro.lookAt(s.x,r,s.z),ro.scale.set(1,1,Math.hypot(s.x-n.x,r-n.y,s.z-n.z)),ro.material.opacity=.95,jn.position.copy(n),jn.position.z-=.3,jn.material.opacity=1,jn.scale.setScalar(.9),Dt(n.x,n.y,n.z-.35,.4,.5,.4),Fe=Math.max(Fe,.8)},molotov(i){let e=$e.prepper;!e||e.state!=="ok"||(e.shootT=1.2,e.mark=i.t?xt.get(i.t.id)||null:Je,e.ex.bottle.visible=!0,e.go("throw",{once:!0,fade:.1}),mn={m:i,t:0,out:!1},Z("lighter",{vol:.8,delay:.12}))},molhit(i){mn&&(mn.o.visible=!1),mn=null;let e=Xt(i.kol);ol.q=i,ol.t=0,ol.x=e,ol.o.visible=!0,Tt.position.set(e,1.4,i.z),Tt.intensity=120,hl.push({x:e-1.1,z:i.z,l:.9},{x:e+1.1,z:i.z,l:.9}),Z("molotov",{vol:1.05,pan:ui(i.kol)}),Fe=Math.max(Fe,3.5),Pt([30,20,30]),Lt("MOLOTOV","#ffb04a",1100);for(let t=0;t<14;t++){let n=M(6.3),s=M(1,4);di.push({x:e,y:.4,z:i.z,vx:Math.cos(n)*s,vy:M(2,6),vz:Math.sin(n)*s,l:M(.4,1.1)})}_i.push({x:e,z:i.z,s:2.3,r:M(6.3),g:0,kind:1,c:1,soot:!0})},fireout(){ol.q=null},back(i){let e=$e[i];qE(e),e.reset(),vg(e),e.o.rotation.y=Math.PI,e.state="ok",e.o.position.set(e.slot*2.2,0,7.5),e.go("walk",{rate:2})},drop(i){_v("p:"+i.type);let e=new Vt,t=Rn(i.type==="flare"?"p_hagle":"p_"+i.type),n={flare:"#ff5a2a",liv:"#ff5a5a",hagle:"#ffb45a",rifle:"#7af0dc",kaffe:"#d9a066",spray:"#bfe6ff",kniv:"#e4edf2",stopp:"#ff6a4a",mini:"#ffd23a"}[i.type];e.add(t);let s=new ut(Vs,il(wi,n,.75));s.scale.set(1.7,1,1.7),s.position.y=.02,s.renderOrder=3;let r=new fn(Ws(wi,n,.42));if(r.scale.set(.7,3.4,1),r.position.y=1.3,e.add(s,r),["hagle","rifle","flare","mini"].includes(i.type)){let a=i.type==="flare",l=i.type==="mini"?Iv():Rn(a?"flaregun":i.type==="hagle"?"shotgun":"rifle");l.scale.setScalar(a?1.75:1.02),l.rotation.set(a?1.2:.35,0,Math.PI/2),l.position.set(a?.3:.4,a?.5:.47,.1),t.add(l)}let o=new fn(new Ui({map:XE(i.type),transparent:!0,depthTest:!1,depthWrite:!1,fog:!1}));o.renderOrder=8,o.position.y=1.25,e.add(o),e.scale.setScalar(1.12),t.rotation.y=M(-.5,.5),e.position.set(Xt(i.kol),an(Xt(i.kol)),zi(i.d)),Re.add(e),Qn.set(i.id,{o:e,d:i,tag:o})},pickup(i){ou("p:"+i.type);let e=Qn.get(i.id);e&&(Re.remove(e.o),Qn.delete(i.id));let t=i.type,n=[io[t][0],io[t][2]],s={hagle:`+${Si().hagle} shells`,rifle:`${Si().rifle} rounds`,flare:`${Si().flare} shots. Takes everyone around it`}[t];if(Lt(...n),Pt([10,15,10]),Ei("got",`${["hagle","rifle","flare","kniv","mini"].includes(t)?`<img src="assets/w_${{hagle:"shotgun",kniv:"knife"}[t]||t}.webp" alt="">`:""}<b style="color:${io[t][2]}">${io[t][0]}</b><i>${s||io[t][1]}</i>`),t==="liv")Z("heal",{rate:1});else if(t==="kaffe")Z("slurp");else if(t==="spray"){Z("spray");for(let r=0;r<9;r++)Dt(wt+M(-2.4,2.4),M(.4,1.4),M(-3,-.4),M(1.4,2.4),M(.7,1.2),.8,"#eef6fc",M(-1,1),M(-7,-3))}else t==="kniv"?Z("shing",{vol:.7}):Z("pickup",{rate:1}),(t==="hagle"||t==="rifle")&&Z("pump",{vol:.7,delay:.1}),t==="mini"&&(Z("legend",{vol:.8}),ad(1,"MINIGUN","Hold on"),Pt([30,30,30,30,90])),t==="stopp"&&Z("pling",{delay:.1})},spinup(){Z("minispin",{vol:.9})},spindown(){Z("minidown",{vol:.85}),Vo=0},mini(i,e){let t=xt.get(i.id),n=t?t.o.position:gn.get(i.id)?.o.position||Je?.o.position;if(!n)return;ie.melee=!1,ie.gun="mini",ie.busy=.12,ie.go("gunwalk",{fade:.08,rate:.5}),wt=Xt(m.kol),Vo=.16,Kv=Math.atan2(n.x-wt,-(n.z-Er)),Ot.value-mv>.42&&(mv=Ot.value,Z("mini",{vol:.95,rate:1}));let s=qs.b.localToWorld(_n.set(0,.64,0)),r=s.x,o=s.y,a=s.z,l=i.type==="crawler"?.35:i.type==="brute"?1.4:1.15,c=e%5<2,h=n.x+(c?M(-.9,.9):M(-.12,.12)),f=c?.02:l+M(-.35,.35),u=n.z+(c?M(-1.2,1.6):.1);QE(r,o,a,h,f,u),jn.position.set(r,o,a-.12),jn.material.opacity=1,jn.scale.setScalar(M(1.3,2.4)),Tt.color.set("#ffc46a"),Tt.position.set(r,o+.1,a-.5),Tt.intensity=M(50,95),e2(h,f+.06,u,c?M(.55,1):M(.35,.6));let d=c?10:5;for(let p=0;p<d;p++){let y=M(1.5,5.5),g=M(6.3);di.push({x:h,y:f+.03,z:u,vx:Math.cos(g)*y*.8,vy:M(1.4,c?6:3),vz:Math.sin(g)*y*.8+1.2,l:M(.2,.55),k:1.7})}c?(t2(h,u),Dt(h,.2,u,M(.5,.9),M(.25,.45),.62,"#8f867c",M(-.4,.4),M(0,.8)),e%6===1&&Sr.push({x:h,y:.08,z:u,vx:M(-2,2),vy:M(2,5),vz:M(-.5,2.5),s:M(.018,.045),r:M(6),w:M(-12,12),l:1.2}),e%4===1&&Z("ricochet",{vol:.32,rate:M(.8,1.35),pan:ui(i.kol??2)})):(ti(h,f,u,Cn?4:7,M(1.6,3.2),[M(-.4,.4),.5,-.7],.8),t&&(t.kick=M(-.55,.55),e%2===0&&(t.go("hit",{once:!0,fade:.03,rate:2.2}),t.stun=.12))),e%2===0&&X0(),Fe=Math.max(Fe,1.9),e%5===0&&Pt(12)},fetch(i){let e=$e.collector,t=Qn.get(i.id);!e||e.state!=="ok"||(e.shootT=.98,e.mark=null,e.fetch=i,e.go("pick",{once:!0,fade:.1}))},fetched(i){let e=$e.collector,t=Qn.get(i.id);e&&(e.fetch=null),Lt("GOT IT FOR YOU","#ff9a8c",1200),Z("swing",{vol:.5}),t&&(Qn.delete(i.id),t.tag.visible=!1,pl.push({o:t.o,t:0,from:[t.o.position.x,.8,t.o.position.z]}))},snap(){let i=$e.tourist;!i||i.state!=="ok"||(i.shootT=1.05,i.mark=null,i.go("snap",{once:!0,fade:.1}),Z("camwind",{vol:.6}))},flashed(i){let e=$e.tourist;if(Z("camera",{vol:1}),e?.ex.camera){let t=e.ex.camera.getWorldPosition(new N);Nn.position.copy(t),Nn.life=1,Nn.k=.9,Tt.color.set("#e8f0ff"),Tt.position.set(t.x,t.y+.4,t.z-1.4),Tt.intensity=130}ss=Math.max(ss,1.5),Pt([20,10,20]),Lt("SAY CHEESE","#eaf4ff",1200);for(let t of i){let n=xt.get(t.id);n&&(n.stun=1.9,n.go("hit",{once:!0,fade:.06,rate:.32}))}},dropgone(i){let e=Qn.get(i.id);e&&(e.gone=1)},toss(i){let e=Qn.get(i.id);e&&(e.fly=0,e.from=$e.raincoat.o.position.clone()),Lt("SHOTGUN INCOMING","#ffb45a",2e3),Z("swing",{vol:.5}),Z("thud",{vol:.35,delay:.6,rate:1.5})},move(){Z("step"+(Math.random()*2|0),{vol:.6})},lightning(){fi.rain&&(nu=1,Z("thunder",{vol:.8,delay:.35,rate:1}))},slowend(){Lt("BACK TO WORK","#e0b080",900)},charged(){Lt("BACKUP READY","#ff8a6a",2200),Ko("ram",0)||Ei("scream","<b>BACKUP READY</b><i>Press BACKUP. The bus runs over everyone in the street.</i>"),Z("pling",{rate:1.25})},bus(){wr("ram",1),Z("backup",{vol:1.15,rate:1}),qt.blind("EXPRESS"),Pt([30,60,200])},bump(){Z("thud",{vol:.3,rate:1.3}),Fe=Math.max(Fe,1.2),Pt(12)},hold(){Lt("HOLD THE DOORS","#8ff0dc",3e3),Z("pling"),Z("hiss",{delay:.3})},board(i,e){let t=$e[i];t.state="board",t.t=0,Lt("ONE ABOARD +"+e,"#8ff0dc",1200)},cleared(){x2()},boss(i,e){if(e==="enter")fd("boss"),Je=gl("boss"),Je.o.scale.setScalar(1.12),Je.x=0,Je.o.position.set(0,0,-30),Je.go("walk"),Lt("THE DISPATCHER","#ff6a5a",3600),Ei("scream","<b>THE DISPATCHER</b><i>You are not on the roster.</i>"),Z("roar",{vol:.7}),ne("bossbar").hidden=!1;else if(Je){let t={roar:["roar",1.7],throw:["throw",1],aim:["idle",0],windup:["roar",1],charge:["walk",0],stun:["hit",.7],retreat:["walk",0]}[e];t&&(t[1]?Je.go(t[0],{once:!0,rate:e==="throw"&&i.hp<i.max/2?1.25:e==="windup"?1.6:1}):Je.go(t[0],{rate:e==="charge"?2.6:1})),(e==="roar"||e==="windup")&&Z(e==="roar"?"roar":"roar2")}},aim(i,e){zv=i,cu=e?1.5:1.1,e?Lt("HIT HIM!","#ff6a5a",1300):m.told||(m.told=!0,Lt("HIT THE TYRES","#ffb52e",3e3),Ei("scream","<b>HIT THE TYRES</b><i>Stand in front of them. They fly back at him.</i>"))},bosshit(i,e){if(!Je)return;let t=Je.o.position;e==="rifle"?ti(t.x,1.9,t.z+.6,M(6,16),5,[0,.4,-.6],1.3):qc(t.x,1.9,t.z+.6,M(-.8,.8),e,"brute"),e!=="rifle"?(Je.go("hit",{once:!0,fade:.04,rate:.8}),Z("roar2",{vol:.8}),Fe=Math.max(Fe,4)):Z("hit1",{vol:.35})},bossdead(){fd("boss",1),Je&&(Je.go("die",{once:!0,rate:.7}),Je.dead=1,ld(Je.o.position.x,Je.o.position.z,1.3)),Z("roar",{rate:.7}),Z("boom",{delay:.5}),ne("bossbar").hidden=!0,Xs=.001,Lt("SUNRISE","#ffe08a",4e3),An("dawn"),cu=0},leg(i,e){e&&ou("f:"+e),ne("fade").classList.add("on"),Z("hiss"),Ho={n:i,f:e,t:.42}},go(){}},nu=0,Ho=null;function pv(i,e){Tt.color.set("#ffcf86");let t=(xt.get(i.id)||gn.get(i.id)||Je)?.o.position||ie.o.position,n=Xt(m.kol);wt=n,Tt.position.set(n+.1,1.6,-1.2),Tt.intensity=95*e,jn.position.set(n+.3,1.5,-1),jn.material.opacity=1,jn.scale.setScalar(e>.8?2.1:1.2),e>.8&&Dt(n,1.5,-1.4,.9,.9,.4);let s=Math.max(.5,-1.1-t.z);er.position.set(n,1.38,-1.1-s/2),er.scale.set(1,1,s),er.material.opacity=e>.8?.5:.95}var yd=0,lg=7,qv=4,Gd=(lg-1)*qv+1,Qr=[],xl=new nn,Yv=new Float32Array(Gd*6),cg=new Float32Array(Gd*2);xl.setAttribute("position",new hn(Yv,3));xl.setAttribute("k",new hn(cg,1));xl.setIndex(Array.from({length:Gd-1},(i,e)=>[e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2]).flat());var hu=new ut(xl,new jt({transparent:!0,depthWrite:!1,side:Ft,vertexShader:"attribute float k; varying float v; void main(){ v = k; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float v; void main(){ gl_FragColor = vec4(.80,.84,.92, v*v*.24); }"}));hu.frustumCulled=!1;hu.visible=!1;Re.add(hu);var JE=(i,e,t,n,s)=>.5*(2*e+(t-i)*s+(2*i-5*e+4*t-n)*s*s+(3*e-i-3*t+n)*s*s*s);function jE(i){if(yd=Math.max(0,yd-i),yd>0&&ul.visible?(ie.o.updateMatrixWorld(!0),Qr.unshift([ul.localToWorld(new N(0,.7,0)),ul.localToWorld(new N(0,.34,0))])):(Qr.pop(),Qr.pop()),Qr.length>lg&&(Qr.length=lg),hu.visible=Qr.length>2,!hu.visible)return;let e=Qr.length,t=n=>Qr[_t(n,0,e-1)];for(let n=0;n<Gd;n++){let s=n/qv,r=Math.min(Math.floor(s),e-1),o=r>=e-1?0:s-r,[a,l,c,h]=[t(r-1),t(r),t(r+1),t(r+2)];for(let u=0;u<2;u++)for(let[d,p]of[[0,"x"],[1,"y"],[2,"z"]])Yv[n*6+u*3+d]=JE(a[u][p],l[u][p],c[u][p],h[u][p],o);let f=Math.max(0,1-s/(e-1));cg[n*2]=f,cg[n*2+1]=f*.2}xl.attributes.position.needsUpdate=xl.attributes.k.needsUpdate=!0}var Vo=0,mv=-9,Kv=0,iu=0,q0=0,pl=[],ug=Array.from({length:5},()=>{let i=er.clone();return i.material=er.material.clone(),i.material.color.set("#ffd98a"),Re.add(i),i}),gv=0;function QE(i,e,t,n,s,r){let o=ug[gv=(gv+1)%ug.length];o.position.set((i+n)/2,(e+s)/2,(t+r)/2),o.lookAt(n,s,r),o.scale.set(1.5,1.5,Math.hypot(n-i,s-e,r-t)),o.material.opacity=1}var hg=Array.from({length:9},()=>{let i=new fn(new Ui({map:wi,color:"#ffdf9a",transparent:!0,opacity:0,depthWrite:!1,blending:ji,fog:!1}));return i.life=0,Re.add(i),i}),xv=0;function e2(i,e,t,n){let s=hg[xv=(xv+1)%hg.length];s.position.set(i,e,t),s.scale.set(n,n*M(.8,1.5),1),s.life=1}var $v=70,Ks=[],Yo=new qn(new Jl(1,7).rotateX(-Math.PI/2),new Yn({color:"#0d0c0c",roughness:1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),$v);Yo.frustumCulled=!1;Yo.count=0;Yo.receiveShadow=!0;Re.add(Yo);var t2=(i,e)=>{Ks.push({x:i,z:e,s:M(.05,.1),r:M(6)}),Ks.length>$v&&Ks.shift()};function n2(i,e){for(let n of hg)n.life=Math.max(0,n.life-i/.1),n.material.opacity=n.life,n.visible=n.life>0;for(let n of ug)n.material.opacity=Ge(n.material.opacity,0,30,i);let t=ie.gun==="mini";Vo=Math.max(0,Vo-i),q0=Ge(q0,t&&m?.mini>0?Vo>0?34:14:0,5,i),qs.b.rotation.y+=q0*i,iu=Ge(iu,t&&Vo>0?Kv:0,Vo>0?22:6,i);for(let n=Ks.length-1;n>=0;n--)Ks[n].z+=e,Ks[n].z>9&&Ks.splice(n,1);Ks.forEach((n,s)=>{Hi.compose(_n.set(n.x,an(n.x)+.02,n.z),Js.setFromAxisAngle($o,n.r),Ci.set(n.s,1,n.s*1.25)),Yo.setMatrixAt(s,Hi)}),Yo.count=Ks.length,Yo.instanceMatrix.needsUpdate=!0;for(let n=pl.length-1;n>=0;n--){let s=pl[n];s.t+=i/.42;let r=Math.min(1,s.t);s.o.position.set(Ke(s.from[0],wt,r),Ke(s.from[1],1.1,r)+Math.sin(Math.PI*r)*1.3,Ke(s.from[2],Er,r)),s.o.rotation.y+=9*i,s.o.scale.setScalar(1-.55*r),r>=1&&(Re.remove(s.o),pl.splice(n,1))}}a0((i,...e)=>jo[i]&&jo[i](...e));var Wo=.8,ki=0,cd=0,i2=(i,e)=>{let t=n=>no(n,e+.3,.36)||no(n,e-.5,.36)||no(n,e-1.3,.36)||no(n,e-2.4,.36)||no(n,e-3.5,.36);if(!t(i))return i;for(let n=1;n<14;n++)for(let s of i>0?[-1,1]:[1,-1]){let r=i+s*n*.3;if(Math.abs(r)<2.8&&!t(r))return r}return i};function s2(i,e,t){let n=br?br.x:e&&!["menu","intro"].includes(le)?Xt(e.kol):0,s=wt;le!=="intro"&&(wt=br?wt+_t(n-wt,-3.4*i,3.4*i):Ge(wt,n,26,i),od=Ge(od,(wt-s)/Math.max(i,.001),14,i),ie.o.position.x=wt,ie.o.position.y=Ge(ie.o.position.y,an(wt)-.008,22,i),ie.o.rotation.set(0,Math.PI-_t(od*(br?.4:.05),-1.3,1.3),_t(od*.022,-.22,.22)*-1),br&&Math.abs(wt-n)<.05&&(ie.o.visible=!1));let r=e&&le==="play"?e.shot?"flare":Ic()||"bat":ie.gun||"bat",o=Wo<.12&&le!=="menu"&&!br;r!=="bat"&&!(ie.melee&&ie.busy>0)&&(ie.gun=r),ie.busy>0?ie.busy-=i:le!=="intro"&&(ie.gun=r,le!=="over"&&ie.go(r==="bat"?o?"idle":"walk":"gunwalk",{fade:.16,rate:br?2:le==="menu"?.8:r!=="bat"&&o?.25:1.1})),ul.visible=ie.gun==="bat",Kc.visible=ie.gun==="shotgun",$c.visible=ie.gun==="rifle",Zc.visible=ie.gun==="flare",qs.visible=ie.gun==="mini",ie.mx.update(i);{let f=ie.gun!=="bat",u=ie.busy>0;cd=Ge(cd,f?u?-.42:-.68:0,u?26:9,i),Math.abs(cd)>.01&&ie.b.chest.rotateY(cd),Math.abs(iu)>.01&&(ie.b.hips.rotateY(-iu*.35),ie.b.chest.rotateY(-iu*.65))}let a=e&&t&&e.z.some(f=>f.d>.82&&f.kol!==e.kol);if(le!=="intro")for(let f of at){let u=$e[f];if(u.state==="gone")continue;let d=u.o.position;if(u.state==="ok"){let p=le==="menu",y=p?u.slot*1.35:u.fetch?Xt(u.fetch.kol)-.2:i2(u.slot+wt*.22,d.z),g=p?1.35+(u.z0-2.6)*1.2:u.fetch?_t(zi(u.fetch.d)+.75,1.5,u.z0):u.z0;if(u.fetch&&(d.x=Ge(d.x,y,8,i),d.z=Ge(d.z,g,7,i)),d.x=Ge(d.x,y,no(d.x,d.z-.8,.36)?9:2.4,i),d.z=Ge(d.z,g,2.2,i),u.shootT>0){u.shootT-=i;let x=u.mark?.o.position;if(x){let v=Math.atan2(x.x-d.x,x.z-d.z);v<0&&(v+=2*Math.PI),u.o.rotation.y=Ge(u.o.rotation.y,u.shootT>.3?v:Math.PI,12,i)}u.shootT<=0&&(u.o.rotation.y=Math.PI)}else u.go(a&&u.name!=="cop"&&u.name!=="ronin"?"scared":o?"idle":"walk",{fade:.25,rate:d.z>g+.5?2:1})}else if(u.state==="stab")KE(u,i,u.slot+wt*.22,u.z0);else if(u.state==="board"){u.t+=i;let p=Ae.o.position.x+1.35,y=Ae.o.position.z+.3,g=p-d.x,x=y-d.z,v=Math.hypot(g,x);u.o.rotation.y=Math.atan2(g,x),u.go("walk",{rate:2.1}),v<.15||u.t>4?(u.state="gone",u.o.visible=!1,Z("pling",{vol:.6})):(d.x+=g/v*Math.min(v,2.6*i),d.z+=x/v*Math.min(v,2.6*i))}else u.t+=i;u.ex.knife&&(u.ex.knife.visible=u.state==="stab"),u.ex.hilt&&(u.ex.hilt.visible=u.state!=="stab"),u.ex.bottle&&u.state!=="ok"&&(u.ex.bottle.visible=!1),u.ex.pistol&&(u.ex.pistol.visible=u.state!=="stab"),d.y=an(d.x)-.008,d.z>11&&(u.o.visible=!1),u.mx.update(i)}let l=e&&e.slow>0?.5:1;t&&e.intro===0&&$E(i);for(let f of xt.values()){let u=f.z,d=zi(u.d),p=f.o.position;f.push>0?(f.push-=i,p.z=Ge(p.z,d,14,i)):p.z=d,f.x=Ge(f.x,Xt(u.kol)+f.off,7,i);let y=u.side?1-xn((u.d-f.d0)/.2):0;if(p.x=f.x+(u.side||0)*4.4*y,p.y=an(p.x)-.008,y>0&&Bt.name==="bridge"){let g=(Math.abs(p.x)-5.3)/.85;p.y+=g>0?1.42-g*1.5:1.42*Math.exp(-g*g*2.2),f.o.rotation.x=.55*Math.exp(-g*g*2)}else f.o.rotation.x&&(f.o.rotation.x=0);if(f.stun>0)f.stun-=i;else if(t){let g=Math.max(.15,(d-f.wz)/Math.max(i,.001)-Wo);f.v=Ge(f.v??g,g,6,i),f.go(f.clip,{rate:f.clip==="ride"?1.2*l:_t(f.v/Q0[f.name]*.92,.5*l,2.1)})}f.wz=d,f.o.rotation.y=y>.02?-u.side*1.2*y:_t((wt-p.x)*.1,-.35,.35)*_t(u.d,0,1),f.ex.shield?.visible&&(f.ex.shield.position.y=1.16+.02*Math.sin(Ot.value*7)),(t||le==="leave")&&f.mx.update(i),u.type==="courier"&&u.d>.46&&!f.near&&(f.near=!0,Z("bikebell",{vol:.8,rate:M(.98,1.05),pan:ui(u.kol)})),u.d>.74&&!f.near&&u.type!=="courier"&&(f.near=!0,Math.random()<.6&&jo.growl(f));{let g=f.lean||=[M(-.13,.13),M(-.34,.34),M(6),M(.8,1.5),M(-.1,.16)],x=Math.sin(Ot.value*g[3]*2.1+g[2]);f.name!=="boss"&&!f.ex.bike?.visible&&(f.b.spine.rotateZ(g[0]+x*.05),f.b.chest.rotateX(g[4]),f.b.head.rotateZ(g[1]+x*.07)),f.kick&&(f.b.chest.rotateZ(f.kick*.75),f.b.spine.rotateZ(f.kick*.4),f.b.head.rotateZ(f.kick*.6),f.kick=Math.abs(f.kick)<.02?0:Ge(f.kick,0,7,i))}}for(let[f,u]of gn){if(u.back!==void 0){u.back+=i/.42;let p=Math.min(1,u.back),y=Je?.o.position;if(!y||p>=1){hi("tyre",u.o.position.x,1.2,u.o.position.z,M(-4,4),M(3,6),M(-2,3),!0),Z("bounce",{vol:.8}),Re.remove(u.o),gn.delete(f);continue}u.o.position.set(Ke(u.from.x,y.x,p),.8+Math.sin(Math.PI*p)*1.6+p*.6,Ke(u.from.z,y.z,p)),u.o.rotation.x-=22*i;continue}u.t+=i;let d=u.o.position;u.gone?d.z+=9*i:d.z=zi(u.z.d),d.x=Ke(u.x0,Xt(u.z.kol??2),xn(u.t/.35)),u.gone&&(d.x=u.lx??(u.lx=d.x)),d.y=.6+Math.abs(Math.sin(u.t*5.2))*.7*Math.exp(-u.t*1.3),u.o.rotation.x+=9*i*l,d.z>12&&(Re.remove(u.o),gn.delete(f))}for(let f=Ii.length-1;f>=0;f--){let u=Ii[f];u.dead+=i;let d=u.o.position;if(u.held&&u.held.state!=="stab"&&Wv(u,u.held),u.held){let p=u.held;d.x=Ge(d.x,p.slot+wt*.22+p.side*.5,11,i),d.z=Ge(d.z,p.z0-.72,11,i),u.o.rotation.y=Ge(u.o.rotation.y,-p.side*.72,12,i),d.y=an(d.x)-.008}else if(u.grab!==void 0){let p=u.grab;p?(d.x=Ge(d.x,p.o.position.x+.1,7,i),d.z=Ge(d.z,p.o.position.z-.55,7,i),u.dead>.3&&u.dead<2.4&&Math.random()<i*26&&ti(p.o.position.x,.6,p.o.position.z,3,2.6,[0,.6,0]),Math.random()<i*2.5&&wn(p.o.position.x+M(-.4,.4),p.o.position.z+M(-.4,.4),1.2,0,Math.random()<.6?lu:ng)):d.z+=2*i,u.o.rotation.y=Ge(u.o.rotation.y,0,5,i),d.y=an(d.x)-.008}else if(u.rag){let p=qy(u,i,an);if(p>1.4&&!(u.fell>1)){u.fell=(u.fell||0)+1;let y=u.b.chest.matrixWorld.elements;Z("thud",{vol:_t(p*.09,.12,.5)*(u.name==="brute"?1.6:1),rate:u.name==="brute"?.75:M(.95,1.3),pan:_t(y[12]*.3,-1,1)}),u.name==="brute"&&(Fe=Math.max(Fe,2.6)),u.fell===1&&(wn(y[12],y[14],M(.8,1.5),.1,Math.random()<.5?lu:ng),Dt(y[12],.15,y[14],M(.8,1.3),.5,.22,"#8a8078",M(-.5,.5),M(-.3,.3)))}if(u.spray>0){u.spray-=i;let y=u.b.neck.matrixWorld.elements;Math.sin(u.dead*21)>-.35&&ti(y[12],Math.max(.12,y[13]),y[14],u.jet?3:2,u.jet||2.6,[0,1,0])}}else{let p=Math.exp(-u.dead*4.2);d.x+=u.vx*p*i,d.z+=u.vz*p*i,u.o.rotation.y+=u.spin*p*i,d.y=an(d.x)-.008+(u.vy?Math.max(0,u.vy*u.dead-7*u.dead*u.dead):0),u.spray>0&&(u.spray-=i,Math.sin(u.dead*21)>-.35&&ti(d.x,_t(1.5-u.dead*2.2,.2,1.5),d.z-u.dead*.8,u.jet?3:2,u.jet||2.6,[0,1,0]))}u.rag||u.mx.update(i),(d.z>11||u.dead>14)&&(Ii.splice(f,1),Pi(u))}for(let[f,u]of Qn){if(u.o.position.x=Xt(u.d.kol),u.o.position.z=u.gone?u.o.position.z+ki:zi(u.d.d),u.o.position.y=an(u.o.position.x),u.fly<1){u.fly=Math.min(1,u.fly+i/.6);let d=u.fly;u.o.position.x=Ke(u.from.x,u.o.position.x,d),u.o.position.z=Ke(u.from.z,u.o.position.z,d),u.o.position.y+=Math.sin(Math.PI*d)*1.9}{let d=_t(1-u.o.position.z*.075,1,2.6);u.tag.scale.set(1.5*d,.328*d,1),u.tag.position.y=1.05+.2*d,u.tag.material.opacity=u.gone?0:1}u.o.position.z>9&&(Re.remove(u.o),Qn.delete(f))}if(Je){let f=e&&e.boss;f&&(Je.x=Ge(Je.x,Xt(f.kol)*(["aim","throw"].includes(f.state)?.55:1),f.state==="windup"?6:3,i),Je.o.position.set(Je.x,0,Math.min(1.2,zi(f.d)-.5)),Je.o.rotation.y=_t((wt-Je.x)*.08,-.3,.3),f.state==="charge"&&Math.random()<i*14&&(Fe=Math.max(Fe,1.8),Z("thud",{vol:.4}))),Je.mx.update(i)}cu-=i,to.material.opacity=Ge(to.material.opacity,cu>0?.55+.35*Math.sin(Ot.value*22):0,14,i),to.visible=to.material.opacity>.02,to.position.set(Xt(Math.max(0,zv)),.06,-6.5);let c=e&&e.bus,h=qt.o;if(c&&t){let f=c.t,u=_t(f/ts,0,1),d=f<ts?Ke(17,1.5,u):kf(f);h.visible=!0;let p=f<ts?2.35*(u<.62?1:1-xn((u-.62)/.38)):0;h.position.set(0,p,d-3.2),h.rotation.set(0,Math.PI+(f<ts?0:1.32*xn((f-ts)/330)),0),qt.lights(!0,!0),f>ts&&!qt.hit&&(qt.hit=!0,Fe=11),f>ts&&(Fe=Math.max(Fe,4),Math.random()<.8&&Dt(M(-3,3),.4,d-2,M(1.4,2.4),.7,.6,"#8d96a0"),Math.random()<.7&&Dt(M(-4,4),.3,d-3,.5,.2,1,"#ffd070",0,0,!0))}else le!=="intro"&&(h.visible=!1,qt.hit=!1)}function r2(i){for(let e of _i)e.z+=i;for(let e=_i.length-1;e>=0;e--)_i[e].z>12&&_i.splice(e,1);for(let e of Ii)e.o.position.z+=i;for(let e of at)$e[e].state==="taken"&&($e[e].o.position.z+=i);for(let e of oo)e.life>0&&(e.o.position.z+=i);for(let e of eu)e.life>0&&(e.o.position.z+=i);if(le!=="intro")for(let e of os)e.o.position.z+=i;Je?.dead&&(Je.o.position.z+=i),Qs.visible&&!(m&&le!=="intro"&&!m.done&&Ae.stop)&&(Qs.position.z+=i)}var vl="in",ke=0,js=0,mi=null,Rr=[],Rd={},mt=(i,e,t)=>{!Rd[i]&&ke>=e&&(Rd[i]=1,t())},en=(i,e)=>{ne("cap").innerHTML=i||"",ne("cap").className=i?"on"+(e?" big":""):""},on={hit:8.35,out:9.25,up:14.4,end:17.6},al=[["walker",1,-13,-.2],["walker",3,-15.5,-.25],["walker",4,-19,-.2],["brute",2,-21,-.1],["walker",0,-23,-.1],["runner",3,-26,.15]];function o2(i){let e=i.length===al.length?i.map((t,n)=>[al[n][0],al[n][1],t.o.position.z,al[n][3],t.c.walk.time]):al.map((t,n)=>[...t,n*.17]);c0(e).forEach((t,n)=>{let s=xt.get(t.id);if(!s)return;let r=e[n][0];ei[r]&&(s.mesh.material=ei[r][n%ei[r].length]),s.off=e[n][3],s.x=Xt(t.kol)+s.off,s.o.scale.setScalar(1),s.o.position.set(s.x,an(s.x)-.008,zi(t.d)),s.wz=s.o.position.z,r!=="runner"&&s.go(s.clip,{from:e[n][4]}),s.mx.update(0)})}function Zv(){yl=!1,vl="in",le!=="menu"&&Fd(),Uo(0),Zo("city"),gu(),le="intro",ke=0,js=11,Rd={},Rr.forEach(Pi),Rr=[],["title2","scream","hurt"].forEach(i=>ne(i).classList.remove("on")),ne("bossbar").hidden=!0,yu(),document.body.classList.remove("playing"),document.body.classList.add("film"),is(),An("quiet");for(let i of at)$e[i].o.visible=!1;ie.o.visible=!1,qt.o.visible=!0,qt.o.position.set(0,0,0),qt.o.rotation.set(0,Math.PI,0),qt.blind("13 CENTRUM"),ao=!0,mi&&Pi(mi),mi=gl("walker"),mi.mesh.material=ei.walker[2],mi.o.position.set(.2,0,-92),mi.go("idle"),os.length=0,Ev(M(30))}function a2(){if(vl==="out")return h2();let i=Nt.aspect<.8,e=ke;if(e<5.4){let n=xn(e/5.4);return En.set(Ke(3.9,2,n),Ke(3.4,1.15,n),Ke(-15,-9.6,n)),Dn.set(0,1.9,-2.5),i?52:38}if(e<on.hit)return En.set(-.45,1.95+.02*Math.sin(e*19),-5.15),Dn.set(.05,1.45,-16),i?62:48;if(e<on.up){let n=xn((e-on.out)/5);return En.set(Ke(2.5,1.7,n)*(i?1:1.2),Ke(.5,.95,n),Ke(-6,i?-5.7:-5,n)),Dn.set(i?-.02:-.5,Ke(1.7,1.42,n),-.6),i?Ke(50,55,n):42}let t=xn((e-on.up-.7)/(on.end-on.up-.7));return _d(0),En.lerp(_n.set(.95,1.75,2),1-t),Dn.lerp(_n.set(-.1,1.15,-9),1-t),Ke(i?56:44,uu,t)}var Jv=[[[-1.7,0,2.15],[-.36,0,-.62],9.5],[[-1.45,0,3],[1.34,0,.15],9.6],[[-2,0,2.95],[-1.2,0,-1],10.3]],l2=["butcher","bouncer","cop","hunter","punk","ronin","prepper"];function c2(i){ke<on.out||ke>=on.up||at.forEach((e,t)=>{let n=$e[e],s=n.o.position,[,r,o]=Jv[t],a=t===0&&Nt.aspect>=.8?[2.25,0,.2]:r;if(ke<o+(t===1&&Nt.aspect>=.8?.75:0))return;let l=a[0]-s.x,c=a[2]-s.z,h=Math.hypot(l,c),f=2.95;if(h>.06){let u=Math.min(h,1.75*i);s.x+=l/h*u,s.z+=c/h*u,h>.3&&(f=Math.atan2(l,c)),n.go("walk",{fade:.2,rate:1.5})}else n.go(l2.includes(e)?"idle":"scared",{fade:.35});f<0&&(f+=2*Math.PI),n.o.rotation.y=Ge(n.o.rotation.y,f,7,i)})}function u2(i){if(vl==="out")return f2(i);ke+=i,Kf(ke),c2(i);let e=qt.o;if(mt("c1",.7,()=>en("<i>23:47</i>Line 13. Last departure.")),mt("c2",5,()=>en()),mt("c3",5.7,()=>en("Someone is standing in the road.")),mt("br",7.15,()=>{en(),Z("brake"),Z("horn",{vol:.7})}),ke>7.15&&ke<on.hit&&(js=Ge(js,6.5,1.6,i)),mt("hit",on.hit,()=>{Z("crash"),Z("hit0"),ne("black").classList.add("cut"),Pt([60,40,200]),js=0,Pi(mi),mi=null,e.position.set(-4,0,3.5),e.rotation.set(0,Math.PI-.2,0),os.push({o:e,dz:-3.6}),zd(),wn(.4,-3.6,2.6),wn(-.3,-5,1.8)}),mt("sc",on.out,()=>{ne("black").classList.remove("cut"),ie.o.visible=!0,ie.o.position.set(.55,0,-1.7),ie.o.rotation.y=-.05+Math.PI,ie.o.rotation.y=.25+Math.PI,ie.o.rotation.y=Math.PI*0+.18+Math.PI,ie.o.rotation.y=2.85,ie.go("ready",{once:!0,rate:1e-4}),Z("hiss",{vol:.8}),at.forEach((t,n)=>{let s=$e[t];s.o.visible=!0,s.o.position.set(...Jv[n][0]),s.go("idle",{from:n*.3})})}),mt("bl",10.3,()=>{qt.blind("LAST BUS"),Z("pling")}),mt("c4",10.9,()=>en("Everybody off.",1)),mt("bat",11.5,()=>{ie.go("ready",{once:!0,rate:.75}),Z("swing",{vol:.4,delay:.9,rate:.8})}),mt("c5",12.7,()=>en("Stay behind me.",1)),mt("c7",on.up+.7,()=>en("Hold the line!",1)),mt("c6",on.up,()=>{en(),ie.go("idle",{fade:.4}),ie.o.position.set(.1,0,Er-.5),ie.o.rotation.y=Math.PI,at.forEach(t=>$e[t].o.position.set($e[t].slot*1.5,0,$e[t].z0+.8)),Rr=al.map(([t,n,s,r],o)=>{let a=gl(t),l=Xt(n)+r;return a.o.position.set(l,an(l),s),ei[t]&&(a.mesh.material=ei[t][o%ei[t].length]),a.go(t==="runner"?"idle":"walk",{from:o*.17}),a}),Z("moan1",{vol:.5}),Z("moan2",{vol:.4,delay:.7})}),ke<on.hit)ki=js*i,e.position.y=.012*Math.sin(ke*23),e.rotation.x=ke>7.15?.018:0,mi&&(mi.o.position.z+=ki,ke>5.4&&ke<5.5&&(mi.o.position.z=-34),mi.mx.update(i)),Ss.position.set(0,1.1,-4.8),Ss.target.position.set(0,.7,-20),Ss.intensity=150;else{ki=0,Ss.intensity=0,ie.c.ready.timeScale<.01&&(ie.c.ready.time=0);let t=xn((ke-on.up)/2.4);ke>on.up&&(ie.o.position.x=Ge(ie.o.position.x,0,3,i),ie.o.position.z=Ge(ie.o.position.z,Er,3,i),at.forEach(n=>{let s=$e[n];s.o.position.x=Ge(s.o.position.x,s.slot,3,i),s.o.position.z=Ge(s.o.position.z,s.z0,3,i),s.o.rotation.y=Ge(s.o.rotation.y,Math.PI,5,i),s.go("walk",{fade:.3})}),ie.o.rotation.y=Ge(ie.o.rotation.y,Math.PI,5,i));for(let n of Rr)n.mx.update(i),n.o.position.z+=.5*i;at.forEach(n=>$e[n].mx.update(i));for(let n of at)$e[n].o.position.y=0}qt.lights(ke<on.hit||Math.sin(ke*13)>-.2,ke>on.hit),ke>=on.end&&wg()}var Pe={road:5.2,gate:10.4,yard:15.4,shut:19,face:21.6,all:25.4,end:28.6},Jn=[],fg=null;function jv(i){if(!Mv)return i();vl="out",fg=i,yl=!1;let e=m?{...m.folk}:{};Uo(0),Zo("base"),gu(),le="intro",ke=0,js=12.4,Rd={},Rr.forEach(Pi),Rr=[],Ae.o.visible=!1,Qs.visible=!1,os.length=0,zd(),["title2","scream","hurt","slam","got"].forEach(t=>ne(t).classList.remove("on")),ne("bossbar").hidden=!0,yu(),document.body.classList.remove("playing","feasting","slow"),document.body.classList.add("film"),is(),Yf("out"),An("quiet");for(let t of at)$e[t].o.visible=!1,$e[t].here=e[t]!=="lost";ie.o.visible=!1,ie.gun="bat",ul.visible=!0,Kc.visible=$c.visible=Zc.visible=qs.visible=!1,qt.o.visible=!0,qt.o.position.set(0,0,0),qt.o.rotation.set(0,Math.PI,0),qt.blind("SAFE ZONE"),Bt.root.position.z=-62,Bt.leaf[0].position.x=-3.3,Bt.leaf[1].position.x=3.3,ao=!0,ne("black").classList.remove("cut"),Jn=[[-1.75,-4.7,2],[2,-4.5,-2],[-2.15,-6.6,1.85],[2.45,-6.4,-1.85],[-4.6,-3.2,1.3],[4.9,-13.5,-.9],[-4.4,-14.5,.7]].map(([t,n,s],r)=>{let o=gl("soldier");return o.mesh.material=ei.soldier[0],o.o.position.set(t,0,n),o.o.rotation.y=s,o.o.visible=!1,o.home=[t,n,s],o.wear("rifle",a=>{let l=new Vt,c=Rn("rifle");return l.add(c),c.rotation.z=2.25,l.position.set(.02,.02,.235),l.scale.setScalar(1.25),a.b.chest.add(l),l}),o.eyes=o.wear("eyes",a=>{let l=new Vt;for(let c of[-1,1]){let h=new fn(Ws(wi,"#ffd24a",1));h.scale.set(.046,.046,1),h.position.set(c*.0345,.106,.09),l.add(h)}return a.b.head.add(l),l}),o.eyes.visible=!1,o.go("idle",{from:r*.41}),o})}function h2(){let i=Nt.aspect<.8,e=ke,t=Bt.root.position.z;if(e<Pe.road){let s=xn(e/Pe.road);return En.set(Ke(4.4,2.7,s),Ke(.9,1.9,s),Ke(-17,-11.5,s)),Dn.set(-.2,1.7,-2),i?54:40}if(e<Pe.gate){let s=xn((e-Pe.road)/(Pe.gate-Pe.road));return En.set(Ke(i?1.2:3.4,.5,s),Ke(3.6,5.4,s),Ke(12.5,9.5,s)),Dn.set(0,Ke(3.4,3,s),-16),i?60:44}if(e<Pe.yard){let s=xn((e-Pe.gate)/(Pe.yard-Pe.gate));return En.set(Ke(1.1,.35,s),Ke(2.3,1.75,s),Ke(-13.2,-10.9,s)),Dn.set(.2,1.3,-2),i?54:40}if(e<Pe.shut){let s=xn((e-Pe.yard)/(Pe.shut-Pe.yard));return En.set(Ke(1.9,1.6,s),Ke(2.1,1.95,s),Ke(-7.4,-6.6,s)),Dn.set(i?.5:.9,2.3,16),i?58:44}if(e<Pe.face){let s=Jn[1].o.position,r=xn((e-Pe.shut)/(Pe.face-Pe.shut));return En.set(s.x-.55,1.58,s.z-Ke(1.55,.92,r)),Dn.set(s.x+.02,1.69,s.z),i?40:30}let n=xn((e-Pe.face)/(Pe.all-Pe.face));return En.set(Ke(-.6,.2,n),Ke(3.3,2.6,n),Ke(-15.5,-12.2,n)),Dn.set(.3,1,-3),i?62:46}function f2(i){On.toneMappingExposure=Ge(On.toneMappingExposure,ke<Pe.gate?1.16:ke<Pe.yard+1.5?1.75:ke<Pe.shut?1.15:1.05,ke<Pe.gate+.1?40:1.6,i),ke>Pe.gate&&ke<Pe.gate+.1&&(On.toneMappingExposure=1.75),ke+=i,Kf(ke,"out");let e=qt.o,t=Bt,n=ke>=Pe.gate,s=at.filter(o=>$e[o].here),r=(o,a,l,c)=>{let h=Math.atan2(a-o.position.x,l-o.position.z)-o.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),o.rotation.y+=h*(1-Math.exp(-c*i))};if(ki=0,Ss.intensity=0,t.wave(Ot.value),mt("o1",.8,()=>en("<i>06:12</i>One bus made it out of Oslo.")),mt("o2",4.7,()=>en()),mt("o3",Pe.road+.5,()=>en("The army base. They say it is safe.")),mt("o4",Pe.gate-.3,()=>en()),!n){let o=ke<5.6?12.4:Math.max(0,12.4-(ke-5.6)*7.8);js=ke>9?Ge(js,4.2,2.2,i):o,t.root.position.z+=js*i,e.position.y=js>1?.012*Math.sin(ke*23):0,e.rotation.x=ke>5.6&&ke<7.3?.012:0;let a=xn((ke-7.2)/2)*3.15;t.leaf[0].position.x=-3.3-a,t.leaf[1].position.x=3.3+a}if(mt("o5",6,()=>Z("brake",{vol:.35,rate:.8})),mt("o6",7.2,()=>Z("metalgate",{vol:.8})),mt("gu",Pe.road,()=>Jn.slice(0,2).forEach((o,a)=>{o.o.visible=!0,o.o.position.set(a?4.6:-4.6,0,-13.6),o.o.rotation.y=a?-.25:.25})),mt("yard",Pe.gate,()=>{t.root.position.z=47,t.leaf[0].position.x=-6.45,t.leaf[1].position.x=6.45,e.position.set(-3.1,0,5.6),e.rotation.set(0,Math.PI-.05,0),Z("hiss"),ie.o.visible=!0,ie.o.position.set(.55,0,-2.2),ie.o.rotation.y=Math.PI,ie.go("idle"),s.forEach((o,a)=>{let l=$e[o];l.o.visible=!0,l.o.position.set([1.75,-.55,1.25][a],0,[-1.4,-1.1,.2][a]),l.o.rotation.y=Math.PI,l.go("idle",{from:a*.7})}),Jn.forEach(o=>{o.o.visible=!0,o.o.position.set(o.home[0],0,o.home[1]),o.o.rotation.y=o.home[2]})}),mt("sa",Pe.gate+.9,()=>Jn.slice(0,4).forEach((o,a)=>o.go("salute",{once:!0,rate:.92+.05*a}))),mt("o7",Pe.gate+1.3,()=>en(s.length===3?"Everyone made it.":s.length===2?"Two of them made it.":"One of them made it.")),mt("id",Pe.gate+4,()=>Jn.slice(0,4).forEach(o=>o.go("idle",{fade:.3}))),mt("o8",Pe.gate+3.4,()=>en("You are safe now.",1)),mt("o9",Pe.yard,()=>{en(),Jn.forEach((o,a)=>{o.o.visible=a>4})}),ke>Pe.yard&&ke<Pe.shut){let o=(1-xn((ke-Pe.yard-.3)/2.5))*3.15;t.leaf[0].position.x=-3.3-o,t.leaf[1].position.x=3.3+o,ie.o.position.set(.55,0,-4.1);for(let a of[ie.o,...s.map(l=>$e[l].o)])ke>Pe.yard+.5&&r(a,0,24,3.2)}if(mt("g2",Pe.yard+.25,()=>Z("metalgate",{vol:1})),mt("g3",Pe.yard+2.75,()=>{Z("clang",{vol:.9,rate:.6}),Z("thud",{vol:1,rate:.6}),Fe=2.5,Pt(60)}),mt("o10",Pe.yard+1.4,()=>en("Who shut the gate?")),mt("o11",Pe.shut-.15,()=>en()),mt("turn",Pe.shut,()=>{Jn.forEach((o,a)=>{o.o.visible=!0,o.mesh.material=ei.soldier[1],o.eyes.visible=!0,a%3!==1&&(o.ex.rifle.visible=!1)}),Jn[1].o.rotation.y=-.35}),ke>Pe.shut&&ke<Pe.face){let o=Jn[1],a=xn((ke-Pe.shut-.35)/1.25);o.o.rotation.y=Ke(-.35,-2.75,a)}if(mt("mo",Pe.shut+.9,()=>Z("moan1",{vol:.8,rate:.75})),mt("all",Pe.face,()=>{Z("roar",{vol:.5}),ie.o.position.set(.45,0,-3.6),ie.o.rotation.y=Math.PI,ie.go("ready",{once:!0,rate:.9}),s.forEach((o,a)=>{let l=$e[o];l.o.position.set([1.55,-.55,.75][a],0,[-2.2,-2,-1.3][a]),l.o.rotation.y=Math.PI+[.4,-.4,0][a],l.go("scared",{from:a*.3})}),Jn.forEach((o,a)=>{let[l,c]=[[-3.9,-6.9],[3.7,-6.6],[-2.2,-9.2],[2.6,-9],[-5.2,-3.4],[5.4,-3.8],[.3,-10.2]][a];o.o.position.set(l,0,c),o.o.rotation.y=Math.atan2(.4-o.o.position.x,-2.6-o.o.position.z),o.ex.rifle.visible=!1,o.go("walk",{from:a*.23,rate:.9})}),Z("moan2",{vol:.6})}),ke>Pe.face)for(let o of Jn){let a=o.o.position,l=Math.hypot(.4-a.x,-2.6-a.z);l>1.7&&(a.x+=(.4-a.x)/l*.62*i,a.z+=(-2.6-a.z)/l*.62*i)}mt("o12",Pe.face+.9,()=>en("Everybody back on the bus.",1)),mt("ho",Pe.all-.5,()=>{Z("horn",{vol:.8})}),mt("bl",Pe.all,()=>{en(),ne("black").classList.add("cut"),Z("engine",{vol:.7,rate:1.1}),Z("slam1",{vol:.8})}),mt("o13",Pe.all+.5,()=>en("<i>Now running</i>NIGHT BUS",1)),ie.mx.update(i),s.forEach(o=>$e[o].mx.update(i)),Jn.forEach(o=>{o.o.visible&&o.mx.update(i)}),qt.lights(ke<Pe.gate||ke>Pe.face,ke>Pe.gate),ke>=Pe.end&&wg()}function d2(){Nc(.4),ne("black").classList.remove("cut"),en(),Jn.forEach(Pi),Jn=[],qt.o.visible=!1;for(let e of at)$e[e].o.visible=!0;document.body.classList.remove("film"),vl="in";let i=fg;fg=null,le="leave",i()}function wg(){if(le!=="intro")return;if(vl==="out")return d2();Nc(ke<on.end?.3:.9),ne("black").classList.remove("cut"),en(),mi&&(Pi(mi),mi=null);let i=Rr.map(n=>n),e=_i.map(n=>({...n}));Rr=[],document.body.classList.remove("film");try{localStorage.setItem(Eg+"intro","1")}catch{}let t=ke<on.end;fu(0,null,0,!t,i),i.forEach(Pi),t||_i.push(...e),du(at,"On board tonight")}var Eg="nis-",Ko=(i,e)=>{try{let t=localStorage.getItem(Eg+i);return t===null?e:JSON.parse(t)}catch{return e}},wr=(i,e)=>{try{localStorage.setItem(Eg+i,JSON.stringify(e))}catch{}},tn={run:Ko("run",{})||{},done:!!Ko("done",!1),diff:_t(Ko("diff",1)|0,0,2)};Ko("pace",0)!==3&&(tn.run={},wr("run",{}),wr("pace",3));var ud=Ko("lvl",{})||{},su=0,p2=null,Rg=!1,hd=null,m2=["Hold the line. Every zombie that gets past eats a passenger.","The replacement bus made it four hundred metres.","The next one ran out of road.","This driver took the scenic route. Once.","End of the line. Something is still on shift."];function fu(i,e,t,n,s=[]){is(),p2=e,su=t,Uo(i,e?{...e}:null,t,tn.diff),yl=!1,Zo(m.theme),gu(),document.body.classList.remove("film"),os.length=0,Ae.stop=!1,Ae.come=0,Ad(),Ys.length=0,ne("bossbar").hidden=!0,ne("fade").classList.remove("on"),["scream","hurt"].forEach(r=>ne(r).classList.remove("on")),vd="",Yc=0,Fe=0,Ho=null,cu=0,yu(),An("game",Od()),$f(0),_l=0,le="play",qt.o.visible=!1,i!=="night"?(Ae.o.visible=!0,Ae.o.position.set(n?-4:-3.5,0,n?3.5:8.5),Ae.o.rotation.set(0,Math.PI-.2,0),Ae.blind("LAST BUS"),Ae.lights(!1,!0),Ae.wreck=!0,os.push({o:Ae.o,dz:-3.6}),n?(ao=!1,Ei("scream","<b>HOLD THE LINE!</b><i>Every zombie that gets past eats a passenger.</i>")):(le="play",pg=0,ne("title2").innerHTML=`<canvas id="t2" width="300" height="60"></canvas><i>${m2[i]||"Nothing gets past."}</i>`,dg(`${i+1} ${m.L.name}`),Ei("title2"),ao=!0)):(pg=0,ne("title2").innerHTML='<canvas id="t2" width="300" height="60"></canvas><i>It never stops. Neither do you.</i>',dg("NIGHT BUS"),Ei("title2"),ao=!0),qf(Od()),i===0&&o2(s)}var dg=i=>Dc(ne("t2"),Math.max(70,ko(i)+6),11,e=>Ai(e,i,3,2)),pg=9;function g2(){let i=m;if(!i||i.lv==="night")return;let e=-(i.L.len-i.road)-.4;if(i.L.boss){Bt.gate&&(Bt.gate.position.z=Math.min(-26,e-26)),i.phase==="dawn"&&!Ae.stop&&(Ae.stop=!0,Ae.wreck=!1,os.length=0,Ae.o.visible=!0,Ae.o.position.set(-2.8,0,34),Ae.o.rotation.set(0,Math.PI,0),Ae.blind("13 HOME"),Ae.come=1,Z("horn",{delay:1.2})),Ae.come&&(Ae.o.position.z=Ge(Ae.o.position.z,-.6,1.25,.016),Ae.lights(!0,!1));return}!Ae.stop&&e>-52&&(!Ae.wreck||Ae.o.position.z>11)&&(Ae.stop=!0,Ae.wreck=!1,os.length=0,Ae.o.visible=!0,Ae.o.rotation.set(0,Math.PI,0),Ae.come=0,Ae.blind(i.lv+2+" "+Zr[i.lv+1].name),Qs.visible=Lv(),Qs.rotation.y=Math.PI/2),Ae.stop&&(Ae.o.position.set(Bt.name==="bridge"?-4.15:-4.3,0,e),Qs.position.set(-6.4,.13,e+5.8),Ae.lights(!0,!0))}function x2(){le="leave",yl=!0,document.body.classList.remove("feasting","rage"),ed(),xi=0,ie.busy=0,ie.gun="bat",br={x:Ae.o.position.x+1.5},document.body.classList.remove("playing");let i=m;i.rec=!1,Z("hiss",{delay:1.2}),Z("engine",{delay:1.3,rate:1.1}),i.L.boss?An("dawn"):An("stop")}function _2(i){if(xi+=i,xi>1.5){let e=Ae.o,t=Math.min(17,(xi-1.5)*7.5);e.position.z-=t*i,e.position.x=Ge(e.position.x,-.9,1.1,i),e.rotation.y=Math.PI-(e.position.x<-1.2?.1:0),Ae.lights(!0,!1);let n=e.position.z-5;for(let[s,r]of[...xt])r.o.position.z>n&&Math.abs(r.o.position.x-e.position.x)<1.9&&(jo.kill(r.z,"bus",!1),Z("hit1",{vol:.6}),Fe=Math.max(Fe,2.5))}if(xi>(m.L.boss?5.4:4.3)){if(!m.L.boss)return mg(!0);let e=m;tn.done=!0,wr("done",!0),jv(()=>{o0(e),mg(!0)})}}function y2(){le="over",document.body.classList.remove("feasting","rage"),xi=0,ie.busy=9,ie.go("kneel",{once:!0,fade:.25}),document.body.classList.remove("playing"),An("over")}function mg(i){let e=m,t=e.lv,n=t==="night",s=(n?"night":"trip")+e.diff,r=tn.run[s]?.p||0;i&&((t===2||t===3)&&(bv(),Yf("out")),t<4?qf(Zr[t+1].song):(tn.done=!0,wr("done",!0))),su+=e.score;let o=n?e.score:su;e.rec=o>r,e.rec&&(tn.run[s]={p:o,s:n?e.leg:Math.min(5,t+1+(i?1:0)),w:i&&t===4},wr("run",tn.run));let a=at.filter(x=>e.folk[x]!=="lost").length,l=Math.floor(e.elapsed/6e4)+":"+String(Math.floor(e.elapsed/1e3)%60).padStart(2,"0"),c=e.diff+"-"+t,h=ud[c],f=i||n;f&&(ud[c]={b:Math.max(h?.b||0,e.score),n:(h?.n||0)+1,t:(h?.t||0)+e.score},wr("lvl",ud));let u=ud[c],d=f&&h&&e.score>h.b,p=n?"NIGHT":"LEVEL",y=e.rec&&r>0,g=[n?["PLACES",e.leg]:["PASSENGERS",a+"/3"+(e.saved?" +"+e.saved:"")],["BEST COMBO",e.bestCombo],["PERFECT HITS",e.perfects],...n?[["TIME",l]]:[],...u?[d?[`NEW ${p} BEST`,u.b,"new","gap"]:[`BEST ${p} RUN`,u.b,"","gap"],[`AVG ${p} RUN`,Math.round(u.t/u.n)]]:[],...n?[]:[["TRIP TOTAL",su,"","gap"],[y?"NEW BEST TRIP":"BEST TRIP",Math.max(r,o),y?"new":""]]];Pn={at:0,shown:0,place:n?"NIGHT BUS":`${t+1} ${e.L.name}`,word:i?t===4?"SHIFT OVER":"ALL ABOARD":n?"END OF SHIFT":"LINE LOST",won:i,score:e.score,rows:g,rec:g.some(x=>x[2]==="new")},ne("board").setAttribute("aria-label",[Pn.place,Pn.word,"Score "+Pn.score,...Pn.rows.map(x=>x.slice(0,2).join(" "))].join(". ")),matchMedia("(prefers-reduced-motion:reduce)").matches&&(Pn.shown=Pn.rows.length),le=i?"ticket":"overmenu",xi=0,Xo=i,bs=t,_u("ticket"),gg(),requestAnimationFrame(gg)}var Pn=null;function gg(){let i=ne("board"),e=Pn;if(!e||!i.clientWidth)return;let t=121,n=e.rows.filter(a=>a[3]).length,s=56+e.rows.length*9+n*5+1,r=a=>(l,c,h)=>{for(let f=0;f<9;f++)a(l*3+f%3,c*3+(f/3|0),h)},o=47;Dc(i,t,s,a=>{Ai(a,e.place,3,3,"#ffb52e"),Ai(a,e.word,3,13,e.won?"#8ff0dc":"#ff6a5a"),Ai(r(a),e.score,1,9,"#ffe2a0"),e.rows.forEach(([l,c,h,f],u)=>{if(o+=f?14:9,u>=e.shown)return;let d=h==="new";Ai(a,l,3,o,d?"#8ff0dc":"#b9812a"),Ai(a,c,t-3-ko(String(c)),o,d?"#8ff0dc":"#ffe2a0")})})}function v2(i){!Pn||Pn.shown>=Pn.rows.length||(Pn.at+=i,Pn.at>.3+Pn.shown*.13&&(Pn.shown++,Z("click",{vol:.35}),gg(),Pn.shown===Pn.rows.length&&Pn.rec&&Z("pling",{vol:.7})))}var Xo=!1,bs=0,M2={oldman:"Puts a ! over the fast ones while they are still far away.",raincoat:"Throws you a shotgun when you are out of ammo.",nurse:"While she lives, a crate can bring back someone you lost.",butcher:"The knife is ready at every stop. Whoever gets grabbed uses it.",bouncer:"One time in five he hits back instead of getting eaten.",cop:"Shoots a zombie every few seconds, in any lane.",punk:"BACKUP fills one and a half times as fast.",hunter:"20 rounds in the rifle, 3 shells, 3 flares.",ronin:"Six times in ten she cuts down whoever tries to eat her.",prepper:"Every 8 seconds he throws a molotov where it is worst.",collector:"Picks up the crates you walk past and throws them to you.",tourist:"When they get close, his flash makes them all stand still."},Qv=0,Cd=null;function du(i,e){le==="play"&&(i.forEach(t=>ou("f:"+t)),Ud(16),le="cards",m.paused=!0,Qv=performance.now(),An("pause"),Cd=["title2","scream"].filter(t=>ne(t).classList.contains("on")),Cd.forEach(t=>ne(t).classList.remove("on")),ne("deck").className="n"+i.length,ne("deck").innerHTML=i.map((t,n)=>`<li class="${Fi[t]==="LEGENDARY"?"leg":""}" style="--c:${Fi[t]==="LEGENDARY"?xg.LEGENDARY:xu[t]};--k:${xg[Fi[t]]};--i:${n};--r:${i.length>1?(n-1)*13:9}deg"><img src="assets/card_${t}.webp" alt=""><div><em>${Fi[t]}</em><b>${Jo[t].replace("THE GIRL IN THE RAINCOAT","THE RAINCOAT GIRL")}</b><p>${M2[t]}</p></div></li>`).join(""),ne("dealt").textContent=e,ne("cards").className="on",document.body.classList.add("dealing"),i.some(t=>Fi[t]==="LEGENDARY")&&(Z("legend",{vol:.9,delay:.3}),setTimeout(()=>Pt([30,40,30,40,120]),420)),i.forEach((t,n)=>{Z("swing",{vol:.8,rate:.8+.1*n,delay:.08+.13*n}),Z("thud",{vol:.3,rate:1.7,delay:.42+.13*n})}),Pt([12,120,12,120,12]))}function Cg(){if(!(le!=="cards"||performance.now()-Qv<650)){is(),Z("swing",{vol:.6,rate:1.2}),ne("cards").className="off",setTimeout(()=>{le!=="cards"&&(ne("cards").className="")},320),document.body.classList.remove("dealing"),le="play",m.paused=!1,_l=0,yu(),An("game",Od());for(let i of Cd||[])Ei(i);Cd?.includes("title2")&&dg(m.lv==="night"?"NIGHT BUS":`${m.lv+1} ${m.L.name}`)}}function b2(){let i=m;if(Xo&&bs!=="night"){if(bs>=4)return Dd();let e={};for(let s of at)e[s]=i.folk[s]==="lost"?"lost":"ok";hd=Ff(e);let{charge:t,combo:n}=i;fu(bs+1,e,su,!1),hd&&du([hd],"New on board"),hd=null,m.charge=t,m.combo=m.bestCombo=n,n>=5&&Lt(n+" IN A ROW","#8ff0dc",2200)}else Fd(),fu(bs==="night"?"night":0,null,0,!1),du(at,"On board tonight")}var Id="",Y0=0;function S2(i,e){for(let g of Ys)g.l-=e*1e3;for(;Ys.length&&Ys[0].l<=0;)Ys.shift();if(!ne("sign").clientWidth)return;let t=ne("sign"),n=_t(Math.round(t.clientWidth/2.3),110,210),s=String(i.score).padStart(4,"0"),r=i.combo>1?"X"+i.combo:"",o=Ys[Ys.length-1],a=i.goreUntil>i.elapsed,l=a?"GOREFEAST "+Md:i.lv==="night"?Zr.find(g=>g.theme===i.theme).name:i.phase==="hold"?"HOLD THE DOORS":i.phase==="boss"?"THE DISPATCHER":i.phase==="dawn"?"SUNRISE":i.lv===4?"END OF THE LINE":"NEXT: "+Zr[i.lv+1].name,c=o?o.t:l,h=o?o.c:a?Math.sin(Ot.value*22)>0?"#ff3a2c":"#a3120c":"#b9812a",f=29,u=n-f-(r?ko(r)+5:1),d=ko(c),p=Math.max(0,Math.floor((u-d)/2));d>u?(Y0+=e*34,p=-Math.floor(Y0%(d+18))):Y0=0;let y=[n,s,r,c,h,p,Math.floor(t.clientWidth)].join("|");y!==Id&&(Id=y,Dc(t,n,11,g=>{Ai((x,v,E)=>x>=f&&x<f+u&&g(x,v,E),c,f+p,2,h),d>u&&Ai((x,v,E)=>x>=f&&x<f+u&&g(x,v,E),c,f+p+d+18,2,h),Ai(g,s,2,2,"#ffe2a0"),r&&Ai(g,r,n-ko(r)-2,2,i.combo>=10?"#8ff0dc":"#ffb52e")}))}var Ld={},K0=(i,e)=>{Ld[i]!==e&&(Ld[i]=e,ne(i).innerHTML=e)},vd="",Md=0;P0(ne("feast"),i=>{i<0?(Z("gore1",{vol:.9}),Fe=Math.max(Fe,4),Pt(40),ig(2)):(Fe=Math.max(Fe,2.2),i%2===0&&Z("splat"+(i/2%3|0),{vol:.55,rate:.8+i*.04,pan:(i-4)*.12}))});function T2(i,e){i.killTimes.length>1&&jf(),i.combo>=88&&i.combo%50>=38&&jf(Dv((Math.floor(i.combo/50)+1)*50),"gold"),S2(i,e),ne("prog").style.transform=`scaleX(${_t(i.phase==="walk"?i.road/i.L.len:1,0,1)})`,ne("dot").style.left=100*_t(i.phase==="walk"?i.road/i.L.len:1,0,1)+"%",K0("folk",at.map(s=>`<svg viewBox="0 0 20 30" class="${i.folk[s]}" style="--c:${xu[s]}"><circle cx="10" cy="6.5" r="5"/><path d="M2 29V19a7 7 0 0 1 7-6h2a7 7 0 0 1 7 6v10z"/></svg>`).join("")),K0("ammo",Cc().slice(1).map(s=>`<em class="kniv"><img src="assets/w_${s}.webp" alt="Next: ${s}"><b>${s==="mini"?i.mini:s==="rifle"?i.rifleAmmo:s==="flare"?i.flares:i.shells}</b></em>`).join("")+(i.pass?'<em class="kniv"><img src="assets/w_knife.webp" alt="Knife"></em>':"")+(i.slow>0?`<em class="kaffe">${Math.ceil(i.slow/1e3)}s</em>`:""));let t=Ic()||"bat",n=t==="flare"?i.flares:t==="mini"?i.mini:t==="rifle"?i.rifleAmmo:t==="shotgun"?i.shells:0;t!==vd&&(t==="bat"&&vd&&!i.over&&le==="play"&&(Lt("OUT OF AMMO","#ff6a5a",1100),Z("click",{vol:.8,rate:.7})),vd=t,Ei("gun")),ne("gun").className=ne("gun").className.replace(/\b(rifle|shotgun|flare|bat|mini|last)\b/g,"").trim()+" "+t+(n&&t!=="flare"&&n<=(t==="mini"?30:t==="rifle"?4:1)?" last":""),K0("gunIn",`<img src="assets/w_${t}.webp" alt="${{flare:"Flare gun",rifle:"Auto rifle",shotgun:"Shotgun",bat:"Bat",mini:"Minigun"}[t]}">`+(n?`<div><strong>${n}</strong><span>${Array.from({length:t==="mini"?20:t==="rifle"?Si().rifle:t==="flare"?Si().flare:Si().max},(s,r)=>`<i class="${r<(t==="mini"?Math.ceil(n/9):n)?"on":""}"></i>`).join("")}</span></div>`:"")),ne("fill").style.transform=`scaleY(${i.charge/18})`,ne("busBtn").classList.toggle("full",i.charge>=18),i.boss&&(ne("bosshp").style.transform=`scaleX(${i.boss.hp/i.boss.max})`),document.body.classList.toggle("slow",i.slow>0),document.body.classList.toggle("feasting",i.goreUntil>i.elapsed)}function Pd(){let i=ne("logo");i&&i.clientWidth&&Dc(i,65,28,e=>{Ai((t,n,s)=>{for(let r=0;r<4;r++)e(t*2+r%2,n*2+(r>>1),s)},"FLOCK",2,1,"#ffc04a"),Ai(e,"REMASTERED",3,19,"#ffc04a")},"rgba(255,190,90,.10)")}var ru=!1,xg={COMMON:"#c9c0ae",UNCOMMON:"#6fc97c",RARE:"#5b9bea",LEGENDARY:"#ffb52e"},Ig=[["walker","WALKER","COMMON","Every stop",2,1,2,"Walks straight at you. There is always one more."],["runner","RUNNER","COMMON","Every stop",4,1,3,"Twice as fast as a walker."],["crawler","CRAWLER","UNCOMMON","Stops 1, 2 and 4",1,1,2,"The slowest of them all. Lost his legs, kept his appetite. Easy to miss behind the others."],["brute","BRUTE","UNCOMMON","Every stop",2,2,5,"Slow and huge. The first hit only pushes him back."],["inspector","INSPECTOR","UNCOMMON","Stops 1, 2, 3 and 5",2,1,4,"Changes lane halfway. Wait until he has made up his mind."],["gasser","PETROL MAN","RARE","Stops 2, 4 and 5",2,1,4,"Blows up when he dies and takes everyone near him along."],["guard","GUARD","RARE","Stops 3 and 5",2,2,5,"Break the shield first. A perfect hit goes straight through it."],["courier","COURIER","RARE","Stops 3, 4 and 5",5,1,5,"The fastest thing on the road. Listen for the bell."],["couple","NEWLYWEDS","RARE","Stop 4",2,1,6,"Side by side, till death. Kill one and the other comes running."],["boss","THE DISPATCHER","LEGENDARY","The Depot",3,8,100,"Throws tyres and charges. Hit the tyres back at him."]],rs=Ko("met",{})||{},A2=i=>i==="bride"||i==="groom"?"couple":i,Nd=!1,fd=(i,e=0)=>{i=A2(i),!(!Ig.some(t=>t[0]===i)||e===0&&rs[i]!==void 0)&&(rs[i]=(rs[i]||0)+e,Nd=!0)},w2=()=>{Nd&&(Nd=!1,wr("met",rs))},E2=[["oldman","inspector","Puts a ! over the fast ones while they are still far away."],["raincoat","brute","Throws you a shotgun when you are out of ammo."],["nurse","walker","While she lives, a crate can bring back someone you lost."],["collector","gasser","Picks up the crates you walk past and throws them to you."],["tourist","courier","When they get close, his flash makes them all stand still. Four times a minute at most."],["butcher","runner","The knife is ready at every stop. Whoever gets grabbed uses it."],["bouncer","walker","One time in five he hits back instead of getting eaten."],["cop","courier","Shoots a zombie every few seconds, in any lane."],["punk","crawler","BACKUP fills one and a half times as fast."],["hunter","couple","More rounds in every gun: 20 for the rifle, 3 shells, 3 flares."],["ronin","guard","Six times in ten she cuts down whoever tries to eat her."],["prepper","boss","Every 8 seconds he throws a molotov where it is worst."]],R2={COMMON:"On board one trip in three",RARE:"On board one trip in five",LEGENDARY:"On board one trip in nine"},C2=[["hagle","COMMON","Every stop","walker","2 shells","Blasts the closest one in your lane. Big ones need two."],["flare","UNCOMMON","Every stop","crawler","2 shots","Waits for a crowd. Takes everyone around the one it hits."],["kaffe","UNCOMMON","Stops 1 to 4","courier","6.5 sec","Coffee. They walk at half speed, you do not."],["spray","UNCOMMON","Every stop","gasser","One go","Shoves all of them back, then takes off and blows up among them."],["liv","UNCOMMON","If you lose someone and the nurse lives","brute","1 person","Someone who got eaten is back on their feet."],["rifle","RARE","Every stop, one at most","guard","14 rounds","Shoots the whole length of the street."],["kniv","RARE","Every stop","inspector","One stab","The next one who gets grabbed stabs back and survives."],["mini","LEGENDARY","Stops 2 to 5, very rarely","boss","180 rounds","Finds them by itself, in every lane. Just hold on."],["stopp","LEGENDARY","Stops 4 and 5","boss","Full bar","BACKUP is ready at once. The bus clears the street."]],ll=i=>rs[i]!==void 0,ou=(i,e=1)=>{rs[i]=(rs[i]||0)+e,Nd=!0},_v=i=>{ll(i)||ou(i,0)},I2=({ok:i,rar:e,img:t,bg:n,tint:s,name:r,un:o,rows:a,what:l,where:c})=>`<li class="${i?"":"un"}${e==="LEGENDARY"?" leg":""}" style="--c:${xg[e]}"><div class="ph" style="background-image:${s?`radial-gradient(circle at 50% 42%,color-mix(in srgb,${s} 55%,transparent),transparent 72%),`:""}url(assets/bg_${n}.webp)"><img src="assets/${t}.webp" alt="" loading="lazy">${i?"":"<u>?</u>"}</div><div class="tx"><em>${e}</em><b>${i?r:o}</b>${i?`<dl>${a.map(([h,f])=>`<dt>${h}</dt><dd>${f}</dd>`).join("")}</dl><p>${l}</p>`:""}<i>${c}</i></div></li>`,pu={mon:()=>Ig.map(([i,e,t,n,s,r,o,a])=>({ok:ll(i),rar:t,img:"mon_"+i,bg:i,name:e,un:"NOT MET YET",rows:[["Speed",`<s style="--n:${s}"></s>`],["Hits to kill",r],["Points",o],["Killed",rs[i]]],what:a,where:n})),folk:()=>E2.map(([i,e,t])=>({ok:ll("f:"+i),rar:Fi[i],img:"card_"+i,bg:e,tint:ll("f:"+i)?xu[i]:"",name:Jo[i].replace("THE GIRL IN THE RAINCOAT","THE RAINCOAT GIRL"),un:"NOT MET YET",rows:[["On board",rs["f:"+i]],["Eaten",rs["x:"+i]||0]],what:t,where:R2[Fi[i]]})),boost:()=>C2.map(([i,e,t,n,s,r])=>({ok:ll("p:"+i),rar:e,img:"pick_"+i,bg:n,tint:ll("p:"+i)?io[i][2]:"",name:io[i][0],un:"NOT SEEN YET",rows:[["Gives",s],["Picked up",rs["p:"+i]]],what:r,where:t}))},$0="mon",e1=i=>pu[i]().filter(e=>e.ok).length,L2=()=>{let i=Object.keys(pu);return`${i.reduce((e,t)=>e+e1(t),0)} of ${i.reduce((e,t)=>e+pu[t]().length,0)} found`};function Lg(i){typeof i=="string"&&($0=i),ne("lib").hidden=!1,ne("lib").scrollTop=0;for(let e of ne("tabs").children){let t=e.dataset.tab;e.setAttribute("aria-pressed",t===$0),e.querySelector("span").textContent=`${e1(t)}/${pu[t]().length}`}ne("shelf").innerHTML=pu[$0]().map(I2).join("")}var Pg=()=>{ne("lib").hidden=!0},P2=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function _u(i){w2(),Ng.forEach(s=>s()),Rg=!0,i==="ticket"&&["slam","got"].forEach(s=>ne(s).classList.remove("on"));let e=i==="ticket",t=i==="pause",n=i==="menu";ne("board").hidden=!e,ne("head").hidden=e,ne("best").hidden=!n,ne("nightB").hidden=!n||!tn.done,ne("libB").hidden=!n,ne("libB").querySelector("span").textContent=L2(),ne("hint").hidden=!t&&!(n&&ru),ne("crew").hidden=ne("hint").hidden,document.body.classList.toggle("helping",n&&ru),ne("crew").innerHTML=(t?"<em>On board</em>":"<em>Three of these get on. If you lose someone, one new face joins at the next stop.</em>")+VE(t?at.filter(s=>m.folk[s]!=="lost"):Mr),ne("help").hidden=!n,ne("mute").hidden=!n||!P2,ne("help").textContent=ru?"Close":"How to play",ne("resume").hidden=!t,ne("toMenu").hidden=n,ne("go").hidden=t,ne("go").querySelector("b").textContent=n?"NEW GAME":Xo?bs===4?"BACK TO MENU":"NEXT STOP":bs==="night"?"TRY AGAIN":"NEW GAME",ne("go").querySelector("span").textContent=n?"From stop 1":Xo&&bs<4?Zr[bs+1].name:!Xo&&bs!=="night"?"From stop 1":"",e&&Xo&&bs===4&&(ne("toMenu").hidden=!0),ne("toMenu").querySelector("span").textContent=t||e&&Xo?"Ends this trip":"";{let s=tn.run["trip"+tn.diff];ne("best").textContent=s?`Best trip on ${Ec[tn.diff].name}: ${s.p} points, ${s.w?"all the way home":"reached stop "+s.s}`:`No trips on ${Ec[tn.diff].name} yet`}ne("diff").hidden=!n;for(let s of ne("diff").children)s.setAttribute("aria-pressed",+s.dataset.diff===tn.diff);ne("nightB").disabled=!tn.done,ne("nightB").querySelector("span").textContent=tn.done?tn.run["night"+tn.diff]?"Best "+tn.run["night"+tn.diff].p:"Endless":"Finish the line first",ne("menu").className="on"+(n?" start":" dimmed")+(e?" res":""),document.body.classList.remove("playing"),Pd(),requestAnimationFrame(Pd)}function yu(){ne("menu").className="",document.body.classList.add("playing"),Rg=!1,document.activeElement&&document.activeElement.blur();for(let i in Ld)delete Ld[i];Id=""}function Dd(){yl=!1,Fd(),Uo(0),Zo("city"),gu(),le="menu",xi=0,ao=!0,os.length=0,Ae.stop=Ae.wreck=!1,qt.o.visible=!1,Ae.o.visible=!0,Ae.o.position.set(-1.6,0,9.5),Ae.o.rotation.set(0,Math.PI,0),Ae.blind("LAST BUS"),document.body.classList.remove("film","slow","feasting","rage"),ne("bossbar").hidden=!0,ne("title2").classList.remove("on"),_u("menu"),An("menu")}function Hd(){le!=="intro"&&(le!=="play"||m.over||(le="pause",m.paused=!0,_u("pause"),An("pause")))}function mu(){le==="pause"&&(le="play",m.paused=!1,yu(),An("game",Od()),_l=0)}var t1=i=>i%6===0?"s6":["s1","s2","s3","s4","s5"][i%5],Od=()=>m.lv==="night"?t1(m.leg):m.L.song,_l=0,Z0=0,J0=0,Yc=0,Tr=Hy(Re,Vs),N2=["footL","footR"];function rl(i,e=1,t=.62){if(!i?.o.visible)return;let n=i.o.position,s=an(n.x);if(i.dead!==void 0&&i.dead!==null&&!i.grab&&!i.held){let r=i.b.chest?.matrixWorld.elements,o=i.b.hips?.matrixWorld.elements;r&&Tr.add(r[12],an(r[12]),r[14],.95,.95,.62*e),o&&Tr.add(o[12],an(o[12]),o[14],.85,.85,.55*e);return}Tr.add(n.x,s,n.z,t*1.7,t*1.35,.5*e);for(let r of N2){let o=i.b[r]?.matrixWorld.elements;o&&Math.abs(o[12]-n.x)<.9&&Math.abs(o[14]-n.z)<1.2&&Tr.add(o[12],an(o[12]),o[14]-.04,.34,.46,.78*e*_t(1-(o[13]-s-.1)*4,.15,1))}}function D2(){if(Tr.start(),le!=="load"&&Bt&&Bt.name!=="base"){rl(ie);for(let i of at)rl($e[i]);for(let i of xt.values())rl(i,1,i.name==="brute"?.95:i.name==="crawler"?.8:.62);for(let i of Ii)rl(i);for(let i of Rr)rl(i);Je&&rl(Je,1,1.2);for(let i of Qn.values())Tr.add(i.o.position.x,i.o.position.y,i.o.position.z,1.25,.95,.7);for(let i of oo)i.life>0&&i.o.position.y<.5&&Tr.add(i.o.position.x,an(i.o.position.x),i.o.position.z,.5,.5,.5);Ae.o.visible&&Tr.add(Ae.o.position.x,0,Ae.o.position.z,4.2,12,.9)}Tr.end()}function n1(){Re.updateMatrixWorld(),Re.matrixWorldAutoUpdate=!1,D2(),j0&&tu>.75?j0.render(Re,Nt,Ot.value):On.render(Re,Nt),Re.matrixWorldAutoUpdate=!0}function i1(i){if(requestAnimationFrame(i1),document.hidden)return;let e=Math.min(250,Math.max(0,i-(_l||i)));_l=i,Ud(e),n1(),J0++,J0>40&&e>0&&(Z0=Z0*.96+e*.04,J0%90===0&&Z0>27&&tu>.55&&(tu*=.84,Tg(),tu<.75&&(Li.shadow.mapSize.set(512,512),Li.shadow.map?.dispose(),Li.shadow.map=null)))}function Ud(i){if(le==="pause"||le==="load"||le==="cards")return;so>0&&le==="play"&&(so-=i,i*=.42);let e=m,t=le==="play"&&!e.over,n=Math.min(i,100)/1e3;ki=0,Ot.value+=n;let s=n;if(le!=="leave"&&(xi+=n),pg+=n,Ho&&(Ho.t-=n)<=0){let l=Ho;Ho=null;for(let c of xt.values())Pi(c);xt.clear();for(let c of Qn.values())Re.remove(c.o);Qn.clear();for(let c of e.drop)jo.drop(c);Zo(l.n),zd(),An("game",t1(m.leg)),l.f&&(Bd(),jo.back(l.f),Lt("ONE MORE ABOARD","#9ff0c0"),Ei("scream",`<b style="color:${xu[l.f]}">${Jo[l.f]}</b><i>got on. ${Hv[l.f]}</i>`)),ne("fade").classList.remove("on")}if(le==="intro"?u2(n):t?(Ho||g0(i,l=>{ki+=l}),e.hitStop>0&&(n*=.12),Wo=Ge(Wo,ki/Math.max(i/1e3,.001),6,n),g2()):le==="menu"?(ki=.62*n,Wo=.62):le==="leave"?(Wo=0,_2(n)):le==="over"&&(Wo=0,xi>2.6&&mg(!1)),le==="pause")return;Ev(ki),le!=="intro"&&(Ae.wreck&&(Ae.o.position.z+=ki,Ae.lights(!1,!0),Ae.o.position.z>16&&(Ae.o.visible=!1,os.length=0)),le==="menu"&&Ae.lights(!0,!0)),O0(s),r2(ki),PE(n,ki),NE(n),s2(n,e,t),OE(n),Xs>0&&(Xs=Math.min(1,Xs+s*.2)),nu=Ge(nu,0,7,n);let r=nu*(.6+.4*Math.sin(Ot.value*70)),o=e&&e.slow>0&&t?.8:1;bd.intensity=fi.hemi[2]*(1+Xs*.9)+r*5,Li.intensity=fi.moon[1]*o+r*5,ss=Ge(ss,0,2.6,s),Qc=Math.max(0,Qc-s),Sd.intensity=fi.back[1]*(1+Xs*1.6)+ss*5;for(let l of _g)l.intensity*=1+ss*2.2;Zs.material.color.setScalar(1+r*1.6+Xs*.5),Xs&&Re.fog.color.set(fi.fog).lerp(O2.set("#d09a72"),Xs*.7),le!=="intro"&&(Ss.intensity=fi.torch*(["play","over","title"].includes(le)?1:0),Ss.position.set(wt+.2,1.75,.3),Ss.target.position.set(wt*.8,.5,-9)),UE.visible=fi.rain>0,FE.visible=!!fi.leaves,kv.forEach((l,c)=>{l.position.x+=n*(.18+.05*c+fi.wind*2)*(c%2&&!fi.wind?1:-1),Math.abs(l.position.x)>9&&(l.position.x*=-.98)});let a=e&&e.folk.oldman==="ok";if(zE.forEach((l,c)=>{let h=t&&e.z.find(d=>d.kol===c&&!d.d\u00F8d&&(a&&(d.type==="runner"||d.type==="courier"||d.type==="tyre")&&d.d>-.1&&d.d<.86||d.d>.96)),f=h&&(h.d>.85||h.type==="courier"),u=h&&(xt.get(h.id)||gn.get(h.id))?.o.position;if(u){let d=f?1.15:.95;l.position.set(u.x,u.y+(GE[h.type]||1.95)+d*.55+.05*Math.sin(Ot.value*11),u.z),l.scale.set(d*.5,d,1),l.material.color.set(f?"#ff4a3a":"#ffb640")}l.material.opacity=u?1:Ge(l.material.opacity,0,22,n),l.visible=l.material.opacity>.02}),(le==="ticket"||le==="overmenu")&&v2(s),HE(s),(t||le==="over"||le==="leave")&&T2(e,s),t){let l=_t((e.elapsed>12e3?.22:0)+e.pressure*.7+Math.min(e.combo,20)/45+(e.goreUntil>e.elapsed?.3:0)+(e.phase==="hold"?.5:0)+(e.phase==="boss"?1:0)+(e.bus?.6:0)-(e.slow>0?.7:0)+(Qc>0?.5:0),0,1);Yc=Ge(Yc,l,1,s),$f(Yc<.05?0:Yc)}}var O2=new Te,Ng=[],dd={},Dg=()=>{le==="play"&&!Bf()&&m.charge<18&&Z("click",{vol:.5})};function s1(i,e){let t=ne(i),n,s,r=()=>{t.classList.remove("ned"),dd[i]=!1,clearTimeout(n),clearInterval(s)};Ng.push(r),t.addEventListener("pointerdown",o=>{o.preventDefault(),r();try{t.setPointerCapture(o.pointerId)}catch{}if(t.classList.add("ned"),dd[i]=!0,is(),le==="play"){if(dd.left&&dd.rightBtn&&m.charge>=18){Dg();return}Ja(e),n=setTimeout(()=>s=setInterval(()=>Ja(e),110),260)}});for(let o of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(o,r)}s1("left",-1);s1("rightBtn",1);ne("busBtn").addEventListener("pointerdown",i=>{i.preventDefault(),is(),Dg()});yv.addEventListener("pointerdown",i=>{i.preventDefault(),le==="play"&&Ja(i.clientX<innerWidth/2?-1:1)});var Og=()=>{le==="intro"&&ke>.5&&wg()};ne("skip").addEventListener("click",Og);function Cr(i,e){let t=-1e9;i.addEventListener("click",n=>{let s=performance.now();i.disabled||s-t<400||le==="load"||(t=s,n.preventDefault(),is(),Z("click",{vol:.6}),e())})}var r1=()=>{le==="menu"?Zv():b2()};Cr(ne("go"),r1);Cr(ne("libB"),()=>Lg());for(let i of ne("tabs").children)i.addEventListener("click",()=>{Z("click",{vol:.4}),Lg(i.dataset.tab)});Cr(ne("libX"),Pg);ne("cards").addEventListener("click",i=>{i.preventDefault(),Cg()});for(let i of ne("diff").children)Cr(i,()=>{tn.diff=+i.dataset.diff,wr("diff",tn.diff),_u("menu")});Cr(ne("resume"),mu);Cr(ne("toMenu"),Dd);Cr(ne("help"),()=>{ru=!ru,_u("menu")});Cr(ne("nightB"),()=>{fu("night",null,0,!1),du(at,"On board tonight")});Cr(ne("btnMeny"),()=>le==="play"?Hd():le==="pause"?mu():Og());ne("btnHjem").addEventListener("click",()=>{location.href="../../index.html"});var o1=()=>{is(),le==="menu"&&An("menu")};for(let i of["pointerdown","pointerup","touchend","click"])addEventListener(i,o1,{capture:!0,passive:!0});var ml=!1,a1=()=>{ml&&(ml=!1,o1(),Z("click",{vol:.6}),document.body.classList.remove("gate"),Pd())};function U2(){T0()&&(is(),le==="menu"&&An("menu"),ml=!0,document.body.classList.add("gate"),setTimeout(()=>{ml&&S0()&&(ml=!1,document.body.classList.remove("gate"))},250))}ne("tap").addEventListener("click",i=>{i.preventDefault(),a1()});addEventListener("keydown",i=>{if(ml){i.preventDefault(),i.repeat||a1();return}is(),le==="menu"&&An("menu");let e=i.key;if(!ne("lib").hidden){(e==="Escape"||e==="Backspace")&&(i.preventDefault(),Pg());return}if(le==="intro"&&["Enter"," ","Escape"].includes(e))return i.preventDefault(),Og();if(le==="cards"&&["Enter"," "].includes(e)){i.preventDefault(),i.repeat||Cg();return}if(e==="Enter"&&!i.repeat&&Rg&&!(document.activeElement instanceof HTMLButtonElement))return i.preventDefault(),le==="pause"?mu():r1();if(e==="Escape"&&!i.repeat)return i.preventDefault(),le==="play"?Hd():mu();le==="play"&&(["ArrowLeft","ArrowRight","a","A","d","D"].includes(e)?(i.preventDefault(),Ja(["ArrowLeft","a","A"].includes(e)?-1:1)):[" ","Enter","ArrowUp","w","W"].includes(e)&&(i.preventDefault(),i.repeat||Dg()))});var l1=()=>{Ng.forEach(i=>i()),Hd()};addEventListener("blur",l1);document.addEventListener("visibilitychange",()=>{document.hidden&&l1(),_l=0});(async()=>{try{b0(),await yE(),wv=Qy(qo,Re),SE(),Uo(0),Zo("city"),Tg(),gu();let i=["walker","walker","walker","runner","runner","brute","crawler","inspector","guard","bride"].map(gl);for(let e of["g_head","g_arm","g_leg","g_chest"])hi(e,0,-9,30,0,0,0);Dd(),Ud(16),On.compile(Re,Nt),On.render(Re,Nt),i.forEach(Pi);for(let e of oo)e.life=0;ne("loading").remove(),U2(),setTimeout(tv,1200),requestAnimationFrame(i1),window.NIS={met:rs,openLib:Lg,closeLib:Pg,MON:Ig,deal:du,startNow:Cg,newCrew:Fd,seats:Bd,theOthers:tv,LOST:Jo,dying:Ii,decs:_i,bl:Gi,splash:qc,SPLASH:bg,dyingNear:e=>Ii.filter(t=>Math.hypot(t.o.position.x-e.x,t.o.position.z-e.z)<1.1).length,rage:Ov,loadBase:bv,playOutro:jv,EN:Pe,get men(){return Jn},on:jo,FEAST:U0,hitAny:no,get world(){return Bt},tyres:gn,drops:Qn,L:x0,begin:fu,pause:Hd,resume:mu,toMenu:Dd,playIntro:Zv,get mode(){return le},get it(){return ke},step:Ud,render:n1,R:On,scene:Re,cam:Nt,hero:ie,flock:$e,zs:xt,A:w0,save:tn,setPlace:Zo,get boss(){return Je}}}catch(i){console.error(i),ne("loading").innerHTML='<b>Could not start the game.</b><small></small><a href="../flock/index.html">Play Flock 2.0 instead</a>',ne("loading").querySelector("small").textContent=String(i&&i.message||i)}})();})();
