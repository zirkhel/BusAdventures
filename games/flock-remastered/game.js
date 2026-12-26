(()=>{var P_=Object.defineProperty;var vf=(i,e)=>{for(var t in e)P_(i,t,{get:e[t],enumerable:!0})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var zg=0,id=1,Gg=2;var Jr=1,Hg=2,sa=3,Ai=0,Hn=1,Pt=2,jr=0,fr=1,cs=2,sd=3,rd=4,Vg=5;var Qr=100,Wg=101,Xg=102,qg=103,Yg=104,Kg=200,Zg=201,$g=202,Jg=203,od=204,ad=205,jg=206,Qg=207,e0=208,t0=209,n0=210,i0=211,s0=212,r0=213,o0=214,jc=0,Qc=1,eu=2,Fo=3,tu=4,nu=5,iu=6,su=7,ld=0,a0=1,l0=2,us=0,cd=1,ud=2,hd=3,pl=4,fd=5,dd=6,pd=7,Kf="attached",c0="detached",md=300,Xs=301,dr=302,ml=303,gl=304,sr=1e3,Mi=1001,Oo=1002,Tt=1003,ra=1004;var xl=1005;var an=1006,Au=1007;var hs=1008;var ei=1009,gd=1010,xd=1011,oa=1012,wu=1013,Yi=1014,Vn=1015,Ki=1016,Eu=1017,Ru=1018,eo=1020,_d=35902,yd=35899,vd=1021,Md=1022,wi=1023,os=1026,fs=1027,Cu=1028,Iu=1029,pr=1030,Lu=1031;var Pu=1033,_l=33776,yl=33777,vl=33778,Ml=33779,Nu=35840,Du=35841,Uu=35842,Fu=35843,Ou=36196,Bu=37492,ku=37496,zu=37488,Gu=37489,Sl=37490,Hu=37491,Vu=37808,Wu=37809,Xu=37810,qu=37811,Yu=37812,Ku=37813,Zu=37814,$u=37815,Ju=37816,ju=37817,Qu=37818,eh=37819,th=37820,nh=37821,ih=36492,sh=36494,rh=36495,oh=36283,ah=36284,bl=36285,lh=36286,ch=2200,uh=2201,u0=2202,Gr=2300,Hr=2301,$c=2302,Zf=2303,kr=2400,zr=2401,Ya=2402,hh=2500,h0=2501,Sd=0,Tl=1,aa=2,f0=3200;var fh=0,d0=1,qs="",bt="srgb",kn="srgb-linear",Ka="linear",xt="srgb";var Jc=7680;var p0=519,m0=512,g0=513,x0=514,bd=515,_0=516,y0=517,Td=518,Ad=519,wd=35044;var Ed="300 es",Si=2e3,Bo=2001;function N_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var D_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(D_.Float16Array=Float16Array);function U_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function v0(){let i=ko("canvas");return i.style.display="block",i}var Zm={},zo=null;function Za(...i){let e="THREE."+i.shift();zo?zo("log",e,...i):console.log(e,...i)}function M0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=M0(i);let e="THREE."+i.shift();if(zo)zo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ke(...i){i=M0(i);let e="THREE."+i.shift();if(zo)zo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function bi(...i){let e=i.join(" ");e in Zm||(Zm[e]=!0,Ne(...i))}function S0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var b0={[jc]:jc,[eu]:iu,[tu]:tu,[Fo]:nu,[Qc]:Qc,[iu]:eu,[su]:su,[nu]:Fo},Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$m=1234567,Xa=Math.PI/180,Vr=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function Rd(i,e){return(i%e+e)%e}function F_(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function O_(i,e,t){return i!==e?(t-i)/(e-i):0}function qa(i,e,t){return(1-t)*i+t*e}function B_(i,e,t,n){return qa(i,e,1-Math.exp(-t*n))}function k_(i,e=1){return e-Math.abs(Rd(i,e*2)-e)}function z_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function G_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function H_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function V_(i,e){return i+Math.random()*(e-i)}function W_(i){return i*(.5-Math.random())}function X_(i){i!==void 0&&($m=i);let e=$m+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function q_(i){return i*Xa}function Y_(i){return i*Vr}function K_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Z_(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Al(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $_(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Id(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ph={DEG2RAD:Xa,RAD2DEG:Vr,generateUUID:ds,clamp:rt,euclideanModulo:Rd,mapLinear:F_,inverseLerp:O_,lerp:qa,damp:B_,pingpong:k_,smoothstep:z_,smootherstep:G_,randInt:H_,randFloat:V_,randFloatSpread:W_,seededRandom:X_,degToRad:q_,radToDeg:Y_,isPowerOfTwo:K_,ceilPowerOfTwo:Z_,floorPowerOfTwo:Al,setQuaternionFromProperEuler:$_,normalize:Id,denormalize:Cd},Ud=class Ud{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ud.prototype.isVector2=!0;var Ue=Ud,jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(f!==y||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*y;m<0&&(h=-h,d=-d,p=-p,y=-y,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),E=Math.sin(v);g=Math.sin(g*v)/E,a=Math.sin(a*v)/E,l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+y*a}else{l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+y*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fd=class Fd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mf.copy(this).projectOnVector(e),this.sub(Mf)}reflect(e){return this.sub(Mf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fd.prototype.isVector3=!0;var D=Fd,Mf=new D,Jm=new jt,Od=class Od{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],y=s[0],m=s[3],g=s[6],v=s[1],E=s[4],A=s[7],C=s[2],b=s[5],x=s[8];return r[0]=o*y+a*v+l*C,r[3]=o*m+a*E+l*b,r[6]=o*g+a*A+l*x,r[1]=c*y+u*v+f*C,r[4]=c*m+u*E+f*b,r[7]=c*g+u*A+f*x,r[2]=h*y+d*v+p*C,r[5]=h*m+d*E+p*b,r[8]=h*g+d*A+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=f*y,e[1]=(s*c-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sf.makeScale(e,t)),this}rotate(e){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sf.makeRotation(-e)),this}translate(e,t){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Od.prototype.isMatrix3=!0;var qe=Od,Sf=new qe,jm=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qm=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J_(){let i={enabled:!0,workingColorSpace:kn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=Uo(s.r),s.g=Uo(s.g),s.b=Uo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qs?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kn]:{primaries:e,whitePoint:n,transfer:Ka,toXYZ:jm,fromXYZ:Qm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:jm,fromXYZ:Qm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var tt=J_();function Os(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xo,ru=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xo===void 0&&(xo=ko("canvas")),xo.width=e.width,xo.height=e.height;let s=xo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ko("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Os(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Os(t[n]/255)*255):t[n]=Os(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},j_=0,Go=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:j_++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bf(s[o].image)):r.push(bf(s[o]))}else r=bf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ru.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var Q_=0,Tf=new D,ln=class i extends Wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=an,o=hs,a=wi,l=ei,c=i.DEFAULT_ANISOTROPY,u=qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q_++}),this.uuid=ds(),this.name="",this.source=new Go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tf).x}get height(){return this.source.getSize(Tf).y}get depth(){return this.source.getSize(Tf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==md)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sr:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sr:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=md;ln.DEFAULT_ANISOTROPY=1;var Bd=class Bd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,A=(d+1)/2,C=(g+1)/2,b=(u+h)/4,x=(f+y)/4,T=(p+m)/4;return E>A&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=x/n):A>C?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=b/s,r=T/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=T/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-y)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bd.prototype.isVector4=!0;var pt=Bd,ou=class extends Wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Go(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends ou{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$a=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var au=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Tu=class Tu{constructor(e,t,n,s,r,o,a,l,c,u,f,h,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,y,m)}set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tu().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/_o.setFromMatrixColumn(e,0).length(),r=1/_o.setFromMatrixColumn(e,1).length(),o=1/_o.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,y=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-y*c,t[9]=-a*l,t[2]=y-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,y=c*f;t[0]=h+y*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,y=c*f;t[0]=h-y*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,y=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+y,t[1]=l*f,t[5]=y*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=y-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-y*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+y,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ey,e,ty)}lookAt(e,t,n){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Qs.crossVectors(n,oi),Qs.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Qs.crossVectors(n,oi)),Qs.normalize(),xc.crossVectors(oi,Qs),s[0]=Qs.x,s[4]=xc.x,s[8]=oi.x,s[1]=Qs.y,s[5]=xc.y,s[9]=oi.y,s[2]=Qs.z,s[6]=xc.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],y=n[6],m=n[10],g=n[14],v=n[3],E=n[7],A=n[11],C=n[15],b=s[0],x=s[4],T=s[8],P=s[12],I=s[1],O=s[5],B=s[9],U=s[13],G=s[2],X=s[6],J=s[10],W=s[14],Q=s[3],q=s[7],ee=s[11],Se=s[15];return r[0]=o*b+a*I+l*G+c*Q,r[4]=o*x+a*O+l*X+c*q,r[8]=o*T+a*B+l*J+c*ee,r[12]=o*P+a*U+l*W+c*Se,r[1]=u*b+f*I+h*G+d*Q,r[5]=u*x+f*O+h*X+d*q,r[9]=u*T+f*B+h*J+d*ee,r[13]=u*P+f*U+h*W+d*Se,r[2]=p*b+y*I+m*G+g*Q,r[6]=p*x+y*O+m*X+g*q,r[10]=p*T+y*B+m*J+g*ee,r[14]=p*P+y*U+m*W+g*Se,r[3]=v*b+E*I+A*G+C*Q,r[7]=v*x+E*O+A*X+C*q,r[11]=v*T+E*B+A*J+C*ee,r[15]=v*P+E*U+A*W+C*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],y=e[7],m=e[11],g=e[15],v=l*d-c*h,E=a*d-c*f,A=a*h-l*f,C=o*d-c*u,b=o*h-l*u,x=o*f-a*u;return t*(y*v-m*E+g*A)-n*(p*v-m*C+g*b)+s*(p*E-y*C+g*x)-r*(p*A-y*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],y=e[13],m=e[14],g=e[15],v=t*a-n*o,E=t*l-s*o,A=t*c-r*o,C=n*l-s*a,b=n*c-r*a,x=s*c-r*l,T=u*y-f*p,P=u*m-h*p,I=u*g-d*p,O=f*m-h*y,B=f*g-d*y,U=h*g-d*m,G=v*U-E*B+A*O+C*I-b*P+x*T;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/G;return e[0]=(a*U-l*B+c*O)*X,e[1]=(s*B-n*U-r*O)*X,e[2]=(y*x-m*b+g*C)*X,e[3]=(h*b-f*x-d*C)*X,e[4]=(l*I-o*U-c*P)*X,e[5]=(t*U-s*I+r*P)*X,e[6]=(m*A-p*x-g*E)*X,e[7]=(u*x-h*A+d*E)*X,e[8]=(o*B-a*I+c*T)*X,e[9]=(n*I-t*B-r*T)*X,e[10]=(p*b-y*A+g*v)*X,e[11]=(f*A-u*b-d*v)*X,e[12]=(a*P-o*O-l*T)*X,e[13]=(t*O-n*P+s*T)*X,e[14]=(y*E-p*C-m*v)*X,e[15]=(u*C-f*E+h*v)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,y=o*u,m=o*f,g=a*f,v=l*c,E=l*u,A=l*f,C=n.x,b=n.y,x=n.z;return s[0]=(1-(y+g))*C,s[1]=(d+A)*C,s[2]=(p-E)*C,s[3]=0,s[4]=(d-A)*b,s[5]=(1-(h+g))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(p+E)*x,s[9]=(m-v)*x,s[10]=(1-(h+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=_o.set(s[0],s[1],s[2]).length(),a=_o.set(s[4],s[5],s[6]).length(),l=_o.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ki.copy(this);let c=1/o,u=1/a,f=1/l;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=u,ki.elements[5]*=u,ki.elements[6]*=u,ki.elements[8]*=f,ki.elements[9]*=f,ki.elements[10]*=f,t.setFromRotationMatrix(ki),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Si,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===Si)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Bo)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Si,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===Si)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===Bo)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Tu.prototype.isMatrix4=!0;var ze=Tu,_o=new D,ki=new ze,ey=new D(0,0,0),ty=new D(1,1,1),Qs=new D,xc=new D,oi=new D,eg=new ze,tg=new jt,Bs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return eg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tg.setFromEuler(this),this.setFromQuaternion(tg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bs.DEFAULT_ORDER="XYZ";var Ja=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ny=0,ng=new D,yo=new jt,Ls=new ze,_c=new D,Pa=new D,iy=new D,sy=new jt,ig=new D(1,0,0),sg=new D(0,1,0),rg=new D(0,0,1),og={type:"added"},ry={type:"removed"},vo={type:"childadded",child:null},Af={type:"childremoved",child:null},wf=!0,Ef=!0,Ut=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Bs,n=new jt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new qe}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=wf,this.matrixWorldAutoUpdate=Ef,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yo.setFromAxisAngle(e,t),this.quaternion.multiply(yo),this}rotateOnWorldAxis(e,t){return yo.setFromAxisAngle(e,t),this.quaternion.premultiply(yo),this}rotateX(e){return this.rotateOnAxis(ig,e)}rotateY(e){return this.rotateOnAxis(sg,e)}rotateZ(e){return this.rotateOnAxis(rg,e)}translateOnAxis(e,t){return ng.copy(e).applyQuaternion(this.quaternion),this.position.add(ng.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ig,e)}translateY(e){return this.translateOnAxis(sg,e)}translateZ(e){return this.translateOnAxis(rg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ls.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_c.copy(e):_c.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ls.lookAt(Pa,_c,this.up):Ls.lookAt(_c,Pa,this.up),this.quaternion.setFromRotationMatrix(Ls),s&&(Ls.extractRotation(s.matrixWorld),yo.setFromRotationMatrix(Ls),this.quaternion.premultiply(yo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(og),vo.child=e,this.dispatchEvent(vo),vo.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ry),Af.child=e,this.dispatchEvent(Af),Af.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(og),vo.child=e,this.dispatchEvent(vo),vo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,e,iy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,sy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ef}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ef=e}};Ut.DEFAULT_UP=new D(0,1,0);var Wt=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},oy={type:"move"},Ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(oy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},T0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Rf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=Rd(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rf(o,r,e+1/3),this.g=Rf(o,r,e),this.b=Rf(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=T0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}copyLinearToSRGB(e){return this.r=Uo(e.r),this.g=Uo(e.g),this.b=Uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return tt.workingToColorSpace(Ln.copy(this),e),Math.round(rt(Ln.r*255,0,255))*65536+Math.round(rt(Ln.g*255,0,255))*256+Math.round(rt(Ln.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=bt){tt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,s=Ln.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Dr),zi.s===0&&(zi.h=Dr.h),Dr.s===0&&(Dr.h=zi.h);let n=qa(zi.h,Dr.h,t),s=qa(zi.s,Dr.s,t),r=qa(zi.l,Dr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new be;be.NAMES=T0;var ja=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new be(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vo=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bs,this.environmentIntensity=1,this.environmentRotation=new Bs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gi=new D,Ps=new D,Cf=new D,Ns=new D,Mo=new D,So=new D,ag=new D,If=new D,Lf=new D,Pf=new D,Nf=new pt,Df=new pt,Uf=new pt,Wo=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Gi.subVectors(e,t),s.cross(Gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Gi.subVectors(s,t),Ps.subVectors(n,t),Cf.subVectors(e,t);let o=Gi.dot(Gi),a=Gi.dot(Ps),l=Gi.dot(Cf),c=Ps.dot(Ps),u=Ps.dot(Cf),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ns)===null?!1:Ns.x>=0&&Ns.y>=0&&Ns.x+Ns.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ns.x),l.addScaledVector(o,Ns.y),l.addScaledVector(a,Ns.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Nf.setScalar(0),Df.setScalar(0),Uf.setScalar(0),Nf.fromBufferAttribute(e,t),Df.fromBufferAttribute(e,n),Uf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Nf,r.x),o.addScaledVector(Df,r.y),o.addScaledVector(Uf,r.z),o}static isFrontFacing(e,t,n,s){return Gi.subVectors(n,t),Ps.subVectors(e,t),Gi.cross(Ps).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),Ps.subVectors(this.a,this.b),Gi.cross(Ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Mo.subVectors(s,n),So.subVectors(r,n),If.subVectors(e,n);let l=Mo.dot(If),c=So.dot(If);if(l<=0&&c<=0)return t.copy(n);Lf.subVectors(e,s);let u=Mo.dot(Lf),f=So.dot(Lf);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Mo,o);Pf.subVectors(e,r);let d=Mo.dot(Pf),p=So.dot(Pf);if(p>=0&&d<=p)return t.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(So,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return ag.subVectors(r,s),a=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(ag,a);let g=1/(m+y+h);return o=y*g,a=h*g,t.copy(n).addScaledVector(Mo,o).addScaledVector(So,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hi):Hi.fromBufferAttribute(r,o),Hi.applyMatrix4(e.matrixWorld),this.expandByPoint(Hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yc.copy(n.boundingBox)),yc.applyMatrix4(e.matrixWorld),this.union(yc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Hi),Hi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Na),vc.subVectors(this.max,Na),bo.subVectors(e.a,Na),To.subVectors(e.b,Na),Ao.subVectors(e.c,Na),!Ff(ay,bo,To,Ao,vc)))return!1;er.subVectors(To,bo),tr.subVectors(Ao,To),Ur.subVectors(bo,Ao);let t=[0,-er.z,er.y,0,-tr.z,tr.y,0,-Ur.z,Ur.y,er.z,0,-er.x,tr.z,0,-tr.x,Ur.z,0,-Ur.x,-er.y,er.x,0,-tr.y,tr.x,0,-Ur.y,Ur.x,0];return Ff(t,bo,To,Ao,vc)?(Mc.crossVectors(er,tr),t=[Mc.x,Mc.y,Mc.z],Ff(t,bo,To,Ao,vc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ds),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ds=[new D,new D,new D,new D,new D,new D,new D,new D],Hi=new D,yc=new Tn,bo=new D,To=new D,Ao=new D,er=new D,tr=new D,Ur=new D,Na=new D,vc=new D,Mc=new D,Fr=new D,ay=[1,0,0,0,1,0,0,0,1];function Ff(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Fr.fromArray(i,r);let a=s.x*Math.abs(Fr.x)+s.y*Math.abs(Fr.y)+s.z*Math.abs(Fr.z),l=e.dot(Fr),c=t.dot(Fr),u=n.dot(Fr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Jt=new D,Sc=new Ue,ly=0,bn=class extends Wi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ly++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wd,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?dh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sc.fromBufferAttribute(this,t),Sc.applyMatrix3(e),this.setXY(t,Sc.x,Sc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Id(e,this.array)}};var Xo=class extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qo=class extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xt=class extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}},cy=new Tn,Da=new D,Of=new D,Jn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cy.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Da.subVectors(e,this.center);let t=Da.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Da,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Of.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Da.copy(e.center).add(Of)),this.expandByPoint(Da.copy(e.center).sub(Of))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uy=0,vi=new ze,Bf=new Ut,wo=new D,ai=new Tn,Ua=new Tn,is=new D,bc=new D,Tc=new D,gn=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(N_(e)?qo:Xo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,n){return vi.makeTranslation(e,t,n),this.applyMatrix4(vi),this}scale(e,t,n){return vi.makeScale(e,t,n),this.applyMatrix4(vi),this}lookAt(e){return Bf.lookAt(e),Bf.updateMatrix(),this.applyMatrix4(Bf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(bc.addVectors(this.boundingBox.min,ai.min),Tc.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(bc),this.boundingBox.expandByPoint(Tc)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ua.setFromBufferAttribute(a),this.morphTargetsRelative?(bc.addVectors(ai.min,Ua.min),Tc.addVectors(ai.max,Ua.max),ai.expandByPoint(bc),ai.expandByPoint(Tc)):(ai.expandByPoint(Ua.min),ai.expandByPoint(Ua.max))}ai.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)is.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(is));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)is.fromBufferAttribute(a,c),l&&(wo.fromBufferAttribute(e,c),is.add(wo)),s=Math.max(s,n.distanceToSquared(is))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new D,l[P]=new D;let u=new D,f=new D,h=new D,d=new Ue,p=new Ue,y=new Ue,m=new D,g=new D;function v(P,I,O){c[P]=c[I]=c[O]=1,u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,I),h.fromBufferAttribute(n,O),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,I),y.fromBufferAttribute(r,O),f.sub(u),h.sub(u),p.sub(d),y.sub(d);let B=1/(p.x*y.y-y.x*p.y);isFinite(B)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(h,-p.y).multiplyScalar(B),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-y.x).multiplyScalar(B),a[P].add(m),a[I].add(m),a[O].add(m),l[P].add(g),l[I].add(g),l[O].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,I=E.length;P<I;++P){let O=E[P],B=O.start,U=O.count;for(let G=B,X=Math.min(e.count,B+U);G<X;G+=3)v(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let A=new D,C=new D,b=new D,x=new D;function T(P){b.fromBufferAttribute(s,P),x.copy(b);let I=a[P];A.copy(I),A.sub(b.multiplyScalar(b.dot(I))).normalize(),A.lengthSq()===0&&(Math.abs(x.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(x,A).normalize()),C.crossVectors(x,I);let B=C.dot(l[P])<0?-1:1;o.setXYZW(P,A.x,A.y,A.z,B)}for(let P=0,I=n.count;P<I;++P)c[P]&&T(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,f=new D;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)is.fromBufferAttribute(e,t),is.normalize(),e.setXYZ(t,is.x,is.y,is.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new bn(h,u,f)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wd,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=lg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=lg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function lg(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ds()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Bn=new D,rr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?dh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Id(e,this.data.array)}},kf=new D,hy=new D,fy=new qe,Vi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=kf.subVectors(n,t).cross(hy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(kf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fy.getNormalMatrix(e),s=this.coplanarPoint(kf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dy=0,zn=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=fr,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=od,this.blendDst=ad,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=p0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jc,this.stencilZFail=Jc,this.stencilZPass=Jc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xi=class extends zn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Eo,Fa=new D,Ro=new D,Co=new D,Io=new Ue,Oa=new Ue,A0=new ze,Ac=new D,Ba=new D,wc=new D,cg=new Ue,zf=new Ue,ug=new Ue,xn=class extends Ut{constructor(e=new Xi){if(super(),this.isSprite=!0,this.type="Sprite",Eo===void 0){Eo=new gn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wr(t,5);Eo.setIndex([0,1,2,0,2,3]),Eo.setAttribute("position",new rr(n,3,0,!1)),Eo.setAttribute("uv",new rr(n,2,3,!1))}this.geometry=Eo,this.material=e,this.center=new Ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ro.setFromMatrixScale(this.matrixWorld),A0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Co.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ro.multiplyScalar(-Co.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ec(Ac.set(-.5,-.5,0),Co,o,Ro,s,r),Ec(Ba.set(.5,-.5,0),Co,o,Ro,s,r),Ec(wc.set(.5,.5,0),Co,o,Ro,s,r),cg.set(0,0),zf.set(1,0),ug.set(1,1);let a=e.ray.intersectTriangle(Ac,Ba,wc,!1,Fa);if(a===null&&(Ec(Ba.set(-.5,.5,0),Co,o,Ro,s,r),zf.set(0,1),a=e.ray.intersectTriangle(Ac,wc,Ba,!1,Fa),a===null))return;let l=e.ray.origin.distanceTo(Fa);l<e.near||l>e.far||t.push({distance:l,point:Fa.clone(),uv:Wo.getInterpolation(Fa,Ac,Ba,wc,cg,zf,ug,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ec(i,e,t,n,s,r){Io.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Oa.x=r*Io.x-s*Io.y,Oa.y=s*Io.x+r*Io.y):Oa.copy(Io),i.copy(e),i.x+=Oa.x,i.y+=Oa.y,i.applyMatrix4(A0)}var Us=new D,Gf=new D,Rc=new D,Cc=new D,Xr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Us.copy(this.origin).addScaledVector(this.direction,t),Us.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gf.copy(e).add(t).multiplyScalar(.5),Rc.copy(t).sub(e).normalize(),Cc.copy(this.origin).sub(Gf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Rc),a=Cc.dot(this.direction),l=-Cc.dot(Rc),c=Cc.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let y=1/u;f*=y,h*=y,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Gf).addScaledVector(Rc,h),d}intersectSphere(e,t){if(e.radius<0)return null;Us.subVectors(e.center,this.origin);let n=Us.dot(this.direction),s=Us.dot(Us)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Us)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,y=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,E=n.z-o.z,A=Math.abs(l),C=Math.abs(c),b=Math.abs(u),x,T,P,I,O,B,U,G,X,J,W,Q;if(A>=C&&A>=b?(P=l,B=f,X=p,Q=g,l>=0?(x=c,T=u,I=h,O=d,U=y,G=m,J=v,W=E):(x=u,T=c,I=d,O=h,U=m,G=y,J=E,W=v)):C>=b?(P=c,B=h,X=y,Q=v,c>=0?(x=u,T=l,I=d,O=f,U=m,G=p,J=E,W=g):(x=l,T=u,I=f,O=d,U=p,G=m,J=g,W=E)):(P=u,B=d,X=m,Q=E,u>=0?(x=l,T=c,I=f,O=h,U=p,G=y,J=g,W=v):(x=c,T=l,I=h,O=f,U=y,G=p,J=v,W=g)),P===0)return null;let q=x/P,ee=T/P,Se=1/P,Te=I-q*B,ot=O-ee*B,$=U-q*X,ye=G-ee*X,we=J-q*Q,Be=W-ee*Q,ve=we*ye-Be*$,$e=Te*Be-ot*we,Zt=$*ot-ye*Te;if(s){if(ve<0||$e<0||Zt<0)return null}else if((ve<0||$e<0||Zt<0)&&(ve>0||$e>0||Zt>0))return null;let Ge=ve+$e+Zt;if(Ge===0)return null;let _t=Se*(ve*B+$e*X+Zt*Q);return(Ge>0?_t<0:_t>0)?null:this.at(_t/Ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bs,this.combine=ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hg=new ze,Or=new Xr,Ic=new Jn,fg=new D,Lc=new D,Pc=new D,Nc=new D,dg=new D,pg=new D,mg=new D,Dc=new Ue,Uc=new Ue,Fc=new Ue,Hf=new pt,Oc=new pt,gg=new D,Bc=new D,ht=class extends Ut{constructor(e=new gn,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Oc.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(Hf.fromBufferAttribute(o[c],t),a?Oc.addScaledVector(Hf,f):Oc.addScaledVector(Hf.sub(n),f))}n.add(Oc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(r),Or.copy(e.ray).recast(e.near),!(Ic.containsPoint(Or.origin)===!1&&(Or.intersectSphere(Ic,fg)===null||Or.origin.distanceToSquared(fg)>(e.far-e.near)**2))&&(hg.copy(r).invert(),Or.copy(e.ray).applyMatrix4(hg),!(n.boundingBox!==null&&Or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Or)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let A=v,C=E;A<C;A+=3){let b=a.getX(A),x=a.getX(A+1),T=a.getX(A+2);s=kc(this,g,e,n,c,u,f,b,x,T),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let v=a.getX(m),E=a.getX(m+1),A=a.getX(m+2);s=kc(this,o,e,n,c,u,f,v,E,A),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let A=v,C=E;A<C;A+=3){let b=A,x=A+1,T=A+2;s=kc(this,g,e,n,c,u,f,b,x,T),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let v=m,E=m+1,A=m+2;s=kc(this,o,e,n,c,u,f,v,E,A),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function py(i,e,t,n,s,r,o,a){let l;if(e.side===Hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ai,a),l===null)return null;Bc.copy(a),Bc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Bc);return c<t.near||c>t.far?null:{distance:c,point:Bc.clone(),object:i}}function kc(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Lc),i.getVertexAttribute("position",l,Pc),i.getVertexAttribute("position",c,Nc);let u=py(i,e,t,n,Lc,Pc,Nc,gg);if(u){let f=new D;Wo.getBarycoord(gg,Lc,Pc,Nc,f),s&&(i.getVertexAttribute("uv",a,Dc),i.getVertexAttribute("uv",l,Uc),i.getVertexAttribute("uv",c,Fc),u.uv=new Ue().addScaledVector(Dc,f.x).addScaledVector(Uc,f.y).addScaledVector(Fc,f.z)),r&&(i.getVertexAttribute("uv1",a,Dc),i.getVertexAttribute("uv1",l,Uc),i.getVertexAttribute("uv1",c,Fc),u.uv1=new Ue().addScaledVector(Dc,f.x).addScaledVector(Uc,f.y).addScaledVector(Fc,f.z)),o&&(i.getVertexAttribute("normal",a,dg),i.getVertexAttribute("normal",l,pg),i.getVertexAttribute("normal",c,mg),u.normal=new D().addScaledVector(dg,f.x).addScaledVector(pg,f.y).addScaledVector(mg,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new D,materialIndex:0};Wo.getNormal(Lc,Pc,Nc,h.normal),u.face=h,u.barycoord=f}return u}var ka=new pt,xg=new pt,_g=new pt,yg=new pt,za=new pt,zc=new D,Vf=new Jn,vg=new ze,Wf=new Xr,Qa=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kf,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,zc),this.boundingBox.expandByPoint(zc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,zc),this.boundingSphere.expandByPoint(zc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vf.copy(this.boundingSphere),Vf.applyMatrix4(s),e.ray.intersectsSphere(Vf)!==!1&&(vg.copy(s).invert(),Wf.copy(e.ray).applyMatrix4(vg),!(this.boundingBox!==null&&Wf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wf)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(za.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,za),n.x=za.x,n.y=za.y,n.z=za.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===c0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;xg.fromBufferAttribute(s.attributes.skinIndex,e),_g.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ka.copy(t),t.set(0,0,0,0)):(ka.set(t.x,t.y,t.z,1),t.set(0,0,0)),ka.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=_g.getComponent(r);if(o!==0){let a=xg.getComponent(r);yg.copy(ka).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(yg,o)}}return t.isVector4&&(t.w=ka.w),t.applyMatrix4(this.bindMatrixInverse)}},Yo=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ko=class extends ln{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Tt,u=Tt,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mg=new ze,my=new ze,el=class i{constructor(e=[],t=[]){this.uuid=ds(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:my;Mg.multiplyMatrices(a,t[r]),Mg.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ko(t,e,e,wi,Vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ne("Skeleton: No bone found with UUID:",r),o=new Yo),this.bones.push(o),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ti=class extends bn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lo=new ze,Sg=new ze,Gc=[],bg=new Tn,gy=new ze,Ga=new ht,Ha=new Jn,qi=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lo),bg.copy(e.boundingBox).applyMatrix4(Lo),this.boundingBox.union(bg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lo),Ha.copy(e.boundingSphere).applyMatrix4(Lo),this.boundingSphere.union(Ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ga.geometry=this.geometry,Ga.material=this.material,Ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(n),e.ray.intersectsSphere(Ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lo),Sg.multiplyMatrices(n,Lo),Ga.matrixWorld=Sg,Ga.raycast(e,Gc);for(let o=0,a=Gc.length;o<a;o++){let l=Gc[o];l.instanceId=r,l.object=this,t.push(l)}Gc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ko(new Float32Array(s*this.count),s,this.count,Cu,Vn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Br=new Jn,xy=new Ue(.5,.5),Hc=new D,or=class{constructor(e=new Vi,t=new Vi,n=new Vi,s=new Vi,r=new Vi,o=new Vi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Si,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],y=r[9],m=r[10],g=r[11],v=r[12],E=r[13],A=r[14],C=r[15];if(s[0].setComponents(c-o,d-u,g-p,C-v).normalize(),s[1].setComponents(c+o,d+u,g+p,C+v).normalize(),s[2].setComponents(c+a,d+f,g+y,C+E).normalize(),s[3].setComponents(c-a,d-f,g-y,C-E).normalize(),n)s[4].setComponents(l,h,m,A).normalize(),s[5].setComponents(c-l,d-h,g-m,C-A).normalize();else if(s[4].setComponents(c-l,d-h,g-m,C-A).normalize(),t===Si)s[5].setComponents(c+l,d+h,g+m,C+A).normalize();else if(t===Bo)s[5].setComponents(l,h,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(e){Br.center.set(0,0,0);let t=xy.distanceTo(e.center);return Br.radius=.7071067811865476+t,Br.applyMatrix4(e.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Hc.x=s.normal.x>0?e.max.x:e.min.x,Hc.y=s.normal.y>0?e.max.y:e.min.y,Hc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tg=new ze,lu=class i{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Tg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new or),n[s].setFromProjectionMatrix(Tg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new or),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Zo=class extends zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cu=new D,uu=new D,Ag=new ze,Va=new Xr,Vc=new Jn,Xf=new D,wg=new D,qr=class extends Ut{constructor(e=new gn,t=new Zo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)cu.fromBufferAttribute(t,s-1),uu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=cu.distanceTo(uu);e.setAttribute("lineDistance",new Xt(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vc.copy(n.boundingSphere),Vc.applyMatrix4(s),Vc.radius+=r,e.ray.intersectsSphere(Vc)===!1)return;Ag.copy(s).invert(),Va.copy(e.ray).applyMatrix4(Ag);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let y=d,m=p-1;y<m;y+=c){let g=u.getX(y),v=u.getX(y+1),E=Wc(this,e,Va,l,g,v,y);E&&t.push(E)}if(this.isLineLoop){let y=u.getX(p-1),m=u.getX(d),g=Wc(this,e,Va,l,y,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=d,m=p-1;y<m;y+=c){let g=Wc(this,e,Va,l,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=Wc(this,e,Va,l,p-1,d,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(cu.fromBufferAttribute(a,s),uu.fromBufferAttribute(a,r),t.distanceSqToSegment(cu,uu,Xf,wg)>n)return;Xf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Xf);if(!(c<e.near||c>e.far))return{distance:c,point:wg.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Eg=new D,Rg=new D,tl=class extends qr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Eg.fromBufferAttribute(t,s),Rg.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Eg.distanceTo(Rg);e.setAttribute("lineDistance",new Xt(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},nl=class extends qr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},$o=class extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cg=new ze,$f=new Xr,Xc=new Jn,qc=new D,il=class extends Ut{constructor(e=new gn,t=new $o){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xc.copy(n.boundingSphere),Xc.applyMatrix4(s),Xc.radius+=r,e.ray.intersectsSphere(Xc)===!1)return;Cg.copy(s).invert(),$f.copy(e.ray).applyMatrix4(Cg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=h,y=d;p<y;p++){let m=c.getX(p);qc.fromBufferAttribute(f,m),Ig(qc,m,l,s,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,y=d;p<y;p++)qc.fromBufferAttribute(f,p),Ig(qc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ig(i,e,t,n,s,r,o){let a=$f.distanceSqToPoint(i);if(a<t){let l=new D;$f.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var sl=class extends ln{constructor(e=[],t=Xs,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ar=class extends ln{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ks=class extends ln{constructor(e,t,n=Yi,s,r,o,a=Tt,l=Tt,c,u=os,f=1){if(u!==os&&u!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Go(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},rl=class extends ks{constructor(e,t=Yi,n=Xs,s,r,o=Tt,a=Tt,l,c=os){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ol=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Jo=class i extends gn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function p(y,m,g,v,E,A,C,b,x,T,P){let I=A/x,O=C/T,B=A/2,U=C/2,G=b/2,X=x+1,J=T+1,W=0,Q=0,q=new D;for(let ee=0;ee<J;ee++){let Se=ee*O-U;for(let Te=0;Te<X;Te++){let ot=Te*I-B;q[y]=ot*v,q[m]=Se*E,q[g]=G,c.push(q.x,q.y,q.z),q[y]=0,q[m]=0,q[g]=b>0?1:-1,u.push(q.x,q.y,q.z),f.push(Te/x),f.push(1-ee/T),W+=1}}for(let ee=0;ee<T;ee++)for(let Se=0;Se<x;Se++){let Te=h+Se+X*ee,ot=h+Se+X*(ee+1),$=h+(Se+1)+X*(ee+1),ye=h+(Se+1)+X*ee;l.push(Te,ot,ye),l.push(ot,$,ye),Q+=6}a.addGroup(d,Q,P),d+=Q,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var jo=class i extends gn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,y=[],m=n/2,g=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(d,2));function v(){let A=new D,C=new D,b=0,x=(t-e)/n;for(let T=0;T<=r;T++){let P=[],I=T/r,O=I*(t-e)+e;for(let B=0;B<=s;B++){let U=B/s,G=U*l+a,X=Math.sin(G),J=Math.cos(G);C.x=O*X,C.y=-I*n+m,C.z=O*J,f.push(C.x,C.y,C.z),A.set(X,x,J).normalize(),h.push(A.x,A.y,A.z),d.push(U,1-I),P.push(p++)}y.push(P)}for(let T=0;T<s;T++)for(let P=0;P<r;P++){let I=y[P][T],O=y[P+1][T],B=y[P+1][T+1],U=y[P][T+1];(e>0||P!==0)&&(u.push(I,O,U),b+=3),(t>0||P!==r-1)&&(u.push(O,B,U),b+=3)}c.addGroup(g,b,0),g+=b}function E(A){let C=p,b=new Ue,x=new D,T=0,P=A===!0?e:t,I=A===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,m*I,0),h.push(0,I,0),d.push(.5,.5),p++;let O=p;for(let B=0;B<=s;B++){let G=B/s*l+a,X=Math.cos(G),J=Math.sin(G);x.x=P*J,x.y=m*I,x.z=P*X,f.push(x.x,x.y,x.z),h.push(0,I,0),b.x=X*.5+.5,b.y=J*.5*I+.5,d.push(b.x,b.y),p++}for(let B=0;B<s;B++){let U=C+B,G=O+B;A===!0?u.push(G,G+1,U):u.push(G+1,G,U),T+=3}c.addGroup(g,T,A===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qo=class i extends jo{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hu=class i extends gn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new D,A=new D,C=new D;for(let b=0;b<t.length;b+=3)d(t[b+0],E),d(t[b+1],A),d(t[b+2],C),l(E,A,C,v)}function l(v,E,A,C){let b=C+1,x=[];for(let T=0;T<=b;T++){x[T]=[];let P=v.clone().lerp(A,T/b),I=E.clone().lerp(A,T/b),O=b-T;for(let B=0;B<=O;B++)B===0&&T===b?x[T][B]=P:x[T][B]=P.clone().lerp(I,B/O)}for(let T=0;T<b;T++)for(let P=0;P<2*(b-T)-1;P++){let I=Math.floor(P/2);P%2===0?(h(x[T][I+1]),h(x[T+1][I]),h(x[T][I])):(h(x[T][I+1]),h(x[T+1][I+1]),h(x[T+1][I]))}}function c(v){let E=new D;for(let A=0;A<r.length;A+=3)E.x=r[A+0],E.y=r[A+1],E.z=r[A+2],E.normalize().multiplyScalar(v),r[A+0]=E.x,r[A+1]=E.y,r[A+2]=E.z}function u(){let v=new D;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let A=m(v)/2/Math.PI+.5,C=g(v)/Math.PI+.5;o.push(A,1-C)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let E=o[v+0],A=o[v+2],C=o[v+4],b=Math.max(E,A,C),x=Math.min(E,A,C);b>.9&&x<.1&&(E<.2&&(o[v+0]+=1),A<.2&&(o[v+2]+=1),C<.2&&(o[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function d(v,E){let A=v*3;E.x=e[A+0],E.y=e[A+1],E.z=e[A+2]}function p(){let v=new D,E=new D,A=new D,C=new D,b=new Ue,x=new Ue,T=new Ue;for(let P=0,I=0;P<r.length;P+=9,I+=6){v.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),A.set(r[P+6],r[P+7],r[P+8]),b.set(o[I+0],o[I+1]),x.set(o[I+2],o[I+3]),T.set(o[I+4],o[I+5]),C.copy(v).add(E).add(A).divideScalar(3);let O=m(C);y(b,I+0,v,O),y(x,I+2,E,O),y(T,I+4,A,O)}}function y(v,E,A,C){C<0&&v.x===1&&(o[E]=v.x-1),A.x===0&&A.z===0&&(o[E]=C/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ea=class i extends hu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Pn=class i extends gn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],y=[],m=[];for(let g=0;g<u;g++){let v=g*h-o;for(let E=0;E<c;E++){let A=E*f-r;p.push(A,-v,0),y.push(0,0,1),m.push(E/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let E=v+c*g,A=v+c*(g+1),C=v+1+c*(g+1),b=v+1+c*g;d.push(E,A,b),d.push(A,C,b)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(y,3)),this.setAttribute("uv",new Xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function to(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Lg(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Lg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=to(i[t]);for(let s in n)e[s]=n[s]}return e}function Lg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _y(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ld(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var w0={clone:to,merge:Dn},yy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yy,this.fragmentShader=vy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=to(e.uniforms),this.uniformsGroups=_y(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new be().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fu=class extends Nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jn=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fh,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gn=class extends jn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var du=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pu=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ir(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function My(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Pg(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Sy(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var as=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mu=class extends as{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kr,endingEnd:kr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zr:r=e,a=2*t-n;break;case Ya:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zr:o=e,l=2*n-t;break;case Ya:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),y=p*p,m=y*p,g=-h*m+2*h*y-h*p,v=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*p+1,E=(-1-d)*m+(1.5+d)*y+.5*p,A=d*m-d*y;for(let C=0;C!==a;++C)r[C]=g*o[u+C]+v*o[c+C]+E*o[l+C]+A*o[f+C];return r}},al=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},gu=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xu=class extends as{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),y=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*p;return r}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let y=o[c+p],m=o[l+p],g=d*h+p*2,v=f[g],E=f[g+1],A=e*h+p*2,C=u[A],b=u[A+1],x=Ty(n,t,v,C,s);r[p]=E0(x,y,E,b,m)}return r}};function E0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function by(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ty(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=E0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=by(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ir(t,this.TimeBufferType),this.values=ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ir(e.times,Array),values:ir(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Wa(e.settings)&&(n.settings={inTangents:ir(e.settings.inTangents,Array),outTangents:ir(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case Hr:t=this.InterpolantFactoryMethodLinear;break;case $c:t=this.InterpolantFactoryMethodSmooth;break;case Zf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return $c;case this.InterpolantFactoryMethodBezier:return Zf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Wa(this.settings)&&(Ng(this.settings.inTangents,e),Ng(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Wa(this.settings)&&(Dg(this.settings.inTangents,e),Dg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&U_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$c,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let y=t[f+p];if(y!==t[h+p]||y!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ng(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Dg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Hr;var zs=class extends Qn{constructor(e,t,n){super(e,t,n)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Gr;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="color";var Gs=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};Gs.prototype.ValueTypeName="number";var _u=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)jt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Hs=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new _u(this.times,this.values,this.getValueSize(),e)}};Hs.prototype.ValueTypeName="quaternion";Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends Qn{constructor(e,t,n){super(e,t,n)}};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Gr;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};lr.prototype.ValueTypeName="vector";var Yr=class{constructor(e="",t=-1,n=[],s=hh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ds(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(wy(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Qn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=My(l);l=Pg(l,1,u),c=Pg(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Gs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ay(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gs;case"vector":case"vector2":case"vector3":case"vector4":return lr;case"color":return ll;case"quaternion":return Hs;case"bool":case"boolean":return zs;case"string":return Vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function wy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ay(i.type);if(i.times===void 0){let n=[],s=[];Sy(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Wa(i.settings)&&(t.settings={inTangents:ir(i.settings.inTangents,Float32Array),outTangents:ir(i.settings.outTangents,Float32Array)}),t}var rs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ug(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ug(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ug(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var yu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},R0=new yu,ls=class{constructor(e){this.manager=e!==void 0?e:R0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fs={},Jf=class extends Error{constructor(e,t){super(e),this.response=t}},ta=class extends ls{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=rs.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Fs[e]!==void 0){Fs[e].push({onLoad:t,onProgress:n,onError:s});return}Fs[e]=[],Fs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Fs[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,y=0,m=new ReadableStream({start(g){v();function v(){f.read().then(({done:E,value:A})=>{if(E)g.close();else{y+=A.byteLength;let C=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:d});for(let b=0,x=u.length;b<x;b++){let T=u[b];T.onProgress&&T.onProgress(C)}g.enqueue(A),v()}},E=>{g.error(E)})}}});return new Response(m)}else throw new Jf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{rs.add(`file:${e}`,c);let u=Fs[e];delete Fs[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Fs[e];if(u===void 0)throw this.manager.itemError(e),c;delete Fs[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Po=new WeakMap,vu=class extends ls{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=rs.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Po.get(o);f===void 0&&(f=[],Po.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=ko("img");function l(){u(),t&&t(this);let f=Po.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Po.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),rs.remove(`image:${e}`);let h=Po.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}Po.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),rs.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var cr=class extends ls{constructor(e){super(e)}load(e,t,n,s){let r=new ln,o=new vu(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Kr=class extends Ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},cl=class extends Kr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},qf=new ze,Fg=new D,Og=new D,na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fg),Og.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Og),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){qf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(qf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Bo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(qf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yc=new D,Kc=new jt,ss=new D,ul=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yc,Kc,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yc,Kc,ss.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Yc,Kc,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yc,Kc,ss.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},nr=new D,Bg=new Ue,kg=new Ue,on=class extends ul{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nr.x,nr.y).multiplyScalar(-e/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nr.x,nr.y).multiplyScalar(-e/nr.z)}getViewSize(e,t){return this.getViewBounds(e,Bg,kg),t.subVectors(kg,Bg)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jf=class extends na{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Vr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Zr=class extends Kr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new jf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qf=class extends na{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},ur=class extends Kr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$r=class extends ul{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ed=class extends na{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hr=class extends Kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new ed}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ws=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},hl=class extends gn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Yf=new WeakMap,fl=class extends ls{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=rs.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Yf.has(o)===!0?(s&&s(Yf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return rs.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Yf.set(l,c),rs.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});rs.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var No=-90,Do=1,ia=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(No,Do,e,t);s.layers=this.layers,this.add(s);let r=new on(No,Do,e,t);r.layers=this.layers,this.add(r);let o=new on(No,Do,e,t);o.layers=this.layers,this.add(o);let a=new on(No,Do,e,t);a.layers=this.layers,this.add(a);let l=new on(No,Do,e,t);l.layers=this.layers,this.add(l);let c=new on(No,Do,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Mu=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Su=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){jt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;jt.multiplyQuaternionsFlat(e,o,e,t,e,n),jt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},Pd="\\[\\]\\.:\\/",Ey=new RegExp("["+Pd+"]","g"),Nd="[^"+Pd+"]",Ry="[^"+Pd.replace("\\.","")+"]",Cy=/((?:WC+[\/:])*)/.source.replace("WC",Nd),Iy=/(WCOD+)?/.source.replace("WCOD",Ry),Ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nd),Py=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nd),Ny=new RegExp("^"+Cy+Iy+Ly+Py+"$"),Dy=["material","materials","bones","map"],Zc=["__proto__","constructor","prototype"],td=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ey,"")}static parseTrackName(e){let t=Ny.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zc.includes(n)||Zc.includes(t.objectIndex)||Zc.includes(s)||Zc.includes(r)){ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=td;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bu=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:kr,endingEnd:kr};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=uh,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case h0:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case hh:default:for(let u=0,f=l.length;u!==f;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===u0;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===ch){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=zr,s.endingEnd=zr):(e?s.endingStart=this.zeroSlopeAtStart?zr:kr:s.endingStart=Ya,t?s.endingEnd=this.zeroSlopeAtEnd?zr:kr:s.endingEnd=Ya),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Uy=new Float32Array(1),dl=class extends Wi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c.get(l);u===void 0&&(u=new Map,c.set(l,u));for(let f=0;f!==r;++f){let h=s[f],d=h.name,p=u.get(d);if(p!==void 0)++p.referenceCount,o[f]=p;else{if(p=o[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let y=t&&t._propertyBindings[f].binding.parsedPath;p=new Su(yt.create(n,d,y),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[f]=p}a[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let f=a.actionByRoot,h=(e._localRoot||this._root).uuid;f.delete(h),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new al(new Float32Array(2),new Float32Array(2),1,Uy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Yr.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=hh),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new bu(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Yr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=u,t[u]=f,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var kd=class kd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};kd.prototype.isMatrix2=!0;var nd=kd;function Dd(i,e,t,n){let s=Fy(n);switch(t){case vd:return i*e;case Cu:return i*e/s.components*s.byteLength;case Iu:return i*e/s.components*s.byteLength;case pr:return i*e*2/s.components*s.byteLength;case Lu:return i*e*2/s.components*s.byteLength;case Md:return i*e*3/s.components*s.byteLength;case wi:return i*e*4/s.components*s.byteLength;case Pu:return i*e*4/s.components*s.byteLength;case _l:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vl:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Du:case Fu:return Math.max(i,16)*Math.max(e,8)/4;case Nu:case Uu:return Math.max(i,8)*Math.max(e,8)/2;case Ou:case Bu:case zu:case Gu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ku:case Sl:case Hu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case qu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ku:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $u:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ju:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ju:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Qu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case eh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case th:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case nh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ih:case sh:case rh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case oh:case ah:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bl:case lh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fy(i){switch(i){case ei:case gd:return{byteLength:1,components:1};case oa:case xd:case Ki:return{byteLength:2,components:1};case Eu:case Ru:return{byteLength:2,components:4};case Yi:case wu:case Vn:return{byteLength:4,components:1};case _d:case yd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function By(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let y=h[d],m=h[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,y=h.length;p<y;p++){let m=h[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var ky=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zy=`#ifdef USE_ALPHAHASH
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
#endif`,Gy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xy=`#ifdef USE_AOMAP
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
#endif`,qy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yy=`#ifdef USE_BATCHING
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
#endif`,Ky=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$y=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jy=`#ifdef USE_IRIDESCENCE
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
#endif`,Qy=`#ifdef USE_BUMPMAP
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
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lv=`#define PI 3.141592653589793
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
} // validated`,cv=`vec3 transformedNormal = objectNormal;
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
#endif`,uv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pv="gl_FragColor = linearToOutputTexel( gl_FragColor );",mv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_v=`#ifdef USE_ENVMAP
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
#endif`,yv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,Mv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Av=`#ifdef USE_GRADIENTMAP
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
}`,wv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ev=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Iv=`#ifdef USE_ANISOTROPY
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
#endif`,Lv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uv=`PhysicalMaterial material;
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
#endif`,Fv=`uniform sampler2D dfgLUT;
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
}`,Ov=`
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
#endif`,Bv=`#if defined( RE_IndirectDiffuse )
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
#endif`,kv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kv=`#if defined( USE_POINTS_UV )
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
#endif`,Zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eM=`#ifdef USE_MORPHTARGETS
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
#endif`,tM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,aM=`#ifdef USE_NORMALMAP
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
#endif`,lM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_M=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,MM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,SM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bM=`float getShadowMask() {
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
}`,TM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,AM=`#ifdef USE_SKINNING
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
#endif`,wM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,EM=`#ifdef USE_SKINNING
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
#endif`,RM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,CM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,IM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,LM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,PM=`#ifdef USE_TRANSMISSION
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
#endif`,NM=`#ifdef USE_TRANSMISSION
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
#endif`,DM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,BM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kM=`uniform sampler2D t2D;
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
}`,zM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GM=`uniform float backgroundBlurriness;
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
}`,HM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WM=`#include <common>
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
}`,XM=`#if DEPTH_PACKING == 3200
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
}`,qM=`#define DISTANCE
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
}`,YM=`#define DISTANCE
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
}`,KM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ZM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$M=`uniform float scale;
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
}`,JM=`uniform vec3 diffuse;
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
}`,jM=`#include <common>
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
}`,QM=`uniform vec3 diffuse;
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
}`,e1=`#define LAMBERT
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
}`,t1=`#define LAMBERT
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
}`,n1=`#define MATCAP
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
}`,i1=`#define MATCAP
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
}`,s1=`#define NORMAL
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
}`,r1=`#define NORMAL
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
}`,o1=`#define PHONG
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
}`,a1=`#define PHONG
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
}`,l1=`#define STANDARD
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
}`,c1=`#define STANDARD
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
}`,u1=`#define TOON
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
}`,h1=`#define TOON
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
}`,f1=`uniform float size;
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 color;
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
}`,g1=`uniform float rotation;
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
}`,x1=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:ky,alphahash_pars_fragment:zy,alphamap_fragment:Gy,alphamap_pars_fragment:Hy,alphatest_fragment:Vy,alphatest_pars_fragment:Wy,aomap_fragment:Xy,aomap_pars_fragment:qy,batching_pars_vertex:Yy,batching_vertex:Ky,begin_vertex:Zy,beginnormal_vertex:$y,bsdfs:Jy,iridescence_fragment:jy,bumpmap_pars_fragment:Qy,clipping_planes_fragment:ev,clipping_planes_pars_fragment:tv,clipping_planes_pars_vertex:nv,clipping_planes_vertex:iv,color_fragment:sv,color_pars_fragment:rv,color_pars_vertex:ov,color_vertex:av,common:lv,defaultnormal_vertex:cv,displacementmap_pars_vertex:uv,displacementmap_vertex:hv,emissivemap_fragment:fv,emissivemap_pars_fragment:dv,colorspace_fragment:pv,colorspace_pars_fragment:mv,envmap_fragment:gv,envmap_common_pars_fragment:xv,envmap_pars_fragment:_v,envmap_pars_vertex:yv,envmap_physical_pars_fragment:Iv,envmap_vertex:vv,fog_vertex:Mv,fog_pars_vertex:Sv,fog_fragment:bv,fog_pars_fragment:Tv,gradientmap_pars_fragment:Av,lightmap_pars_fragment:wv,lights_lambert_fragment:Ev,lights_lambert_pars_fragment:Rv,lights_pars_begin:Cv,lights_toon_fragment:Lv,lights_toon_pars_fragment:Pv,lights_phong_fragment:Nv,lights_phong_pars_fragment:Dv,lights_physical_fragment:Uv,lights_physical_pars_fragment:Fv,lights_fragment_begin:Ov,lights_fragment_maps:Bv,lights_fragment_end:kv,lightprobes_pars_fragment:zv,logdepthbuf_fragment:Gv,logdepthbuf_pars_fragment:Hv,logdepthbuf_pars_vertex:Vv,logdepthbuf_vertex:Wv,map_fragment:Xv,map_pars_fragment:qv,map_particle_fragment:Yv,map_particle_pars_fragment:Kv,metalnessmap_fragment:Zv,metalnessmap_pars_fragment:$v,morphinstance_vertex:Jv,morphcolor_vertex:jv,morphnormal_vertex:Qv,morphtarget_pars_vertex:eM,morphtarget_vertex:tM,normal_fragment_begin:nM,normal_fragment_maps:iM,normal_pars_fragment:sM,normal_pars_vertex:rM,normal_vertex:oM,normalmap_pars_fragment:aM,clearcoat_normal_fragment_begin:lM,clearcoat_normal_fragment_maps:cM,clearcoat_pars_fragment:uM,iridescence_pars_fragment:hM,opaque_fragment:fM,packing:dM,premultiplied_alpha_fragment:pM,project_vertex:mM,dithering_fragment:gM,dithering_pars_fragment:xM,roughnessmap_fragment:_M,roughnessmap_pars_fragment:yM,shadowmap_pars_fragment:vM,shadowmap_pars_vertex:MM,shadowmap_vertex:SM,shadowmask_pars_fragment:bM,skinbase_vertex:TM,skinning_pars_vertex:AM,skinning_vertex:wM,skinnormal_vertex:EM,specularmap_fragment:RM,specularmap_pars_fragment:CM,tonemapping_fragment:IM,tonemapping_pars_fragment:LM,transmission_fragment:PM,transmission_pars_fragment:NM,uv_pars_fragment:DM,uv_pars_vertex:UM,uv_vertex:FM,worldpos_vertex:OM,background_vert:BM,background_frag:kM,backgroundCube_vert:zM,backgroundCube_frag:GM,cube_vert:HM,cube_frag:VM,depth_vert:WM,depth_frag:XM,distance_vert:qM,distance_frag:YM,equirect_vert:KM,equirect_frag:ZM,linedashed_vert:$M,linedashed_frag:JM,meshbasic_vert:jM,meshbasic_frag:QM,meshlambert_vert:e1,meshlambert_frag:t1,meshmatcap_vert:n1,meshmatcap_frag:i1,meshnormal_vert:s1,meshnormal_frag:r1,meshphong_vert:o1,meshphong_frag:a1,meshphysical_vert:l1,meshphysical_frag:c1,meshtoon_vert:u1,meshtoon_frag:h1,points_vert:f1,points_frag:d1,shadow_vert:p1,shadow_frag:m1,sprite_vert:g1,sprite_frag:x1},Rl=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new sl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jo(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:to(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:jr});r.uniforms.tEquirect.value=t;let o=new ht(s,r),a=t.minFilter;return t.minFilter===hs&&(t.minFilter=an),new ia(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},xh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ia(1,10,null),this._boxMesh=new ht(new Jo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Xs||e.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=I0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=C0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=I0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=C0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _h(i,e,t){return new Rl(i,{minFilter:hs,generateMipmaps:e,type:Ki,colorSpace:kn,depthBuffer:t})}function ua(i,e,t){return new Nn({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:Hn,blending:jr,depthTest:!1,depthWrite:!1})}function C0(i){return ua(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function I0(i){return ua(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _1=256,L0=256,y1=512,Hd=class{constructor(e){this._cubeMapGenerator=new xh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Al(6/r),16),_1),a=Math.min(2*o,L0),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=_h(o,!1,!1),n.texture.minFilter=an);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=v1());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Xs||e.mapping===dr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Al(s),L0),y1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_h(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function v1(){return ua("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},ms={basic:{uniforms:Dn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Dn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Dn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Dn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Dn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new be(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Dn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Dn([_e.points,_e.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Dn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Dn([_e.common,_e.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Dn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Dn([_e.sprite,_e.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:Dn([_e.common,_e.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:Dn([_e.lights,_e.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};ms.physical={uniforms:Dn([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var mh={r:0,b:0,g:0},M1=new ze,J0=new qe;J0.set(-1,0,0,0,1,0,0,0,1);function S1(i,e,t,n,s,r){let o=new be(0),a=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function y(C){let b=C.isScene===!0?C.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Xs||x===dr||x===ml||x===gl)&&C.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(C):b=e.get(b)}return b}function m(C){let b=C.background,x=d.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(C,x));let T=C.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==T){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Hd(i)),x.renderTarget=p.fromTexture(b,T,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function g(C){let b=!1,x=y(C);x===null?E(o,a):x&&x.isColor&&(E(x,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(C,b){let x=y(b);x&&x.isCubeTexture?(c===void 0&&(c=new ht(new Jo(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:to(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(M1.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(J0),c.material.toneMapped=tt.getTransfer(x.colorSpace)!==xt,(u!==x||f!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ht(new Pn(2,2),new Nn({name:"BackgroundMaterial",uniforms:to(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=tt.getTransfer(x.colorSpace)!==xt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function E(C,b){C.getRGB(mh,Ld(i)),t.buffers.color.setClear(mh.r,mh.g,mh.b,b,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(C,b=1){o.set(C),a=b,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,E(o,a)},render:g,addToRenderList:v,dispose:A}}function b1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(O,B,U,G,X){let J=!1,W=f(O,G,U,B);r!==W&&(r=W,c(r.object)),J=d(O,G,U,X),J&&p(O,G,U,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,A(O,B,U,G),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function u(O){return i.deleteVertexArray(O)}function f(O,B,U,G){let X=G.wireframe===!0,J=n[B.id];J===void 0&&(J={},n[B.id]=J);let W=O.isInstancedMesh===!0?O.id:0,Q=J[W];Q===void 0&&(Q={},J[W]=Q);let q=Q[U.id];q===void 0&&(q={},Q[U.id]=q);let ee=q[X];return ee===void 0&&(ee=h(l()),q[X]=ee),ee}function h(O){let B=[],U=[],G=[];for(let X=0;X<t;X++)B[X]=0,U[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:G,object:O,attributes:{},index:null}}function d(O,B,U,G){let X=r.attributes,J=B.attributes,W=0,Q=U.getAttributes();for(let q in Q)if(Q[q].location>=0){let Se=X[q],Te=J[q];if(Te===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(Te=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(Te=O.instanceColor)),Se===void 0||Se.attribute!==Te||Te&&Se.data!==Te.data)return!0;W++}return r.attributesNum!==W||r.index!==G}function p(O,B,U,G){let X={},J=B.attributes,W=0,Q=U.getAttributes();for(let q in Q)if(Q[q].location>=0){let Se=J[q];Se===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(Se=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(Se=O.instanceColor));let Te={};Te.attribute=Se,Se&&Se.data&&(Te.data=Se.data),X[q]=Te,W++}r.attributes=X,r.attributesNum=W,r.index=G}function y(){let O=r.newAttributes;for(let B=0,U=O.length;B<U;B++)O[B]=0}function m(O){g(O,0)}function g(O,B){let U=r.newAttributes,G=r.enabledAttributes,X=r.attributeDivisors;U[O]=1,G[O]===0&&(i.enableVertexAttribArray(O),G[O]=1),X[O]!==B&&(i.vertexAttribDivisor(O,B),X[O]=B)}function v(){let O=r.newAttributes,B=r.enabledAttributes;for(let U=0,G=B.length;U<G;U++)B[U]!==O[U]&&(i.disableVertexAttribArray(U),B[U]=0)}function E(O,B,U,G,X,J,W){W===!0?i.vertexAttribIPointer(O,B,U,X,J):i.vertexAttribPointer(O,B,U,G,X,J)}function A(O,B,U,G){y();let X=G.attributes,J=U.getAttributes(),W=B.defaultAttributeValues;for(let Q in J){let q=J[Q];if(q.location>=0){let ee=X[Q];if(ee===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(ee=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(ee=O.instanceColor)),ee!==void 0){let Se=ee.normalized,Te=ee.itemSize,ot=e.get(ee);if(ot===void 0)continue;let $=ot.buffer,ye=ot.type,we=ot.bytesPerElement,Be=ye===i.INT||ye===i.UNSIGNED_INT||ee.gpuType===wu;if(ee.isInterleavedBufferAttribute){let ve=ee.data,$e=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Zt=ee.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ge=0;Ge<q.locationSize;Ge++)g(q.location+Ge,ve.meshPerAttribute);O.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ge=0;Ge<q.locationSize;Ge++)m(q.location+Ge);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Ge=0;Ge<q.locationSize;Ge++)E(q.location+Ge,Te/q.locationSize,ye,Se,$e*we,(Zt+Te/q.locationSize*Ge)*we,Be)}else{if(ee.isInstancedBufferAttribute){for(let ve=0;ve<q.locationSize;ve++)g(q.location+ve,ee.meshPerAttribute);O.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ve=0;ve<q.locationSize;ve++)m(q.location+ve);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ve=0;ve<q.locationSize;ve++)E(q.location+ve,Te/q.locationSize,ye,Se,Te*we,Te/q.locationSize*ve*we,Be)}}else if(W!==void 0){let Se=W[Q];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(q.location,Se);break;case 3:i.vertexAttrib3fv(q.location,Se);break;case 4:i.vertexAttrib4fv(q.location,Se);break;default:i.vertexAttrib1fv(q.location,Se)}}}}v()}function C(){P();for(let O in n){let B=n[O];for(let U in B){let G=B[U];for(let X in G){let J=G[X];for(let W in J)u(J[W].object),delete J[W];delete G[X]}}delete n[O]}}function b(O){if(n[O.id]===void 0)return;let B=n[O.id];for(let U in B){let G=B[U];for(let X in G){let J=G[X];for(let W in J)u(J[W].object),delete J[W];delete G[X]}}delete n[O.id]}function x(O){for(let B in n){let U=n[B];for(let G in U){let X=U[G];if(X[O.id]===void 0)continue;let J=X[O.id];for(let W in J)u(J[W].object),delete J[W];delete X[O.id]}}}function T(O){for(let B in n){let U=n[B],G=O.isInstancedMesh===!0?O.id:0,X=U[G];if(X!==void 0){for(let J in X){let W=X[J];for(let Q in W)u(W[Q].object),delete W[Q];delete X[J]}delete U[G],Object.keys(U).length===0&&delete n[B]}}}function P(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function T1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function A1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==wi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===Ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ei&&x!==Vn&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:A,maxSamples:C,samples:b}}function w1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Vi,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,E=v*4,A=g.clippingState||null;l.value=A,A=u(p,h,E,d);for(let C=0;C!==E;++C)A[C]=t[C];g.clippingState=A,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=d+y*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,A=d;E!==y;++E,A+=4)o.copy(f[E]).applyMatrix4(v,a),o.normal.toArray(m,A),m[A+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var P0=256,E1=3,R1=20,j0=256,Q0=16,C1=3,I1=new D,L1=new be,ca=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=I1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(L1));let m=new ia(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(P0,Al(e))}_fromTexture(e,t){e.mapping===Xs||e.mapping===dr?this._setSize(e.image.length===0?P0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_h(e,!1,!1),n=Math.log2(e)-E1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_h(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=P1(),this._integrationMaterial=N1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Q0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-C1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(j0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=D1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function P1(){return ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${j0}u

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
	`)}function N1(){return ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Q0}},`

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
	`)}function D1(){return ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R1}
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
	`)}function U1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===ml||d===gl)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let y=new Rl(p.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===ml||d===gl,y=d===Xs||d===dr;if(p||y){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new ca(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new ca(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===ml?h.mapping=Xs:d===gl&&(h.mapping=dr),h}function l(h){let d=0,p=6;for(let y=0;y<p;y++)h[y]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function F1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&bi("WebGLRenderer: "+n+" extension not supported."),s}}}function O1(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(p){let y=p.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function f(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,E=m.count>=65535?qo:Xo,A=new E(Math.ceil(v/3)*6,1),C=A.array;if(y!==null){let x=y.array;g=y.version;for(let T=0,P=0;T<v;T+=3){let I=x[T+0],O=x[T+1],B=x[T+2];C[P++]=I,C[P++]=O,C[P++]=O,C[P++]=B,C[P++]=B,C[P++]=I}}else{g=m.version;for(let x=0,T=0;x<v;x+=3){let P=x+0,I=x+1,O=x+2;C[T++]=P,C[T++]=I,C[T++]=I,C[T++]=O,C[T++]=O,C[T++]=P}}A.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,A)}function h(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function B1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let y=0;for(let m=0;m<d;m++)y+=h[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function k1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function z1(i,e,t){let n=new WeakMap,s=new pt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),y===!0&&(E=3);let A=a.attributes.position.count*E,C=1;A>e.maxTextureSize&&(C=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let b=new Float32Array(A*C*4*f),x=new $a(b,A,C,f);x.type=Vn,x.needsUpdate=!0;let T=E*4;for(let I=0;I<f;I++){let O=m[I],B=g[I],U=v[I],G=A*C*4*I;for(let X=0;X<O.count;X++){let J=X*T;d===!0&&(s.fromBufferAttribute(O,X),b[G+J+0]=s.x,b[G+J+1]=s.y,b[G+J+2]=s.z,b[G+J+3]=0),p===!0&&(s.fromBufferAttribute(B,X),b[G+J+4]=s.x,b[G+J+5]=s.y,b[G+J+6]=s.z,b[G+J+7]=0),y===!0&&(s.fromBufferAttribute(U,X),b[G+J+8]=s.x,b[G+J+9]=s.y,b[G+J+10]=s.z,b[G+J+11]=U.itemSize===4?s.w:1)}}h={count:f,texture:x,size:new Ue(A,C)},n.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function G1(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var H1={[cd]:"LINEAR_TONE_MAPPING",[ud]:"REINHARD_TONE_MAPPING",[hd]:"CINEON_TONE_MAPPING",[pl]:"ACES_FILMIC_TONE_MAPPING",[dd]:"AGX_TONE_MAPPING",[pd]:"NEUTRAL_TONE_MAPPING",[fd]:"CUSTOM_TONE_MAPPING"};function V1(i,e,t,n,s,r){let o=new li(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new gn;u.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let f=new fu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ht(u,f),d=new $r(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,v=null,E=[],A=!1,C=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let T=0;T<E.length;T++){let P=E[T];P.setSize&&P.setSize(b,x)}},this.setEffects=function(b){E=b,A=E.length>0&&E[0].isRenderPass===!0;let x=o.width,T=o.height;E.length>0&&a===null&&(a=new li(x,T,{type:Ki,depthBuffer:!1,stencilBuffer:!1}),l=new li(x,T,{type:Ki,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&E.some(I=>I.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new ks(x,T),r===!0&&(c.format=fs,c.type=eo)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let I=0;I<E.length;I++){let O=E[I];O.setSize&&O.setSize(x,T),P&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===us&&E.length===0)return!1;if(v=x,x!==null){let T=x.width,P=x.height;(o.width!==T||o.height!==P)&&this.setSize(T,P)}return A===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=us,!0},this.hasRenderPass=function(){return A},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),T=(x-C)/1e3;C=x;let P=o,I=a;for(let O=0;O<E.length;O++){let B=E[O];B.enabled!==!1&&(B.render(b,I,P,T),B.needsSwap!==!1&&(P=I,I=I===a?l:a))}if(p!==b.outputColorSpace||y!==b.toneMapping){p=b.outputColorSpace,y=b.toneMapping,f.defines={},tt.getTransfer(p)===xt&&(f.defines.SRGB_TRANSFER="");let O=H1[y];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(v),b.render(h,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var ex=new ln,tx=new ks(1,1),nx=new rl(1),ix=new $a,sx=new au,rx=new sl,N0=[],D0=[],U0=new Float32Array(16),F0=new Float32Array(9),O0=new Float32Array(4);function ha(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=N0[s];if(r===void 0&&(r=new Float32Array(s),N0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vh(i,e){let t=D0[e];t===void 0&&(t=new Int32Array(e),D0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function W1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function X1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function K1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;O0.set(n),i.uniformMatrix2fv(this.addr,!1,O0),un(t,n)}}function Z1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;F0.set(n),i.uniformMatrix3fv(this.addr,!1,F0),un(t,n)}}function $1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;U0.set(n),i.uniformMatrix4fv(this.addr,!1,U0),un(t,n)}}function J1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function j1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function eS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function tS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function nS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function iS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function sS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function Mh(i){return i.version===0&&(i.compareFunction=Ad,i.needsUpdate=!0),i}function rS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Mh(tx):r=ex,t.setTexture2D(e||r,s)}function oS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sx,s)}function aS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Mh(nx):r=rx,t.setTextureCube(e||r,s)}function lS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ix,s)}function cS(i){switch(i){case 5126:return W1;case 35664:return X1;case 35665:return q1;case 35666:return Y1;case 35674:return K1;case 35675:return Z1;case 35676:return $1;case 5124:case 35670:return J1;case 35667:case 35671:return j1;case 35668:case 35672:return Q1;case 35669:case 35673:return eS;case 5125:return tS;case 36294:return nS;case 36295:return iS;case 36296:return sS;case 35678:case 36198:case 36298:case 36306:case 35682:return rS;case 35679:case 36299:case 36307:return oS;case 35680:case 36300:case 36308:case 36293:return aS;case 36289:case 36303:case 36311:case 36292:return lS}}function uS(i,e){i.uniform1fv(this.addr,e)}function hS(i,e){let t=ha(e,this.size,2);i.uniform2fv(this.addr,t)}function fS(i,e){let t=ha(e,this.size,3);i.uniform3fv(this.addr,t)}function dS(i,e){let t=ha(e,this.size,4);i.uniform4fv(this.addr,t)}function pS(i,e){let t=ha(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mS(i,e){let t=ha(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gS(i,e){let t=ha(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function xS(i,e){i.uniform1iv(this.addr,e)}function _S(i,e){i.uniform2iv(this.addr,e)}function yS(i,e){i.uniform3iv(this.addr,e)}function vS(i,e){i.uniform4iv(this.addr,e)}function MS(i,e){i.uniform1uiv(this.addr,e)}function SS(i,e){i.uniform2uiv(this.addr,e)}function bS(i,e){i.uniform3uiv(this.addr,e)}function TS(i,e){i.uniform4uiv(this.addr,e)}function AS(i,e,t){let n=this.cache,s=e.length,r=vh(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Mh(tx):o=ex;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function wS(i,e,t){let n=this.cache,s=e.length,r=vh(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||sx,r[o])}function ES(i,e,t){let n=this.cache,s=e.length,r=vh(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Mh(nx):o=rx;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function RS(i,e,t){let n=this.cache,s=e.length,r=vh(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ix,r[o])}function CS(i){switch(i){case 5126:return uS;case 35664:return hS;case 35665:return fS;case 35666:return dS;case 35674:return pS;case 35675:return mS;case 35676:return gS;case 5124:case 35670:return xS;case 35667:case 35671:return _S;case 35668:case 35672:return yS;case 35669:case 35673:return vS;case 5125:return MS;case 36294:return SS;case 36295:return bS;case 36296:return TS;case 35678:case 36198:case 36298:case 36306:case 35682:return AS;case 35679:case 36299:case 36307:return wS;case 35680:case 36300:case 36308:case 36293:return ES;case 36289:case 36303:case 36311:case 36292:return RS}}var Vd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cS(t.type)}},Wd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=CS(t.type)}},Xd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},zd=/(\w+)(\])?(\[|\.)?/g;function B0(i,e){i.seq.push(e),i.map[e.id]=e}function IS(i,e,t){let n=i.name,s=n.length;for(zd.lastIndex=0;;){let r=zd.exec(n),o=zd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){B0(t,c===void 0?new Vd(a,i,e):new Wd(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Xd(a),B0(t,f)),t=f}}}var la=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);IS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function k0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var LS=37297,PS=0;function NS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var z0=new qe;function DS(i){tt._getMatrix(z0,tt.workingColorSpace,i);let e=`mat3( ${z0.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Ka:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function G0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+NS(i.getShaderSource(e),a)}else return r}function US(i,e){let t=DS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var FS={[cd]:"Linear",[ud]:"Reinhard",[hd]:"Cineon",[pl]:"ACESFilmic",[dd]:"AgX",[pd]:"Neutral",[fd]:"Custom"};function OS(i,e){let t=FS[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gh=new D;function BS(){tt.getLuminanceCoefficients(gh);let i=gh.x.toFixed(4),e=gh.y.toFixed(4),t=gh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function zS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function GS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function El(i){return i!==""}function H0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function V0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var HS=/^[ \t]*#include +<([\w\d./]+)>/gm;function qd(i){return i.replace(HS,VS)}function VS(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qd(t)}var WS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function W0(i){return i.replace(WS,XS)}function XS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function X0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var qS={[Jr]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};function YS(i){return qS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var KS={[dr]:"ENVMAP_MODE_REFRACTION"};function ZS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":KS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $S={[ld]:"ENVMAP_BLENDING_MULTIPLY",[a0]:"ENVMAP_BLENDING_MIX",[l0]:"ENVMAP_BLENDING_ADD"};function JS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$S[i.combine]||"ENVMAP_BLENDING_NONE"}function jS(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=YS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ZS(t),f=JS(t),h=kS(t),d=zS(r),p=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(El).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(El).join(`
`),m.length>0&&(m+=`
`)):(y=[X0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),m=[X0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==us?"#define TONE_MAPPING":"",t.toneMapping!==us?et.tonemapping_pars_fragment:"",t.toneMapping!==us?OS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,US("linearToOutputTexel",t.outputColorSpace),BS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(El).join(`
`)),o=qd(o),o=H0(o,t),o=V0(o,t),a=qd(a),a=H0(a,t),a=V0(a,t),o=W0(o),a=W0(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+y+o,E=g+m+a,A=k0(s,s.VERTEX_SHADER,v),C=k0(s,s.FRAGMENT_SHADER,E);s.attachShader(p,A),s.attachShader(p,C),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(I){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(A)||"",U=s.getShaderInfoLog(C)||"",G=O.trim(),X=B.trim(),J=U.trim(),W=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,A,C);else{let q=G0(s,A,"vertex"),ee=G0(s,C,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+q+`
`+ee)}else G!==""?Ne("WebGLProgram: Program Info Log:",G):(X===""||J==="")&&(Q=!1);Q&&(I.diagnostics={runnable:W,programLog:G,vertexShader:{log:X,prefix:y},fragmentShader:{log:J,prefix:m}})}s.deleteShader(A),s.deleteShader(C),x=new la(s,p),T=GS(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,LS)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=PS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=C,this}var QS=0,Yd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kd(e),t.set(e,n)),n}},Kd=class{constructor(e){this.id=QS++,this.code=e,this.usedTimes=0}};function eb(i){return i===pr||i===Sl||i===bl}function tb(i,e,t,n,s,r){let o=new Ja,a=new Yd,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,T,P,I,O,B){let U=I.fog,G=O.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||X,J),Q=h[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Ne("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Se=ee!==void 0?ee.length:0,Te=0;G.morphAttributes.position!==void 0&&(Te=1),G.morphAttributes.normal!==void 0&&(Te=2),G.morphAttributes.color!==void 0&&(Te=3);let ot,$,ye,we;if(Q){let ge=ms[Q];ot=ge.vertexShader,$=ge.fragmentShader}else{ot=x.vertexShader,$=x.fragmentShader;let ge=a.getVertexShaderStage(x),Qe=a.getFragmentShaderStage(x);a.update(x,ge,Qe),ye=ge.id,we=Qe.id}let Be=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),$e=O.isInstancedMesh===!0,Zt=O.isBatchedMesh===!0,Ge=!!x.map,_t=!!x.matcap,Rt=!!W,at=Rt&&W.isPMREMTexture===!0,Mn=!!x.aoMap,kt=!!x.lightMap,gi=!!x.bumpMap&&x.wireframe===!1,Ct=!!x.normalMap,Fi=!!x.displacementMap,Sn=!!x.emissiveMap,ri=!!x.metalnessMap,xi=!!x.roughnessMap,_i=x.anisotropy>0,F=x.clearcoat>0,yi=x.diffuseRoughness>0,It=x.dispersion>0,Lt=x.retroreflectivity>0,ue=x.iridescence>0,sn=x.sheen>0,He=x.transmission>0,Ye=_i&&!!x.anisotropyMap,R=F&&!!x.clearcoatMap,M=F&&!!x.clearcoatNormalMap,k=F&&!!x.clearcoatRoughnessMap,te=yi&&!!x.diffuseRoughnessMap,j=ue&&!!x.iridescenceMap,le=ue&&!!x.iridescenceThicknessMap,he=sn&&!!x.sheenColorMap,K=sn&&!!x.sheenRoughnessMap,Z=!!x.specularMap,ce=!!x.specularColorMap,Ae=!!x.specularIntensityMap,L=He&&!!x.transmissionMap,Y=He&&!!x.thicknessMap,ne=!!x.gradientMap,re=!!x.alphaMap,pe=x.alphaTest>0,me=!!x.alphaHash,Ve=!!x.extensions,ie=us;x.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(ie=i.toneMapping);let je=at?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Pe={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:ot,fragmentShader:$,defines:x.defines,customVertexShaderID:ye,customFragmentShaderID:we,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Zt,batchingColor:Zt&&O._colorsTexture!==null,instancing:$e,instancingColor:$e&&O.instanceColor!==null,instancingMorph:$e&&O.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ge,matcap:_t,envMap:Rt,envMapMode:Rt&&W.mapping,envMapPMREM:at,envMapMaxLod:at?je.length-1:null,envMapSize:at?je[0].width:null,aoMap:Mn,lightMap:kt,bumpMap:gi,normalMap:Ct,displacementMap:Fi,emissiveMap:Sn,normalMapObjectSpace:Ct&&x.normalMapType===d0,normalMapTangentSpace:Ct&&x.normalMapType===fh,packedNormalMap:Ct&&x.normalMapType===fh&&eb(x.normalMap.format),metalnessMap:ri,roughnessMap:xi,anisotropy:_i,anisotropyMap:Ye,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:yi,diffuseRoughnessMap:te,dispersion:It,retroreflection:Lt,iridescence:ue,iridescenceMap:j,iridescenceThicknessMap:le,sheen:sn,sheenColorMap:he,sheenRoughnessMap:K,specularMap:Z,specularColorMap:ce,specularIntensityMap:Ae,transmission:He,transmissionMap:L,thicknessMap:Y,gradientMap:ne,opaque:x.transparent===!1&&x.blending===fr&&x.alphaToCoverage===!1,alphaMap:re,alphaTest:pe,alphaHash:me,combine:x.combine,mapUv:Ge&&d(x.map.channel),aoMapUv:Mn&&d(x.aoMap.channel),lightMapUv:kt&&d(x.lightMap.channel),bumpMapUv:gi&&d(x.bumpMap.channel),normalMapUv:Ct&&d(x.normalMap.channel),displacementMapUv:Fi&&d(x.displacementMap.channel),emissiveMapUv:Sn&&d(x.emissiveMap.channel),metalnessMapUv:ri&&d(x.metalnessMap.channel),roughnessMapUv:xi&&d(x.roughnessMap.channel),anisotropyMapUv:Ye&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:he&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(x.sheenRoughnessMap.channel),specularMapUv:Z&&d(x.specularMap.channel),specularColorMapUv:ce&&d(x.specularColorMap.channel),specularIntensityMapUv:Ae&&d(x.specularIntensityMap.channel),transmissionMapUv:L&&d(x.transmissionMap.channel),thicknessMapUv:Y&&d(x.thicknessMap.channel),alphaMapUv:re&&d(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ct||_i),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(Ge||re),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&Ct===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Te,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ge&&x.map.isVideoTexture===!0&&tt.getTransfer(x.map.colorSpace)===xt,decodeVideoTextureEmissive:Sn&&x.emissiveMap.isVideoTexture===!0&&tt.getTransfer(x.emissiveMap.colorSpace)===xt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pt,flipSided:x.side===Hn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ve&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&x.extensions.multiDraw===!0||Zt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function y(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)T.push(P),T.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(T,x),g(T,x)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function g(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let T=h[x.type],P;if(T){let I=ms[T];P=w0.clone(I.uniforms)}else P=x.uniforms;return P}function E(x,T){let P=u.get(T);return P!==void 0?++P.usedTimes:(P=new jS(i,T,x,s),c.push(P),u.set(T,P)),P}function A(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function C(x){a.remove(x)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:E,releaseProgram:A,releaseShaderCache:C,programs:c,dispose:b}}function nb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ib(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function q0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Y0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,y,m,g){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:g},i[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=o(h),v.groupOrder=y,v.renderOrder=h.renderOrder,v.z=m,v.group=g),e++,v}function l(h,d,p,y,m,g,v){v.reversedDepth===!0&&(m=-m);let E=a(h,d,p,y,m,g);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):t.push(E)}function c(h,d,p,y,m,g){let v=a(h,d,p,y,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,d){t.length>1&&t.sort(h||ib),n.length>1&&n.sort(d||q0),s.length>1&&s.sort(d||q0)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function sb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Y0,i.set(n,[o])):s>=r.length?(o=new Y0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function rb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new be};break;case"SpotLight":t={position:new D,direction:new D,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function ob(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ab=0;function lb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cb(i){let e=new rb,t=ob(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new ze,o=new ze;function a(c){let u=0,f=0,h=0,d=0,p=0,y=0,m=0,g=0,v=0,E=0,A=0,C=0,b=0,x=0,T=0,P=0;c.sort(lb);for(let O=0,B=c.length;O<B;O++){let U=c[O],G=U.color,X=U.intensity,J=U.distance,W=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===pr?W=U.shadow.map.texture:W=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=G.r*X,f+=G.g*X,h+=G.b*X;else if(U.isSunLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,ee=t.get(U);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=ee,n.sunShadowMap[p]=W;let Se=q.getViewportCount();for(let Te=0;Te<Se;Te++)n.sunShadowMatrix[y+Te]=q.getMatrix(Te),n.sunShadowCascade[y+Te]=q._cascadeData[Te];y+=Se,p++}n.sun[d]=Q,d++}else if(U.isDirectionalLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,ee=t.get(U);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=U.shadow.matrix,C++}n.directional[m]=Q,m++}else if(U.isSpotLight){let Q=e.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(G).multiplyScalar(X),Q.distance=J,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,n.spot[v]=Q;let q=U.shadow;if(U.map&&(n.spotLightMap[T]=U.map,T++,q.updateMatrices(U),U.castShadow&&P++),n.spotLightMatrix[v]=q.matrix,U.castShadow){let ee=t.get(U);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.spotShadow[v]=ee,n.spotShadowMap[v]=W,x++}v++}else if(U.isRectAreaLight){let Q=e.get(U);Q.color.copy(G).multiplyScalar(X),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),n.rectArea[E]=Q,E++}else if(U.isPointLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let q=U.shadow,ee=t.get(U);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,n.pointShadow[g]=ee,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=U.shadow.matrix,b++}n.point[g]=Q,g++}else if(U.isHemisphereLight){let Q=e.get(U);Q.skyColor.copy(U.color).multiplyScalar(X),Q.groundColor.copy(U.groundColor).multiplyScalar(X),n.hemi[A]=Q,A++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==E||I.hemiLength!==A||I.numSunShadows!==p||I.numDirectionalShadows!==C||I.numPointShadows!==b||I.numSpotShadows!==x||I.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=E,n.point.length=g,n.hemi.length=A,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-P,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=P,I.sunLength=d,I.directionalLength=m,I.pointLength=g,I.spotLength=v,I.rectAreaLength=E,I.hemiLength=A,I.numSunShadows=p,I.numDirectionalShadows=C,I.numPointShadows=b,I.numSpotShadows=x,I.numSpotMaps=T,n.version=ab++)}function l(c,u){let f=0,h=0,d=0,p=0,y=0,m=0,g=u.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let A=c[v];if(A.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(g),f++}else if(A.isDirectionalLight){let C=n.directional[h];C.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),h++}else if(A.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),p++}else if(A.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(g),o.identity(),r.copy(A.matrixWorld),r.premultiply(g),o.extractRotation(r),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),y++}else if(A.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(g),d++}else if(A.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function K0(i){let e=new cb(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function ub(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new K0(i),e.set(s,[a])):r>=o.length?(a=new K0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fb=`uniform sampler2D shadow_pass;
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
}`,db=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],pb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Z0=new ze,wl=new D,Gd=new D;function mb(i,e,t){let n=new or,s=new Ue,r=new Ue,o=new pt,a=new du,l=new pu,c={},u=t.maxTextureSize,f={[Ai]:Hn,[Hn]:Ai,[Pt]:Pt},h=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:hb,fragmentShader:fb}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new gn;p.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ht(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let g=this.type;this.render=function(b,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Hg&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jr);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),B=i.state;B.setBlending(jr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=g!==this.type;U&&x.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(X=>X.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,X=b.length;G<X;G++){let J=b[G],W=J.shadow;if(W===void 0){Ne("WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Q=W.getFrameExtents();s.multiply(Q),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,W.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||U===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===sa){if(J.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new li(s.x,s.y,{format:pr,type:Ki,minFilter:an,magFilter:an,generateMipmaps:!1}),W.map.texture.name=J.name+".shadowMap",W.map.depthTexture=new ks(s.x,s.y,Vn),W.map.depthTexture.name=J.name+".shadowMapDepth",W.map.depthTexture.format=os,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Tt,W.map.depthTexture.magFilter=Tt}else J.isPointLight?(W.map=new Rl(s.x),W.map.depthTexture=new rl(s.x,Yi)):(W.map=new li(s.x,s.y),W.map.depthTexture=new ks(s.x,s.y,Yi)),W.map.depthTexture.name=J.name+".shadowMap",W.map.depthTexture.format=os,this.type===Jr?(W.map.depthTexture.compareFunction=q?Td:bd,W.map.depthTexture.minFilter=an,W.map.depthTexture.magFilter=an):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Tt,W.map.depthTexture.magFilter=Tt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let ee=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();J.isPointLight!==!0&&W.updateMatrices(J,T);let Se=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let Te=0;Te<ee;Te++){let ot=W.getCamera(Te);if(J.isPointLight){let $=W.camera,ye=W.matrix,we=J.distance||$.far;we!==$.far&&($.far=we,$.updateProjectionMatrix()),wl.setFromMatrixPosition(J.matrixWorld),$.position.copy(wl),Gd.copy($.position),Gd.add(db[Te]),$.up.copy(pb[Te]),$.lookAt(Gd),$.updateMatrixWorld(),ye.makeTranslation(-wl.x,-wl.y,-wl.z),Z0.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Z0,$.coordinateSystem,$.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(W.map),i.clear());let $=W.getViewport(Te);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),B.viewport(o)}n=W.getFrustum(Te),A(x,T,ot,J,Se,this.type)}W.isPointLightShadow!==!0&&this.type===sa&&v(W,T),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,I,O)};function v(b,x){let T=e.update(y);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new li(s.x,s.y,{format:pr,type:Ki}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,T,h,y,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,T,d,y,null)}function E(b,x,T,P){let I=null,O=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(O!==void 0)I=O;else if(I=T.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=I.uuid,U=x.uuid,G=c[B];G===void 0&&(G={},c[B]=G);let X=G[U];X===void 0&&(X=I.clone(),G[U]=X,x.addEventListener("dispose",C)),I=X}if(I.visible=x.visible,I.wireframe=x.wireframe,P===sa?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:f[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=i.properties.get(I);B.light=T}return I}function A(b,x,T,P,I,O){if(b.visible===!1)return;if(b.layers.test(I)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===sa)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let G=e.update(b),X=b.material;if(Array.isArray(X)){let J=G.groups;for(let W=0,Q=J.length;W<Q;W++){let q=J[W],ee=X[q.materialIndex];if(ee&&ee.visible){let Se=E(b,ee,P,O);b.onBeforeShadow(i,b,x,T,G,Se,q),i.renderBufferDirect(T,null,G,Se,b,q),b.onAfterShadow(i,b,x,T,G,Se,q)}}}else if(X.visible){let J=E(b,X,P,O);b.onBeforeShadow(i,b,x,T,G,J,null),i.renderBufferDirect(T,null,G,J,b,null),b.onAfterShadow(i,b,x,T,G,J,null)}}let U=b.children;for(let G=0,X=U.length;G<X;G++)A(U[G],x,T,P,I,O)}function C(b){b.target.removeEventListener("dispose",C);for(let T in c){let P=c[T],I=b.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function gb(i,e){function t(){let L=!1,Y=new pt,ne=null,re=new pt(0,0,0,0);return{setMask:function(pe){ne!==pe&&!L&&(i.colorMask(pe,pe,pe,pe),ne=pe)},setLocked:function(pe){L=pe},setClear:function(pe,me,Ve,ie,je){je===!0&&(pe*=ie,me*=ie,Ve*=ie),Y.set(pe,me,Ve,ie),re.equals(Y)===!1&&(i.clearColor(pe,me,Ve,ie),re.copy(Y))},reset:function(){L=!1,ne=null,re.set(-1,0,0,0)}}}function n(){let L=!1,Y=!1,ne=null,re=null,pe=null;return{setReversed:function(me){if(Y!==me){let Ve=e.get("EXT_clip_control");me?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Y=me;let ie=pe;pe=null,this.setClear(ie)}},getReversed:function(){return Y},setTest:function(me){me?ve(i.DEPTH_TEST):$e(i.DEPTH_TEST)},setMask:function(me){ne!==me&&!L&&(i.depthMask(me),ne=me)},setFunc:function(me){if(Y&&(me=b0[me]),re!==me){switch(me){case jc:i.depthFunc(i.NEVER);break;case Qc:i.depthFunc(i.ALWAYS);break;case eu:i.depthFunc(i.LESS);break;case Fo:i.depthFunc(i.LEQUAL);break;case tu:i.depthFunc(i.EQUAL);break;case nu:i.depthFunc(i.GEQUAL);break;case iu:i.depthFunc(i.GREATER);break;case su:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=me}},setLocked:function(me){L=me},setClear:function(me){pe!==me&&(pe=me,Y&&(me=1-me),i.clearDepth(me))},reset:function(){L=!1,ne=null,re=null,pe=null,Y=!1}}}function s(){let L=!1,Y=null,ne=null,re=null,pe=null,me=null,Ve=null,ie=null,je=null;return{setTest:function(Pe){L||(Pe?ve(i.STENCIL_TEST):$e(i.STENCIL_TEST))},setMask:function(Pe){Y!==Pe&&!L&&(i.stencilMask(Pe),Y=Pe)},setFunc:function(Pe,ge,Qe){(ne!==Pe||re!==ge||pe!==Qe)&&(i.stencilFunc(Pe,ge,Qe),ne=Pe,re=ge,pe=Qe)},setOp:function(Pe,ge,Qe){(me!==Pe||Ve!==ge||ie!==Qe)&&(i.stencilOp(Pe,ge,Qe),me=Pe,Ve=ge,ie=Qe)},setLocked:function(Pe){L=Pe},setClear:function(Pe){je!==Pe&&(i.clearStencil(Pe),je=Pe)},reset:function(){L=!1,Y=null,ne=null,re=null,pe=null,me=null,Ve=null,ie=null,je=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],y=null,m=!1,g=null,v=null,E=null,A=null,C=null,b=null,x=null,T=new be(0,0,0),P=0,I=!1,O=null,B=null,U=null,G=null,X=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=Q>=2);let ee=null,Se={},Te=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),$=new pt().fromArray(Te),ye=new pt().fromArray(ot);function we(L,Y,ne,re){let pe=new Uint8Array(4),me=i.createTexture();i.bindTexture(L,me),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<ne;Ve++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(Y+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return me}let Be={};Be[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(i.DEPTH_TEST),o.setFunc(Fo),Ct(!1),Fi(id),ve(i.CULL_FACE),kt(jr);function ve(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function $e(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Zt(L,Y){return L===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Y&&h[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),h[i.DRAW_FRAMEBUFFER]=Y,h[i.READ_FRAMEBUFFER]=Y,!0):h[L]===Y?!1:(i.bindFramebuffer(L,Y),h[L]=Y,!0)}function Ge(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),h[L]||null}function _t(L,Y){let ne=p,re=!1;if(L){ne=d.get(Y),ne===void 0&&(ne=[],d.set(Y,ne));let pe=L.textures;if(ne.length!==pe.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Ve=pe.length;me<Ve;me++)ne[me]=i.COLOR_ATTACHMENT0+me;ne.length=pe.length,re=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,re=!0);re&&i.drawBuffers(ne)}function Rt(L){return y!==L?(i.useProgram(L),y=L,!0):!1}let at={[Qr]:i.FUNC_ADD,[Wg]:i.FUNC_SUBTRACT,[Xg]:i.FUNC_REVERSE_SUBTRACT};at[qg]=i.MIN,at[Yg]=i.MAX;let Mn={[Kg]:i.ZERO,[Zg]:i.ONE,[$g]:i.SRC_COLOR,[od]:i.SRC_ALPHA,[n0]:i.SRC_ALPHA_SATURATE,[e0]:i.DST_COLOR,[jg]:i.DST_ALPHA,[Jg]:i.ONE_MINUS_SRC_COLOR,[ad]:i.ONE_MINUS_SRC_ALPHA,[t0]:i.ONE_MINUS_DST_COLOR,[Qg]:i.ONE_MINUS_DST_ALPHA,[i0]:i.CONSTANT_COLOR,[s0]:i.ONE_MINUS_CONSTANT_COLOR,[r0]:i.CONSTANT_ALPHA,[o0]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(L,Y,ne,re,pe,me,Ve,ie,je,Pe){if(L===jr){m===!0&&($e(i.BLEND),m=!1);return}if(m===!1&&(ve(i.BLEND),m=!0),L!==Vg){if(L!==g||Pe!==I){if((v!==Qr||C!==Qr)&&(i.blendEquation(i.FUNC_ADD),v=Qr,C=Qr),Pe)switch(L){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cs:i.blendFunc(i.ONE,i.ONE);break;case sd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ke("WebGLState: Invalid blending: ",L);break}else switch(L){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sd:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rd:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",L);break}E=null,A=null,b=null,x=null,T.set(0,0,0),P=0,g=L,I=Pe}return}pe=pe||Y,me=me||ne,Ve=Ve||re,(Y!==v||pe!==C)&&(i.blendEquationSeparate(at[Y],at[pe]),v=Y,C=pe),(ne!==E||re!==A||me!==b||Ve!==x)&&(i.blendFuncSeparate(Mn[ne],Mn[re],Mn[me],Mn[Ve]),E=ne,A=re,b=me,x=Ve),(ie.equals(T)===!1||je!==P)&&(i.blendColor(ie.r,ie.g,ie.b,je),T.copy(ie),P=je),g=L,I=!1}function gi(L,Y){L.side===Pt?$e(i.CULL_FACE):ve(i.CULL_FACE);let ne=L.side===Hn;Y&&(ne=!ne),Ct(ne),L.blending===fr&&L.transparent===!1?kt(jr):kt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let re=L.stencilWrite;a.setTest(re),re&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ri(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):$e(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(L){O!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),O=L)}function Fi(L){L!==zg?(ve(i.CULL_FACE),L!==B&&(L===id?i.cullFace(i.BACK):L===Gg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$e(i.CULL_FACE),B=L}function Sn(L){L!==U&&(W&&i.lineWidth(L),U=L)}function ri(L,Y,ne){L?(ve(i.POLYGON_OFFSET_FILL),(G!==Y||X!==ne)&&(G=Y,X=ne,o.getReversed()&&(Y=-Y,ne=-ne),i.polygonOffset(Y,ne))):$e(i.POLYGON_OFFSET_FILL)}function xi(L){L?ve(i.SCISSOR_TEST):$e(i.SCISSOR_TEST)}function _i(L){L===void 0&&(L=i.TEXTURE0+J-1),ee!==L&&(i.activeTexture(L),ee=L)}function F(L,Y,ne){ne===void 0&&(ee===null?ne=i.TEXTURE0+J-1:ne=ee);let re=Se[ne];re===void 0&&(re={type:void 0,texture:void 0},Se[ne]=re),(re.type!==L||re.texture!==Y)&&(ee!==ne&&(i.activeTexture(ne),ee=ne),i.bindTexture(L,Y||Be[L]),re.type=L,re.texture=Y)}function yi(){let L=Se[ee];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function It(){try{i.compressedTexImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function Lt(){try{i.compressedTexImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function ue(){try{i.texSubImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function sn(){try{i.texSubImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function R(){try{i.texStorage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function M(){try{i.texStorage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function k(){try{i.texImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function te(){try{i.texImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function j(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function le(L,Y){f[L]!==Y&&(i.pixelStorei(L,Y),f[L]=Y)}function he(L){$.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function K(L){ye.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ye.copy(L))}function Z(L,Y){let ne=c.get(Y);ne===void 0&&(ne=new WeakMap,c.set(Y,ne));let re=ne.get(L);re===void 0&&(re=i.getUniformBlockIndex(Y,L.name),i.uniformBlockBinding(Y,re,re),ne.set(L,re))}function ce(L,Y,ne){let pe=c.get(Y).get(L);l[pe]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,ne),l[pe]=ne)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},ee=null,Se={},h={},l={},d=new WeakMap,p=[],y=null,m=!1,g=null,v=null,E=null,A=null,C=null,b=null,x=null,T=new be(0,0,0),P=0,I=!1,O=null,B=null,U=null,G=null,X=null,$.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:$e,bindFramebuffer:Zt,getBoundFramebuffer:Ge,drawBuffers:_t,useProgram:Rt,setBlending:kt,setMaterial:gi,setFlipSided:Ct,setCullFace:Fi,setLineWidth:Sn,setPolygonOffset:ri,setScissorTest:xi,activeTexture:_i,bindTexture:F,unbindTexture:yi,compressedTexImage2D:It,compressedTexImage3D:Lt,texImage2D:k,texImage3D:te,pixelStorei:le,getParameter:j,updateUBOMapping:Z,uniformBlockBinding:ce,texStorage2D:R,texStorage3D:M,texSubImage2D:ue,texSubImage3D:sn,compressedTexSubImage2D:He,compressedTexSubImage3D:Ye,scissor:he,viewport:K,reset:Ae}}function xb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,y=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return m?new OffscreenCanvas(R,M):ko("canvas")}function v(R,M,k){let te=1,j=Ye(R);if((j.width>k||j.height>k)&&(te=k/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let le=Math.floor(te*j.width),he=Math.floor(te*j.height);h===void 0&&(h=g(le,he));let K=M?g(le,he):h;return K.width=le,K.height=he,K.getContext("2d").drawImage(R,0,0,le,he),Ne("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+le+"x"+he+")."),K}else return"data"in R&&Ne("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function E(R){return R.type===Vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function A(R){i.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,M,k,te,j,le=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let he;te&&(he=e.get("EXT_texture_norm16"),he||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8),k===i.UNSIGNED_SHORT&&he&&(K=he.R16_EXT),k===i.SHORT&&he&&(K=he.R16_SNORM_EXT)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),M===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8),k===i.UNSIGNED_SHORT&&he&&(K=he.RG16_EXT),k===i.SHORT&&he&&(K=he.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_SHORT&&he&&(K=he.RGB16_EXT),k===i.SHORT&&he&&(K=he.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),M===i.RGBA){let Z=le?Ka:tt.getTransfer(j);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=Z===xt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&he&&(K=he.RGBA16_EXT),k===i.SHORT&&he&&(K=he.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(R,M){let k;return R?M===null||M===Yi||M===eo?k=i.DEPTH24_STENCIL8:M===Vn?k=i.DEPTH32F_STENCIL8:M===oa&&(k=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Yi||M===eo?k=i.DEPTH_COMPONENT24:M===Vn?k=i.DEPTH_COMPONENT32F:M===oa&&(k=i.DEPTH_COMPONENT16),k}function T(R,M){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==Tt&&R.minFilter!==an?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function P(R){let M=new WeakRef(R);n.get(R).__ref=M,p.add(M),y.register(R,M,M)}function I(R){let M=n.get(R).__ref;M!==void 0&&(p.delete(M),y.unregister(M))}function O(R){U(R.target)}function B(R){G(R.target)}function U(R){R.removeEventListener("dispose",O),I(R),J(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function G(R){R.removeEventListener("dispose",B),I(R),Q(R)}function X(){for(let R of p){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?G(M):U(M))}p.clear(),f.clear()}function J(R){let M=n.get(R);if(M.__webglInit===void 0)return;let k=R.source,te=d.get(k);if(te){let j=te[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&W(R),Object.keys(te).length===0&&d.delete(k)}n.remove(R)}function W(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let k=R.source,te=d.get(k);delete te[M.__cacheKey],o.memory.textures--}function Q(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&U(k),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let le=0;le<M.__webglFramebuffer[j].length;le++)i.deleteFramebuffer(M.__webglFramebuffer[j][le]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let te=R.textures;for(let j=0,le=te.length;j<le;j++){let he=n.get(te[j]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),o.memory.textures--),n.remove(te[j])}n.remove(R)}let q=0;function ee(){q=0}function Se(){return q}function Te(R){q=R}function ot(){let R=q;return R>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function $(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function ye(R,M){let k=n.get(R);if(R.isVideoTexture&&sn(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let te=R.image;if(te===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(k,R,M);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function we(R,M){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){kt(k,R,M);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function Be(R,M){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){kt(k,R,M);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function ve(R,M){let k=n.get(R);if(R.version>0&&k.__version!==R.version){gi(k,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let $e={[sr]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[Oo]:i.MIRRORED_REPEAT},Zt={[Tt]:i.NEAREST,[ra]:i.NEAREST_MIPMAP_NEAREST,[xl]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Au]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},Ge={[m0]:i.NEVER,[Ad]:i.ALWAYS,[g0]:i.LESS,[bd]:i.LEQUAL,[x0]:i.EQUAL,[Td]:i.GEQUAL,[_0]:i.GREATER,[y0]:i.NOTEQUAL};function _t(R,M){let k=M.magFilter,te=M.minFilter;if(M.type===Vn&&M.format!==os&&M.format!==fs&&e.has("OES_texture_float_linear")===!1&&((k!==Tt||te!==Tt&&te!==ra)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Tt,te=te!==Tt&&te!==an&&M.mipmaps.length>0?ra:Tt),i.texParameteri(R,i.TEXTURE_WRAP_S,$e[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,$e[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,$e[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Zt[k]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Zt[te]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ge[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Tt||M.minFilter!==xl&&M.minFilter!==hs||M.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Rt(R,M){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",O),P(M));let te=M.source,j=d.get(te);j===void 0&&(j={},d.set(te,j));let le=$(M);if(le!==R.__cacheKey){j[le]===void 0&&(j[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[le].usedTimes++;let he=j[R.__cacheKey];he!==void 0&&(j[R.__cacheKey].usedTimes--,he.usedTimes===0&&W(M)),R.__cacheKey=le,R.__webglTexture=j[le].texture}return k}function at(R,M,k){return Math.floor(Math.floor(R/k)/M)}function Mn(R,M,k,te){let le=R.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,te,M.data);else{le.sort((Ae,L)=>Ae.start-L.start);let he=0;for(let Ae=1;Ae<le.length;Ae++){let L=le[he],Y=le[Ae],ne=L.start+L.count,re=at(Y.start,M.width,4),pe=at(L.start,M.width,4);Y.start<=ne+1&&re===pe&&at(Y.start+Y.count-1,M.width,4)===re?L.count=Math.max(L.count,Y.start+Y.count-L.start):(++he,le[he]=Y)}le.length=he+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ae=0,L=le.length;Ae<L;Ae++){let Y=le[Ae],ne=Math.floor(Y.start/4),re=Math.ceil(Y.count/4),pe=ne%M.width,me=Math.floor(ne/M.width),Ve=re,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,me),t.texSubImage2D(i.TEXTURE_2D,0,pe,me,Ve,ie,k,te,M.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function kt(R,M,k){let te=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=i.TEXTURE_3D);let j=Rt(R,M),le=M.source;t.bindTexture(te,R.__webglTexture,i.TEXTURE0+k);let he=n.get(le);if(le.version!==he.__version||j===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ie=tt.getPrimaries(tt.workingColorSpace),je=M.colorSpace===qs?null:tt.getPrimaries(M.colorSpace),Pe=M.colorSpace===qs||ie===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Z=v(M.image,!1,s.maxTextureSize);Z=He(M,Z);let ce=r.convert(M.format,M.colorSpace),Ae=r.convert(M.type),L=b(M.internalFormat,ce,Ae,M.normalized,M.colorSpace,M.isVideoTexture);_t(te,M);let Y,ne=M.mipmaps,re=M.isVideoTexture!==!0,pe=he.__version===void 0||j===!0,me=le.dataReady,Ve=T(M,Z);if(M.isDepthTexture)L=x(M.format===fs,M.type),pe&&(re?t.texStorage2D(i.TEXTURE_2D,1,L,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,L,Z.width,Z.height,0,ce,Ae,null));else if(M.isDataTexture)if(ne.length>0){re&&pe&&t.texStorage2D(i.TEXTURE_2D,Ve,L,ne[0].width,ne[0].height);for(let ie=0,je=ne.length;ie<je;ie++)Y=ne[ie],re?me&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,ce,Ae,Y.data):t.texImage2D(i.TEXTURE_2D,ie,L,Y.width,Y.height,0,ce,Ae,Y.data);M.generateMipmaps=!1}else re?(pe&&t.texStorage2D(i.TEXTURE_2D,Ve,L,Z.width,Z.height),me&&Mn(M,Z,ce,Ae)):t.texImage2D(i.TEXTURE_2D,0,L,Z.width,Z.height,0,ce,Ae,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){re&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,L,ne[0].width,ne[0].height,Z.depth);for(let ie=0,je=ne.length;ie<je;ie++)if(Y=ne[ie],M.format!==wi)if(ce!==null)if(re){if(me)if(M.layerUpdates.size>0){let Pe=Dd(Y.width,Y.height,M.format,M.type);for(let ge of M.layerUpdates){let Qe=Y.data.subarray(ge*Pe/Y.data.BYTES_PER_ELEMENT,(ge+1)*Pe/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,ge,Y.width,Y.height,1,ce,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,Z.depth,ce,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,L,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,Z.depth,ce,Ae,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,L,Y.width,Y.height,Z.depth,0,ce,Ae,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{re&&pe&&t.texStorage2D(i.TEXTURE_2D,Ve,L,ne[0].width,ne[0].height);for(let ie=0,je=ne.length;ie<je;ie++)Y=ne[ie],M.format!==wi?ce!==null?re?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,ce,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,L,Y.width,Y.height,0,Y.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?me&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,ce,Ae,Y.data):t.texImage2D(i.TEXTURE_2D,ie,L,Y.width,Y.height,0,ce,Ae,Y.data)}else if(M.isDataArrayTexture)if(re){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,L,Z.width,Z.height,Z.depth),me)if(M.layerUpdates.size>0){let ie=Dd(Z.width,Z.height,M.format,M.type);for(let je of M.layerUpdates){let Pe=Z.data.subarray(je*ie/Z.data.BYTES_PER_ELEMENT,(je+1)*ie/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,Z.width,Z.height,1,ce,Ae,Pe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ce,Ae,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,Z.width,Z.height,Z.depth,0,ce,Ae,Z.data);else if(M.isData3DTexture)re?(pe&&t.texStorage3D(i.TEXTURE_3D,Ve,L,Z.width,Z.height,Z.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ce,Ae,Z.data)):t.texImage3D(i.TEXTURE_3D,0,L,Z.width,Z.height,Z.depth,0,ce,Ae,Z.data);else if(M.isFramebufferTexture){if(pe)if(re)t.texStorage2D(i.TEXTURE_2D,Ve,L,Z.width,Z.height);else{let ie=Z.width,je=Z.height;for(let Pe=0;Pe<Ve;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,L,ie,je,0,ce,Ae,null),ie>>=1,je>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ie){ie.appendChild(Z),f.add(M),ie.onpaint=Qe=>{let $t=Qe.changedElements;for(let Oi of f)$t.includes(Oi.image)&&(Oi.needsUpdate=!0)},ie.requestPaint();return}let je;try{je=ie.getElementImageDefaultSize(Z)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;ie.requestPaint();return}let Pe=Math.ceil(je.width),ge=Math.ceil(je.height);if(Pe===0||ge===0)return;(pe||R.__width!==Pe||R.__height!==ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pe,ge,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Pe,R.__height=ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Pe,height:ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(re&&pe){let ie=Ye(ne[0]);t.texStorage2D(i.TEXTURE_2D,Ve,L,ie.width,ie.height)}for(let ie=0,je=ne.length;ie<je;ie++)Y=ne[ie],re?me&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ce,Ae,Y):t.texImage2D(i.TEXTURE_2D,ie,L,ce,Ae,Y);M.generateMipmaps=!1}else if(re){if(pe){let ie=Ye(Z);t.texStorage2D(i.TEXTURE_2D,Ve,L,ie.width,ie.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Ae,Z)}else t.texImage2D(i.TEXTURE_2D,0,L,ce,Ae,Z);E(M)&&M.mipmapsAutoUpdate===!0&&A(te),he.__version=le.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function gi(R,M,k){if(M.image.length!==6)return;let te=Rt(R,M),j=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let le=n.get(j);if(j.version!==le.__version||te===!0){t.activeTexture(i.TEXTURE0+k);let he=tt.getPrimaries(tt.workingColorSpace),K=M.colorSpace===qs?null:tt.getPrimaries(M.colorSpace),Z=M.colorSpace===qs||he===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ce=M.isCompressedTexture||M.image[0].isCompressedTexture,Ae=M.image[0]&&M.image[0].isDataTexture,L=[];for(let ge=0;ge<6;ge++)!ce&&!Ae?L[ge]=v(M.image[ge],!0,s.maxCubemapSize):L[ge]=Ae?M.image[ge].image:M.image[ge],L[ge]=He(M,L[ge]);let Y=L[0],ne=r.convert(M.format,M.colorSpace),re=r.convert(M.type),pe=b(M.internalFormat,ne,re,M.normalized,M.colorSpace),me=M.isVideoTexture!==!0,Ve=le.__version===void 0||te===!0,ie=j.dataReady,je=T(M,Y);_t(i.TEXTURE_CUBE_MAP,M);let Pe;if(M.isDepthTexture){if(pe=x(M.format===fs,M.type),Ve)if(me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,Y.width,Y.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pe,Y.width,Y.height,0,ne,re,null)}else if(ce){me&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,pe,Y.width,Y.height);for(let ge=0;ge<6;ge++){Pe=L[ge].mipmaps;for(let Qe=0;Qe<Pe.length;Qe++){let $t=Pe[Qe];M.format!==wi?ne!==null?me?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,0,0,$t.width,$t.height,ne,$t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,pe,$t.width,$t.height,0,$t.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,0,0,$t.width,$t.height,ne,re,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,pe,$t.width,$t.height,0,ne,re,$t.data)}}}else{if(Pe=M.mipmaps,me&&Ve){Pe.length>0&&je++;let ge=Ye(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,pe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Ae){me?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,L[ge].width,L[ge].height,ne,re,L[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pe,L[ge].width,L[ge].height,0,ne,re,L[ge].data);for(let Qe=0;Qe<Pe.length;Qe++){let Oi=Pe[Qe].image[ge].image;me?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,0,0,Oi.width,Oi.height,ne,re,Oi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,pe,Oi.width,Oi.height,0,ne,re,Oi.data)}}else{me?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ne,re,L[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pe,ne,re,L[ge]);for(let Qe=0;Qe<Pe.length;Qe++){let $t=Pe[Qe];me?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,0,0,ne,re,$t.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,pe,ne,re,$t.image[ge])}}}E(M)&&M.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),le.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Ct(R,M,k,te,j,le){let he=r.convert(k.format,k.colorSpace),K=r.convert(k.type),Z=b(k.internalFormat,he,K,k.normalized,k.colorSpace),ce=n.get(M),Ae=n.get(k);if(Ae.__renderTarget=M,!ce.__hasExternalTextures){let L=Math.max(1,M.width>>le),Y=Math.max(1,M.height>>le);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,le,Z,L,Y,M.depth,0,he,K,null):t.texImage2D(j,le,Z,L,Y,0,he,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ue(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,Ae.__webglTexture,0,Lt(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,Ae.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fi(R,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let te=M.depthTexture,j=te&&te.isDepthTexture?te.type:null,le=x(M.stencilBuffer,j),he=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(M),le,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(M),le,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,le,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,R)}else{let te=M.textures;for(let j=0;j<te.length;j++){let le=te[j],he=r.convert(le.format,le.colorSpace),K=r.convert(le.type),Z=b(le.internalFormat,he,K,le.normalized,le.colorSpace);ue(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(M),Z,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(M),Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Sn(R,M,k){let te=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(M.depthTexture);j.__renderTarget=M;let le=te?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||le.width!==M.width||le.height!==M.height)&&(le.width=M.width,le.height=M.height,M.depthTexture.needsUpdate=!0),te?ve(M.depthTexture,0):ye(M.depthTexture,0);let he=j.__webglTexture,K=Lt(M),Z=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ce=M.depthTexture.format===fs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===os)ue(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Z,he,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Z,he,0);else if(M.depthTexture.format===fs)ue(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Z,he,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Z,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ri(R){let M=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let te=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=te}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)Sn(M.__webglFramebuffer[te],R,te);else R.texture.mipmaps.length>0?Sn(M.__webglFramebuffer[0],R,0):Sn(M.__webglFramebuffer,R,0);else if(k){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=i.createRenderbuffer(),Fi(M.__webglDepthbuffer[te],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Fi(M.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xi(R,M,k){let te=n.get(R);M!==void 0&&Ct(te.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ri(R)}function _i(R){let M=R.texture,k=n.get(R),te=n.get(M);R.addEventListener("dispose",B),P(R);let j=R.textures,le=R.isWebGLCubeRenderTarget===!0,he=j.length>1;if(he||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=M.version,o.memory.textures++),le){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let Z=0;Z<M.mipmaps.length;Z++)k.__webglFramebuffer[K][Z]=i.createFramebuffer()}else k.__webglFramebuffer[K]=i.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)k.__webglFramebuffer[K]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(he)for(let K=0,Z=j.length;K<Z;K++){let ce=n.get(j[K]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ue(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let Z=j[K];k.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let ce=r.convert(Z.format,Z.colorSpace),Ae=r.convert(Z.type),L=b(Z.internalFormat,ce,Ae,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),Y=Lt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,L,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,k.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Fi(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),_t(i.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)Ct(k.__webglFramebuffer[K][Z],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else Ct(k.__webglFramebuffer[K],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(M)?A(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(he){for(let K=0,Z=j.length;K<Z;K++){let ce=j[K],Ae=n.get(ce),L=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Ae.__webglTexture),_t(L,ce),Ct(k.__webglFramebuffer,R,ce,i.COLOR_ATTACHMENT0+K,L,0),E(ce)&&A(L)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,te.__webglTexture),_t(K,M),M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)Ct(k.__webglFramebuffer[Z],R,M,i.COLOR_ATTACHMENT0,K,Z);else Ct(k.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,K,0);E(M)?A(K):M.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&ri(R)}function F(R){let M=R.textures;for(let k=0,te=M.length;k<te;k++){let j=M[k];if(E(j)&&j.mipmapsAutoUpdate===!0){let le=C(R),he=n.get(j).__webglTexture;t.bindTexture(le,he),A(le),t.unbindTexture()}}}let yi=[];function It(R){if(R.samples>0){if(ue(R)===!1){let M=R.textures,k=R.width,te=R.height,j=i.COLOR_BUFFER_BIT,le=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(R),K=M.length>1;if(K)for(let ce=0;ce<M.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ce=0;ce<M.length;ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let Ae=n.get(M[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,k,te,0,0,k,te,j,i.NEAREST),l===!0&&(yi.length=0,yi.push(i.COLOR_ATTACHMENT0+ce),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&yi.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yi))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ce=0;ce<M.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);let Ae=n.get(M[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,Ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Lt(R){return Math.min(s.maxSamples,R.samples)}function ue(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function sn(R){let M=o.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function He(R,M){let k=R.colorSpace,te=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==kn&&k!==qs&&(tt.getTransfer(k)===xt?(te!==wi||j!==ei)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",k)),M}function Ye(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ot,this.resetTextureUnits=ee,this.getTextureUnits=Se,this.setTextureUnits=Te,this.setTexture2D=ye,this.setTexture2DArray=we,this.setTexture3D=Be,this.setTextureCube=ve,this.rebindTextures=xi,this.setupRenderTarget=_i,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=ri,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=ue,this.dispose=X}function _b(i,e){function t(n,s=qs){let r,o=tt.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Eu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ru)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_d)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gd)return i.BYTE;if(n===xd)return i.SHORT;if(n===oa)return i.UNSIGNED_SHORT;if(n===wu)return i.INT;if(n===Yi)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===Ki)return i.HALF_FLOAT;if(n===vd)return i.ALPHA;if(n===Md)return i.RGB;if(n===wi)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===Cu)return i.RED;if(n===Iu)return i.RED_INTEGER;if(n===pr)return i.RG;if(n===Lu)return i.RG_INTEGER;if(n===Pu)return i.RGBA_INTEGER;if(n===_l||n===yl||n===vl||n===Ml)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_l)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ml)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nu||n===Du||n===Uu||n===Fu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Du)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ou||n===Bu||n===ku||n===zu||n===Gu||n===Sl||n===Hu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ou||n===Bu)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ku)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zu)return r.COMPRESSED_R11_EAC;if(n===Gu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Sl)return r.COMPRESSED_RG11_EAC;if(n===Hu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vu||n===Wu||n===Xu||n===qu||n===Yu||n===Ku||n===Zu||n===$u||n===Ju||n===ju||n===Qu||n===eh||n===th||n===nh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ku)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$u)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ju)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ju)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qu)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===eh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===th)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ih||n===sh||n===rh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ih)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oh||n===ah||n===bl||n===lh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===oh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===eo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vb=`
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

}`,Zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ol(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nn({vertexShader:yb,fragmentShader:vb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$d=class extends Wi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,y=typeof XRWebGLBinding<"u",m=new Zd,g={},v=t.getContextAttributes(),E=null,A=null,C=[],b=[],x=new Ue,T=null,P=null,I=new on;I.viewport=new pt;let O=new on;O.viewport=new pt;let B=[I,O],U=new Mu,G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ye=C[$];return ye===void 0&&(ye=new Ho,C[$]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function($){let ye=C[$];return ye===void 0&&(ye=new Ho,C[$]=ye),ye.getGripSpace()},this.getHand=function($){let ye=C[$];return ye===void 0&&(ye=new Ho,C[$]=ye),ye.getHandSpace()};function J($){let ye=b.indexOf($.inputSource);if(ye===-1)return;let we=C[ye];we!==void 0&&(we.update($.inputSource,$.frame,c||o),we.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Q);for(let $=0;$<C.length;$++){let ye=b[$];ye!==null&&(b[$]=null,C[$].disconnect(ye))}G=null,X=null,m.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(E),d=null,h=null,f=null,s=null,A=null,ot.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Be=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=v.stencil?fs:os,Be=v.stencil?eo:Yi);let $e={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer($e),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),A=new li(h.textureWidth,h.textureHeight,{format:wi,type:ei,depthTexture:new ks(h.textureWidth,h.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let we={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new li(d.framebufferWidth,d.framebufferHeight,{format:wi,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q($){for(let ye=0;ye<$.removed.length;ye++){let we=$.removed[ye],Be=b.indexOf(we);Be>=0&&(b[Be]=null,C[Be].disconnect(we))}for(let ye=0;ye<$.added.length;ye++){let we=$.added[ye],Be=b.indexOf(we);if(Be===-1){for(let $e=0;$e<C.length;$e++)if($e>=b.length){b.push(we),Be=$e;break}else if(b[$e]===null){b[$e]=we,Be=$e;break}if(Be===-1)break}let ve=C[Be];ve&&ve.connect(we)}}function q($,ye){ye===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ye.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ye=$.near,we=$.far;m.texture!==null&&(m.depthNear>0&&(ye=m.depthNear),m.depthFar>0&&(we=m.depthFar)),U.near=O.near=I.near=ye,U.far=O.far=I.far=we,(G!==U.near||X!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),G=U.near,X=U.far),U.layers.mask=$.layers.mask|6,I.layers.mask=U.layers.mask&-5,O.layers.mask=U.layers.mask&-3;let Be=$.parent,ve=U.cameras;q(U,Be);for(let $e=0;$e<ve.length;$e++)q(ve[$e],Be);U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),ee($,U,Be)};function ee($,ye,we){we===null?$.matrix.copy(ye.matrixWorld):($.matrix.copy(we.matrixWorld),$.matrix.invert(),$.matrix.multiply(ye.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ye.projectionMatrix),$.projectionMatrixInverse.copy(ye.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Vr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function($){return g[$]};let Se=null;function Te($,ye){if(u=ye.getViewerPose(c||o),p=ye,u!==null){let we=u.views;d!==null&&(e.setRenderTargetFramebuffer(A,d.framebuffer),e.setRenderTarget(A));let Be=!1;we.length!==U.cameras.length&&(U.cameras.length=0,Be=!0);for(let Ge=0;Ge<we.length;Ge++){let _t=we[Ge],Rt=null;if(d!==null)Rt=d.getViewport(_t);else{let Mn=f.getViewSubImage(h,_t);Rt=Mn.viewport,Ge===0&&(e.setRenderTargetTextures(A,Mn.colorTexture,Mn.depthStencilTexture),e.setRenderTarget(A))}let at=B[Ge];at===void 0&&(at=new on,at.layers.enable(Ge),at.viewport=new pt,B[Ge]=at),at.matrix.fromArray(_t.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(_t.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Ge===0&&(U.matrix.copy(at.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Be===!0&&U.cameras.push(at)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Ge=f.getDepthInformation(we[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(Ge,s.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let Ge=0;Ge<we.length;Ge++){let _t=we[Ge].camera;if(_t){let Rt=g[_t];Rt||(Rt=new ol,g[_t]=Rt);let at=f.getCameraImage(_t);Rt.sourceTexture=at}}}}for(let we=0;we<C.length;we++){let Be=b[we],ve=C[we];Be!==null&&ve!==void 0&&ve.update(Be,ye,c||o)}Se&&Se($,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),p=null}let ot=new $0;ot.setAnimationLoop(Te),this.setAnimationLoop=function($){Se=$},this.dispose=function(){}}},Mb=new ze,ox=new qe;ox.set(-1,0,0,0,1,0,0,0,1);function Sb(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ld(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,E,A){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,A)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Hn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Hn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),E=v.envMap,A=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Mb.makeRotationFromEuler(A)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ox),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=E*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Hn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bb(i,e,t,n){let s={},r={};function o(v,E){let A=E.program;n.uniformBlockBinding(v,A,s[v.id])}function a(v,E){let A=s[v.id];A===void 0&&(p(v),A=l(v),s[v.id]=A,v.addEventListener("dispose",m));let C=E.program;n.updateUBOMapping(v,C);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let E=i.createBuffer(),A=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],A=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,x=A.length;b<x;b++){let T=A[b];if(Array.isArray(T))for(let P=0,I=T.length;P<I;P++)u(T[P],b,P,C);else u(T,b,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,E,A,C){if(h(v,E,A,C)===!0){let b=v.__offset,x=v.value;if(Array.isArray(x)){let T=0;for(let P=0;P<x.length;P++){let I=x[P],O=y(I,!0);f(I,v.__data,T),T+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function f(v,E,A){typeof v=="number"||typeof v=="boolean"?E[A]=v:v.isMatrix3?(E[A]=v.elements[0],E[A+1]=v.elements[1],E[A+2]=v.elements[2],E[A+3]=0,E[A+4]=v.elements[3],E[A+5]=v.elements[4],E[A+6]=v.elements[5],E[A+7]=0,E[A+8]=v.elements[6],E[A+9]=v.elements[7],E[A+10]=v.elements[8],E[A+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-A),A):v.toArray(E,A)}function h(v,E,A,C){let b=v.value,x=E+"_"+A;if(Array.isArray(b)){C[x]===void 0&&(C[x]=[]);let T=C[x],P=!1;for(let I=0;I<b.length;I++)d(b[I],T,I)===!0&&(P=!0);return P}return d(b,C,x)}function d(v,E,A){if(E[A]===void 0)return typeof v=="number"||typeof v=="boolean"?E[A]=v:ArrayBuffer.isView(v)?E[A]=v.slice():E[A]=v.clone(),!0;{let C=E[A];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return E[A]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function p(v){let E=v.uniforms,A=0,C=16;for(let x=0,T=E.length;x<T;x++){let P=Array.isArray(E[x])?E[x]:[E[x]];for(let I=0,O=P.length;I<O;I++){let B=P[I],U=Array.isArray(B.value)?B.value:[B.value],G=Array.isArray(E[x])||Array.isArray(B.value),X=A;for(let W=0,Q=U.length;W<Q;W++){let q=U[W],ee=y(q,G),Se=A%C,Te=Se%ee.boundary,ot=Se+Te;A+=Te,ot!==0&&C-ot<ee.storage&&(A+=C-ot),W===0&&(X=A),A+=ee.storage}let J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((A-X)/Float32Array.BYTES_PER_ELEMENT),B.__offset=X}}let b=A%C;return b>0&&(A+=C-b),v.__size=A,v.__cache={},this}function y(v,E){let A={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(A.boundary=4,A.storage=4):v.isVector2?(A.boundary=8,A.storage=8):v.isVector3||v.isColor?(A.boundary=16,A.storage=12):v.isVector4?(A.boundary=16,A.storage=16):v.isMatrix3?(A.boundary=16,A.storage=48):v.isMatrix4?(A.boundary=16,A.storage=64):v.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(A.boundary=16,A.storage=v.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(v){let E=v.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var Tb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ps=null;function Ab(){return ps===null&&(ps=new Ko(Tb,16,16,pr,Ki),ps.name="DFG_LUT",ps.minFilter=an,ps.magFilter=an,ps.wrapS=Mi,ps.wrapT=Mi,ps.generateMipmaps=!1,ps.needsUpdate=!0),ps}var yh=class{constructor(e={}){let{canvas:t=v0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=ei}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=d,m=new Set([Pu,Lu,Iu]),g=new Set([ei,Yi,oa,eo,Eu,Ru]),v=new Uint32Array(4),E=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,b=null,x=[],T=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,O=!1,B=null,U=null,G=null,X=null;this._outputColorSpace=bt;let J=0,W=0,Q=null,q=-1,ee=null,Se=new pt,Te=new pt,ot=null,$=new be(0),ye=0,we=t.width,Be=t.height,ve=1,$e=null,Zt=null,Ge=new pt(0,0,we,Be),_t=new pt(0,0,we,Be),Rt=!1,at=new or,Mn=new lu,kt=!1,gi=!1,Ct=new ze,Fi=new D,Sn=new pt,ri={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xi=!1;function _i(){return Q===null?ve:1}let F=n;function yi(S,N){return t.getContext(S,N)}let It,Lt,ue,sn,He,Ye,R,M,k,te,j,le,he,K,Z,ce,Ae,L,Y,ne,re,pe,me;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),F===null){let N="webgl2";if(F=yi(N,S),F===null)throw yi(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(S){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),ke("WebGLRenderer: "+S.message),S}function Ve(){It=new F1(F),It.init(),re=new _b(F,It),Lt=new A1(F,It,e,re),ue=new gb(F,It),Lt.reversedDepthBuffer&&h&&ue.buffers.depth.setReversed(!0),U=F.createFramebuffer(),G=F.createFramebuffer(),X=F.createFramebuffer(),sn=new k1(F),He=new nb,Ye=new xb(F,It,ue,He,Lt,re,sn),R=new U1(I),M=new By(F),pe=new b1(F,M),k=new O1(F,M,sn,pe),te=new G1(F,k,M,pe,sn),L=new z1(F,Lt,Ye),Z=new w1(He),j=new tb(I,R,It,Lt,pe,Z),le=new Sb(I,He),he=new sb,K=new ub(It),Ae=new S1(I,R,ue,te,p,l),ce=new mb(I,te,Lt),me=new bb(F,sn,Lt,ue),Y=new T1(F,It,sn),ne=new B1(F,It,sn),sn.programs=j.programs,I.capabilities=Lt,I.extensions=It,I.properties=He,I.renderLists=he,I.shadowMap=ce,I.state=ue,I.info=sn}y!==ei&&(P=new V1(y,t.width,t.height,a,s,r));let ie=new $d(I,F);this.xr=ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=It.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=It.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(S){S===void 0||S===ve||(ve=S,this.setSize(we,Be,!1))},this.getSize=function(S){return S.set(we,Be)},this.setSize=function(S,N,V=!0){if(ie.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}we=S,Be=N,t.width=Math.floor(S*ve),t.height=Math.floor(N*ve),V===!0&&(t.style.width=S+"px",t.style.height=N+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(we*ve,Be*ve).floor()},this.setDrawingBufferSize=function(S,N,V){we=S,Be=N,ve=V,t.width=Math.floor(S*V),t.height=Math.floor(N*V),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(y===ei){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Se)},this.getViewport=function(S){return S.copy(Ge)},this.setViewport=function(S,N,V,z){S.isVector4?Ge.set(S.x,S.y,S.z,S.w):Ge.set(S,N,V,z),ue.viewport(Se.copy(Ge).multiplyScalar(_i()).round())},this.getScissor=function(S){return S.copy(_t)},this.setScissor=function(S,N,V,z){S.isVector4?_t.set(S.x,S.y,S.z,S.w):_t.set(S,N,V,z),ue.scissor(Te.copy(_t).multiplyScalar(_i()).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(S){ue.setScissorTest(Rt=S)},this.setOpaqueSort=function(S){$e=S},this.setTransparentSort=function(S){Zt=S},this.getClearColor=function(S){return S.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,V=!0){let z=0;if(S){let H=!1;if(Q!==null){let fe=Q.texture.format;H=m.has(fe)}if(H){let fe=Q.texture.type,Ee=g.has(fe),de=Ae.getClearColor(),Me=Ae.getClearAlpha(),De=de.r,We=de.g,lt=de.b;Ee?(v[0]=De,v[1]=We,v[2]=lt,v[3]=Me,F.clearBufferuiv(F.COLOR,0,v)):(E[0]=De,E[1]=We,E[2]=lt,E[3]=Me,F.clearBufferiv(F.COLOR,0,E))}else z|=F.COLOR_BUFFER_BIT}N&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),P!==null&&P.dispose(),Ae.dispose(),he.dispose(),K.dispose(),Ye.dispose(),He.dispose(),R.dispose(),te.dispose(),k.dispose(),pe.dispose(),me.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",km),ie.removeEventListener("sessionend",zm),Lr.stop()};function je(S){S.preventDefault(),Za("WebGLRenderer: Context Lost."),O=!0}function Pe(){Za("WebGLRenderer: Context Restored."),O=!1;let S=sn.autoReset,N=ce.enabled,V=ce.autoUpdate,z=ce.needsUpdate,H=ce.type;Ve(),sn.autoReset=S,ce.enabled=N,ce.autoUpdate=V,ce.needsUpdate=z,ce.type=H}function ge(S){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Qe(S){let N=S.target;N.removeEventListener("dispose",Qe),$t(N)}function $t(S){Oi(S),He.remove(S)}function Oi(S){let N=He.get(S).programs;N!==void 0&&(N.forEach(function(V){j.releaseProgram(V)}),(S.isShaderMaterial||S.isNodeMaterial)&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,V,z,H,fe){N===null&&(N=ri);let Ee=H.isMesh&&H.matrixWorld.determinantAffine()<0,de=C_(S,N,V,z,H);ue.setMaterial(z,Ee);let Me=V.index,De=1;if(z.wireframe===!0){if(Me=k.getWireframeAttribute(V),Me===void 0)return;De=2}let We=V.drawRange,lt=V.attributes.position,Ie=We.start*De,st=(We.start+We.count)*De;fe!==null&&(Ie=Math.max(Ie,fe.start*De),st=Math.min(st,(fe.start+fe.count)*De)),Me!==null?(Ie=Math.max(Ie,0),st=Math.min(st,Me.count)):lt!=null&&(Ie=Math.max(Ie,0),st=Math.min(st,lt.count));let zt=st-Ie;if(zt<0||zt===1/0)return;pe.setup(H,z,de,V,Me);let St,vt=Y;if(Me!==null&&(St=M.get(Me),vt=ne,vt.setIndex(St)),H.isMesh)z.wireframe===!0?(ue.setLineWidth(z.wireframeLinewidth*_i()),vt.setMode(F.LINES)):vt.setMode(F.TRIANGLES);else if(H.isLine){let Rn=z.linewidth;Rn===void 0&&(Rn=1),ue.setLineWidth(Rn*_i()),H.isLineSegments?vt.setMode(F.LINES):H.isLineLoop?vt.setMode(F.LINE_LOOP):vt.setMode(F.LINE_STRIP)}else H.isPoints?vt.setMode(F.POINTS):H.isSprite&&vt.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(It.get("WEBGL_multi_draw"))vt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Rn=H._multiDrawStarts,Re=H._multiDrawCounts,On=H._multiDrawCount,gt=Me?M.get(Me).bytesPerElement:1,Pr=He.get(z).currentProgram.getUniforms();for(let Cn=0;Cn<On;Cn++)Pr.setValue(F,"_gl_DrawID",Cn),vt.render(Rn[Cn]/gt,Re[Cn])}else if(H.isInstancedMesh)vt.renderInstances(Ie,zt,H.count);else if(V.isInstancedBufferGeometry){let Rn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Re=Math.min(V.instanceCount,Rn);vt.renderInstances(Ie,zt,Re)}else vt.render(Ie,zt)};function Bm(S,N,V,z){B!==null&&S.isNodeMaterial&&B.setObject(z,S),kt===!0&&Z.setState(S,V,!1),S.transparent===!0&&S.side===Pt&&S.forceSinglePass===!1?(S.side=Hn,S.needsUpdate=!0,La(S,N,z),S.side=Ai,S.needsUpdate=!0,La(S,N,z),S.side=Pt):La(S,N,z)}this.compile=function(S,N,V=null){V===null&&(V=S),B!==null&&B.renderStart(S,N,V),b=K.get(V),b.init(N),T.push(b),V.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),S!==V&&S.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),gi=this.localClippingEnabled,kt=Z.init(this.clippingPlanes,gi),kt===!0&&Z.setGlobalState(this.clippingPlanes,N),B!==null&&ce.render(b.state.shadowsArray,V,N);let z=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let fe=H.material;if(fe)if(Array.isArray(fe))for(let Ee=0;Ee<fe.length;Ee++){let de=fe[Ee];Bm(de,V,N,H),z.add(de)}else Bm(fe,V,N,H),z.add(fe)}),b=T.pop(),B!==null&&B.renderEnd(),z},this.compileAsync=function(S,N,V=null){let z=this.compile(S,N,V);return new Promise(H=>{function fe(){if(z.forEach(function(Ee){let Me=He.get(Ee).currentProgram;(Me===void 0||Me.isReady())&&z.delete(Ee)}),z.size===0){H(S);return}setTimeout(fe,10)}It.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let _f=null;function E_(S){_f&&_f(S)}function km(){Lr.stop()}function zm(){Lr.start()}let Lr=new $0;Lr.setAnimationLoop(E_),typeof self<"u"&&Lr.setContext(self),this.setAnimationLoop=function(S){_f=S,ie.setAnimationLoop(S),S===null?Lr.stop():Lr.start()},ie.addEventListener("sessionstart",km),ie.addEventListener("sessionend",zm),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;B!==null&&B.renderStart(S,N);let V=ie.enabled===!0&&ie.isPresenting===!0,z=P!==null&&(Q===null||V)&&P.begin(I,Q);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(N),N=ie.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,N,Q),b=K.get(S,T.length),b.init(N),b.state.textureUnits=Ye.getTextureUnits(),T.push(b),Ct.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Mn.setFromArrayCamera(N):at.setFromProjectionMatrix(Ct,Si,N.reversedDepth),gi=this.localClippingEnabled,kt=Z.init(this.clippingPlanes,gi),C=he.get(S,x.length),C.init(),x.push(C),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Ee=I.xr.getDepthSensingMesh();Ee!==null&&yf(Ee,N,-1/0,I.sortObjects)}yf(S,N,0,I.sortObjects),C.finish(),B!==null&&B.updateLights(b.state.lightsArray),I.sortObjects===!0&&C.sort($e,Zt),xi=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,xi&&Ae.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),kt===!0&&Z.beginShadows();let H=b.state.shadowsArray;if(ce.render(H,S,N),kt===!0&&Z.endShadows(),(z&&P.hasRenderPass())===!1){let Ee=C.opaque,de=C.transmissive;if(b.setupLights(),N.isArrayCamera){let Me=N.cameras;if(de.length>0)for(let De=0,We=Me.length;De<We;De++){let lt=Me[De];Hm(Ee,de,S,lt)}xi&&Ae.render(S);for(let De=0,We=Me.length;De<We;De++){let lt=Me[De];Gm(C,S,lt,lt.viewport)}}else de.length>0&&Hm(Ee,de,S,N),xi&&Ae.render(S),Gm(C,S,N)}Q!==null&&W===0&&(Ye.updateMultisampleRenderTarget(Q),Ye.updateRenderTargetMipmap(Q)),z&&P.end(I),S.isScene===!0&&S.onAfterRender(I,S,N),pe.resetDefaultState(),q=-1,ee=null,T.pop(),T.length>0?(b=T[T.length-1],Ye.setTextureUnits(b.state.textureUnits),kt===!0&&Z.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,B!==null&&B.renderEnd()};function yf(S,N,V,z){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){let Ee=N.isArrayCamera?Mn:at;if(!S.frustumCulled||S.intersectsFrustum(Ee)){z&&Sn.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ct);let de=te.update(S),Me=S.material;Me.visible&&C.push(S,de,Me,V,Sn.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Ee=N.isArrayCamera?Mn:at;if(!S.frustumCulled||S.intersectsFrustum(Ee)){let de=te.update(S),Me=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Sn.copy(S.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Sn.copy(de.boundingSphere.center)),Sn.applyMatrix4(S.matrixWorld).applyMatrix4(Ct)),Array.isArray(Me)){let De=de.groups;for(let We=0,lt=De.length;We<lt;We++){let Ie=De[We],st=Me[Ie.materialIndex];st&&st.visible&&C.push(S,de,st,V,Sn.z,Ie,N)}}else Me.visible&&C.push(S,de,Me,V,Sn.z,null,N)}}}let fe=S.children;for(let Ee=0,de=fe.length;Ee<de;Ee++)yf(fe[Ee],N,V,z)}function Gm(S,N,V,z){let{opaque:H,transmissive:fe,transparent:Ee}=S;b.setupLightsView(V),kt===!0&&Z.setGlobalState(I.clippingPlanes,V),z&&ue.viewport(Se.copy(z)),H.length>0&&mc(H,N,V),fe.length>0&&mc(fe,N,V),Ee.length>0&&mc(Ee,N,V),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Hm(S,N,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){let Ie=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new li(1,1,{generateMipmaps:!0,type:Ie?Ki:ei,minFilter:hs,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let fe=b.state.transmissionRenderTarget[z.id],Ee=z.viewport||Se;fe.setSize(Ee.z*I.transmissionResolutionScale,Ee.w*I.transmissionResolutionScale);let de=I.getRenderTarget(),Me=I.getActiveCubeFace(),De=I.getActiveMipmapLevel();I.setRenderTarget(fe),I.getClearColor($),ye=I.getClearAlpha(),ye<1&&I.setClearColor(16777215,.5),I.clear(),xi&&Ae.render(V);let We=I.toneMapping;I.toneMapping=us;let lt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),kt===!0&&Z.setGlobalState(I.clippingPlanes,z),mc(S,V,z),Ye.updateMultisampleRenderTarget(fe),Ye.updateRenderTargetMipmap(fe),It.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let st=0,zt=N.length;st<zt;st++){let St=N[st],{object:vt,geometry:Rn,material:Re,group:On}=St;if(Re.side===Pt&&vt.layers.test(z.layers)){let gt=Re.side;Re.side=Hn,Re.needsUpdate=!0,Vm(vt,V,z,Rn,Re,On),Re.side=gt,Re.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ye.updateMultisampleRenderTarget(fe),Ye.updateRenderTargetMipmap(fe))}I.setRenderTarget(de,Me,De),I.setClearColor($,ye),lt!==void 0&&(z.viewport=lt),I.toneMapping=We}function mc(S,N,V){let z=N.isScene===!0?N.overrideMaterial:null;for(let H=0,fe=S.length;H<fe;H++){let Ee=S[H],{object:de,geometry:Me,group:De}=Ee,We=Ee.material;We.allowOverride===!0&&z!==null&&(We=z),de.layers.test(V.layers)&&Vm(de,N,V,Me,We,De)}}function Vm(S,N,V,z,H,fe){B!==null&&H.isNodeMaterial&&B.setObject(S,H),S.onBeforeRender(I,N,V,z,H,fe),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(I,N,V,z,S,fe),H.transparent===!0&&H.side===Pt&&H.forceSinglePass===!1?(H.side=Hn,H.needsUpdate=!0,I.renderBufferDirect(V,N,z,H,S,fe),H.side=Ai,H.needsUpdate=!0,I.renderBufferDirect(V,N,z,H,S,fe),H.side=Pt):I.renderBufferDirect(V,N,z,H,S,fe),S.onAfterRender(I,N,V,z,H,fe)}function Wm(S){let N=0;for(let V of S)V.texture!==null&&N++;return N}function La(S,N,V){N.isScene!==!0&&(N=ri);let z=He.get(S),H=b.state.lights,fe=b.state.shadowsArray,Ee=H.state.version,de=j.getParameters(S,H.state,fe,N,V,b.state.lightProbeGridArray),Me=j.getProgramCacheKey(de),De=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let We=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=R.get(S.envMap||z.environment,We),z.envMapRotation=z.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,De===void 0&&(S.addEventListener("dispose",Qe),De=new Map,z.programs=De,z.programVariants=new Map);let lt=De.get(Me);if(lt!==void 0){if(z.currentProgram===lt&&z.lightsStateVersion===Ee)return qm(S,de),lt}else de.uniforms=j.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,V,de),S.onBeforeCompile(de,I),lt=j.acquireProgram(de,Me),De.set(Me,lt),z.uniforms=de.uniforms;let Ie=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ie.clippingPlanes=Z.uniform),qm(S,de),z.needsLights=L_(S),z.lightsStateVersion=Ee,z.needsLights&&(Ie.ambientLightColor.value=H.state.ambient,Ie.sunLights.value=H.state.sun,Ie.sunLightShadows.value=H.state.sunShadow,Ie.directionalLights.value=H.state.directional,Ie.directionalLightShadows.value=H.state.directionalShadow,Ie.spotLights.value=H.state.spot,Ie.spotLightShadows.value=H.state.spotShadow,Ie.rectAreaLights.value=H.state.rectArea,Ie.ltc_1.value=H.state.rectAreaLTC1,Ie.ltc_2.value=H.state.rectAreaLTC2,Ie.pointLights.value=H.state.point,Ie.pointLightShadows.value=H.state.pointShadow,Ie.hemisphereLights.value=H.state.hemi,Ie.sunShadowMatrix.value=H.state.sunShadowMatrix,Ie.sunShadowCascade.value=H.state.sunShadowCascade,Ie.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ie.spotLightMatrix.value=H.state.spotLightMatrix,Ie.spotLightMap.value=H.state.spotLightMap,Ie.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Wm(b.state.lightProbeGridArray),z.currentProgram=lt,z.uniformsList=null,lt}function R_(S,N,V,z,H){let fe=He.get(S),Ee=fe.currentProgram.id+","+z+","+H,de=fe.programVariants.get(Ee);return de===void 0?(de=La(S,N,V),fe.programVariants.set(Ee,de)):(fe.currentProgram=de,fe.uniformsList=null,fe.outputColorSpace=z,fe.toneMapping=H),de}function Xm(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=la.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function qm(S,N){let V=He.get(S);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function C_(S,N,V,z,H){N.isScene!==!0&&(N=ri),Ye.resetTextureUnits();let fe=N.fog,Ee=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,de=Q===null?I.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:tt.workingColorSpace,Me=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,De=R.get(z.envMap||Ee,Me),We=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,lt=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ie=!!V.morphAttributes.position,st=!!V.morphAttributes.normal,zt=!!V.morphAttributes.color,St=us;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(St=I.toneMapping);let vt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Rn=vt!==void 0?vt.length:0,Re=He.get(z),On=b.state.lights;if(kt===!0&&(gi===!0||S!==ee)){let At=S===ee&&z.id===q;Z.setState(z,S,At)}let gt=!1,Pr=!1;z.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==On.state.version||H.isBatchedMesh&&Re.batching===!1||!H.isBatchedMesh&&Re.batching===!0||H.isBatchedMesh&&Re.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Re.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Re.instancing===!1||!H.isInstancedMesh&&Re.instancing===!0||H.isSkinnedMesh&&Re.skinning===!1||!H.isSkinnedMesh&&Re.skinning===!0||H.isInstancedMesh&&Re.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Re.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Re.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Re.instancingMorph===!1&&H.morphTexture!==null||Re.envMap!==De||z.fog===!0&&Re.fog!==fe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==Z.numPlanes||Re.numIntersection!==Z.numIntersection)||Re.vertexAlphas!==We||Re.vertexTangents!==lt||Re.morphTargets!==Ie||Re.morphNormals!==st||Re.morphColors!==zt||Re.morphTargetsCount!==Rn||Re.numLightProbeGrids!==Wm(b.state.lightProbeGridArray)?gt=!0:(Re.outputColorSpace!==de||Re.toneMapping!==St)&&(Pr=!0):(gt=!0,Re.__version=z.version);let Cn=Re.currentProgram;(gt===!0||Pr===!0)&&(Cn=Pr===!0?R_(z,N,H,de,St):La(z,N,H),B&&z.isNodeMaterial&&B.onUpdateProgram(z,Cn,Re));let gc=!1,js=!1,Nr=!1,dt=Cn.getUniforms(),mn=Re.uniforms;if(ue.useProgram(Cn.program)&&(gc=!0,js=!0,Nr=!0),z.id!==q&&(q=z.id,js=!0),gc||ee!==S){ue.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),dt.setValue(F,"projectionMatrix",S.projectionMatrix),dt.setValue(F,"viewMatrix",S.matrixWorldInverse);let rn=dt.map.cameraPosition;rn!==void 0&&rn.setValue(F,Fi.setFromMatrixPosition(S.matrixWorld)),Lt.logarithmicDepthBuffer&&dt.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&dt.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),ee!==S&&(ee=S,js=!0,Nr=!0)}if(Re.needsLights&&(On.state.sunShadowMap.length>0&&dt.setValue(F,"sunShadowMap",On.state.sunShadowMap,Ye),On.state.directionalShadowMap.length>0&&dt.setValue(F,"directionalShadowMap",On.state.directionalShadowMap,Ye),On.state.spotShadowMap.length>0&&dt.setValue(F,"spotShadowMap",On.state.spotShadowMap,Ye),On.state.pointShadowMap.length>0&&dt.setValue(F,"pointShadowMap",On.state.pointShadowMap,Ye)),H.isSkinnedMesh){dt.setOptional(F,H,"bindMatrix"),dt.setOptional(F,H,"bindMatrixInverse");let At=H.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),dt.setValue(F,"boneTexture",At.boneTexture,Ye))}H.isBatchedMesh&&(dt.setOptional(F,H,"batchingTexture"),dt.setValue(F,"batchingTexture",H._matricesTexture,Ye),dt.setOptional(F,H,"batchingIdTexture"),dt.setValue(F,"batchingIdTexture",H._indirectTexture,Ye),dt.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&dt.setValue(F,"batchingColorTexture",H._colorsTexture,Ye));let Bi=V.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&L.update(H,V,Cn),(js||Re.receiveShadow!==H.receiveShadow)&&(Re.receiveShadow=H.receiveShadow,dt.setValue(F,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(mn.envMapIntensity.value=N.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=Ab()),js){if(dt.setValue(F,"toneMappingExposure",I.toneMappingExposure),Re.needsLights&&I_(mn,Nr),fe&&z.fog===!0&&le.refreshFogUniforms(mn,fe),le.refreshMaterialUniforms(mn,z,ve,Be,b.state.transmissionRenderTarget[S.id]),Re.needsLights&&Re.numLightProbeGrids>0){let At=A,rn=0;for(let ns of b.state.lightProbeGridArray)ns.texture!==null&&(At.textures[rn]=ns.texture,At.min[rn]=ns.boundingBox.min,At.max[rn]=ns.boundingBox.max,At.resolution[rn]=ns.resolution,At.intensity[rn]=ns.intensity,rn++);for(let ns in At)At[ns].length=rn;mn.probesSH.value=At.textures,mn.probesMin.value=At.min,mn.probesMax.value=At.max,mn.probesResolution.value=At.resolution,mn.probesIntensity.value=At.intensity}la.upload(F,Xm(Re),mn,Ye)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(la.upload(F,Xm(Re),mn,Ye),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&dt.setValue(F,"center",H.center),dt.setValue(F,"modelViewMatrix",H.modelViewMatrix),dt.setValue(F,"normalMatrix",H.normalMatrix),dt.setValue(F,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let At=z.uniformsGroups;for(let rn=0,ns=At.length;rn<ns;rn++){let Km=At[rn];me.update(Km,Cn),me.bind(Km,Cn)}}return Cn}function I_(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function L_(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(S,N,V){let z=He.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),He.get(S.texture).__webglTexture=N,He.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let V=He.get(S);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,V=0){Q=S,J=N,W=V;let z=null,H=!1,fe=!1;if(S){let de=He.get(S);if(de.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(F.FRAMEBUFFER,de.__webglFramebuffer),Se.copy(S.viewport),Te.copy(S.scissor),ot=S.scissorTest,ue.viewport(Se),ue.scissor(Te),ue.setScissorTest(ot),q=-1;return}else if(de.__webglFramebuffer===void 0)Ye.setupRenderTarget(S);else if(de.__hasExternalTextures)Ye.rebindTextures(S,He.get(S.texture).__webglTexture,He.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let We=S.depthTexture;if(de.__boundDepthTexture!==We){if(We!==null&&He.has(We)&&(S.width!==We.image.width||S.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(S)}}let Me=S.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(fe=!0);let De=He.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(De[N])?z=De[N][V]:z=De[N],H=!0):S.samples>0&&Ye.useMultisampledRTT(S)===!1?z=He.get(S).__webglMultisampledFramebuffer:Array.isArray(De)?z=De[V]:z=De,Se.copy(S.viewport),Te.copy(S.scissor),ot=S.scissorTest}else Se.copy(Ge).multiplyScalar(ve).round(),Te.copy(_t).multiplyScalar(ve).round(),ot=Rt;if(V!==0&&(z=U),ue.bindFramebuffer(F.FRAMEBUFFER,z)&&ue.drawBuffers(S,z),ue.viewport(Se),ue.scissor(Te),ue.setScissorTest(ot),H){let de=He.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,de.__webglTexture,V)}else if(fe){let de=N;for(let Me=0;Me<S.textures.length;Me++){let De=He.get(S.textures[Me]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Me,De.__webglTexture,V,de)}}else if(S!==null&&V!==0){let de=He.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,de.__webglTexture,V)}q=-1};function Ym(S){let N=He.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=Lt.textureFormatReadable(S.format),N.__typeReadable=Lt.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,V,z,H,fe,Ee,de=0){if(!(S&&S.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=He.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ee!==void 0&&(Me=Me[Ee]),Array.isArray(Me)&&(Me=Me[0]),Me){let De=ue.getBoundFramebuffer(F.READ_FRAMEBUFFER);ue.bindFramebuffer(F.READ_FRAMEBUFFER,Me);try{let We=S.textures[de],lt=We.format,Ie=We.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+de);let st=Ym(We);if(st.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-z&&V>=0&&V<=S.height-H&&F.readPixels(N,V,z,H,re.convert(lt),re.convert(Ie),fe)}finally{ue.bindFramebuffer(F.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(S,N,V,z,H,fe,Ee,de=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=He.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ee!==void 0&&(Me=Me[Ee]),Array.isArray(Me)&&(Me=Me[0]),Me)if(N>=0&&N<=S.width-z&&V>=0&&V<=S.height-H){let De=ue.getBoundFramebuffer(F.READ_FRAMEBUFFER);ue.bindFramebuffer(F.READ_FRAMEBUFFER,Me);let We=S.textures[de],lt=We.format,Ie=We.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+de);let st=Ym(We);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,zt),F.bufferData(F.PIXEL_PACK_BUFFER,fe.byteLength,F.STREAM_READ),F.readPixels(N,V,z,H,re.convert(lt),re.convert(Ie),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(F.READ_FRAMEBUFFER,De);let St=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await S0(F,St,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,zt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,fe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(zt),F.deleteSync(St),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,V=0){let z=Math.pow(2,-V),H=Math.floor(S.image.width*z),fe=Math.floor(S.image.height*z),Ee=N!==null?N.x:0,de=N!==null?N.y:0;Ye.setTexture2D(S,0),ue.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,Ee,de,H,fe),ue.unbindTexture()},this.copyTextureToTexture=function(S,N,V=null,z=null,H=0,fe=0){let Ee,de,Me,De,We,lt,Ie,st,zt,St=S.isCompressedTexture?S.mipmaps[fe]:S.image;if(V!==null)Ee=V.max.x-V.min.x,de=V.max.y-V.min.y,Me=V.isBox3?V.max.z-V.min.z:1,De=V.min.x,We=V.min.y,lt=V.isBox3?V.min.z:0;else{let dt=Math.pow(2,-H);Ee=Math.floor(S.width*dt),de=Math.floor(S.height*dt),S.isDataArrayTexture?Me=St.depth:S.isData3DTexture?Me=Math.floor(St.depth*dt):Me=1,De=0,We=0,lt=0}z!==null?(Ie=z.x,st=z.y,zt=z.z):(Ie=0,st=0,zt=0);let vt=re.convert(N.format),Rn=re.convert(N.type),Re;N.isData3DTexture?(Ye.setTexture3D(N,0),Re=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ye.setTexture2DArray(N,0),Re=F.TEXTURE_2D_ARRAY):(Ye.setTexture2D(N,0),Re=F.TEXTURE_2D),ue.activeTexture(F.TEXTURE0),ue.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),ue.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ue.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let On=ue.getParameter(F.UNPACK_ROW_LENGTH),gt=ue.getParameter(F.UNPACK_IMAGE_HEIGHT),Pr=ue.getParameter(F.UNPACK_SKIP_PIXELS),Cn=ue.getParameter(F.UNPACK_SKIP_ROWS),gc=ue.getParameter(F.UNPACK_SKIP_IMAGES);ue.pixelStorei(F.UNPACK_ROW_LENGTH,St.width),ue.pixelStorei(F.UNPACK_IMAGE_HEIGHT,St.height),ue.pixelStorei(F.UNPACK_SKIP_PIXELS,De),ue.pixelStorei(F.UNPACK_SKIP_ROWS,We),ue.pixelStorei(F.UNPACK_SKIP_IMAGES,lt);let js=S.isDataArrayTexture||S.isData3DTexture,Nr=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let dt=He.get(S),mn=He.get(N),Bi=He.get(dt.__renderTarget),At=He.get(mn.__renderTarget);ue.bindFramebuffer(F.READ_FRAMEBUFFER,Bi.__webglFramebuffer),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let rn=0;rn<Me;rn++)js&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,He.get(S).__webglTexture,H,lt+rn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,He.get(N).__webglTexture,fe,zt+rn)),F.blitFramebuffer(De,We,De+Ee,We+de,Ie,st,Ie+Ee,st+de,F.DEPTH_BUFFER_BIT,F.NEAREST);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||He.has(S)){let dt=He.get(S),mn=He.get(N);ue.bindFramebuffer(F.READ_FRAMEBUFFER,G),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,X);for(let Bi=0;Bi<Me;Bi++)js?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,dt.__webglTexture,H,lt+Bi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dt.__webglTexture,H),Nr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,mn.__webglTexture,fe,zt+Bi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mn.__webglTexture,fe),H!==0?F.blitFramebuffer(De,We,De+Ee,We+de,Ie,st,Ie+Ee,st+de,F.COLOR_BUFFER_BIT,F.NEAREST):Nr?F.copyTexSubImage3D(Re,fe,Ie,st,zt+Bi,De,We,Ee,de):F.copyTexSubImage2D(Re,fe,Ie,st,De,We,Ee,de);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Nr?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Re,fe,Ie,st,zt,Ee,de,Me,vt,Rn,St.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Re,fe,Ie,st,zt,St.width,St.height,Me,vt,St.data):F.texSubImage3D(Re,fe,Ie,st,zt,Ee,de,Me,vt,Rn,St):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,fe,Ie,st,Ee,de,vt,Rn,St.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,fe,Ie,st,St.width,St.height,vt,St.data):F.texSubImage2D(F.TEXTURE_2D,fe,Ie,st,Ee,de,vt,Rn,St);ue.pixelStorei(F.UNPACK_ROW_LENGTH,On),ue.pixelStorei(F.UNPACK_IMAGE_HEIGHT,gt),ue.pixelStorei(F.UNPACK_SKIP_PIXELS,Pr),ue.pixelStorei(F.UNPACK_SKIP_ROWS,Cn),ue.pixelStorei(F.UNPACK_SKIP_IMAGES,gc),fe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Re),ue.unbindTexture()},this.initRenderTarget=function(S){He.get(S).__webglFramebuffer===void 0&&Ye.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ye.setTextureCube(S,0):S.isData3DTexture?Ye.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ye.setTexture2DArray(S,0):Ye.setTexture2D(S,0),ue.unbindTexture()},this.resetState=function(){J=0,W=0,Q=null,ue.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var wb=new Float64Array(1),f2=new Int32Array(wb.buffer);function Jd(i,e){if(e===Sd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===aa||e===Tl){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===aa)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Sh(i){let e=new Map,t=new Map,n=i.clone();return lx(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function lx(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)lx(i.children[n],e.children[n],t)}var Il=class extends ls{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sp(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new cp(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new hp(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new bh(t,nt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new bh(t,nt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new _p(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ws.extractUrlBase(e);o=Ws.resolveURL(c,this.path)}else o=Ws.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ta(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===dx){try{o[nt.KHR_BINARY_GLTF]=new yp(e)}catch(f){s&&s(f);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new wp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case nt.KHR_MATERIALS_UNLIT:o[f]=new np;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[f]=new vp(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[f]=new Mp;break;case nt.KHR_MESH_QUANTIZATION:o[f]=new Sp;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Eb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ft(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},tp=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new be(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],kn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new hr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ur(u),c.distance=f;break;case"spot":c=new Zr(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),gs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},np=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return qt}extendParams(e,t,n){let s=[];e.color=new be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],kn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,bt))}return Promise.all(s)}},ip=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},sp=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(r,r)}return Promise.all(s)}},rp=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},op=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},ap=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},lp=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],kn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,bt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},cp=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},up=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(r[0],r[1],r[2],kn),Promise.all(s)}},hp=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},fp=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(r[0],r[1],r[2],kn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,bt)),Promise.all(s)}},dp=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},pp=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ft(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){let n=Ft(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},mp=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},gp=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},xp=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},bh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}},_p=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Ei.TRIANGLES&&c.mode!==Ei.TRIANGLE_STRIP&&c.mode!==Ei.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,d=[];for(let p of f){let y=new ze,m=new D,g=new jt,v=new D(1,1,1),E=new qi(p.geometry,p.material,h);for(let C=0;C<h;C++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,C),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,C),l.SCALE&&v.fromBufferAttribute(l.SCALE,C),E.setMatrixAt(C,y.compose(m,g,v));let A=null;for(let C in l)if(C==="_COLOR_0"){let b=l[C];E.instanceColor=new Ti(b.array,b.itemSize,b.normalized)}else if(C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"){if(A===null){let x=E.geometry;A=new gn,A.name=x.name;for(let T in x.attributes)A.setAttribute(T,x.attributes[T]);for(let T in x.morphAttributes)A.morphAttributes[T]=x.morphAttributes[T];x.index!==null&&A.setIndex(x.index),A.morphTargetsRelative=x.morphTargetsRelative;for(let T of x.groups)A.addGroup(T.start,T.count,T.materialIndex);x.boundingBox!==null&&(A.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(A.boundingSphere=x.boundingSphere.clone()),A.drawRange.start=x.drawRange.start,A.drawRange.count=x.drawRange.count,A.userData=Object.assign({},x.userData),E.geometry=A}let b=l[C];A.setAttribute(C,new Ti(b.array,b.itemSize,b.normalized))}Ut.prototype.copy.call(E,p),this.parser.assignFinalMaterial(E),d.push(E)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},dx="glTF",Cl=12,cx={JSON:1313821514,BIN:5130562},yp=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Cl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==dx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Cl,r=new DataView(e,Cl),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===cx.JSON){let c=new Uint8Array(e,Cl+o,a);this.content=n.decode(c)}else if(l===cx.BIN){let c=Cl+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},vp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let f=Tp[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=Tp[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],d=fa[h.componentType];c[f]=d.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let y=d.attributes[p],m=l[p];m!==void 0&&(y.normalized=m)}f(d)},a,c,kn,h)})})}},Mp=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Sp=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},Th=class extends as{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,p=e*c,y=p-c,m=-2*d+3*h,g=d-h,v=1-m,E=g-h+f;for(let A=0;A!==a;A++){let C=o[y+A+a],b=o[y+A+l]*u,x=o[p+A+a],T=o[p+A]*u;r[A]=v*C+E*b+m*x+g*T}return r}},Rb=new jt,bp=class extends Th{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Rb.fromArray(r).normalize().toArray(r),r}},Ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ux={9728:Tt,9729:an,9984:ra,9985:Au,9986:xl,9987:hs},hx={33071:Mi,33648:Oo,10497:sr},jd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Tp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},mr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Cb={CUBICSPLINE:void 0,LINEAR:Hr,STEP:Gr},Qd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ib(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new jn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ai})),i.DefaultMaterial}function no(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function gs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Lb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function Pb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Nb(i){let e,t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ep(t.attributes):e=i.indices+":"+ep(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ep(i.targets[n]);return e}function ep(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ap(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Db(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ub=new ze,wp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Eb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new cr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new fl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ta(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return no(r,a,s),gs(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ws.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=jd[s.type],a=fa[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new bn(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=jd[s.type],c=fa[s.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,m;if(d&&d!==f){let g=Math.floor(h/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,E=t.cache.get(v);E||(y=new c(a,g*d,s.count*d/u),E=new Wr(y,d/u),t.cache.add(v,E)),m=new rr(E,l,h%d/u,p)}else a===null?y=new c(s.count*l):y=new c(a,h,s.count*l),m=new bn(y,l,p);if(s.sparse!==void 0){let g=jd.SCALAR,v=fa[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,A=s.sparse.values.byteOffset||0,C=new v(o[1],E,s.sparse.count*g),b=new c(o[2],A,s.sparse.count*l);a!==null&&(m=new bn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,T=C.length;x<T;x++){let P=C[x];if(m.setX(P,b[x*l]),l>=2&&m.setY(P,b[x*l+1]),l>=3&&m.setZ(P,b[x*l+2]),l>=4&&m.setW(P,b[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=ux[h.magFilter]||an,u.minFilter=ux[h.minFilter]||hs,u.wrapS=hx[h.wrapS]||sr,u.wrapT=hx[h.wrapT]||sr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Tt&&u.minFilter!==an,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(d,p){t.parse(h,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(d,p){let y=d;t.isImageBitmapLoader===!0&&(y=function(m){let g=new ln(m);g.needsUpdate=!0,d(g)}),t.load(Ws.resolveURL(h,r.path),y,void 0,p)})})}let f=u.then(function(h){return c===!0&&a.revokeObjectURL(l),gs(h,o),h.userData.mimeType=o.mimeType||Db(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new $o,zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Zo,zn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return jn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){let f=s[nt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new be(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],kn),a.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,bt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Pt);let u=r.alphaMode||Qd.OPAQUE;if(u===Qd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Qd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==qt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ue(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==qt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==qt){let f=r.emissiveFactor;a.emissive=new be().setRGB(f[0],f[1],f[2],kn)}return r.emissiveTexture!==void 0&&o!==qt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,bt)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),gs(f,r),t.associations.set(f,{materials:e}),r.extensions&&no(s,f,r),f})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return fx(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Nb(c),f=s[u];if(f)o.push(f.promise);else{let h;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=fx(new gn,c,t),c.mode===Ei.TRIANGLE_STRIP?h=h.then(d=>Jd(d,Tl)):c.mode===Ei.TRIANGLE_FAN&&(h=h.then(d=>Jd(d,aa))),s[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Ib(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let d=0,p=u.length;d<p;d++){let y=u[d],m=o[d],g,v=c[d];if(m.mode===Ei.TRIANGLES||m.mode===Ei.TRIANGLE_STRIP||m.mode===Ei.TRIANGLE_FAN||m.mode===void 0){let E=r.isSkinnedMesh===!0,A=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");E&&A===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=E&&A?new Qa(y,v):new ht(y,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Ei.LINES)g=new tl(y,v);else if(m.mode===Ei.LINE_STRIP)g=new qr(y,v);else if(m.mode===Ei.LINE_LOOP)g=new nl(y,v);else if(m.mode===Ei.POINTS)g=new il(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Pb(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),gs(g,r),m.extensions&&no(s,g,m),t.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&no(s,f[0],r),f[0];let h=new Wt;r.extensions&&no(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(ph.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new $r(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),gs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let f=o[c];if(f){a.push(f);let h=new ze;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new el(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let d=s.channels[f],p=s.samplers[d.sampler],y=d.target,m=y.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],p=f[2],y=f[3],m=f[4],g=[];for(let E=0,A=h.length;E<A;E++){let C=h[E],b=d[E],x=p[E],T=y[E],P=m[E];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let I=n._createAnimationTracks(C,b,x,T,P);if(I)for(let O=0;O<I.length;O++)g.push(I[O])}let v=new Yr(r,void 0,g);return gs(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,Ub)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,p=f[0];u.pivot=new D().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Yo:c.length>1?u=new Wt:c.length===1?u=c[0]:u=new Ut,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=o),gs(u,r),r.extensions&&no(n,u,r),r.matrix!==void 0){let f=new ze;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Wt;n.name&&(r.name=s.createUniqueName(n.name)),gs(r,n),n.extensions&&no(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(Sh(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,d]of s.associations)(h instanceof zn||h instanceof ln)&&f.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}mr[r.path]===mr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(mr[r.path]){case mr.weights:u=Gs;break;case mr.rotation:u=Hs;break;case mr.translation:case mr.scale:u=lr;break;default:n.itemSize===1?u=Gs:u=lr;break}let f=s.interpolation!==void 0?Cb[s.interpolation]:Hr,h=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let y=new u(l[d]+"."+mr[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ap(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Hs?bp:Th;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Fb(i,e,t){let n=e.attributes,s=new Tn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let u=Ap(fa[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let y=Ap(fa[h.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Jn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function fx(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Tp[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return tt.workingColorSpace!==kn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),gs(i,e),Fb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Lb(i,e.targets,t):i})}var kp={};vf(kp,{BUS_IN:()=>Ri,BUS_RUN:()=>Up,DIFF:()=>pa,FOLK:()=>Ot,FULL:()=>da,INTRO:()=>zb,KOL:()=>Ob,LOOT:()=>yx,NIGHT:()=>vx,S:()=>_,SCALE:()=>Bb,STOPS:()=>Mr,STREET:()=>kb,busZ:()=>Eh,depthZ:()=>io,flytt:()=>ga,liv:()=>ma,mPerTick:()=>Ip,onEvent:()=>Pp,reset:()=>so,restore:()=>Lp,setSolid:()=>Np,special:()=>wh,tick:()=>Bp,zDepth:()=>xx});var Ob=5,Bb=20,kb=.35,da=18,zb=2100;var _s=.8181818181818181,Cp=Math.log(1+.034*.55*.35),Ip=20*Cp,io=i=>20*Math.log(Math.max(.06,i+_s)/(1+_s)),xx=i=>(1+_s)*Math.exp(i/20)-_s,Gb=(i,e,t)=>(i+_s)*Math.pow(1+.034*(t||1)*.55,e)-_s,Pl=.86,gr=1.1,Hb=.4,px=650,Dl=1.16,Vb=.2,Wb=.93,Xb=1.04,_x={walker:[.58,.32,1,2],runner:[1.12,.38,1,3],brute:[.46,.18,2,5],crawler:[.52,.28,1,2],inspector:[.66,.2,1,4],guard:[.55,.14,1,5],bride:[.62,.06,1,3],groom:[.62,.06,1,3],courier:[1.75,.3,1,5],gasser:[.54,.18,1,4],tyre:[1.55,.15,1,1]},Mr=[{name:"CENTRUM",theme:"city",song:"s1",len:58,lanes:[0,1,2,3,4],iv:[168,138],next:[18,26],mix:{runner:.1,crawler:.1,brute:.05,inspector:.06}},{name:"TUNNEL",theme:"tunnel",song:"s2",len:68,lanes:[0,1,2,3,4],iv:[148,116],next:[14,20],mix:{runner:.12,crawler:.18,brute:.07,inspector:.08,gasser:.12}},{name:"THE BRIDGE",theme:"bridge",song:"s3",len:78,lanes:[0,1,2,3,4],side:.24,iv:[138,106],next:[13,18],mix:{runner:.14,brute:.08,inspector:.1,guard:.14,courier:.1}},{name:"SUBURBIA",theme:"suburb",song:"s4",len:76,lanes:[0,1,2,3,4],iv:[142,112],next:[15,21],side:.42,mix:{runner:.14,crawler:.08,brute:.08,couple:.16,gasser:.08,courier:.08}},{name:"THE DEPOT",theme:"depot",song:"s5",len:46,lanes:[0,1,2,3,4],iv:[146,122],next:[16,22],boss:!0,mix:{runner:.16,brute:.1,inspector:.08,guard:.12,gasser:.1,courier:.07}}],yx={CENTRUM:{hagle:35,flare:15,rifle:10,kaffe:20,spray:10,kniv:10},TUNNEL:{hagle:25,flare:17,rifle:15,kaffe:18,spray:15,kniv:10},"THE BRIDGE":{hagle:25,flare:20,rifle:12,kaffe:8,spray:20,kniv:15},SUBURBIA:{hagle:25,flare:18,rifle:12,kaffe:15,spray:12,kniv:10,stopp:8},"THE DEPOT":{hagle:25,flare:25,rifle:10,spray:15,kniv:15,stopp:10},"NIGHT BUS":{hagle:28,flare:18,rifle:10,kaffe:14,spray:14,kniv:10,stopp:6}},vx={name:"NIGHT BUS",night:!0,song:"s6",len:56,lanes:[0,1,2,3,4],iv:[150,52],next:[15,20],side:0,mix:{runner:.15,crawler:.09,brute:.09,inspector:.08,guard:.08,couple:.08,courier:.08,gasser:.09}},Mx=["city","tunnel","bridge","suburb","depot"],Ot=["oldman","raincoat","nurse"],pa=[{name:"EASY",sp:1.2,gap:.95},{name:"NORMAL",sp:1.5,gap:.87},{name:"HARD",sp:1.9,gap:.78}],_=null,Lp=i=>{_=i},Fe=()=>{},Sx=0,Pp=i=>{Fe=i},bx=()=>!1,Np=i=>{bx=i},_r=(i,e,t)=>{for(let n=e;;n+=.4){if(bx(i,Math.min(n,t)))return!0;if(n>=t)return!1}},Ah=(i,e,t,n)=>_.lanes.filter(s=>s!==i&&!_r(s,e,t)&&!(n&&n(s))).sort((s,r)=>Math.abs(s-i)-Math.abs(r-i)||Math.abs(s-2)-Math.abs(r-2))[0];function qb(){if(!(_.over||_.done)){if(_r(_.kol,-1.1,.55)){let i=Ah(_.kol,-1.1,.55);i!==void 0&&(_.kol=i,Fe("bump"),Fp())}for(let i of _.z){let e=io(i.d);if(i.d\u00F8d||e>1.2||!_r(i.kol,e-.3,e+2.2))continue;let t=Ah(i.kol,e-.3,e+2.2);t!==void 0&&Math.abs(t-i.kol)<=2&&(i.kol=t)}for(let i of _.drop){let e=io(i.d);if(e<-4&&_r(i.kol,e-.7,e+.7)){let t=Ah(i.kol,e-.7,e+.7);t!==void 0&&(i.kol=t)}}}}var Qt=Math.random,yr=i=>i[Math.floor(Qt()*i.length)];function so(i,e,t=0,n=0){let s=pa[n],r=i==="night"?vx:Mr[i],o={...r,len:r.len*s.sp**.8,iv:r.iv.map(a=>a/s.sp)};return _={lv:i,L:o,diff:n,sp:s.sp,gap:s.gap,perfRow:0,quick:[],theme:o.theme||Mx[0],leg:0,kol:2,paused:!1,z:[],drop:[],elapsed:0,combo:0,bestCombo:0,kills:0,perfects:0,movedAt:-9999,moveSerial:0,usedMove:-1,hitStop:0,killTimes:[],goreUntil:0,score:0,total:t,tick:0,meter:0,nesteZ:4,nesteDrop:44,hugg:0,rifleAmmo:0,rifleCd:0,shells:0,shotCd:0,flares:0,flareCd:0,shot:null,berserk:0,intro:4,pressure:0,interval:o.iv[0],over:!1,done:!1,acc:0,road:0,walk:1,phase:"walk",holdT:0,folk:e||{oldman:"ok",raincoat:"ok",nurse:"ok"},charge:0,bus:null,slow:0,pass:!1,tossT:24e3,boss:null,nextLightning:2e4+Qt()*2e4},_.lanes=o.lanes,_}var ma=()=>Ot.filter(i=>_.folk[i]!=="lost").length,Tx=(i,e,t)=>{let n={id:++Sx,type:i,kol:t,d:(1+_s)*Math.exp(-e*Cp)-_s};_.drop.push(n),Fe("drop",n)};function mx(){let i=_.L.mix,e=Math.min(1,_.elapsed/6e4)*.25,t=Qt();for(let n in i){let s=i[n]*(1+e);if(t<s)return n;t-=s}return"walker"}function Nl(i,e,t,n){let s=io(t);i!=="tyre"&&_r(e,s-.5,s+2.6)&&(e=Ah(e,s-.5,s+2.6)??e);let[r,o,a]=_x[i],l={id:++Sx,type:i,kol:e,d:t,hp:a,maks:a,fart:(r+Qt()*o)*(_.L.night?1+Math.min(.7,_.leg*.06):1),sl\u00E5tt:0,d\u00F8d:!1,...n};return i==="guard"&&(l.shield=!0),i==="inspector"&&(l.swap=.4+Qt()*.18),_.z.push(l),Fe("spawn",l),l}function Yb(){let i=new Set(_.z.filter(c=>c.d<.4).map(c=>c.kol)),e=_.lanes.filter(c=>!i.has(c));if(e.length<2)return;let t=yr(e);Qt()<.38+_.pressure*.25&&e.includes(_.kol)&&(t=_.kol);let n=e.filter(c=>c!==t),s=n.filter(c=>Math.abs(c-t)>1),r=n.filter(c=>Math.abs(c-t)===1),o=mx();if(o==="couple"){if(r.length){let c=-.08-Qt()*.06,u=Nl("groom",t,c),f=Nl("bride",yr(r),c);f.fart=u.fart,u.mate=f.id,f.mate=u.id;return}o="walker"}s.length&&Qt()<.65&&(n=s);let a=mx();(a==="couple"||a===o&&o!=="walker")&&(a="walker");let l=(c,u,f)=>{let h=_.L.side||{suburb:.42,bridge:.24}[_.theme]||0;Qt()<h&&c!=="courier"?Nl(c,u,.1+Qt()*.16,{side:u<2?-1:u>2?1:Qt()<.5?-1:1,d0:0}):Nl(c,u,f)};l(o,t,-.04-Qt()*.06),_.phase!=="boss"&&l(a,yr(n),-.15-Qt()*.1)}function Dp(i){let e=_.charge;_.charge=Math.min(18,_.charge+i),e<18&&_.charge>=18&&Fe("charged")}function xs(i,e){if(i.d\u00F8d)return;i.d\u00F8d=!0,_.killTimes=_.killTimes.filter(s=>_.elapsed-s<=5e3);let t=_.boss&&_.boss.hp<=0;t||_.killTimes.push(_.elapsed);let n=!t&&_.killTimes.length>=4;if(n&&(_.goreUntil<=_.elapsed&&Fe("gorefeast"),_.goreUntil=_.elapsed+3e3),_.score+=e==="shotgun"?5:e==="rifle"?3:_x[i.type][3],e!=="bus"&&i.type!=="tyre"&&Dp(e==="perfect"?2:1),i.type==="tyre"&&_.boss&&(e==="bat"||e==="perfect")&&(_.back={t:420,n:e==="perfect"?3:2}),Fe("kill",i,e,n),i.type!=="tyre"){if(_.kills++,_.combo++,_.bestCombo=Math.max(_.bestCombo,_.combo),_.combo>=100&&_.combo%50===0){_.berserk=_.combo===100?8e3:1e4;for(let s of _.z)!s.d\u00F8d&&s!==i&&s.type!=="tyre"&&xr(s,.34,11)}([5,10,20,30,50,75].includes(_.combo)||_.combo>=100&&_.combo%50===0)&&Fe("combo",_.combo),_.quick=_.quick.filter(s=>_.elapsed-s<420),_.quick.push(_.elapsed),e!=="bus"&&_.quick.length===4&&Fe("multi",4),e!=="bus"&&_.quick.length===5&&Fe("multi",5),e==="bus"&&_.bus&&++_.bus.n===6&&Fe("multi",6),e==="perfect"?(_.perfRow++,[3,5,8,12].includes(_.perfRow)&&Fe("perfects",_.perfRow)):e==="bat"&&(_.perfRow=0)}if(i.mate){let s=_.z.find(r=>r.id===i.mate&&!r.d\u00F8d);s&&!s.mad&&(s.mad=!0,s.fart=1.45,Fe("mad",s))}if(i.type==="gasser"&&e!=="knife"){Fe("boom",i);for(let s of _.z)!s.d\u00F8d&&Math.abs(s.kol-i.kol)<=1&&Math.abs(s.d-i.d)<.3&&xs(s,"blast");_.boss&&Math.abs(_.boss.kol-i.kol)<=1&&Math.abs(_.boss.d-i.d)<.3&&vr(4,"blast")}}var xr=(i,e=Vb,t=7)=>{i.d=Math.max(-.06,i.d-e),i.sl\u00E5tt=t,Fe("push",i)},gx={oldman:1,raincoat:2,nurse:3},Ax=i=>Ot.filter(e=>_.folk[e]==="ok").sort((e,t)=>Math.abs(gx[e]-i.kol)-Math.abs(gx[t]-i.kol))[0],Kb=2600,wx=i=>_.knifeT>0&&Ax(i)===_.knifeF;function Ex(i){if(_.over||_.done)return;let e=Ax(i);if(e&&wx(i))return Fe("slip",i);if(_.pass&&e){_.pass=!1,_.knifeT=Kb,_.knifeF=e,_.hitStop=110,Fe("stab",i,e),i.type==="boss"?vr(4,"knife"):xs(i,"knife");return}if(_.combo=0,_.killTimes=[],_.goreUntil=0,!e)return Fe("slip",i);_.folk[e]="lost",_.hitStop=90,ma()||(_.over=!0),Fe("lost",i,e)}var Zb=14,$b=[104,128,146];function Jb(){let i=Object.entries(yx[_.L.name]).filter(([n])=>n!==_.lastLoot&&!(n==="rifle"&&_.rifled===_.leg+1)&&!(n==="kniv"&&_.pass)&&!(n==="stopp"&&_.charge>=18)),e=Qt()*i.reduce((n,[,s])=>n+s,0),t=i[0][0];for(let[n,s]of i)if(t=n,(e-=s)<0)break;return _.lastLoot=t,t==="rifle"&&(_.rifled=_.leg+1),t}function jb(i){let e=i.type;if(e==="rifle")_.rifleAmmo=Zb,_.rifleCd=0;else if(e==="hagle")_.shells=Math.min(4,_.shells+2);else if(e==="flare")_.flares=2;else if(e==="liv"){let t=["nurse","oldman","raincoat"].find(n=>_.folk[n]==="lost");t&&(_.folk[t]="ok",Fe("back",t))}else if(e==="kaffe")_.slow=6500;else if(e==="spray"){for(let t of _.z)t.type==="tyre"?xs(t,"spray"):xr(t,.34,11);_.boss&&_.boss.state==="charge"&&Rx()}else e==="kniv"?_.pass=!0:e==="stopp"&&Dp(18);_.score+=2,Fe("pickup",i)}function wh(){return!_||_.charge<18||_.over||_.paused||_.done?!1:_.bus||_.intro>0?(_.want=!0,!0):(_.want=!1,_.charge=0,_.bus={t:0,boss:!1,n:0},Fe("bus"),!0)}var Ri=480,Up=950,Eh=i=>1.5-34*Math.min(1,Math.max(0,(i-Ri)/Up));function Qb(i){let e=_.bus;if(e){if(e.t+=i,e.t>Ri){let t=xx(Eh(e.t));for(let n of _.z)!n.d\u00F8d&&n.d>=t&&n.d<Dl&&xs(n,"bus");_.boss&&!e.boss&&_.boss.d>=t&&(e.boss=!0,vr(9,"bus"))}e.t>Ri+Up+250&&(_.bus=null)}}function Rx(){_.boss.state="stun",_.boss.t=0}function vr(i,e){let t=_.boss;if(!(!t||t.hp<=0)&&(t.hp-=i,Dp(1),Fe("bosshit",t,e),(e==="bat"||e==="perfect"||e==="bus"||e==="blast")&&Rx(),t.hp<=0)){t.hp=0;for(let n of _.z)xs(n,"bus");_.boss=null,_.score+=100,_.phase="dawn",_.holdT=0,Fe("bossdead",t)}}function eT(i){let e=_.boss;if(!e)return;e.t+=i;let t=e.hp<e.max/2,n=(r,o)=>{e.d+=(r-e.d)*(1-Math.exp(-i/o))},s=r=>{e.state=r,e.t=0,Fe("boss",e,r)};if(e.state==="enter")n(.34,900),e.t>2600&&s("roar");else if(e.state==="roar")e.t>1700&&s("aim");else if(e.state==="aim")n(.32,500),e.pick||(e.pick=!0,e.kol=Qt()<.5?_.kol:yr(_.lanes),Fe("aim",e.kol)),e.t>(t?480:720)&&(e.pick=!1,e.thrown=!1,s("throw"));else if(e.state==="throw")!e.thrown&&e.t>560&&(e.thrown=!0,Nl("tyre",e.kol,e.d+.05)),e.t>(t?780:1e3)&&(e.n++,e.n>=(t?4:3)?(e.n=0,e.kol=Qt()<.35?_.kol:yr(_.lanes),Fe("aim",e.kol,!0),s("windup")):s("aim"));else if(e.state==="windup")e.t>(t?750:1e3)&&s("charge");else if(e.state==="charge")if(e.d+=i*(t?8e-4:66e-5),e.d>=Pl&&e.d<=gr&&e.kol===_.kol&&_.hugg<=0){let r=_.elapsed-_.movedAt<=380&&_.usedMove!==_.moveSerial;r&&(_.usedMove=_.moveSerial,_.perfects++),_.hugg=7,_.hitStop=r?120:80,Fe("swing",e,r),vr(r?6:4,r?"perfect":"bat")}else e.d>=Dl&&(Ex({id:-1,type:"boss",kol:e.kol,d:e.d}),_.boss&&s("retreat"));else e.state==="stun"?(n(.36,380),e.t>1500&&s("aim")):e.state==="retreat"&&(n(.32,420),e.t>1500&&s("aim"))}function tT(){if(_.tick++,_.meter++,_.pressure=_.elapsed/(_.elapsed+(_.L.night?15e4:6e4)),_.interval=_.L.iv[0]-(_.L.iv[0]-_.L.iv[1])*_.pressure*(_.L.night?1:1.4),_.meter%6===0&&_.phase!=="dawn"&&_.score++,!(_.intro>0||_.phase==="dawn")){if(_.tick>=_.nesteDrop&&_.phase==="walk"&&_.L.len-_.road>16){let i=ma()<3&&_.folk.nurse==="ok"&&!_.healed&&Qt()<.5?(_.healed=_.lv!=="night","liv"):Jb(),e=new Set([..._.z.filter(n=>n.d<.1),..._.drop.filter(n=>n.d<.15)].map(n=>n.kol)),t=_.lanes.filter(n=>!e.has(n));t.length&&Tx(i,123,yr(t)),_.nesteDrop=_.tick+$b[_.diff]+Math.floor(Qt()*48)}if(_.tick>=_.nesteZ){Yb();let[i,e]=_.L.next,t=Math.floor(_.pressure*(_.L.night?7:5)),n=_.phase==="boss"?2.1:_.phase==="hold"?.82:1;_.nesteZ=_.tick+Math.max(9,Math.round((i-t+Math.floor(Qt()*(e-i)))*n*_.gap))}}}function nT(i){if(_.phase!=="walk")return _.walk=0,0;let e=_.L.len-_.road;_.walk=_.L.night?1:Math.min(1,.12+e/2.2);let t=Ip*i*_.walk;if(_.road+=t,e<=.02||_.road>=_.L.len)if(_.L.night){_.road=0,_.leg++,_.theme=Mx[_.leg%5];let n=Ot.find(s=>_.folk[s]==="lost");n&&(_.folk[n]="ok"),_.score+=25,_.z=[],_.drop=[],_.nesteZ=_.tick+8,Fe("leg",_.theme,n)}else _.L.boss?(_.phase="boss",_.boss={hp:32,max:32,kol:2,d:-.1,state:"enter",t:0,n:0},Fe("boss",_.boss,"enter")):(_.phase="hold",_.holdT=0,Fe("hold"));return t}function iT(i){if(_.phase!=="hold"&&_.phase!=="dawn")return;let e=_.holdT;_.holdT+=i;let t=_.phase==="dawn"?[4500,5600,6700,8200]:[3800,7600,11400,12900],n=s=>e<t[s]&&_.holdT>=t[s];for(let s=0;s<3;s++)if(n(s)){let r=Ot.find(o=>_.folk[o]==="ok");r&&(_.folk[r]="aboard",Fe("board",r))}n(3)&&(_.done=!0,_.score+=20+15*ma(),Fe("cleared"))}function Fp(){_.drop=_.drop.filter(i=>i.d>=Wb&&i.d<=Xb&&i.kol===_.kol?(jb(i),!1):i.d<Dl&&!(i.life<=0)?!0:(Fe("dropgone",i),!1))}var Ll=(i,e)=>_.z.filter(t=>!t.d\u00F8d&&t.type!=="tyre"&&t.kol===_.kol&&t.d>=i&&t.d<=e).sort((t,n)=>n.d-t.d)[0],Ep=i=>_.boss&&_.boss.kol===_.kol&&_.boss.d>=i&&_.boss.d<=gr&&!["enter","roar","retreat"].includes(_.boss.state)?_.boss:null,Rp=.36,sT=240;function rT(i){let e=i.z?i.z.kol:i.kol,t=i.z?i.z.d:_.boss?_.boss.d:i.d;_.hitStop=70,Fe("flareboom",{kol:e,d:t});for(let n of[..._.z])!n.d\u00F8d&&Math.abs(n.kol-e)<=1&&Math.abs(n.d-t)<Rp&&xs(n,"blast");_.boss&&Math.abs(_.boss.kol-e)<=1&&Math.abs(_.boss.d-t)<Rp&&vr(5,"blast"),_.z=_.z.filter(n=>!n.d\u00F8d)}function Op(){if(_.paused||_.over||_.intro>0||_.hitStop>0||_.done)return;if(_.flares>0&&!_.shot&&_.flareCd<=0){let t=Ll(.3,gr),n=t?_.z.filter(r=>!r.d\u00F8d&&Math.abs(r.kol-t.kol)<=1&&Math.abs(r.d-t.d)<Rp).length:0,s=Ep(.3);if(t&&(n>=2||t.d>.8||t.hp>1)||s){let r=t||s;_.flares--,_.flareCd=900,_.shot={ms:sT,z:t||null,kol:r.kol,d:r.d},Fe("flare",r);return}}if(_.rifleAmmo>0){if(_.rifleCd===0){let t=Ll(0,gr),n=!t&&Ep(0);if(t||n){_.rifleAmmo--,_.rifleCd=160,Fe("rifle",t||n),n?vr(1,"rifle"):t.shield&&t.d>=.72?(t.shield=!1,Fe("unshield",t),xr(t)):t.shield?Fe("clang",t):--t.hp<=0?xs(t,"rifle"):(t.sl\u00E5tt=1,Fe("hurt",t)),_.z=_.z.filter(s=>!s.d\u00F8d);return}}if(Ll(Pl,gr))return}else if(_.shells>0){let t=Ll(Pl,gr);if(_.shotCd>(t?px-220:0)){if(t)return}else{let n=Ll(Hb,gr),s=!n&&Ep(.3);if(n||s){_.shells--,_.shotCd=px,_.hitStop=45,Fe("shotgun",n||s),s?vr(3,"shotgun"):(n.shield&&(n.shield=!1,Fe("unshield",n)),--n.hp<=0?xs(n,"shotgun"):xr(n)),_.z=_.z.filter(r=>!r.d\u00F8d);return}}}if(_.hugg>0)return;let i=_.z.filter(t=>!t.d\u00F8d&&t.sl\u00E5tt<=0&&t.kol===_.kol&&t.d>=Pl&&t.d<=gr).sort((t,n)=>n.d-t.d)[0];if(!i)return;let e=_.elapsed-_.movedAt<=320&&_.usedMove!==_.moveSerial&&i.d<=.99;if(e&&(_.usedMove=_.moveSerial,_.perfects++,_.score+=2),_.hugg=7,_.hitStop=e?60:32,Fe("swing",i,e),i.shield&&!e?(i.shield=!1,Fe("unshield",i),xr(i)):(i.shield&&(i.shield=!1,Fe("unshield",i)),i.hp-=e?2:1,i.hp<=0?xs(i,e?"perfect":"bat"):xr(i)),_.berserk>0){_.hugg=4;for(let t of[..._.z])!t.d\u00F8d&&t.type!=="tyre"&&Math.abs(t.kol-_.kol)===1&&t.d>=Pl-.16&&t.d<=Dl&&(t.shield=!1,t.hp-=2,t.hp<=0?xs(t,"bat"):xr(t))}_.z=_.z.filter(t=>!t.d\u00F8d)}function oT(i,e){if(_.hitStop>0)return;let t=Math.min(i,250);for(;t>0&&!_.over&&_.hitStop===0;){let n=Math.min(t,8.333333333333334),s=n/_.interval,r=s*(_.slow>0?.48:1);t-=n,e(nT(s));for(let o of _.drop)o.d=(o.d+_s)*Math.exp(Cp*s*_.walk)-_s,o.life!==void 0&&(o.life-=n);Fp();for(let o of _.z){if(o.sl\u00E5tt>0){o.sl\u00E5tt=Math.max(0,o.sl\u00E5tt-r);continue}if(o.d=Gb(o.d,r,o.fart),o.swap&&o.d>o.swap){o.swap=0;let a=io(o.d),l=[o.kol-1,o.kol+1].filter(f=>_.lanes.includes(f)&&!_r(f,a-.3,a+2.2)&&!_.z.some(h=>h!==o&&h.kol===f&&Math.abs(h.d-o.d)<.14)),c=l.filter(f=>f!==_.kol),u=yr(c.length?c:l);u!==void 0&&(o.kol=u,Fe("swap",o))}}Op(),_.z=_.z.filter(o=>o.d\u00F8d?!1:o.d>=Dl?o.type!=="tyre"&&wx(o)?(xr(o,.3,11),!0):(Ex(o),!1):!0)}}function ga(i){if(!_||_.over||_.paused||_.done)return;let e=_.lanes.indexOf(_.kol),t=_.lanes[Math.max(0,Math.min(_.lanes.length-1,e+i))];if(t!==_.kol&&_r(t,-.5,.5))return Fe("bump");t!==_.kol&&(_.kol=t,_.movedAt=_.elapsed,_.moveSerial++,Fe("move",i),Fp(),Op())}function Bp(i,e){if(_.over||_.paused||_.done)return;_.elapsed+=i;let t=Math.min(i,_.hitStop);_.hitStop=Math.max(0,_.hitStop-i);let n=i-t;for(_.acc+=Math.min(1e3,n);_.acc>=_.interval&&!_.over&&_.hitStop===0;)_.acc-=_.interval,tT();if(oT(n,e),qb(),_.over)return;if(_.want&&!_.bus&&_.intro===0&&wh(),Qb(i),_.back&&(_.back.t-=n)<=0){let r=_.back.n;if(_.back=null,vr(r,"tyre"),_.over)return}if(_.hitStop===0&&eT(Math.min(n,100)*(_.slow>0?.6:1)*_.sp**.6),_.over)return;iT(n),_.z=_.z.filter(r=>!r.d\u00F8d);let s=Math.min(i,100);if(_.rifleCd=Math.max(0,_.rifleCd-s),_.shotCd=Math.max(0,_.shotCd-s),_.flareCd=Math.max(0,_.flareCd-s),_.knifeT>0&&(_.knifeT-=s),_.berserk>0&&(_.berserk-=s)<=0&&(_.berserk=0,Fe("calm")),_.shot&&!_.hitStop&&(_.shot.ms-=s)<=0){let r=_.shot;if(_.shot=null,rT(r),_.over)return}if(_.hugg=Math.max(0,_.hugg-s/23),_.slow>0&&(_.slow=Math.max(0,_.slow-s),_.slow||Fe("slowend")),_.intro>0&&_.elapsed>=2100&&(_.intro=0,Fe("go")),_.folk.raincoat==="ok"&&_.intro===0&&_.phase!=="dawn"&&(_.tossT-=s)<=0&&(_.tossT=_.phase==="boss"?24e3:52e3,!_.rifleAmmo&&!_.shells&&!_.flares&&!_.drop.some(r=>r.type==="hagle"&&r.d>.3))){let r=_.phase==="walk",o=r?-6:0,a=_.lanes.filter(l=>l!==_.kol&&Math.abs(l-_.kol)<=2&&!_r(l,o-.7,o+.7));a.length&&(Tx("hagle",r?6/Ip:0,yr(a)),Fe("toss",_.drop[_.drop.length-1]))}_.elapsed>_.nextLightning&&(_.nextLightning=_.elapsed+26e3+Qt()*24e3,Fe("lightning")),Op()}var Yp={};vf(Yp,{ambience:()=>qp,cutFilm:()=>Ol,film:()=>Uh,load:()=>Xp,play:()=>se,prepare:()=>Nh,readyReel:()=>Dh,scene:()=>Wn,setHeat:()=>Fh,unlock:()=>ys});var Lx="?v=8";var Cx={s1:99.3103448275862,s2:68.57142857142857,s3:55.65217391304348,s4:55.38461538461539,s5:63.1578947368421,s6:65.08474576271186,music_menu:58.18181818181818,rain:7.5,wind:7.5},Je,Fl,_a,xa,Rh=null,Ch=null,zp=null,Ih=-1,Ul=null,Px={},Ci={},Un={},Hp=()=>window.BASound?BASound.mode():"all",Zi=(i,e,t)=>i.gain.setTargetAtTime(e,Je.currentTime,t),aT=i=>Cx[i]||Cx[i.slice(0,2)],Sr=i=>Ci[i]&&Ci[i]!=="loading",Ph=i=>Px[i]||=fetch("assets/"+i+".mp3"+(i==="sfx"?Lx:"")).then(e=>{if(!e.ok)throw new Error(i);return e.arrayBuffer()}),Vp=null;function Xp(){try{Vp=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,44100,44100),["sfx","music_intro","intro_amb","music_menu"].forEach(oo)}catch{Vp=null}["sfx","music_menu","music_intro","intro_amb","s1_base","s1_heat","rain"].forEach(Ph),fetch("assets/sfx.json"+Lx).then(i=>i.json()).then(i=>{Rh=i})}function Nh(i){[i+"_base",i+"_heat"].forEach(e=>{Ph(e),Je&&oo(e)})}function oo(i){Ci[i]||(Ci[i]="loading",Ph(i).then(e=>new Promise((t,n)=>(Je||Vp).decodeAudioData(e.slice(0),t,n))).then(e=>{Ci[i]=e,Ch&&Je&&Wn(Ch.s,Ch.song,!0)}).catch(()=>{delete Ci[i],delete Px[i]}))}function ys(){if(!Je){Je=new(window.AudioContext||window.webkitAudioContext);let i=Je.createDynamicsCompressor();i.threshold.value=-9,i.ratio.value=5,i.release.value=.18,i.connect(Je.destination),Fl=Je.createGain(),Fl.connect(i),_a=Je.createGain(),_a.connect(Fl),xa=Je.createGain(),xa.gain.value=.85,xa.connect(Fl),Ix(),window.BASound&&BASound.onChange(Ix),["sfx","music_intro","intro_amb","music_menu","rain","s1_base","s1_heat","music_over","music_stop","wind"].forEach(oo)}Je.state!=="running"&&!document.hidden&&Je.resume()}function Ix(){Je&&(Zi(Fl,Hp()==="off"?0:1,.04),Zi(_a,Hp()==="all"?.8:0,.06))}document.addEventListener("visibilitychange",()=>{Je&&(document.hidden?Je.suspend():Je.resume())});function Lh(i,e,t,n){let s=Je.createBufferSource(),r=Je.createGain();return s.buffer=Ci[i],s.loop=!0,s.loopStart=.15,s.loopEnd=.15+aT(i),r.gain.value=0,s.connect(r).connect(n||_a),s.start(t||Je.currentTime,.15),Zi(r,e,.25),Un[i]={s,g:r}}function Nx(i,e){let t=Un[i];t&&(Zi(t.g,0,e),t.s.stop(Je.currentTime+e*6),delete Un[i])}var Gp=i=>{for(let e of Object.keys(Un))/^s\d/.test(e)&&e.slice(0,2)!==i&&Nx(e,.25)};function Wn(i,e,t){if(Ch={s:i,song:e},!Je)return;let n=i+(e||"");if(n===zp&&!t)return;let s=n!==zp;if(zp=n,s&&Ul&&i!=="quiet"&&(Ul(),Ul=null),i==="menu"?(Gp(),Sr("music_menu")&&!Un.music_menu&&Lh("music_menu",.9)):Nx("music_menu",.3),i==="game"){Gp(e);let o=e+"_base",a=e+"_heat";for(let l of Object.keys(Ci))/^s\d_/.test(l)&&l.slice(0,2)!==e&&!Un[l]&&delete Ci[l];if(oo(o),oo(a),Sr(o)&&Sr(a)&&!Un[o]){let l=Je.currentTime+.06;Lh(o,.85,l),Lh(a,0,l),Ih=-1}Un[o]&&Zi(Un[o].g,.85,.15)}if(i==="pause")for(let o in Un)/^s\d/.test(o)&&Zi(Un[o].g,o.endsWith("base")?.25:0,.15);(i==="quiet"||i==="over"||i==="stop"||i==="dawn")&&Gp();let r={over:"music_over",stop:"music_stop",dawn:"music_dawn"}[i];r&&(Sr(r)?Ul||(Ul=lT(r,.9)):oo(r))}function lT(i,e){let t=Je.createBufferSource(),n=Je.createGain();return t.buffer=Ci[i],n.gain.value=e,t.connect(n).connect(_a),t.start(),()=>{try{Zi(n,0,.2),t.stop(Je.currentTime+1.4)}catch{}}}var ro=null,Wp={in:["music_intro","intro_amb"],out:["music_outro","outro_amb"]},Dh=i=>{Wp[i].forEach(Ph),Je&&Wp[i].forEach(e=>oo(e))};function Uh(i,e="in"){let[t,n]=Wp[e];if(!Je||Je.state!=="running"||!Sr(t)||!Sr(n)||ro&&Math.abs(Je.currentTime-ro.t0-i)<.3)return;ro&&Ol(.05);let s=[t,n].map((r,o)=>{let a=Je.createBufferSource(),l=Je.createGain();return a.buffer=Ci[r],l.gain.value=0,a.connect(l).connect(o?xa:_a),a.start(0,Math.min(i,a.buffer.duration-.05)),Zi(l,o?.62:.72,.04),{s:a,g:l}});ro={t0:Je.currentTime-i,src:s}}function Ol(i=.5){if(ro){for(let{s:e,g:t}of ro.src){Zi(t,0,i/3);try{e.stop(Je.currentTime+i*2)}catch{}}ro=null}}function qp(i,e){if(Je)for(let[t,n]of[["rain",i],["wind",e]])n>0&&!Un[t]&&Sr(t)?Lh(t,n,0,xa):Un[t]&&Zi(Un[t].g,n,.5)}function Fh(i){let e=Object.keys(Un).find(t=>t.endsWith("_heat"));!Je||!e||Math.abs(i-Ih)<.02||(Zi(Un[e].g,i*.85,i>Ih?.5:1.1),Ih=i)}function se(i,e={}){if(!Je||!Sr("sfx")||!Rh||!Rh[i]||Hp()==="off")return;let[t,n]=Rh[i],s=Je.createBufferSource(),r=Je.createGain();s.buffer=Ci.sfx,s.playbackRate.value=e.rate||.94+Math.random()*.12,r.gain.value=e.vol??1;let o=r;if(e.pan&&Je.createStereoPanner){let a=Je.createStereoPanner();a.pan.value=Math.max(-1,Math.min(1,e.pan)),r.connect(a),o=a}s.connect(r),o.connect(xa),s.start(Je.currentTime+(e.delay||0),t,n+.05)}var cT={A:"7C1211127C",B:"7F49494936",C:"3E41414122",D:"7F4141413E",E:"7F49494941",F:"7F09090901",G:"3E41415173",H:"7F0808087F",I:"00417F4100",J:"2040413F01",K:"7F08142241",L:"7F40404040",M:"7F021C027F",N:"7F0408107F",O:"3E4141413E",P:"7F09090906",Q:"3E4151215E",R:"7F09192946",S:"2649494932",T:"03017F0103",U:"3F4040403F",V:"1F2040201F",W:"3F4038403F",X:"6314081463",Y:"0304780403",Z:"6159494D43",0:"3E5149453E",1:"00427F4000",2:"7249494946",3:"2141494D33",4:"1814127F10",5:"2745454539",6:"3C4A494931",7:"4121110907",8:"3649494936",9:"464949291E","!":"00005F0000",".":"0060600000",":":"0000140000","-":"0808080808","+":"08083E0808","/":"2010080402","'":"0008070300","?":"0201590906","&":"3649562050","%":"2313086462","\xB7":"0000080000",">":"0041221408",",":"0080703000"},ao=i=>i.length*6-1;function ti(i,e,t,n,s){e=String(e).toUpperCase();for(let r of e){let o=cT[r];if(o)for(let a=0;a<5;a++){let l=parseInt(o.substr(a*2,2),16);for(let c=0;c<8;c++)l>>c&1&&i(t+a,n+c,s)}t+=6}}function Bl(i,e,t,n,s="rgba(255,190,90,.07)"){let r=Math.min(3,window.devicePixelRatio||1),o=i.clientWidth;if(!o)return;let a=Math.max(1,Math.floor(o*r/e));(i.width!==a*e||i.height!==a*t)&&(i.width=a*e,i.height=a*t);let l=i.getContext("2d");l.clearRect(0,0,i.width,i.height);let c=Math.max(1,a*.8),u=(a-c)/2;l.fillStyle=s;for(let f=0;f<t;f++)for(let h=0;h<e;h++)l.fillRect(h*a+u,f*a+u,c,c);n((f,h,d)=>{f>=0&&f<e&&h>=0&&h<t&&(l.fillStyle=d||"#ffb52e",l.fillRect(f*a+u,h*a+u,c,c))})}var im={};vf(im,{alive:()=>Bh,bump:()=>tm,burst:()=>Gh,clock:()=>hT,setup:()=>Qp,start:()=>zh,tick:()=>nm,warm:()=>kh});var ct=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i),Oh=(i,e,t)=>Math.min(t,Math.max(e,i)),Ux='Impact,"Haettenschweiler","Anton","Arial Black","Roboto Condensed",sans-serif',Jp={meat:{grad:["#ff5340","#d8141f","#8c0811","#5a040a"],edge:"#170103",dark:"60,0,6",lite:"255,150,120",wet:"255,232,220",drip:"#a90c15",drops:["#b80f19","#7a0910"]},gold:{grad:["#fff6c8","#ffc62a","#f2660c","#8e1c04"],edge:"#1c0500",dark:"120,30,0",lite:"255,246,190",wet:"255,255,240",drip:"#ff7a12",drops:["#ffb42a","#ff5a10"]}},vs=1.15,lo=2.05,kl=Jp.meat,zl={},tn,mt,$i=null,Kp=0,en=9,ya=0,br=[],jp=[],Zp=0,$p=()=>{};function Qp(i,e){tn=i,$p=e}var Bh=()=>en<lo,hT=()=>en;function fT(i,e,t){let n=document.createElement("canvas").getContext("2d");n.font=`900 ${e}px ${Ux}`;let s=Math.ceil(n.measureText(i).width),r=Math.ceil(e*.2),o=s+r*2,a=Math.ceil(e*1.05)+r*2,l=()=>{let b=document.createElement("canvas");return b.width=o,b.height=a,b},c=l(),u=c.getContext("2d",{willReadFrequently:!0});u.font=n.font,u.textBaseline="alphabetic",u.fillStyle="#fff",u.fillText(i,r,r+e*.9);let f=u.getImageData(0,0,o,a).data,h=(b,x)=>b>=0&&x>=0&&b<o&&x<a&&f[(x*o+b)*4+3]>120,d=[],p=[];for(let b=1;b<a-1;b+=2)for(let x=1;x<o-1;x+=2)h(x,b)&&(!h(x-2,b)||!h(x+2,b)||!h(x,b-2)||!h(x,b+2))&&(d.push([x,b]),!h(x,b+3)&&b>r+e*.5&&p.push([x,b]));for(let b=0;b<54;b++){let[x,T]=d[Math.random()*d.length|0];u.globalCompositeOperation=Math.random()<.5?"source-over":"destination-out",u.beginPath(),u.ellipse(x,T,ct(e*.008,e*.026),ct(e*.008,e*.022),ct(3),0,7),u.fill()}u.globalCompositeOperation="source-atop";let y=u.createLinearGradient(0,r,0,r+e);y.addColorStop(0,t.grad[0]),y.addColorStop(.3,t.grad[1]),y.addColorStop(.75,t.grad[2]),y.addColorStop(1,t.grad[3]),u.fillStyle=y,u.fillRect(0,0,o,a);for(let b=0;b<46;b++){u.strokeStyle=b%3?`rgba(${t.dark},${ct(.18,.5)})`:`rgba(${t.lite},${ct(.12,.4)})`,u.lineWidth=ct(e*.006,e*.022);let x=ct(o),T=ct(a),P=ct(e*.12,e*.4);u.beginPath(),u.moveTo(x,T),u.quadraticCurveTo(x+ct(-P,P)*.4,T+P*.5,x+ct(-P,P)*.5,T+P),u.stroke()}for(let b=0;b<16;b++)u.fillStyle=`rgba(${t.wet},${ct(.35,.9)})`,u.beginPath(),u.ellipse(ct(o),r+ct(e*.75),ct(e*.01,e*.04),ct(e*.006,e*.016),ct(-.6,.1),0,7),u.fill();let m=l(),g=m.getContext("2d"),v=l(),E=v.getContext("2d");E.drawImage(c,0,0),E.globalCompositeOperation="source-in",E.fillStyle=t.edge,E.fillRect(0,0,o,a);let A=e*.034;for(let b=0;b<14;b++)g.drawImage(v,Math.cos(b*.449)*A,Math.sin(b*.449)*A+A*.35);g.drawImage(c,0,0);let C=[];for(let b=0;b<4&&p.length;b++){let[x,T]=p[Math.random()*p.length|0];C.push({x:x-o/2,y:T-a/2-e*.02,w:ct(e*.022,e*.05),l:ct(e*.25,e*.95),s:ct(.05,.4)})}return{c:m,w:s,W:o,H:a,drips:C}}function Fx(i,e){let t=tn.clientWidth,n=Math.min(2,window.devicePixelRatio||1);(Kp!==t||tn.height!==Math.round(tn.clientHeight*n))&&(zl={},tn.width=Math.round(t*n),tn.height=Math.round(tn.clientHeight*n),Kp=t,mt=tn.getContext("2d"));let s=i+e;if(zl[s])return zl[s];let r=Math.min(tn.width*.94,620*n),o=document.createElement("canvas").getContext("2d"),a=[];o.font=`900 100px ${Ux}`;let l=i.split("|"),c=tn.height*(l.length>1?.3:.4);return l.forEach((u,f)=>{let h=Math.min(tn.height*(f?.24:.42),r/([...u].reduce((m,g)=>m+o.measureText(g).width,0)*1.02)*100),d=[...u].map(m=>m===" "?{gap:h*.26}:fT(m,h,Jp[e])),p=d.reduce((m,g)=>m+(g.gap||g.w*1.02),0),y=(tn.width-p)/2;f&&(c+=a[0].h*.52+h*.62);for(let m of d){if(m.gap){y+=m.gap;continue}m.x=y+m.w*.51,m.y=c,m.h=h,y+=m.w*1.02,a.push(m)}}),zl[s]=a}function kh(i="GOREFEAST",e="meat"){en<lo||!tn.clientWidth||(!zl[i+e]||Kp!==tn.clientWidth)&&Fx(i,e)}function em(i,e,t,n){let s=$i[0].h;for(let r=0;r<t;r++){let o=ct(6.3),a=ct(.4,1)*n*s;br.push({x:i,y:e,vx:Math.cos(o)*a,vy:Math.sin(o)*a-s*1.2,r:ct(s*.012,s*.05),l:ct(.5,1.1)})}br.length>260&&br.splice(0,br.length-260)}function zh(i="GOREFEAST",e="meat",t=1.15){if(tn.clientWidth){en=lo,$i=Fx(i,e),kl=Jp[e],vs=Math.max(t,$i.length*.055+.75),lo=vs+.9,en=0,Zp=0,ya=0,br=[],jp=[];for(let n of $i)n.a=ct(-.1,.1),n.dy=ct(-.07,.07)*n.h,n.from=ct(-.9,.9),n.beat=ct(6.3);tn.style.visibility="visible"}}function tm(){if(en>vs)return;ya=1;let i=$i[Math.random()*$i.length|0];em(i.x,i.y,18,7)}function Gh(){en<vs&&(en=vs)}function dT(){for(let i of $i){let n=i.W/3,s=i.H/4;for(let r=0;r<3;r++)for(let o=0;o<4;o++){let a=(r-1)*n,l=(o-1.5)*s,c=ct(3,9)*i.h;jp.push({c:i.c,sx:r*n,sy:o*s,w:n,h:s,x:i.x+a,y:i.y+i.dy+l,vx:a*ct(3,9)+ct(-1,1)*c*.5,vy:l*ct(2,7)-ct(.2,1)*c*.7,a:i.a,va:ct(-14,14)})}em(i.x,i.y,12,10)}}function nm(i){if(en>=lo||!$i)return;let e=en;en+=i;let t=$i[0].h;if(mt.clearRect(0,0,tn.width,tn.height),en>=lo){tn.style.visibility="hidden";return}ya=Math.max(0,ya-i*5),$i.forEach((s,r)=>{Zp<=r&&en>=r*.055+.1&&(Zp=r+1,em(s.x,s.y,16,8),$p(r))}),e<vs&&en>=vs&&(dT(),$p(-1));let n=Oh((en-vs)/(lo-vs),0,1);en<vs&&$i.forEach((s,r)=>{let o=(en-r*.055)/.1;if(o<=0)return;let a=1-Oh(o,0,1),l=Math.max(0,en-r*.055-.1),c=Math.exp(-l*13)*Math.cos(l*46)*.32,u=Math.max(0,Math.sin(en*15+r*.35))**6*.1,f=1+a*a*3.4+u+ya*.14,h=(Math.exp(-l*9)+ya)*t*.05;if(mt.save(),mt.globalAlpha=Oh(o*1.5,0,1),mt.translate(s.x+s.from*t*2*a+ct(-1,1)*h,s.y+s.dy+ct(-1,1)*h-a*t*.8),mt.rotate(s.a+s.from*a*1.2+Math.sin(en*9+s.beat)*.018),mt.scale(f*(1+c),f*(1-c)),l>0)for(let d of s.drips){let p=d.l*Oh((l-d.s)*1.25,0,1)**1.4;p<=0||(mt.fillStyle=kl.edge,Dx(d.x,d.y,d.w*1.5,p+d.w*.5),mt.fillStyle=kl.drip,Dx(d.x,d.y,d.w,p),mt.fillStyle="rgba(255,170,150,.7)",mt.fillRect(d.x-d.w*.35,d.y+p*.35,d.w*.22,p*.45))}mt.drawImage(s.c,-s.W/2,-s.H/2),mt.restore()});for(let s of jp)s.vy+=26*t*i,s.x+=s.vx*i,s.y+=s.vy*i,s.a+=s.va*i,mt.save(),mt.globalAlpha=1-n*n,mt.translate(s.x,s.y),mt.rotate(s.a),mt.drawImage(s.c,s.sx,s.sy,s.w,s.h,-s.w/2,-s.h/2,s.w,s.h),mt.restore();for(let s=br.length-1;s>=0;s--){let r=br[s];if(r.l-=i,r.vy+=24*t*i,r.x+=r.vx*i,r.y+=r.vy*i,r.l<=0||r.y>tn.height+20){br.splice(s,1);continue}let o=Math.hypot(r.vx,r.vy),a=Math.min(3.2,1+o/(t*9));mt.save(),mt.translate(r.x,r.y),mt.rotate(Math.atan2(r.vy,r.vx)),mt.fillStyle=s%3?kl.drops[0]:kl.drops[1],mt.beginPath(),mt.ellipse(0,0,r.r*a,r.r/Math.sqrt(a),0,0,7),mt.fill(),mt.restore()}}function Dx(i,e,t,n){mt.beginPath(),mt.moveTo(i-t,e-t),mt.quadraticCurveTo(i-t*.45,e+n*.5,i-t*.6,e+n),mt.arc(i,e+n,t*.72,Math.PI,0,!0),mt.quadraticCurveTo(i+t*.45,e+n*.5,i+t,e-t),mt.fill()}var w=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i),ci=30,pT=new D(0,1,0),Ox=new ze,Bx=new jt,mT=new D,gT=new D;function Ms(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new ar(s);return n&&(r.colorSpace=bt),r}var Ii=Ms(128,128,(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"#fff"),t.addColorStop(.35,"rgba(255,255,255,.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}),Vh=Ms(64,256,(i,e,t)=>{let n=i.createImageData(e,t);for(let s=0;s<t;s++)for(let r=0;r<e;r++){let o=Math.abs(r/e-.5)*2,a=s/t,l=Math.pow(1-o,1.7)*Math.sin(Math.PI*Math.pow(a,.6))*(.65+.35*Math.sin(s*.55+Math.sin(s*.13)*3));n.data.set([255,255,255,Math.min(1,Math.max(0,l))*255],(s*e+r)*4)}i.putImageData(n,0,0)}),Ma=(i,e,t=1)=>new qt({map:i,color:e,transparent:!0,opacity:t,blending:cs,depthWrite:!1}),Ss=(i,e,t=1)=>new Xi({map:i,color:e,transparent:!0,opacity:t,blending:cs,depthWrite:!1}),Ys=new Pn(1,1);Ys.rotateX(-Math.PI/2);var kx=(i,e)=>new Nn({transparent:!0,depthWrite:!1,side:Pt,blending:cs,uniforms:{c:{value:new be(i)},k:{value:e}},vertexShader:"varying float h; varying vec3 n; varying vec3 e; void main(){ h = uv.y; vec4 p = modelViewMatrix*vec4(position,1.); n = normalMatrix*normal; e = -p.xyz; gl_Position = projectionMatrix*p; }",fragmentShader:"uniform vec3 c; uniform float k; varying float h; varying vec3 n; varying vec3 e; void main(){ float f = pow(abs(dot(normalize(n),normalize(e))),2.2); float d = smoothstep(55.,14.,length(e)); gl_FragColor = vec4(c,k*f*h*h*d); }"}),Gl=(i,e,t,n,s,r,o)=>{for(let a=0;a<t;a++){let l=w(e),c=w(n,s),u=w(50,170),f=i.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,w()<.5?r:o),f.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=f,i.setTransform(1,0,0,.38,0,c*.62),i.fillRect(0,-200,e,1600)}i.setTransform(1,0,0,1,0,0)},va=(i,e,t,n)=>{let s=i.createLinearGradient(0,0,0,t);n.forEach(([r,o])=>s.addColorStop(r,o)),i.fillStyle=s,i.fillRect(0,0,e,t)},zx=(i,e,t,n,s,r=1)=>{let o=i.createRadialGradient(n,s,0,n,s,240);o.addColorStop(0,`rgba(214,226,240,${.95*r})`),o.addColorStop(.12,`rgba(200,216,236,${.85*r})`),o.addColorStop(.135,`rgba(150,176,210,${.28*r})`),o.addColorStop(1,"rgba(90,120,160,0)"),i.fillStyle=o,i.fillRect(0,0,e,t)},Hl=(i,e,t,n,s,r,o)=>{i.fillStyle=r,i.fillRect(t,s,n,e-s);for(let a=s+14;a<e;a+=17)for(let l=t+7;l<t+n-9;l+=13)Math.random()<o&&(i.fillStyle=Math.random()<.8?`rgba(255,${180+w(40)|0},110,${w(.25,.8)})`:"rgba(150,200,255,.5)",i.fillRect(l,a,6,8))},xT={city:(i,e,t)=>{va(i,e,t,[[0,"#070a14"],[.55,"#141c2b"],[.86,"#2b3546"],[1,"#3a3b45"]]),zx(i,e,t,715,250),Gl(i,e,150,60,620,"rgba(12,16,27,.22)","rgba(66,82,108,.09)");for(let n=0;n<20;n++)Hl(i,t,n*54-20,w(40,72),w(600,760),"#141b28",.07);for(let n=0;n<16;n++)Hl(i,t,n*68-20,w(48,80),w(690,820),"#0f1520",.11);Hl(i,t,405,214,452,"#111724",.3),i.fillStyle="#0d121d",i.fillRect(440,424,144,30),i.fillRect(508,330,6,96),i.fillStyle="#ff4a3a",i.beginPath(),i.arc(511,330,5,0,7),i.fill()},tunnel:(i,e,t)=>{va(i,e,t,[[0,"#050505"],[1,"#0a0807"]])},bridge:(i,e,t)=>{va(i,e,t,[[0,"#060b16"],[.5,"#13233a"],[.74,"#2c4a66"],[.8,"#54707f"],[.805,"#0d1a26"],[1,"#132433"]]),zx(i,e,t,330,330,.9),Gl(i,e,190,40,700,"rgba(10,18,32,.26)","rgba(96,124,150,.10)");for(let n=0;n<30;n++)Hl(i,824,n*36-20,w(18,40),w(760,806),"#0c1622",.1);for(let n=0;n<240;n++)i.fillStyle=`rgba(150,190,215,${w(.03,.16)})`,i.fillRect(w(e),w(828,t),w(10,70),1.5)},suburb:(i,e,t)=>{va(i,e,t,[[0,"#0b1430"],[.45,"#27325c"],[.72,"#59527e"],[.88,"#9a6a7c"],[1,"#c78f78"]]);for(let n=0;n<130;n++)i.fillStyle=`rgba(255,255,255,${w(.1,.7)})`,i.fillRect(w(e),w(480),2,2);Gl(i,e,80,240,760,"rgba(26,28,58,.26)","rgba(190,130,150,.10)");for(let n=0;n<3;n++){i.fillStyle=["#2c2c4a","#20223c","#15182c"][n],i.beginPath(),i.moveTo(0,t);for(let s=0;s<=e;s+=8)i.lineTo(s,780+n*48-34*Math.sin(s/140+n*2)-15*Math.sin(s/47+n)-(n?w(9):0));i.lineTo(e,t),i.fill()}},base:(i,e,t)=>{va(i,e,t,[[0,"#3a5684"],[.36,"#7f8fae"],[.6,"#e0a98a"],[.74,"#ffcf86"],[.82,"#fff0c4"],[.9,"#ffdc9a"],[1,"#d99a68"]]);let n=i.createRadialGradient(560,830,0,560,830,420);n.addColorStop(0,"rgba(255,255,236,1)"),n.addColorStop(.1,"rgba(255,248,206,1)"),n.addColorStop(.13,"rgba(255,228,160,.65)"),n.addColorStop(1,"rgba(255,190,110,0)"),i.fillStyle=n,i.fillRect(0,0,e,t),Gl(i,e,60,300,720,"rgba(190,110,100,.13)","rgba(255,226,180,.16)");for(let s=0;s<3;s++){i.fillStyle=["#a98a86","#7d6c74","#4d4a55"][s],i.beginPath(),i.moveTo(0,t);for(let r=0;r<=e;r+=6)i.lineTo(r,856+s*30-40*Math.sin(r/170+s*2.3)-16*Math.sin(r/52+s)-(s>1?w(12):0));i.lineTo(e,t),i.fill()}},depot:(i,e,t)=>{va(i,e,t,[[0,"#24355e"],[.4,"#6a5a86"],[.62,"#d17a5c"],[.76,"#ffb95e"],[.82,"#ffe6a6"],[.9,"#ffc873"],[1,"#c8794c"]]);let n=i.createRadialGradient(512,800,0,512,800,300);n.addColorStop(0,"rgba(255,252,226,1)"),n.addColorStop(.16,"rgba(255,240,180,1)"),n.addColorStop(.2,"rgba(255,214,130,.6)"),n.addColorStop(1,"rgba(255,170,90,0)"),i.fillStyle=n,i.fillRect(0,0,e,t),Gl(i,e,46,360,740,"rgba(150,70,80,.2)","rgba(255,210,150,.16)");for(let s=0;s<30;s++)Hl(i,t,s*36-20,w(20,44),w(850,930),"#3c2a3c",0)}},sm={city:{fog:"#141d2a",near:12,far:58,hemi:["#8fb0d8","#2a2420",1.15],moon:["#a9c6f2",2.3,[-6,12,8]],back:["#ffb070",1,[3,5,-12]],env:.62,exp:1.42,rain:1,wind:0,wet:1,lamp:["#ffb866",17],torch:0},tunnel:{fog:"#0b0908",near:6,far:46,hemi:["#8a7360","#241a14",1],moon:["#ffc79a",.75,[-2,14,7]],back:["#ff5a30",.9,[0,4,-14]],env:.34,exp:1.5,rain:0,wind:.12,wet:.5,lamp:["#ff8a48",30],torch:90},bridge:{fog:"#22384c",near:13,far:66,hemi:["#9cc0de","#26323c",1.35],moon:["#c2dcf6",2.6,[-8,11,4]],back:["#7fa8c8",.9,[4,5,-12]],env:.7,exp:1.38,rain:1.5,wind:1,wet:1,lamp:["#ffd9a0",14],torch:14},suburb:{fog:"#4d4866",near:15,far:72,hemi:["#b0aee0","#3a3026",1.5],moon:["#d9c2ea",1.9,[7,10,6]],back:["#ff9a78",1.7,[-4,4,-14]],env:.75,exp:1.3,rain:0,wind:.25,wet:.12,lamp:["#ffc07a",15],torch:8,leaves:1},base:{fog:"#cfa98c",near:26,far:120,hemi:["#ffe3c4","#4a4438",1.5],moon:["#ffdcae",2.6,[7,9,-10]],back:["#ffc27a",2.2,[2,5,-16]],env:.8,exp:1.16,rain:0,wind:.12,wet:0,lamp:["#ffe6b8",0],torch:0},depot:{fog:"#4a3a3c",near:16,far:84,hemi:["#b9a8a8","#33302e",1.35],moon:["#e6d8d4",1.7,[-5,13,7]],back:["#ffa458",3.4,[1,5,-16]],env:.7,exp:1.28,rain:0,wind:0,wet:0,lamp:["#fff0d0",22],torch:0}},Gx={h_hotel:["GRAV|HOTEL","THE GRIEF","HOTEL|PLAGA"],h_bar:["DEADDYS|SOFTBAR","LAST|BRAIN","HJERNEKOK","BL\xC5MERKE"],h_cafe:["D\xD8DT|BR\xD8D","KAFFE-|BEINERIET","TERROR-|CAFEEN"],h_apotek:["VIRUS-|APOTEK","APOTEK 0","SMERTE-|APOTEK"],h_kino:["KLINGEN-|BLOD","GRIMLE|KINO","KOLLAPSEUM"],h_flats:["LIKFUGLEN","LUMPA"]},_T={h_hotel:'900 $px "Arial Narrow","Roboto Condensed",Arial,sans-serif',h_bar:'italic 900 $px "Trebuchet MS","Segoe UI",Arial,sans-serif',h_cafe:'italic 700 $px Georgia,"Times New Roman",serif',h_apotek:"700 $px Arial,Helvetica,sans-serif",h_kino:'900 $px Impact,"Arial Black",sans-serif',h_flats:'italic 700 $px "Segoe Script","Snell Roundhand",Georgia,serif'};function yT(i,e,t){return Ms(512,224,(n,s,r)=>{n.fillStyle="#0b0a0d",n.fillRect(0,0,s,r),n.strokeStyle="#2b2830",n.lineWidth=10,n.strokeRect(5,5,s-10,r-10);let o=e.split("|"),a=s-70,c=o.length>1?94:118,u=h=>_T[i].replace("$",h);n.font=u(c);let f=Math.max(...o.map(h=>n.measureText(h).width));if(f>a&&(c=Math.floor(c*a/f)),n.font=u(c),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",i==="h_kino")for(let h=0;h<22;h++)for(let d of[22,r-22])n.fillStyle=h%7===3?"#4a3a20":"#ffe2a0",n.beginPath(),n.arc(26+h*(s-52)/21,d,6,0,7),n.fill();else n.strokeStyle=t,n.lineWidth=4,n.shadowColor=t,n.shadowBlur=16,n.strokeRect(20,20,s-40,r-40);o.forEach((h,d)=>{let p=r/2+(d-(o.length-1)/2)*c*.98+c*.04;n.shadowColor=t,n.shadowBlur=22,n.strokeStyle=t,n.lineWidth=c*.1,n.strokeText(h,s/2,p),n.shadowBlur=12,n.fillStyle="#fff6ea",n.fillText(h,s/2,p)}),n.shadowBlur=0})}var Hh={h_hotel:"#ff4a3a",h_bar:"#55e0c0",h_cafe:"#ffa040",h_apotek:"#50d870",h_kino:"#ff5aa0",h_flats:"#7ab8ff"},vT=/^(car_|bus_|barrier|drum|tyres|pump|bin|postbox|trash)/;function rm(i,e,t,n,s,r,o){let a=s-e,l=r-t;if(a*a+l*l>90)return!1;let c=Math.cos(n),u=Math.sin(n),f=a*c-l*u,h=a*u+l*c;return f>i.min.x-o&&f<i.max.x+o&&h>i.min.z-o&&h<i.max.z+o}function Hx(i,e){class t{constructor(f,h,d){this.items=[],this.meshes=[],this.box=new Tn,i[f].updateMatrixWorld(!0);let p=new ze().copy(i[f].matrixWorld).invert();i[f].traverse(y=>{if(!y.isMesh)return;let m=y.geometry.clone();m.applyMatrix4(new ze().multiplyMatrices(p,y.matrixWorld));let g=new qi(m,y.material,h);g.frustumCulled=!1,g.receiveShadow=!0,g.count=0,d.add(g),m.computeBoundingBox(),this.box.union(m.boundingBox),this.meshes.push(g)})}flush(){let f=0;for(let h of this.items)if(!h.off){Bx.setFromAxisAngle(pT,h.ry),Ox.compose(mT.set(h.x,h.y,h.z),Bx,gT.setScalar(h.s||1));for(let d of this.meshes)d.setMatrixAt(f,Ox);f++}for(let h of this.meshes)h.count=f,h.instanceMatrix.needsUpdate=!0}}class n{constructor(f){this.name=f,this.root=new Wt,this.inst={},this.scroll=[],this.solids=[],this.lamps=[],e.add(this.root),this.sky=Ms(1024,1024,xT[f]),l[f](this),this.root.visible=!1}put(f,h,d,p={}){let y=this.inst[f]||=new t(f,40,this.root);for(let[m,g,v,E]of h){let A={x:m,z:g,y:p.y??(p.flat?.002:Math.abs(m)>1.9?.13:.002),ry:v||0,s:E||1,big:p.big};y.items.push(A),this.scroll.push({it:A,span:d,parts:p.parts?p.parts(m):null}),vT.test(f)&&this.solids.push({it:A,box:y.box})}}hit(f,h,d){return this.solids.some(p=>!p.it.off&&rm(p.box,p.it.x,p.it.z,p.it.ry,f,h,d))}fx(f){return f.renderOrder=3,this.root.add(f),f}lamp(f,h,d,p=0){this.lamps.push({it:f,x:h,y:d,dz:p})}move(f,h){for(let d of this.scroll){let p=d.it;if(p.z+=f,p.z>ci&&d.span<1e8&&(p.z-=d.span),p.off=p.big&&h!==null&&p.x<0&&Math.abs(p.z-h)<p.big,d.parts)for(let[y,m,g,v]of d.parts)y.position.set(m,g,p.z+v),y.visible=!p.off}for(let d in this.inst)this.inst[d].flush()}}let s=(u,f,h,d,p)=>{let y=new ht(Ys,Ma(Ii,f,p));return y.scale.set(h,1,d),u.fx(y)},r=(u,f,h,d,p)=>{let y=new ht(Ys,Ma(Vh,f,p));return y.scale.set(h,1,d),u.fx(y)},o=(u,f,h,d)=>{let p=new xn(Ss(Ii,f,d));return p.scale.set(h,h,1),u.fx(p)},a=(u,f,h,d,p,y=.13)=>{let m=kx(p,.17);u.inst.lamp=new t("lamp",12,u.root);for(let g=0;g<d;g++){let v=g%2?1:-1,E={x:v*f,y,z:20-g*h,ry:v<0?Math.PI/2:-Math.PI/2,s:1},A=v*(f-1.15),C=u.fx(new ht(new Qo(1.9,4.1,20,1,!0),m));u.inst.lamp.items.push(E),u.lamp(E,A,3.9),u.scroll.push({it:E,span:h*d,parts:[[s(u,p,5.2,5.2,.3),A,.16,0],[r(u,p,1,7.5,.4),A*.8,.17,2.2],[o(u,p,2.3,.75),A,4.2,0],[C,A,2.15,0]]})}},l={city(u){u.put("street",Array.from({length:8},(y,m)=>[0,ci-6-12*m]),96,{y:0});let f=["h_hotel","h_bar","h_cafe","h_apotek","h_flats","h_kino"],h=[[0,2,4,1,3,5,0,2,1],[3,5,1,0,2,4,3,1,5]],d=9.35,p={};[-1,1].forEach((y,m)=>{for(let g=0;g<9;g++){let v=f[h[m][g]],E=ci-2-g*d-(m?3.5:0);u.put(v,[[y*5.2,E,y<0?Math.PI/2:-Math.PI/2]],d*9,{big:7.6,parts:()=>{if(!Hh[v])return null;let A=y<0?-3.5:3.5,C=o(u,Hh[v],4.6,.3),b=p[v]=(p[v]??-1)+1,x=u.fx(new ht(new Pn(2.5,1.09),new qt({map:yT(v,Gx[v][b%Gx[v].length],Hh[v]),side:Pt}))),T=(b+m)%3===0;x.renderOrder=0;let P=u.fx(new ht(x.geometry,x.material));return P.renderOrder=0,P.rotation.y=Math.PI,x.material.side=Ai,x.onBeforeRender=P.onBeforeRender=()=>{let I=performance.now()/1e3+b*3.1;x.material.color.setScalar(T&&Math.sin(I*2.3)+Math.sin(I*5.1)>1.2&&Math.sin(I*61)>-.2?.22:1.08)},[[r(u,Hh[v],1.5,8,.32),y*3,.15,A+1.4],[C,y*4,5.5,A],[x,y*4.02,5.4,A+.14],[P,y*4.02,5.4,A-.14]]}})}}),a(u,3.75,10.5,8,"#ffb45e"),u.put("car_red",[[4.05,-27,.12],[-4,-61,3.3]],92),u.put("car_blue",[[-4.05,-12,3.02],[4,-49,.2]],92),u.put("bin",[[4.3,-7,-1.57],[-4.35,-24,1.57],[4.3,-58,-1.57]],92),u.put("hydrant",[[-3.45,-3],[3.45,-36],[-3.45,-53,2]],92),u.put("bike",[[4.25,-17,.35],[-4.3,-47,2.8]],92),u.put("barrier",[[-4.2,-68,1.2],[4.1,-40,-1.1]],92),u.put("manhole",[[-.9,-6],[1.1,-31,1],[-1.2,-55,2]],92,{flat:1})},tunnel(u){let f=Array.from({length:8},(h,d)=>[0,ci-6-12*d]);u.put("tunnel",f,96,{y:0});for(let h of u.scroll)for(let d of[-1,1]){let p=d*-3,y=d*4.5;h.parts=[...h.parts||[],[s(u,"#ff7a38",4.6,5,.34),y*.82,.05,p],[r(u,"#ff8a48",.9,7,.34),y*.6,.06,p+1.6],[o(u,"#ff8a50",2,.8),d*4.55,3.7,p]],u.lamp(h.it,d*4,3.5,p)}u.put("car_blue",[[-3.95,-16,3],[4,-55,.15]],92,{y:.002}),u.put("car_red",[[4,-33,-.2]],92,{y:.002}),u.put("barrier",[[-3.7,-44,.5],[3.8,-8,-.6]],92,{y:.002}),u.put("drum",[[3.7,-20],[4.1,-20.6],[-3.9,-62],[3.9,-68]],92,{y:.002}),u.put("manhole",[[.9,-24],[-1.1,-50]],92,{flat:1})},bridge(u){u.put("bridge",Array.from({length:8},(d,p)=>[0,ci-6-12*p]),96,{y:0}),u.put("tower",[[0,-8],[0,-56]],96,{y:0}),u.put("cable",[[0,16],[0,-32]],96,{y:0});let f=[];for(let d=0;d<13;d++)for(let p of[-1,1])f.push([p*(4.28+w(-.05,.05)),ci-3-d*7.1-(p>0?3:0),(p<0?Math.PI:0)+w(-.05,.05)]);let h=[[-2.95,-4,.16],[2.95,-15.5,-.14],[-2.9,-27,-.2],[2.9,-38.5,.18],[-3,-50,.1],[2.95,-61.5,-.2]];u.put("car_blue",h.filter((d,p)=>p%2===0),69,{y:.002}),u.put("car_red",h.filter((d,p)=>p%2),69,{y:.002}),u.put("car_red",f.filter((d,p)=>p%3===0),92.3,{y:.002,big:6.6}),u.put("car_blue",f.filter((d,p)=>p%3===1),92.3,{y:.002,big:6.6}),u.put("barrier",f.filter((d,p)=>p%9===5).map(([d,p])=>[d,p,1.4]),92.3,{y:.002,big:6.6});for(let d of u.scroll)if(d.it.big&&w()<.45){let p=d.it.ry>1?-1:1;d.parts=[[o(u,"#ff3a24",1.1,.8),d.it.x,.85,p>0?-2.2:2.2],[r(u,"#ff4a30",1.2,4,.28),d.it.x*.8,.03,3]]}a(u,5,12,8,"#ffd9a0",.4),u.sea=new ht(new Pn(260,260).rotateX(-Math.PI/2),new jn({color:"#0d2030",roughness:.28,metalness:.1})),u.sea.position.y=-14,u.root.add(u.sea)},suburb(u){u.put("lawn",Array.from({length:8},(m,g)=>[0,ci-6-12*g]),96,{y:0});let f=["v_red","v_white","v_yellow"];[-1,1].forEach((m,g)=>{for(let v=0;v<7;v++)u.put(f[(v*2+g)%3],[[m*8.2,ci-6-v*13.7-(g?6:0),m<0?Math.PI/2:-Math.PI/2]],95.9,{y:.12,big:9})});let h=[],d=[],p=[],y=[];for(let m=0;m<24;m++)for(let g of[-1,1]){let v=ci-2-m*4;(m+(g>0?1:0))%7!==3&&(((m>>2)+(g>0?1:0))%3===2?d.push([g*3.75,v,Math.PI/2]):h.push([g*3.7,v,Math.PI/2]))}u.put("fence",h,96,{y:.12,big:6}),u.put("hedge",d,96,{y:.1,big:6});for(let m=0;m<7;m++)p.push([(m%2?1:-1)*w(5.2,6.2),ci-9-m*13.7,w(6),w(.8,1.1)]),y.push([(m%2?-1:1)*w(5.4,6.4),ci-3-m*13.7,w(6),w(.8,1.15)]);u.put("tree",p,95.9,{big:5}),u.put("tree2",y,95.9,{big:5}),u.put("postbox",[[-3.3,-4],[3.3,-19],[-3.3,-33],[3.3,-52]],96),u.put("trash",[[3.2,-9],[-3.2,-22],[-3.2,-46],[3.25,-60]],96),u.put("car_red",[[-1.95,-46,.12]],96,{y:.002}),u.put("bike",[[3.1,-28,1.3],[-3.2,-64,1.8]],96),a(u,3.2,16,6,"#ffc07a")},base(u){let f=(g,v,E=0)=>u.put(g,v,1e9,{y:E});f("b_field",Array.from({length:14},(g,v)=>[0,-18+12*v])),f("b_yard",[0,1,2,3,4].flatMap(g=>[-18,0,18].map(v=>[v,-30-12*g])),-.01);let h=[];for(let g=0;g<7;g++)for(let v of[-1,1])h.push([v*(6.2+4*g),-24]);f("b_wall",h),f("b_posts",[[0,-24]]),f("b_tower",[[-7.4,-28.2,0],[7.4,-28.2,0]]),f("b_tent",[[-9.6,-40,Math.PI/2],[9.8,-42,-Math.PI/2],[-10.4,-50,Math.PI/2],[10.4,-52,-Math.PI/2],[-9.8,-60,Math.PI/2]]),f("b_truck",[[5.6,-34,.35],[-6.2,-66,2.9],[2.2,-70,3.3]]),f("b_sand",[[-5.6,-20.6,.1],[5.8,-20.4,-.12],[-4.6,-33,1.4],[7,-47.6,1.5]]),f("b_crate",[[-5.4,-36.2,.4],[-5.9,-37.8,1.3],[6,-49,.2]]),f("b_mast",[[-6.6,-45],[7.4,-56]]),f("b_pole",[[3.6,-61]]),f("tree",[[-9,2,1,1.2],[10,-8,2,1.1],[-12,26,.4,1.3],[8.5,20,4,1],[-8,48,3,1.1],[11,44,5,1.2]]),f("tree2",[[8,34,1,1.1],[-10,-10,2,1],[-9.5,62,2,1.2],[9.5,64,3,1]]),f("car_red",[[6.2,9,1.2]]),f("car_blue",[[-5.9,31,.5]]),u.leaf=[["b_leafL",-3.3],["b_leafR",3.3]].map(([g,v])=>{let E=i[g].clone();return E.position.set(v,0,-24),u.root.add(E),E});let d=new ht(new Pn(6,1.3),new jn({roughness:.7,map:Ms(1024,222,(g,v,E)=>{g.fillStyle="#e9e4d2",g.fillRect(0,0,v,E),g.strokeStyle="#2c3322",g.lineWidth=12,g.strokeRect(12,12,v-24,E-24),g.fillStyle="#2c3322",g.font='900 118px "Arial Narrow","Roboto Condensed",Arial,sans-serif',g.textAlign="center",g.textBaseline="middle",g.fillText("SAFE ZONE",v/2,92),g.font='700 42px "Arial Narrow",Arial,sans-serif',g.fillText("SURVIVORS THIS WAY",v/2,176);for(let A=0;A<60;A++)g.fillStyle=`rgba(90,60,34,${w(.04,.2)})`,g.fillRect(w(v),w(E),w(2,8),w(8,60))})}));d.position.set(0,7.55,-23.66),u.root.add(d);let p=new ht(new Pn(2.4,1.5,14,4),new jn({side:Pt,roughness:.9,map:Ms(352,256,(g,v,E)=>{g.fillStyle="#ba1f2e",g.fillRect(0,0,v,E),g.fillStyle="#f4f1ea",g.fillRect(96,0,64,E),g.fillRect(0,96,v,64),g.fillStyle="#1c2d5a",g.fillRect(112,0,32,E),g.fillRect(0,112,v,32)})}));p.position.set(4.85,7.4,-61),u.root.add(p);let y=p.geometry.attributes.position,m=y.array.slice();u.wave=g=>{for(let v=0;v<y.count;v++){let E=m[v*3]+1.2;y.setZ(v,Math.sin(E*3.1-g*5.5)*.12*E),y.setY(v,m[v*3+1]-.05*E*E+.03*Math.sin(E*2-g*4))}y.needsUpdate=!0},u.halos=[-1,1].map(g=>{let v=o(u,"#ffe9c0",2,.8);return v.position.set(g*7.4,8.75,-26.1),v})},depot(u){u.put("hall",Array.from({length:8},(d,p)=>[0,ci-6-12*p]),96,{y:0});for(let d of u.scroll)for(let p of[-1,1]){let y=u.fx(new ht(new Qo(3.2,8.4,20,1,!0),u.cm||=kx("#ffe6c0",.1)));d.parts=[...d.parts||[],[s(u,"#ffe6c0",7,7,.16),p*4.5,.02,0],[y,p*4.5,4.3,0]],u.lamp(d.it,p*4,6.5)}let f=[],h=[];for(let d=0;d<8;d++)for(let p of[-1,1])((d+(p>0))%2?f:h).push([p*6,ci-6-d*11.6-(p>0?4:0),p<0?.12:Math.PI-.12]);u.put("bus_blue",f,92.8,{y:0,big:8}),u.put("bus_green",h,92.8,{y:0,big:8}),u.put("pump",[[-3.75,-16],[3.8,-46]],92,{y:0}),u.put("tyres",[[3.7,-9,.4],[-3.7,-31,2],[3.6,-34],[-3.7,-60,1]],92,{y:0}),u.put("drum",[[-3.7,-10],[-3.9,-10.8],[3.8,-23],[3.7,-61]],92,{y:0}),u.gate=i.gate.clone(),u.gate.position.set(0,0,-60),u.root.add(u.gate)}},c={};return u=>c[u]||=new n(u)}var oe=i=>document.getElementById(i),Vt=(i,e,t)=>Math.min(t,Math.max(e,i)),Ke=(i,e,t,n)=>e+(i-e)*Math.exp(-t*n),ft=(i,e,t)=>i+(e-i)*t,nn=i=>(i=Vt(i,0,1),i*i*(3-2*i)),MT=1.25,Yn=i=>(i-2)*MT,Zs=io,mi=matchMedia("(pointer: coarse)").matches,rc=.1,s_=oe("view"),En=new yh({canvas:s_,antialias:!0,powerPreference:"high-performance"});En.toneMapping=pl;En.shadowMap.enabled=!0;En.shadowMap.type=Jr;var Xe=new Vo,Nt=new on(50,1,.3,190);Xe.fog=new ja("#141d2a",12,58);Xe.background=new be("#141d2a");var nf=new cl("#fff","#222",1),ii=new hr("#fff",2);ii.target.position.set(0,0,-4);ii.castShadow=!0;ii.shadow.mapSize.set(mi?1024:2048,mi?1024:2048);Object.assign(ii.shadow.camera,{left:-8,right:8,top:13,bottom:-12,near:1,far:34});ii.shadow.bias=-.0012;ii.shadow.normalBias=.03;var sf=new hr("#fff",1),wn=new ur("#ffcf86",0,14,1.6),es=new Zr("#ffe9c4",0,34,.42,.6,1.3),bm=[0,1].map(()=>{let i=new ur("#ffb866",16,12,1.7);return Xe.add(i),i});es.position.set(0,1.7,0);Xe.add(nf,ii,ii.target,sf,wn,es,es.target);var r_=Ms(256,256,(i,e)=>{for(let t=0;t<46;t++){let n=w(6.3),s=w(70),r=w(22,54),o=e/2+Math.cos(n)*s,a=e/2+Math.sin(n)*s,l=i.createRadialGradient(o,a,0,o,a,r);l.addColorStop(0,"rgba(255,255,255,.12)"),l.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=l,i.fillRect(0,0,e,e)}}),ST=Ms(1024,512,i=>{i.fillStyle="#fff";let e=(s,r,o,a=w(.75,1.2),l=w(3))=>{i.beginPath(),i.ellipse(s,r,Math.max(.4,o),Math.max(.4,o*a),l,0,7),i.fill()},t=(s,r)=>{i.save(),i.beginPath(),i.rect(s%4*256+2,(s>>2)*256+2,252,252),i.clip(),i.translate(s%4*256+128,(s>>2)*256+128),r(),i.restore()},n=(s,r,o,a)=>{for(let l=0;l<s;l++){let c=w(6.3),u=w(34);e(Math.cos(c)*u,Math.sin(c)*u,w(12,34))}for(let l=0;l<r;l++){let c=w(6.3),u=w(45,o);e(Math.cos(c)*u,Math.sin(c)*u,w(1.5,a)*(1.25-u/150))}};t(0,()=>n(13,46,118,8)),t(1,()=>{n(9,20,110,6);for(let s=0;s<11;s++){let r=s*.571+w(.3),o=w(58,112);i.lineWidth=w(3,8),i.strokeStyle="#fff",i.lineCap="round",i.beginPath(),i.moveTo(Math.cos(r)*22,Math.sin(r)*22),i.lineTo(Math.cos(r)*o,Math.sin(r)*o),i.stroke(),e(Math.cos(r)*o,Math.sin(r)*o,w(4,9))}}),t(2,()=>{for(let s=0;s<4;s++){let r=w(-62,62),o=w(-62,62);for(let a=0;a<5;a++)e(r+w(-15,15),o+w(-15,15),w(8,22))}for(let s=0;s<34;s++)e(w(-112,112),w(-112,112),w(1.5,6))}),t(3,()=>{for(let s=0;s<6;s++)e(w(-12,12),104+w(-10,8),w(8,16));for(let s=0;s<120;s++){let r=Math.random()**.8*216,o=w(-.42,.42),a=w(1.4,8.5)*(1.1-r/300);e(Math.sin(o)*r,104-Math.cos(o)*r,a*w(1.2,2.6),w(.3,.6),o-Math.PI/2)}}),t(4,()=>{let s=0;for(let r=112;r>-112;r-=5)s+=w(-2.2,2.2),e(s,r,Math.max(1.6,15*((r+118)/230)**.8*w(.6,1.2))),Math.random()<.5&&e(s+w(-26,26),r+w(-8,8),w(1.2,4.5))}),t(5,()=>{for(let s=0;s<30;s++){let r=s*.21,o=52+13*Math.sin(r*3+1)+8*Math.sin(r*7);e(Math.cos(r)*o,Math.sin(r)*o*.86,w(24,38))}e(0,0,62,.9)}),t(6,()=>{for(let s=0;s<230;s++){let r=w(6.3),o=Math.random()**.7*120;e(Math.cos(r)*o,Math.sin(r)*o,w(.8,3.6))}}),t(7,()=>{for(let s=0;s<7;s++){let r=-34+s*11+w(-4,4),o=w(70,112),a=w(-112,-40);i.strokeStyle=`rgba(255,255,255,${w(.45,1)})`,i.lineWidth=w(4,13),i.lineCap="round",i.beginPath(),i.moveTo(r,o);for(let l=o;l>a;l-=16)r+=w(-4,4),i.lineTo(r,l);i.stroke()}for(let s=0;s<7;s++)e(w(-34,34),88+w(-18,18),w(12,24))})},!1),Es=new ht(new Pn(170,124),new qt({fog:!1,depthWrite:!1}));Es.position.set(0,30,-112);Es.renderOrder=-10;Xe.add(Es);var ws=new ht(Es.geometry,new qt({fog:!1,depthWrite:!1,color:"#5a6473"}));ws.position.set(0,30,96);ws.rotation.y=Math.PI;ws.renderOrder=-10;Xe.add(ws);{let i=new Vo;i.background=new be("#0c1220");let e=(t,n,s,r,o,a,l)=>{let c=new ht(new Pn(a,l),new qt({color:new be(t).multiplyScalar(n),side:Pt}));c.position.set(s,r,o),c.lookAt(0,0,0),i.add(c)};e("#a8c4f0",7,-4,14,6,9,5),e("#ffb060",9,-9,4,-6,2,3),e("#ffb060",9,9,3,-9,2,3),e("#ff5a4a",5,8,5,-3,2.5,1.4),e("#6fe0c8",4,-8,6,-12,2.5,1.4),e("#34445e",2.2,0,3,-16,26,9),e("#ffc98a",2,0,5,16,14,3),e("#1a1512",1,0,-8,0,40,40),Xe.environment=new ca(En).fromScene(i,.03).texture}var Vx=["hero","raincoat","oldman","nurse","walker","runner","brute","crawler","inspector","guard","bride","boss"],Ts={},fo={},hi={},fm={walker:.6,runner:3.3,brute:.7,crawler:1,inspector:.78,guard:.72,bride:.52,boss:1},Wx=null,o_=!1;function Tm(){return Wx||=(async()=>{let i=new Il,[e,t,n]=await Promise.all([i.loadAsync("assets/base.glb"),i.loadAsync("assets/soldier.glb"),new cr().loadAsync("assets/soldier_1.webp")]);Ts.base=e,Ts.soldier=t;for(let a of[...e.scene.children])fo[a.name]=a;let s=Math.min(8,En.capabilities.getMaxAnisotropy());e.scene.traverse(a=>{if(!a.isMesh)return;a.receiveShadow=!0;let l=a.material;for(let c of["map","normalMap","roughnessMap"])l[c]&&(l[c].anisotropy=s);["canvas","army","grass"].includes(l.name)&&(l.side=Pt)});for(let a of Object.keys(fo))a.startsWith("b_")&&fo[a].traverse(l=>{l.isMesh&&["canvas","army"].includes(l.material.name)&&(l.material.side=Pt)});n.flipY=!1,n.colorSpace=bt,n.anisotropy=s;let r;t.scene.traverse(a=>{a.isMesh&&(r=a.material,a.castShadow=a.receiveShadow=!0)}),r.envMapIntensity=1.15;let o=r.clone();o.map=n,hi.soldier=[r,o],o_=!0})().catch(i=>{Wx=null,console.warn(i)})}async function bT(){let i=new Il,e=new cr,t={walker:3,runner:3,brute:1,crawler:1},n=0,s=Vx.length+2+8+3,r=()=>{oe("bar").style.width=100*++n/s+"%"};await Promise.all([...["world","extra",...Vx].map(async l=>{Ts[l]=await i.loadAsync(`assets/${l}.glb`),r()}),...Object.entries(t).flatMap(([l,c])=>Array.from({length:c},async(u,f)=>{let h=await e.loadAsync(`assets/${l}_${f+1}.webp`);h.flipY=!1,h.colorSpace=bt,(hi[l]||=[])[f]=h,r()})),...Ot.map(async l=>{c_[l]=(await i.loadAsync(`assets/stab_${l}.glb`)).animations,r()})]);for(let l of[...Ts.world.scene.children,...Ts.extra.scene.children])fo[l.name]=l;let o=Math.min(8,En.capabilities.getMaxAnisotropy()),a=new Set;for(let l in Ts)Ts[l].scene.traverse(c=>{if(!c.isMesh)return;let u=c.material;if(c.frustumCulled=!1,c.castShadow=l!=="world",c.receiveShadow=!0,a.has(u))return;a.add(u);for(let h of["map","normalMap","roughnessMap","emissiveMap"])u[h]&&(u[h].anisotropy=o);l!=="world"&&(u.envMapIntensity=fm[l]?1.7:1.15,fm[l]&&u.color.setScalar(l==="boss"?1.9:1.35),u.emissiveMap&&(u.emissiveIntensity=l==="hero"?.8:l==="boss"?3.2:2.6));let f={windows:.85,signs:2.1}[u.name];f&&(u.emissiveIntensity=f),u.name==="asphalt"&&(u.normalScale.set(.8,.8),u.color.set("#c8d2de")),u.name==="paving"&&u.color.set("#b9c2cc"),u.name==="glassd"&&(u.envMapIntensity=1.6),(u.name==="leaf"||u.name==="roof")&&(u.side=Pt)});for(let l in hi){let c;Ts[l].scene.traverse(u=>{u.isMesh&&(c=u.material)}),hi[l]=hi[l].map(u=>{let f=c.clone();return f.map=u,u.anisotropy=o,f}),hi[l].unshift(c)}}var di=(i,e=!0)=>{let t=fo[i].clone();return t.position.set(0,0,0),t.traverse(n=>{n.isMesh&&(n.castShadow=e,n.frustumCulled=!1)}),t},Kt=null,a_,Xn=sm.city;var Ta=new ze,Xl=new jt,Xx=new D(0,1,0),Qi=new D,rf=new D;function mo(i){let e=a_(i);Kt&&Kt!==e&&(Kt.root.visible=!1),Kt=e,e.root.visible=!0,Xn=sm[i];let t=Xn;Xe.fog.color.set(t.fog),Xe.background.set(t.fog),Xe.fog.near=t.near,Xe.fog.far=t.far,nf.color.set(t.hemi[0]),nf.groundColor.set(t.hemi[1]),ii.color.set(t.moon[0]),ii.position.set(...t.moon[2]),sf.color.set(t.back[0]),sf.position.set(...t.back[2]),Xe.environmentIntensity=t.env,En.toneMappingExposure=t.exp,Es.material.map=ws.material.map=e.sky,Es.material.needsUpdate=ws.material.needsUpdate=!0,ws.scale.set(i==="base"?3.4:1,i==="base"?1.25:1,1),ws.material.color.set(i==="base"?"#b4aab2":"#5a6473"),Es.visible=i!=="tunnel",ws.visible=i!=="tunnel",Es.position.y=i==="bridge"?24:30,bm.forEach(n=>n.color.set(t.lamp[0])),gm.uniforms.o.value=t.rain,gm.uniforms.w.value=t.wind,__.uniforms.o.value=t.leaves?1:0,y_.forEach(n=>{n.material.color.set(t.fog).lerp(new be("#c8d4e4"),.42),n.material.opacity=i==="tunnel"?.1:i==="depot"?.08:.19}),bs=0,qp(t.rain?.3:0,t.wind*.6)}var bs=0;function l_(i){Kt.move(i,Le.o.visible&&Le.o.position.x<-1?Le.o.position.z:null);let e=Kt.lamps.slice().sort((t,n)=>Math.abs(t.it.z+t.dz+4)-Math.abs(n.it.z+n.dz+4));bm.forEach((t,n)=>{let s=e[n];if(!s)return t.intensity=0;let r=s.it.z+s.dz;t.position.set(s.x,s.y,r),t.intensity=Xn.lamp[1]*Vt(1.5-Math.abs(r+4)/14,0,1)*(Kt.name==="tunnel"?.82+.18*Math.sin(vn.value*31+n*2)*Math.sin(vn.value*7):1)})}function qx(){let i=new Wt,e=di("bus"),t=document.createElement("canvas");t.width=384,t.height=72;let n=new ar(t);n.flipY=!1,n.colorSpace=bt;let s=new qt({map:n,side:Pt}),r=new qt({color:"#ff9a2a"});e.traverse(u=>{u.isMesh&&u.material.name==="blind"&&(u.material=s),u.isMesh&&u.material.name==="blinkl"&&(u.material=r)}),i.add(e);let o=[-.86,.86].map(u=>{let f=new xn(Ss(Ii,"#ffe9c0",.9));return f.scale.set(1.5,1.5,1),f.position.set(u,.72,4.95),i.add(f),f}),a=new ht(Ys,Ma(Vh,"#ffe6b8",.5));a.scale.set(4.6,1,15),a.position.set(0,.05,12),a.renderOrder=3,i.add(a);let l=[-1.04,1.04].map(u=>{let f=new xn(Ss(Ii,"#ff3a24",.7));return f.scale.set(.9,.9,1),f.position.set(u,1,-4.85),i.add(f),f});Xe.add(i),i.visible=!1;let c="";return{o:i,blind(u){if(u===c)return;c=u;let f=t.getContext("2d"),h=96,d=4;f.fillStyle="#0a0806",f.fillRect(0,0,384,72);let p=Math.round((h-ao(u))/2);f.fillStyle="rgba(255,180,60,.09)";for(let y=0;y<18;y++)for(let m=0;m<h;m++)f.fillRect(m*d,y*d,3,3);ti((y,m,g)=>{f.fillStyle="#ffc04a",f.fillRect(y*d,m*d,3.4,3.4)},u,p,5),n.needsUpdate=!0},lights(u,f){o.forEach(h=>h.visible=u),a.visible=u,r.color.set(f&&Math.sin(vn.value*8)>0?"#ffb040":"#5a3410")}}}var Le,Dt,Is,oc=class{constructor(e){this.name=e,this.o=Sh(Ts[e].scene),this.b={},this.o.traverse(t=>{t.isMesh&&(t.frustumCulled=!1,t.castShadow=!0,this.mesh=t),t.isBone&&(this.b[t.name]=t)}),this.mx=new dl(this.o),this.c={};for(let t of[...Ts[e].animations,...c_[e]||[]])this.c[t.name]=this.mx.clipAction(t);this.ex={},Xe.add(this.o)}go(e,{fade:t=.12,once:n=!1,rate:s=1,from:r=0}={}){let o=this.c[e];if(o)return this.cur===o&&!n?(o.timeScale=s,o):(o.reset(),o.time=r,o.timeScale=s,o.setLoop(n?ch:uh),o.clampWhenFinished=n,this.cur&&this.cur!==o&&o.crossFadeFrom(this.cur,t,!1),o.play(),this.cur=o,o)}reset(){this.mx.stopAllAction(),this.cur=null,this.o.visible=!0,this.o.scale.setScalar(1),this.o.rotation.set(0,0,0);for(let e in this.b)this.b[e].scale.setScalar(1);for(let e in this.ex)this.ex[e].visible=!1;for(let e of["grab","held","jet","push","stun","v","spray","clip","warnT"])delete this[e]}wear(e,t){return this.ex[e]?(this.ex[e].visible=!0,this.ex[e]):this.ex[e]=t(this)}},c_={},u_={},Ea=i=>{let e=(u_[i]||=[]).pop()||new oc(i);return e.reset(),e},si=i=>{i.o.visible=!1,i.mx.stopAllAction(),(u_[i.name]||=[]).push(i)},TT={groom:"walker",gasser:"walker",courier:"runner"},AT={walker:[.95,1.07],runner:[.95,1.04],brute:[.96,1.05],crawler:[.96,1.04],guard:[1,1.04],inspector:[1,1.05],bride:[1,1],boss:[1.12,1.12]},ae,Am,Zl,$l,Jl,it=null,Mt={},wT={oldman:[-1.05,2.75],raincoat:[.05,3.3],nurse:[1.1,2.6]},wt=new Map,fn=new Map,Di=new Map,pi=[];function ET(){ae=new oc("hero");let i=(e,t)=>{let n=new Wt;return n.add(di(e)),n.position.set(0,.075,0),n.rotation.y=t,n.scale.setScalar(1.12),ae.b.handR.add(n),n};Am=i("bat",0),Zl=i("shotgun",Math.PI),$l=i("rifle",Math.PI),Jl=i("flaregun",Math.PI),Jl.scale.setScalar(2.1),Zl.scale.setScalar(1.7),$l.scale.setScalar(1.7),Zl.visible=$l.visible=Jl.visible=!1;for(let e of Ot){let t=Mt[e]=new oc(e);[t.slot,t.z0]=wT[e],t.state="ok"}Le=qx(),Dt=qx(),Is=di("stop"),Is.visible=!1,Xe.add(Is)}function RT(i,e){let t=hi[i.name];if(t){let r=e.type==="groom"?2:e.type==="courier"?1:e.type==="gasser"?3:i.name==="walker"?[0,0,1,3][Math.random()*4|0]:i.name==="runner"?[0,2,3][Math.random()*3|0]:Math.random()*t.length|0;i.mesh.material=t[r]}e.shield&&i.wear("shield",r=>{let o=di("shield");return o.position.set(.12,1.16,.5),r.o.add(o),o}),e.type==="courier"&&i.wear("bike",r=>{let o=di("bike");return r.o.add(o),o}),e.type==="gasser"&&i.wear("jerry",r=>{let o=di("jerry");o.position.set(0,.16,-.2),r.b.chest.add(o);let a=new xn(Ss(Ii,"#ff7a2a",.55));return a.scale.set(1.1,1.1,1),a.position.set(0,.2,-.2),o.add(a),o});let[n,s]=AT[i.name];i.size=w(n,s),i.o.scale.setScalar(i.size),i.clip=e.type==="courier"?"ride":"walk"}function dc(){for(let i of wt.values())si(i);wt.clear();for(let i of fn.values())Xe.remove(i.o);fn.clear();for(let i of pi)si(i);pi.length=0;for(let i of Di.values())Xe.remove(i.o);Di.clear();for(let i of po)i.life=0;pf(),it&&(si(it),it=null),Ui.length=0,ae.reset(),ae.o.rotation.y=Math.PI,ae.o.position.set(0,0,rc),ae.go("walk"),ae.busy=0,ae.gun="bat",Et=0,Ks=null,Dt.o.visible=Le.o.visible=Is.visible=!1,Ot.forEach((i,e)=>{let t=Mt[i],n=_.folk[i];t.reset(),t.o.rotation.y=Math.PI,t.state=n==="lost"?"gone":"ok",t.o.visible=n!=="lost",t.o.position.set(t.slot,0,t.z0),t.go("walk",{from:e*.31})})}var Et=0,Wh=0,Ks=null,wm=mi?560:1e3,jl=new qi(new ea(1,1),new jn({color:"#780b11",roughness:.36,envMapIntensity:.9}),wm),fi=[];jl.frustumCulled=!1;Xe.add(jl);var df=mi?100:170,Zn=new qi(Ys,new jn({color:"#6a060b",alphaMap:ST,transparent:!0,roughness:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,envMapIntensity:.5}),df),ts=[];Zn.frustumCulled=!1;Zn.receiveShadow=!0;Zn.renderOrder=2;Xe.add(Zn);var dm=new Ti(new Float32Array(df),1);Zn.geometry=Ys.clone();Zn.geometry.setAttribute("aKind",dm);Zn.setColorAt(0,new be(1,1,1));var CT=new be;Zn.material.onBeforeCompile=i=>{i.vertexShader=`attribute float aKind;
`+i.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vAlphaMapUv = vec2((uv.x+mod(aKind,4.))*.25, (uv.y+1.-floor(aKind/4.))*.5);`)};var IT=new ze().makeScale(0,0,0);function pf(){ts.length=fi.length=0;for(let i=0;i<df;i++)Zn.setMatrixAt(i,IT);Zn.instanceMatrix.needsUpdate=!0}var Em=()=>Kt&&(Kt.name==="city"||Kt.name==="suburb"),Pi=i=>Em()&&Math.abs(i)>1.96?.135:.008,pm=3,h_=4,mf=5,f_=6,d_=7,Ql=(i,e)=>Math.atan2(-i,-e)+w(-.35,.35);function An(i,e,t,n=0,s=[0,0,1,1,2,2,f_,mf][Math.random()*8|0],r=w(6.3)){ts.push({x:i,z:e,s:t*w(.8,1.3),r,g:-n*7,kind:s,c:w(.72,1.3)}),ts.length>df&&ts.shift()}function ni(i,e,t,n,s,r=[0,.5,-1],o=1){for(let a=0;a<n;a++){let l=w(6.3),c=w(-.4,1),u=s*w(.25,1);fi.push({x:i+w(-.1,.1),y:e+w(-.12,.12),z:t+w(-.1,.1),vx:(Math.cos(l)*.8+r[0]*1.2)*u,vy:(c*.9+r[1])*u+.8,vz:(Math.sin(l)*.8+r[2]*1.2)*u,s:w(.012,.042)*o,l:1.4}),fi.length>wm&&fi.shift()}}var Vl=(i,e,t,n,s,r,o,a)=>{fi.push({x:i,y:e,z:t,vx:n,vy:s,vz:r,s:o,l:1.5,g:a}),fi.length>wm&&fi.shift()},Rm={arc(i,e,t){let n=44*t,s=w(.25,.7);for(let r=0;r<n;r++){let o=Math.random();Vl(i.x+w(-.05,.05),i.y+o*.25,i.z,e*(1.6+6.2*o)+w(-s,s),4.6-2.8*o*o+w(-s,s),-1.2-1.4*o+w(-s,s),w(.014,.042)*(1.25-o*.5))}An(i.x+e*1.1,i.z-.9,w(1.3,2.4)*t**.4,.16,h_,Ql(e,-.5))},spit(i,e,t){ni(i.x,i.y,i.z,20*t,6,[e*.8,.35,-.8],1.15);for(let n=0;n<2;n++)An(i.x+e*w(.2,1.2),i.z-w(.3,1.4),w(.3,.7),.12)},jet(i,e,t,n){ni(i.x,i.y,i.z,14*t,4,[e*.5,.6,-.3],1),n&&(n.spray=w(.6,1.5),n.jet=w(2.2,4.6)),An(i.x+e*.3,i.z-.6,w(1.2,2)*t**.3,.5,mf)},clot(i,e,t){for(let n=0;n<8*t;n++)Vl(i.x+w(-.12,.12),i.y+w(-.1,.2),i.z,e*w(1,4)+w(-1.4,1.4),w(1.2,4.4),w(-4,.4),w(.03,.066),1.15);ni(i.x,i.y,i.z,18*t,4.5,[e*.6,.5,-.5],1);for(let n=0;n<3;n++)An(i.x+e*w(0,1.3)+w(-.4,.4),i.z-w(.1,1.3),w(.5,1.2),.2,n%3)},sheet(i,e,t){for(let n=0;n<62*t;n++){let s=w(-.95,.95)+e*.5,r=w(3,8.5);Vl(i.x,i.y+w(-.2,.2),i.z,Math.sin(s)*r,w(.2,2.6),-Math.cos(s)*r,w(.014,.036))}An(i.x+e*.6,i.z-1.3,w(2,3)*t**.35,.1,pm,Ql(e*.6,-1))},mist(i,e,t){for(let n=0;n<38*t;n++)Vl(i.x+w(-.15,.15),i.y+w(-.2,.3),i.z,e*w(0,4)+w(-2.6,2.6),w(-.8,3),w(-5,1),w(.007,.018),.3);for(let n=0;n<3;n++)yn(i.x+e*.25*n,i.y+w(-.1,.3),i.z-.25*n,w(.8,1.7)*t**.3,w(.35,.7),.55,n%2?"#a3141e":"#7c0a12",e*.8,-1.2);An(i.x+e*.5,i.z-.7,w(1.3,2.1),.25,f_)},pop(i,e,t){ni(i.x,i.y,i.z,74*t,6.4,[e*.3,.6,0],1.3),yn(i.x,i.y,i.z,1.2,.4,.5,"#a01820");for(let n=0;n<4;n++){let s=n*1.57+w(1),r=w(.6,1.6);An(i.x+Math.cos(s)*r,i.z+Math.sin(s)*r,w(.5,1.4),.08+r*.09,n%2?pm:void 0,n%2?Ql(Math.cos(s),Math.sin(s)):void 0)}},drip(i,e,t){for(let n=0;n<16*t;n++)Vl(i.x+w(-.16,.16),i.y+w(-.3,.1),i.z+.1,w(-.5,.5)+e*.5,w(-.5,1),w(-.5,.5),w(.024,.044));An(i.x+w(-.2,.2),i.z-.2,w(.7,1.4),.3,2)}},Yx={bat:"arc arc spit jet clot sheet mist pop",perfect:"arc sheet pop clot jet",shotgun:"sheet sheet pop clot mist",blast:"pop clot sheet",rifle:"spit spit mist jet drip arc",bus:"pop clot sheet",knife:"jet drip arc clot"},LT={brute:1.35,guard:1.1,crawler:.65,courier:.9},Kx="";function ql(i,e,t,n,s,r,o){let a,l=(Yx[s]||Yx.bat).split(" ");do a=l[Math.random()*l.length|0];while(a===Kx&&l.some(c=>c!==a));return Kx=a,s!=="bat"&&s!=="perfect"&&s!=="knife"&&(n=n||w(-.7,.7)),Rm[a]({x:i,y:e,z:t},n*w(.55,1.15),[.4,.65,.9,1,1.25,1.7,2.3][Math.random()*7|0]*(LT[r]||1)*(mi?.65:1),o),a}var PT=(i,e)=>{i.b[e]?.scale.setScalar(.001)};function NT(i,e,t){ni(i,e,t,mi?95:160,8,[0,.8,0],2.3),ni(i,e+.3,t,mi?30:52,8.5,[0,.55,1.1],2.2),t<-2&&ni(i,1.5,-1.6,mi?24:42,6.5,[0,.8,0],1.9);for(let n=0;n<10;n++){let s=w(6.3),r=w(.4,3.6);An(Vt(i+Math.cos(s)*r,-4.2,4.2),t+Math.sin(s)*r,w(.6,1.7),.08+r*.09,n%3===0?pm:n%3===1?h_:void 0,n%3<2?Ql(Math.cos(s),Math.sin(s)):void 0)}["g_arm","g_leg","g_chest","g_arm","g_head"].forEach(n=>{let s=w(6.3),r=w(3,7);Li(n,i,e+w(-.2,.5),t,Math.cos(s)*r,w(4,8.5),Math.sin(s)*r)});for(let n=0;n<3;n++)yn(i+w(-.6,.6),e+w(-.3,.8),t+w(-.5,.5),w(2,3.6),w(.45,.9),.75,n%2?"#a0101a":"#6a0810")}var Zx=oe("gore"),$x=18,DT=0,om=null;function mm(i){if(!om){om=[0,1,2,3,4,5,6].map(e=>{let t=document.createElement("canvas");t.width=220,t.height=340;let n=t.getContext("2d"),s=(r,o,a,l=1)=>{n.beginPath(),n.ellipse(r,o,a,a*l,w(3),0,7),n.fill()};if(n.fillStyle="#7d0a10",e===4)for(let r=0;r<150;r++){let o=w(6.3),a=Math.random()**.7*106;s(110+Math.cos(o)*a,110+Math.sin(o)*a,w(.8,4.2))}else if(e===5)for(let r=0;r<70;r++){let o=w(190),a=-.75+w(-.22,.22);s(34+Math.cos(a)*o,190+Math.sin(a)*o,w(2,9)*(1.1-o/260),.45)}else if(e===6)for(let r=0;r<4;r++)n.lineCap="round",n.strokeStyle=`rgba(125,10,16,${w(.5,1)})`,n.lineWidth=w(9,17),n.beginPath(),n.moveTo(62+r*26,70+w(16)),n.quadraticCurveTo(70+r*25,130,56+r*27+w(16),196+w(50)),n.stroke(),s(62+r*26,66+w(12),w(9,14));else for(let r=0;r<12;r++){let o=w(6.3),a=w(30);s(110+Math.cos(o)*a,110+Math.sin(o)*a,w(12,34),w(.7,1.2))}for(let r=0;r<40;r++){let o=w(6.3),a=w(44,104);s(110+Math.cos(o)*a,110+Math.sin(o)*a,w(1.5,9))}for(let r=0;r<4;r++){let o=110+w(-42,42),a=w(3,7),l=w(70,185);n.beginPath(),n.moveTo(o-a,110),n.lineTo(o-a*.45,110+l),n.arc(o,110+l,a*.95,Math.PI,0,!0),n.lineTo(o+a,110),n.fill()}n.globalCompositeOperation="source-atop",n.fillStyle="rgba(255,120,110,.28)";for(let r=0;r<9;r++)s(110+w(-46,46),100+w(-46,40),w(2,7),.5);return t.toDataURL()});for(let e=0;e<$x;e++)Zx.appendChild(document.createElement("i"))}for(let e=0;e<i;e++){let t=Zx.children[DT++%$x],n=Math.random()<.7,s=n?Math.random()<.5?w(-8,20):w(80,108):w(20,80),r=n?w(110,230):w(46,96);t.style.cssText=`left:${s}%;top:${w(2,72)}%;width:${r}px;height:${r*1.545}px;background-image:url(${om[Math.random()*7|0]});--r:${w(-24,24)}deg;--t:${w(1.1,2.1).toFixed(2)}s`,t.className="",t.offsetWidth,t.className="on"}}var UT={100:"BERSERKER",150:"MEGA BERSERKER",200:"BLOODBATH",250:"INHUMAN",300:"LEGEND OF LINE 13"},p_=i=>`${i}!!|${UT[i]||"MEGA BERSERKER"}`;function m_(i){zh(p_(i),"gold",1.7),oe("slam").classList.remove("on"),of=vn.value,Kh=3,Ra=620,Rs=11,Rr=2.6,ec=12,Ze=7,nc=1,hn([40,30,40,30,160]),document.body.classList.add("rage"),se("slam2",{vol:1.1}),se("roar",{vol:.75,rate:1.25}),se("thunder",{vol:.7,delay:.1}),se("slam1",{vol:.8,delay:.75});for(let e=0;e<60;e++){let t=e%2?1:-1;Ji.push({x:t*w(.6,3.8),y:w(0,.6),z:w(-10,2),vx:-t*w(0,1.6),vy:w(3,9),l:w(.8,1.9)})}for(let e=0;e<12;e++)yn((e%2?1:-1)*w(1.6,3.8),w(.1,.8),w(-9,1),w(1.8,3.4),w(.5,1),.9,e%3?"#ff7a1a":"#ffd05a",0,0,!0)}var Ra=0,Rs=0,Rr=0,of=-9,Kh=0,ec=0;function am(i,e,t){let n=vn.value-of;if(!(Kh===3&&n<3)&&!(n<(i>Kh?1:[8,5,1.5][i]))){of=vn.value,Kh=i,Ra=[160,260,420][i],Rs=[3.5,6,9][i],Rr=[.7,1.1,1.7][i],ec=[3,6,10][i],Ze=Math.max(Ze,2.5+i*2),hn([25,20,40+i*40]),se("slam"+i,{vol:[.7,.85,1][i],rate:1}),Gh(),oe("slam").className="shout t"+i,Ni("slam",`<b>${e}</b><i>${t}</i>`);for(let s=0;s<10+i*8;s++){let r=s%2?1:-1;Ji.push({x:r*w(2.1,3.6),y:w(0,.5),z:w(-9,2),vx:-r*w(.1,1.4),vy:w(2.5,6.5),l:w(.7,1.5)})}for(let s=0;s<4+i*3;s++)yn((s%2?1:-1)*w(2.2,3.6),w(.2,.9),w(-7,1),w(1.4,2.8),w(.35,.7),.8,s%3?"#ff9a3a":"#ffd27a",0,0,!0)}}var Yt={t:9,z:null,from:new D,o:new Wt};{let i=new xn(Ss(Ii,"#ff4a2a",1)),e=new xn(Ss(Ii,"#fff2d8",1));i.scale.set(1.5,1.5,1),e.scale.set(.42,.42,1),Yt.o.add(i,e),Yt.o.visible=!1,Xe.add(Yt.o)}var Zh=[];function FT(i,e){if(Yt.o.visible){Yt.t+=i/.24;let t=Yt.z&&(wt.get(Yt.z.id)?.o.position||Yt.z.hp!==void 0&&!Yt.z.type&&it?.o.position)||Qi.set(Yt.from.x,0,-9),n=Math.min(1,Yt.t),s=Yt.o.position;s.set(ft(Yt.from.x,t.x,n),ft(1.55,1.1,n)+Math.sin(Math.PI*n)*.35,ft(Yt.from.z,t.z,n)),wn.position.copy(s),wn.intensity=Math.max(wn.intensity,90),yn(s.x,s.y,s.z,.55,.55,.55,"#ff9a7a",0,0,!1),Yt.t>1.6&&(Yt.o.visible=!1)}for(let t=Zh.length-1;t>=0;t--){let n=Zh[t];if(n.l-=i,n.z+=e,n.l<=0||n.z>8){Zh.splice(t,1);continue}Math.random()<i*26&&yn(n.x+w(-1.1,1.1),w(.1,.5),n.z+w(-.8,.8),w(.7,1.5)*Vt(n.l,.3,1),w(.3,.6),.8,Math.random()<.5?"#ff7a22":"#ffc04a",0,0,!0)}if(_&&_.berserk>0&&xe==="play"){let t=ae.b.handR.getWorldPosition(rf);for(let n=0;n<2;n++)Ji.push({x:t.x+w(-.2,.2),y:t.y+w(0,.7),z:t.z+w(-.2,.2),vx:w(-.6,.6),vy:w(.5,2.4),l:w(.25,.6)});Math.random()<i*22&&yn(Et+w(-.5,.5),w(.1,1.7),rc+.25,w(.7,1.4),w(.25,.5),.5,Math.random()<.5?"#ff6a1a":"#ffb63a",0,0,!0)}}var Ji=[],Aa=new qi(new ea(1,0),new qt({color:"#ffb347"}),90);Aa.frustumCulled=!1;Aa.count=0;Xe.add(Aa);function OT(i){for(;Ji.length>90;)Ji.shift();for(let e=Ji.length-1;e>=0;e--){let t=Ji[e];t.l-=i,t.vy-=5*i,t.x+=t.vx*i,t.y+=t.vy*i,t.z+=(t.vz||0)*i+(t.z<3?1.5*i:0),(t.l<=0||t.y<0)&&Ji.splice(e,1)}Ji.forEach((e,t)=>{let n=.03*Vt(e.l*2,0,1);Ta.compose(Qi.set(e.x,e.y,e.z),Xl.identity(),rf.set(n,n*(1+Math.abs(e.vy)*.45),n)),Aa.setMatrixAt(t,Ta)}),Aa.count=Ji.length,Aa.instanceMatrix.needsUpdate=!0}var po=[];function Li(i,e,t,n,s,r,o,a){let l=po.find(c=>c.life<=0&&c.n===i);if(!l){if(po.length>(mi?60:90))return;let c=di(i);Xe.add(c),l={o:c,n:i},po.push(l)}l.o.visible=!0,l.o.position.set(e,t,n),l.o.rotation.set(w(6),w(6),w(6)),Object.assign(l,{v:new D(s,r,o),w:new D(w(-11,11),w(-8,8),w(-11,11)),life:5,rest:!1,hits:0,dry:a})}var tc=[];function Jx(){let i=tc.find(e=>e.life<=0);if(!i){if(tc.length>14)return;i={o:di("casing")},Xe.add(i.o),tc.push(i)}i.o.visible=!0,i.o.position.set(Et+.22,1.3,-.35),i.v=new D(w(1.2,2.2),w(1.6,2.6),w(.1,.8)),i.life=1.6}var $s=new xn(Ss(Ii,"#ffd68a",0));Xe.add($s);var wa=new ht(new jo(.012,.012,1,5).rotateX(Math.PI/2),new qt({color:"#ffe9a8",transparent:!0,opacity:0,blending:cs,depthWrite:!1}));Xe.add(wa);var g_=Array.from({length:22},()=>{let i=new xn(new Xi({map:r_,color:"#9aa6b4",transparent:!0,opacity:0,depthWrite:!1}));return i.life=0,Xe.add(i),i});function yn(i,e,t,n,s,r,o="#9aa6b4",a=0,l=0,c){let u=g_.reduce((f,h)=>f.life<h.life?f:h);u.position.set(i,e,t),Object.assign(u,{s:n,life:s,max:s,k:r,vx:a,vz:l}),u.material.color.set(o),u.material.rotation=w(6),u.material.blending=c?cs:fr}var Ui=[],$h=(i,e,t=1)=>{wn.position.set(i,1.6,e),wn.intensity=260*t;for(let n=0;n<5;n++)yn(i+w(-.7,.7),w(.3,1.4),e+w(-.7,.7),w(1.6,2.8)*t,w(.35,.6),.95,n%2?"#ff8a30":"#ffd070",0,0,!0);for(let n=0;n<4;n++)yn(i+w(-.8,.8),w(.8,2),e+w(-.8,.8),w(2,3.2)*t,w(.9,1.5),.55,"#2a2624");Ze=Math.max(Ze,5*t)},Yl=new Nn({transparent:!0,depthWrite:!1,side:Pt,uniforms:{c:{value:new be("#ffc23c")},o:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform vec3 c; uniform float o; void main(){ float s = step(.5, fract(u.x*16.+u.y*.55)); float e = smoothstep(0.,.02,u.x)*smoothstep(1.,.98,u.x); gl_FragColor = vec4(mix(vec3(.04,.03,.02), c, s), e*o); }"}),af=new ht(new Pn(6.5,.26).rotateX(-Math.PI/2),Yl),jx=[new be("#ffc23c"),new be("#ff3a28")];af.renderOrder=3;Xe.add(af);var Xh=0;function BT(i){let e=_,t=e&&xe==="play"&&e.phase!=="dawn";Xh=Ke(Xh,t&&e.z.some(n=>!n.d\u00F8d&&n.d>.97&&n.kol!==e.kol)?1:0,14,i),Yl.uniforms.c.value.copy(jx[0]).lerp(jx[1],Xh),Yl.uniforms.o.value=Ke(Yl.uniforms.o.value,t?.62+.33*Xh:0,6,i),af.position.set(0,Em()?.15:.02,1.72),af.visible=Yl.uniforms.o.value>.02}function kT(i){BT(i);for(let e=fi.length-1;e>=0;e--){let t=fi[e];if(t.vy-=13*(t.g??1)*i,t.g<1){let n=Math.exp(-3.5*i);t.vx*=n,t.vy*=n,t.vz*=n}t.x+=t.vx*i,t.y+=t.vy*i,t.z+=t.vz*i,t.l-=i,xe!=="load"&&(t.x-Nt.position.x)**2+(t.y-Nt.position.y)**2+(t.z-Nt.position.z)**2<22&&(t.l=0),t.y<Pi(t.x)&&(t.l=0,Math.random()<.13&&An(t.x,t.z,.22+t.s*7)),t.l<=0&&fi.splice(e,1)}fi.forEach((e,t)=>{Qi.set(e.vx,e.vy,e.vz);let n=Qi.length();Xl.setFromUnitVectors(Xx,Qi.normalize());let s=e.s>.045;Ta.compose(Qi.set(e.x,e.y,e.z),Xl,rf.set(e.s*(s?.7+.4*Math.sin(t*2.4):1),e.s*(1+Math.min(n,s?3:9)*.28),e.s*(s?.75+.35*Math.cos(t*1.7):1))),jl.setMatrixAt(t,Ta)}),jl.count=fi.length,jl.instanceMatrix.needsUpdate=!0,ts.forEach((e,t)=>{e.g=Math.min(1,e.g+i*7),Xl.setFromAxisAngle(Xx,e.r);let n=e.g<0?0:e.s*(.5+.5*e.g);Ta.compose(Qi.set(e.x,Pi(e.x)+.004+t*25e-5,e.z),Xl,rf.set(n,1,n)),Zn.setMatrixAt(t,Ta),dm.array[t]=e.kind,Zn.setColorAt(t,CT.setRGB(e.c,e.c*e.c*.9,e.c*e.c*.9))}),Zn.count=ts.length,Zn.instanceMatrix.needsUpdate=dm.needsUpdate=Zn.instanceColor.needsUpdate=!0;for(let e of po){if(e.life<=0){e.o.visible=!1;continue}if(e.life-=i,e.rest)continue;e.v.y-=12*i,e.o.position.addScaledVector(e.v,i),e.o.rotation.x+=e.w.x*i,e.o.rotation.y+=e.w.y*i,e.o.rotation.z+=e.w.z*i;let t=Pi(e.o.position.x)+.08;!e.dry&&Math.random()<i*20&&ni(e.o.position.x,e.o.position.y,e.o.position.z,1,.6,[0,0,0]),e.o.position.y<t&&(e.o.position.y=t,e.hits++===0&&(e.dry||An(e.o.position.x,e.o.position.z,.7),se(e.dry?"clang":"thud",{vol:.18,rate:1.5})),e.v.multiplyScalar(.42),e.v.y=Math.abs(e.v.y)*.6,e.w.multiplyScalar(.45),e.v.length()<.5&&(e.rest=!0))}for(let e of tc){if(e.life<=0){e.o.visible=!1;continue}e.life-=i,e.v.y-=11*i,e.o.position.addScaledVector(e.v,i),e.o.rotation.x+=18*i,e.o.position.y<.03&&(e.o.position.y=.03,e.v.y=Math.abs(e.v.y)*.4,e.v.multiplyScalar(.6))}xe==="menu"?(wn.position.set(Ar.x-.9,2.3,Ar.z+1.1),wn.intensity=22):wn.intensity=Ke(wn.intensity,0,wn.intensity>120?9:15,i),$s.material.opacity=Ke($s.material.opacity,0,20,i),wa.material.opacity=Ke(wa.material.opacity,0,22,i);for(let e of g_){e.life>0&&(e.life-=i);let t=Vt(e.life/(e.max||1),0,1);e.material.opacity=e.k?e.k*Math.sin(Math.PI*Math.sqrt(t)):0,e.position.y+=i*.6,e.position.x+=(e.vx||0)*i,e.position.z+=(e.vz||0)*i,e.scale.setScalar((e.s||1)*(1.9-t))}for(let e of Ui)Math.random()<i*9&&yn(e.o.position.x+w(-.5,.5),w(1.6,2.6),e.o.position.z+e.dz,w(1.2,2),w(1,1.8),.5,"#26221f",w(-.2,.5))}var vn={value:0},x_=(i,e,t,n,s)=>{let r=new hl,o=new Pn(1,1);r.index=o.index,r.setAttribute("position",o.attributes.position),r.setAttribute("uv",o.attributes.uv);let a=new Float32Array(i*4);for(let c=0;c<i;c++)a.set([Math.random(),Math.random(),Math.random(),w(e,t)],c*4);r.setAttribute("s",new Ti(a,4)),r.instanceCount=i;let l=new ht(r,n);return l.frustumCulled=!1,l.renderOrder=s,l.onBeforeRender=()=>{},Xe.add(l),l},gm=new Nn({transparent:!0,depthWrite:!1,uniforms:{t:vn,o:{value:1},w:{value:0}},vertexShader:"attribute vec4 s; uniform float t,w; varying float a; void main(){ float f = fract(s.y - t*s.w); vec3 p = vec3((s.x-.5)*19., f*11., -s.z*27.+8.); p += vec3(.035+w*.13,.34,0.)*position.y*(.8+s.w); p.x += f*(.9+w*4.); vec4 m = viewMatrix*vec4(p,1.); m.x += position.x*.010*(1.+ -m.z*.055); a = (.12+.26*position.y)*smoothstep(30.,8.,-m.z)*smoothstep(1.2,3.,-m.z); gl_Position = projectionMatrix*m; }",fragmentShader:"varying float a; uniform float o; void main(){ gl_FragColor = vec4(.72,.82,.95,a*o); }"}),zT=x_(mi?520:900,.9,1.35,gm,8),__=new Nn({transparent:!0,depthWrite:!1,side:Pt,uniforms:{t:vn,o:{value:0}},vertexShader:"attribute vec4 s; uniform float t; varying vec2 u; varying float c; void main(){ float f = fract(s.y - t*.07*s.w); vec3 p = vec3((s.x-.5)*16.+sin(t*1.3+s.z*30.)*.7+f*2., f*7., -s.z*24.+6.); float a = t*3.*s.w+s.x*40.; vec2 q = mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*.17; p += vec3(q.x, q.y*sin(a*.7), q.y*cos(a*.7)); u = uv; c = s.x; gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"varying vec2 u; varying float c; uniform float o; void main(){ vec2 q = u*2.-1.; if (abs(q.x) > 1.-q.y*q.y) discard; gl_FragColor = vec4(mix(vec3(.62,.32,.10),vec3(.74,.52,.16),c),.9*o); }"}),GT=x_(mi?50:90,.7,1.4,__,8),y_=Array.from({length:7},(i,e)=>{let t=new xn(new Xi({map:r_,color:"#8fa6c0",transparent:!0,opacity:.2,depthWrite:!1,fog:!1}));return t.scale.set(17,5.5,1),t.position.set(w(-6,6),1.4,-15-e*5),t.renderOrder=5,Xe.add(t),t}),HT=(()=>{let i=document.createElement("canvas");i.width=64,i.height=128;let e=i.getContext("2d");e.font="900 122px Arial",e.textAlign="center",e.lineJoin="round",e.lineWidth=16,e.strokeStyle="#140a08",e.strokeText("!",32,108),e.fillStyle="#fff",e.fillText("!",32,108);let t=new ar(i);return t.colorSpace=bt,t})(),VT=Array.from({length:5},()=>{let i=new xn(new Xi({map:HT,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,fog:!1}));return i.renderOrder=9,i.visible=!1,Xe.add(i),i}),WT={brute:2.45,guard:2.2,crawler:1.05,courier:2.15,tyre:1.5},wr=new ht(Ys,Ma(Vh,"#ff4a30",0));wr.scale.set(1.15,1,17);wr.renderOrder=5;Xe.add(wr);var v_=-1,ac=0,Ze=0,lf=0,xe="load",$n=0,Cr=!0,Jh=1,jh=9,lc=50,Sa=new D(0,1,0),Ar=new D(0,3,-5),_n=new D,pn=new D;function Cm(){let i=innerWidth,e=innerHeight,t=i/e;En.setPixelRatio(Math.min(devicePixelRatio||1,mi?1.75:2)*Jh),En.setSize(i,e,!1),Es.scale.x=ws.scale.x=t>1.2?1.6:1,Nt.aspect=t,lc=t<.8?58:46,jh=Math.max(3.25/(Math.tan(lc*Math.PI/360)*t),8.6),Nt.updateProjectionMatrix(),Mm(),uf=""}addEventListener("resize",Cm);var Qh=i=>{let e=Nt.aspect>1;return pn.set(lf+Et*.6*i,jh*((e?.55:.6)-.18*i)+(_?.bus&&e?1.5:0),jh*(.8-.22*i)),_n.set(lf*.7+Et*.6*i,.3+.3*i+(it?.5:0),-(e?4.6:jh*.17)*(1-i)),lc};function XT(i){let e=Nt.aspect<.8,t=lc,n=4.5;if(lf=Ke(lf,Et*.16,5,i),xe==="intro")t=tA(),Ar.copy(pn),Sa.copy(_n),Nt.fov=t;else if(xe==="menu"){let r=Math.sin($n*.16)*.42-.18,o=e?5:4.6;pn.set(Math.sin(r)*o+(e?0:-1.1),1.2+.12*Math.sin($n*.3),.1-Math.cos(r)*o),_n.set(e?0:1.35,e?.78:1.18,.1),t=e?44:38,n=3}else if(xe==="leave"){Qh(0);let r=nn($n/3.2);pn.x-=1.6*r,pn.y-=1.2*r,pn.z-=1.2*r,_n.x-=1.6*r,_n.z-=7*r,n=2.4}else if(xe==="title"){t=Qh(0);let r=1-nn($n/1.9);pn.lerp(Qi.set(2.2,.9,-3.6),r*.9),_n.lerp(Qi.set(0,1.35,2),r*.9),n=30}else t=Qh(xe==="over"?nn($n/2.2):0);Cr&&xe!=="intro"&&(Ar.copy(pn),Sa.copy(_n),Nt.fov=t,Cr=!1),xe!=="intro"&&(Ar.lerp(pn,1-Math.exp(-n*i)),Sa.lerp(_n,1-Math.exp(-n*i)),Nt.fov=Ke(Nt.fov,t,5,i)),Ze=Ke(Ze,0,8,i);let s=Xn.wind*.025*Math.sin(vn.value*2.1);Nt.position.set(Ar.x+w(-1,1)*Ze*.05+s,Ar.y+w(-1,1)*Ze*.05,Ar.z),Rs=Ke(Rs,0,5,i),xe==="play"&&(Nt.fov-=Rs*.9),Nt.lookAt(Sa.x+w(-1,1)*Ze*.02+s,Sa.y,Sa.z),Nt.rotation.z+=Xn.wind*.006*Math.sin(vn.value*1.3),Nt.updateProjectionMatrix(),xe==="play"&&(Nt.fov+=Rs*.9)}var As=[],Gt=(i,e="#ffb52e",t=1500)=>{As.push({t:i,c:e,l:t,m:t}),As.length>3&&As.shift()},hn=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}},Tr=i=>(i-2)*.35,Ni=(i,e)=>{let t=oe(i);e!==void 0&&(t.innerHTML=e),t.classList.remove("on"),t.offsetWidth,t.classList.add("on")},qT={runner:"runner",brute:"brute",courier:"bikebell",guard:"brute",bride:"scream2"},Qx={oldman:"THE OLD MAN",raincoat:"THE GIRL IN THE RAINCOAT",nurse:"THE NURSE"},e_={inspector:"INSPECTOR: CHANGES LANE",guard:"GUARD: BREAK THE SHIELD",groom:"NEWLYWEDS: HIT BOTH",courier:"COURIER: VERY FAST",gasser:"PETROL: SHOOT IT"},t_=new Set,M_=()=>M_.b||=new Tn().setFromObject(fo.bus),Er=(i,e,t)=>Kt.hit(i,e,t)||Le.o.visible&&rm(M_(),Le.o.position.x,Le.o.position.z,Le.o.rotation.y,i,e,t);Np((i,e)=>Er(Yn(i),e+rc,.4));var ba={flare:["FLARE GUN","2 shots. Takes everyone around it","#ff6a3a"],hagle:["SHOTGUN","+2 shells","#ffb45a"],rifle:["AUTO RIFLE","14 rounds","#7af0dc"],liv:["REVIVE","One passenger comes back","#ff8a8a"],kaffe:["SLOW MOTION","Coffee","#e2ab70"],spray:["PUSH BACK","Fire extinguisher","#bfe6ff"],kniv:["KNIFE","The next one who gets grabbed stabs back","#e4edf2"],stopp:["FULL BACKUP","The bus is ready","#ff7a5a"]},YT={},KT=i=>YT[i]||=Ms(384,84,(e,t,n)=>{let[s,,r]=ba[i];e.font='900 50px "Roboto Condensed","Arial Narrow",Arial,sans-serif';let o=Math.min(t-40,e.measureText(s).width),a=(t-o)/2-18;e.fillStyle="rgba(12,9,7,.9)",e.beginPath(),e.roundRect?e.roundRect(a,4,o+36,n-8,12):e.rect(a,4,o+36,n-8),e.fill(),e.lineWidth=5,e.strokeStyle=r,e.stroke(),e.fillStyle=r,e.textAlign="center",e.textBaseline="middle",e.fillText(s,t/2,n/2+3,t-40)});function ZT(i){for(let e of pi)if(e.grab===i){delete e.grab;let t=e.o.position;e.dead=0,e.vx=(t.x<0?-1:1)*w(2.5,4),e.vz=w(1,3),e.vy=0,e.spin=w(-2,2),e.go("die",{once:!0,fade:.08,rate:1.3}),t.z<9&&ni(t.x,.9,t.z,40,5,[0,.7,.3],1.2)}}var Wl={oldman:[[.72,"clot"],[1.03,"jet"]],raincoat:[[.32,"spit"],[.57,"arc"],[.81,"spit"],[1.05,"pop"]],nurse:[[.33,"arc"],[.81,"jet"]]},$T={oldman:1.75,raincoat:1.5,nurse:1.35},S_=(i,e)=>{delete i.held,i.dead=0;let t=i.o.position;i.vx=(t.x-e.o.position.x)*1.6,i.vz=-w(1.6,2.6),i.vy=0,i.spin=w(-1,1),i.go("die",{once:!0,fade:.08})};function JT(i,e,t,n){let s=i.o.position,r=i.prey,o=i.side,a=Wl[i.name].at(-1)[0];for(i.t+=e,s.x=Ke(s.x,t-o*.12,8,e),s.z=Ke(s.z,n,8,e),i.o.rotation.y=Ke(i.o.rotation.y,Math.PI-o*(i.t<a+.3?.72:0),14,e);i.cut<Wl[i.name].length&&i.t>=Wl[i.name][i.cut][0];){let l=Wl[i.name][i.cut++][1],c=r?r.o.position:i.tyre||it?.o.position||s,u=i.low?.45:1.25;se("stab"+(Math.random()*3|0),{vol:1.05,pan:Vt(s.x*.3,-1,1)}),Ze=Math.max(Ze,2.2),hn(20),i.tyre||Rm[l]({x:c.x-o*.1,y:u,z:c.z+.15},o*.8,w(.7,1.5)*(mi?.65:1),r?.held===i?r:null),r&&r.held===i&&(i.cut===Wl[i.name].length?(S_(r,i),l==="jet"&&(r.spray=1.1,r.jet=3.6),se("splat1",{vol:.5})):r.go("hit",{once:!0,fade:.03,rate:1.5}))}i.t>=$T[i.name]&&(i.state="ok",i.o.rotation.y=Math.PI,i.prey=null)}var Ca={spawn(i){if(i.type==="tyre"){let n=di("tyre"),s=_.boss;n.position.set(Yn(i.kol),.6,Zs(i.d)),Xe.add(n),fn.set(i.id,{o:n,z:i,x0:it?it.o.position.x:0,t:0}),se("bounce",{pan:Tr(i.kol)});return}let e=Ea(TT[i.type]||i.type);e.z=i,e.off=w(-.1,.1),RT(e,i),e.x=Yn(i.kol)+e.off,e.d0=i.d,e.o.position.set(e.x+(i.side||0)*4.4,0,Zs(i.d)),e.wz=e.o.position.z,e.go(e.clip,{from:w(.8)}),wt.set(i.id,e);let t=qT[i.type]||"moan"+(Math.random()*4|0);(i.type==="courier"||i.type==="runner"||Math.random()<.5)&&se(t,{vol:i.type==="walker"?.2:i.type==="courier"?.7:.36,pan:Tr(i.kol),delay:w(.3)}),e_[i.type]&&!t_.has(i.type)&&_.intro===0&&(t_.add(i.type),Gt(e_[i.type],"#ff8a6a",2600))},push(i){let e=wt.get(i.id);e&&(e.push=.3,e.go("hit",{once:!0,fade:.04}),e.stun=.42)},hurt(i){let e=wt.get(i.id);if(e){e.go("hit",{once:!0,fade:.04,rate:1.6}),e.stun=.22;let t=e.o.position;ql(t.x,1.3,t.z+.2,0,"rifle","crawler"),se("hit1",{vol:.4})}},clang(i){let e=wt.get(i.id);se("clang",{vol:.5,rate:w(1.1,1.4)}),e&&yn(e.o.position.x,1.2,e.o.position.z+.6,.5,.18,.9,"#ffe6a0",0,0,!0)},unshield(i){let e=wt.get(i.id);if(!e)return;e.ex.shield&&(e.ex.shield.visible=!1);let t=e.o.position;Li("shield",t.x,1.2,t.z+.5,w(-3,3),w(3,5),w(-3,1),!0),se("clang",{vol:.9}),Ze=Math.max(Ze,2.6),Gt("SHIELD BROKEN")},swap(i){wt.get(i.id)&&se("whistle",{vol:.45,pan:Tr(i.kol)})},mad(i){se("scream",{vol:.6,pan:Tr(i.kol)}),Gt("NOW YOU MADE IT PERSONAL","#ff8a6a")},swing(i,e){ae.melee=!0,ae.gun="bat",ae.go("swing",{once:!0,fade:.03,from:.055}),ae.busy=.37;let t=wt.get(i.id)?.o.position||fn.get(i.id)?.o.position||it?.o.position||ae.o.position,n=i.type!=="tyre"&&!i.shield;if(se("swing",{vol:.4}),n){let s={pan:Tr(i.kol),rate:i.type==="brute"||!i.type?.78:void 0};se("splat"+(Math.random()*3|0),{...s,vol:e?1.25:1.05}),se("hit"+(Math.random()*3|0),{...s,vol:.5})}else se("bounce",{vol:.8,pan:Tr(i.kol)});(i.type==="brute"||!i.type)&&se("thud",{vol:.7}),Ze=Math.max(Ze,e?3.6:1.8),n&&ni(t.x,i.type==="crawler"?.45:1.5,t.z+.2,w(5,e?34:20),5,[-.7,.45,-.1],1.1),e?(se("perfect",{vol:.55,rate:1}),Gt("PERFECT","#8ff0dc",900),hn(25)):hn(14)},flare(i){ae.melee=!1,ae.gun="flare",ae.go("fire",{once:!0,fade:.03,rate:.9}),ae.busy=.42;let e=Yn(_.kol);Et=e,Yt.t=0,Yt.z=i,Yt.from.set(e+.28,1.55,-1.1),Yt.o.visible=!0,wn.position.set(e+.2,1.6,-1.3),wn.intensity=120,$s.position.set(e+.3,1.55,-1.1),$s.material.opacity=1,$s.scale.setScalar(2.4),yn(e+.3,1.55,-1.3,1.2,1,.5),se("flare",{vol:1}),Ze=Math.max(Ze,3),hn(30)},flareboom({kol:i,d:e}){let t=Yn(i),n=Zs(e);Yt.o.visible=!1,$h(t,n,1.25),wn.color.set("#ff7a4a"),se("bigboom",{vol:1.1}),hn([50,30,90]),Gt("KABOOM","#ff7a3a",1100),Rr=Math.max(Rr,1.5),Rs=Math.max(Rs,6),Ra=Math.max(Ra,130),Ze=8,An(t,n,2.4);for(let s=0;s<34;s++){let r=w(6.3),o=w(2,7);Ji.push({x:t,y:w(.3,1.2),z:n,vx:Math.cos(r)*o,vy:w(2,8),vz:Math.sin(r)*o,l:w(.6,1.5)})}for(let s=0;s<7;s++){let r=s*.9,o=w(.6,1.5);yn(t+Math.cos(r)*o,w(.2,.9),n+Math.sin(r)*o,w(1.4,2.4),w(.5,1),.9,s%2?"#ff5a22":"#ffc45a",0,0,!0)}Zh.push({x:t,z:n,l:2.6})},calm(){document.body.classList.remove("rage"),Gt("BACK TO WORK","#e0b080",900)},shotgun(i){ae.melee=!1,ae.gun="shotgun",ae.go("fire",{once:!0,fade:.03}),ae.busy=.3,n_(i,1),se("shotgun"),se("pump",{vol:.55,delay:.26}),setTimeout(Jx,330),Ze=4.6,hn([20,20,35])},rifle(i){ae.melee=!1,ae.gun="rifle",ae.go("fire",{once:!0,fade:.02,rate:2.2}),ae.busy=.14,n_(i,.55),se("rifle",{vol:.62}),Jx(),Ze=Math.max(Ze,1.3),hn(8)},kill(i,e,t){if(i.type==="tyre"){let c=fn.get(i.id);if(c&&it&&(e==="bat"||e==="perfect")){fn.delete(i.id),fn.set("b"+i.id,c),c.back=0,c.from=c.o.position.clone();return}c&&(fn.delete(i.id),Xe.remove(c.o),Li("tyre",c.o.position.x,.8,c.o.position.z,w(-5,5),w(4,7),w(-9,-4),!0));return}let n=wt.get(i.id);if(!n)return;wt.delete(i.id);let s=n.o.position,r=i.type==="crawler",o=r?.4:i.type==="brute"?1.5:1.25,a=e==="bat"||e==="perfect"?-1:0;if(e==="knife")return;if((t||Math.random()<.6)&&An(s.x,s.z-.3,t?2.2:w(.7,1.8)),(e==="shotgun"||e==="rifle")&&se("splat"+(Math.random()*3|0),{vol:.4,delay:.07,pan:Tr(i.kol)}),t&&(tf++,Bh()&&tm(),NT(s.x,o,s.z),tf%2&&mm(1),se("gore"+(Math.random()*2|0),{vol:e==="bat"||e==="perfect"?.95:.6,delay:e==="bat"||e==="perfect"?0:.08,pan:Tr(i.kol)}),Ze=Math.max(Ze,3.4)),n.ex.bike?.visible&&(n.ex.bike.visible=!1,Li("bike",s.x,.7,s.z,w(-3,3),w(3,6),w(-5,-1),!0)),n.ex.shield?.visible&&(n.ex.shield.visible=!1,Li("shield",s.x,1.2,s.z,w(-3,3),4,-3,!0)),e==="shotgun"||e==="blast"||i.type==="gasser"||t&&e!=="bus"||e==="bus"&&Math.random()<.45){let c=e==="bus"?2.1:e==="blast"||i.type==="gasser"?1.7:e==="shotgun"?1.35:1;["g_head","g_arm","g_arm","g_leg","g_leg","g_chest"].forEach((u,f)=>{r&&u==="g_leg"||Li(u,s.x+w(-.2,.2),o+[.45,.15,.1,-.6,-.6,0][f]*(r?.2:1),s.z,(w(-2.6,2.6)+a*2)*c,w(2,5.2)*c,w(-5.5,-1)*c)}),t&&ni(s.x,o,s.z,60,6,[a*.6,.6,-.7],1.35),ql(s.x,o,s.z,a,e,i.type),si(n);return}n.go("die",{once:!0,fade:.05,rate:e==="rifle"?1.2:1.05}),n.dead=0;let l=e==="bus"?4:1;if(n.vx=(a||(e==="bus"?w(-1,1):0))*w(1.2,2.2)*(i.type==="brute"?.4:1)*l,n.vz=-w(1.4,2.4)*l,n.vy=e==="bus"?w(3,6):0,n.spin=(a||w(-1,1))*w(.6,1.5)*l,pi.push(n),e==="perfect"||e==="bat"&&Math.random()<.3)n.b.head.scale.setScalar(.001),Li("g_head",s.x,r?.5:o+.4,s.z,a*w(3,5),w(3,5),w(-3.5,-1)),n.spray=w(.5,1);else if(Math.random()<.28){let c=Math.random()<.5?"L":"R";PT(n,"uarm"+c),Li("g_arm",s.x,o+.2,s.z,a*w(1,4)+w(-1,1),w(2,5),w(-4,-1))}ql(s.x,o+.2,s.z,a,e,i.type,n),An(s.x+n.vx*.34,s.z+n.vz*.3,w(.8,1.7),.34,Math.random()<.5?d_:mf,Ql(n.vx,n.vz))},boom(i){$h(Yn(i.kol),Zs(i.d)),se("boom"),hn([40,30,60]),Gt("BOOM","#ff8a4a",900)},gorefeast(){tf=0,vn.value-of>.9&&!Bh()&&(zh(),Rs=Math.max(Rs,5)),se("thunder",{vol:.35,rate:1.5}),se("gore0",{vol:1.1,rate:.8}),mm(4),hn([30,20,60])},combo(i){if(Gt(i+" IN A ROW","#8ff0dc"),i>=100)return m_(i);let e={10:"ON A ROLL",20:"NO BRAKES",30:"FULL SPEED",50:"UNSTOPPABLE",75:"OUT OF CONTROL"}[i];e&&am(i>=50?2:i>=20?1:0,e,i+" in a row")},multi(i){am(i===4?0:1,{4:"MULTIKILL",5:"MASSACRE",6:"CLEAN SWEEP"}[i],{4:"Four at once",5:"Five at once",6:"Backup got them all"}[i])},perfects(i){am(i>=8?2:i>=5?1:0,"PERFECT x"+i,"Dead on time")},lost(i,e){let t=Mt[e],n=wt.get(i.id);wt.delete(i.id);let s=fn.get(i.id);s&&(fn.delete(i.id),s.z={d:9},s.gone=1,fn.set("x"+i.id,s)),t.state="taken",t.t=0,t.go("taken",{once:!0,fade:.1}),n&&(n.grab=t,n.dead=0,pi.push(n),n.ex.bike&&(n.ex.bike.visible=!1),n.go(n.c.grab?"grab":"walk",{fade:.1})),se(e==="oldman"?"scream2":"scream",{vol:.95}),se("hit2",{vol:.7,delay:.25}),Ze=6,Ni("hurt"),hn([80,40,120,40,80]),Ni("scream",ma()?`<b>${Qx[e]}</b><i>got eaten. Hold the line!</i>`:`<b>NOBODY LEFT</b><i>${_.lv==="night"?"The bus is empty.":"The line is lost. Back to stop 1."}</i>`),_.over&&hA()},slip(i){let e=wt.get(i.id);e&&(wt.delete(i.id),e.grab=null,e.dead=0,pi.push(e))},stab(i,e){let t=Mt[e],n=wt.get(i.id),s=fn.get(i.id),r=t.slot>.5?-1:1;if(wt.delete(i.id),Object.assign(t,{state:"stab",t:0,cut:0,side:r,prey:n||null,low:i.type==="crawler"||!!s,tyre:null}),t.wear("knife",o=>{let a=new Wt;return a.add(di("knife")),a.position.set(0,.06,0),a.scale.setScalar(1.35),o.b.handR.add(a),a}),t.go(t.low?"stablow":"stab",{once:!0,fade:.08}),s&&(fn.delete(i.id),t.tyre={x:s.o.position.x,z:s.o.position.z},Xe.remove(s.o),Li("tyre",s.o.position.x,.5,s.o.position.z,w(-1,1),1.5,-1,!0),se("hiss",{vol:.7,delay:.3})),n){if(n.held=t,n.dead=0,pi.push(n),n.ex.bike&&(n.ex.bike.visible=!1),n.ex.shield?.visible){n.ex.shield.visible=!1;let o=n.o.position;Li("shield",o.x,1.2,o.z,r*3,4,-2,!0)}n.go(n.c.idle?"idle":"walk",{fade:.1,rate:1})}se("shing",{vol:.85}),Gt("STABBED BACK","#dfe8ee",1600),Ni("scream",`<b style="color:#9ff0c0">${Qx[e]}</b><i>stabbed it and survived</i>`),Ze=Math.max(Ze,2.5),hn([15,30,30])},back(i){let e=Mt[i];ZT(e),e.reset(),e.o.rotation.y=Math.PI,e.state="ok",e.o.position.set(e.slot*2.2,0,7.5),e.go("walk",{rate:2})},drop(i){let e=new Wt,t=di(i.type==="flare"?"p_hagle":"p_"+i.type),n={flare:"#ff5a2a",liv:"#ff5a5a",hagle:"#ffb45a",rifle:"#7af0dc",kaffe:"#d9a066",spray:"#bfe6ff",kniv:"#e4edf2",stopp:"#ff6a4a"}[i.type];e.add(t);let s=new ht(Ys,Ma(Ii,n,.75));s.scale.set(1.7,1,1.7),s.position.y=.02,s.renderOrder=3;let r=new xn(Ss(Ii,n,.42));if(r.scale.set(.7,3.4,1),r.position.y=1.3,e.add(s,r),["hagle","rifle","flare"].includes(i.type)){let a=i.type==="flare",l=di(a?"flaregun":i.type==="hagle"?"shotgun":"rifle");l.scale.setScalar(a?1.75:1.02),l.rotation.set(a?1.2:.35,0,Math.PI/2),l.position.set(a?.3:.4,a?.5:.47,.1),t.add(l)}let o=new xn(new Xi({map:KT(i.type),transparent:!0,depthTest:!1,depthWrite:!1,fog:!1}));o.renderOrder=8,o.position.y=1.25,e.add(o),e.scale.setScalar(1.12),t.rotation.y=w(-.5,.5),e.position.set(Yn(i.kol),Pi(Yn(i.kol)),Zs(i.d)),Xe.add(e),Di.set(i.id,{o:e,d:i,tag:o})},pickup(i){let e=Di.get(i.id);e&&(Xe.remove(e.o),Di.delete(i.id));let t=i.type,n=[ba[t][0],ba[t][2]];if(Gt(...n),hn([10,15,10]),Ni("got",`${["hagle","rifle","flare","kniv"].includes(t)?`<img src="assets/w_${{hagle:"shotgun",kniv:"knife"}[t]||t}.webp" alt="">`:""}<b style="color:${ba[t][2]}">${ba[t][0]}</b><i>${ba[t][1]}</i>`),t==="liv")se("heal",{rate:1});else if(t==="kaffe")se("slurp");else if(t==="spray"){se("spray");for(let s=0;s<9;s++)yn(Et+w(-2.4,2.4),w(.4,1.4),w(-3,-.4),w(1.4,2.4),w(.7,1.2),.8,"#eef6fc",w(-1,1),w(-7,-3))}else t==="kniv"?se("shing",{vol:.7}):se("pickup",{rate:1}),(t==="hagle"||t==="rifle")&&se("pump",{vol:.7,delay:.1}),t==="stopp"&&se("pling",{delay:.1})},dropgone(i){let e=Di.get(i.id);e&&(e.gone=1)},toss(i){let e=Di.get(i.id);e&&(e.fly=0,e.from=Mt.raincoat.o.position.clone()),Gt("SHOTGUN INCOMING","#ffb45a",2e3),se("swing",{vol:.5}),se("thud",{vol:.35,delay:.6,rate:1.5})},move(){se("step"+(Math.random()*2|0),{vol:.6})},lightning(){Xn.rain&&(nc=1,se("thunder",{vol:.8,delay:.35,rate:1}))},slowend(){Gt("BACK TO WORK","#e0b080",900)},charged(){Gt("BACKUP READY","#ff8a6a",2200),ic("ram",0)||Ni("scream","<b>BACKUP READY</b><i>Press BACKUP. The bus runs over everyone in the street.</i>"),se("pling",{rate:1.25})},bus(){go("ram",1),se("backup",{vol:1.15,rate:1}),Dt.blind("EXPRESS"),hn([30,60,200])},bump(){se("thud",{vol:.3,rate:1.3}),Ze=Math.max(Ze,1.2),hn(12)},hold(){Gt("HOLD THE DOORS","#8ff0dc",3e3),se("pling"),se("hiss",{delay:.3})},board(i){let e=Mt[i];e.state="board",e.t=0,Gt("ONE ABOARD","#8ff0dc",1200)},cleared(){cA()},boss(i,e){if(e==="enter")it=Ea("boss"),it.o.scale.setScalar(1.12),it.x=0,it.o.position.set(0,0,-30),it.go("walk"),Gt("THE DISPATCHER","#ff6a5a",3600),Ni("scream","<b>THE DISPATCHER</b><i>You are not on the roster.</i>"),se("roar",{vol:.7}),oe("bossbar").hidden=!1;else if(it){let t={roar:["roar",1.7],throw:["throw",1],aim:["idle",0],windup:["roar",1],charge:["walk",0],stun:["hit",.7],retreat:["walk",0]}[e];t&&(t[1]?it.go(t[0],{once:!0,rate:e==="throw"&&i.hp<i.max/2?1.25:e==="windup"?1.6:1}):it.go(t[0],{rate:e==="charge"?2.6:1})),(e==="roar"||e==="windup")&&se(e==="roar"?"roar":"roar2")}},aim(i,e){v_=i,ac=e?1.5:1.1,e?Gt("HIT HIM!","#ff6a5a",1300):_.told||(_.told=!0,Gt("HIT THE TYRES","#ffb52e",3e3),Ni("scream","<b>HIT THE TYRES</b><i>Stand in front of them. They fly back at him.</i>"))},bosshit(i,e){if(!it)return;let t=it.o.position;e==="rifle"?ni(t.x,1.9,t.z+.6,w(6,16),5,[0,.4,-.6],1.3):ql(t.x,1.9,t.z+.6,w(-.8,.8),e,"brute"),e!=="rifle"?(it.go("hit",{once:!0,fade:.04,rate:.8}),se("roar2",{vol:.8}),Ze=Math.max(Ze,4)):se("hit1",{vol:.35})},bossdead(){it&&(it.go("die",{once:!0,rate:.7}),it.dead=1,$h(it.o.position.x,it.o.position.z,1.3)),se("roar",{rate:.7}),se("boom",{delay:.5}),oe("bossbar").hidden=!0,bs=.001,Gt("SUNRISE","#ffe08a",4e3),Wn("dawn"),ac=0},leg(i,e){oe("fade").classList.add("on"),se("hiss"),co={n:i,f:e,t:.42}},go(){}},nc=0,co=null;function n_(i,e){wn.color.set("#ffcf86");let t=(wt.get(i.id)||fn.get(i.id)||it)?.o.position||ae.o.position,n=Yn(_.kol);Et=n,wn.position.set(n+.1,1.6,-1.2),wn.intensity=95*e,$s.position.set(n+.3,1.5,-1),$s.material.opacity=1,$s.scale.setScalar(e>.8?2.1:1.2),e>.8&&yn(n,1.5,-1.4,.9,.9,.4);let s=Math.max(.5,-1.1-t.z);wa.position.set(n,1.38,-1.1-s/2),wa.scale.set(1,1,s),wa.material.opacity=e>.8?.5:.95}Pp((i,...e)=>Ca[i]&&Ca[i](...e));var uo=.8,ui=0,qh=0,jT=(i,e)=>{let t=n=>Er(n,e+.3,.36)||Er(n,e-.5,.36)||Er(n,e-1.3,.36)||Er(n,e-2.4,.36)||Er(n,e-3.5,.36);if(!t(i))return i;for(let n=1;n<14;n++)for(let s of i>0?[-1,1]:[1,-1]){let r=i+s*n*.3;if(Math.abs(r)<2.8&&!t(r))return r}return i};function QT(i,e,t){let n=Ks?Ks.x:e&&!["menu","intro"].includes(xe)?Yn(e.kol):0,s=Et;xe!=="intro"&&(Et=Ks?Et+Vt(n-Et,-3.4*i,3.4*i):Ke(Et,n,26,i),Wh=Ke(Wh,(Et-s)/Math.max(i,.001),14,i),ae.o.position.x=Et,ae.o.position.y=Ke(ae.o.position.y,Pi(Et)-.008,22,i),ae.o.rotation.set(0,Math.PI-Vt(Wh*(Ks?.4:.05),-1.3,1.3),Vt(Wh*.022,-.22,.22)*-1),Ks&&Math.abs(Et-n)<.05&&(ae.o.visible=!1));let r=e&&xe==="play"?e.flares>0||e.shot?"flare":e.rifleAmmo>0?"rifle":e.shells>0?"shotgun":"bat":ae.gun||"bat",o=uo<.12&&xe!=="menu"&&!Ks;r!=="bat"&&!(ae.melee&&ae.busy>0)&&(ae.gun=r),ae.busy>0?ae.busy-=i:xe!=="intro"&&(ae.gun=r,xe!=="over"&&ae.go(r==="bat"?o?"idle":"walk":"gunwalk",{fade:.16,rate:Ks?2:xe==="menu"?.8:r!=="bat"&&o?.25:1.1})),Am.visible=ae.gun==="bat",Zl.visible=ae.gun==="shotgun",$l.visible=ae.gun==="rifle",Jl.visible=ae.gun==="flare",ae.mx.update(i);{let f=ae.gun!=="bat",h=ae.busy>0;qh=Ke(qh,f?h?-.42:-.68:0,h?26:9,i),Math.abs(qh)>.01&&ae.b.chest.rotateY(qh)}let a=e&&t&&e.z.some(f=>f.d>.82&&f.kol!==e.kol);if(xe!=="intro")for(let f of Ot){let h=Mt[f];if(h.state==="gone")continue;let d=h.o.position;if(h.state==="ok"){let p=xe==="menu",y=p?h.slot*1.35:jT(h.slot+Et*.22,d.z),m=p?1.35+(h.z0-2.6)*1.2:h.z0;d.x=Ke(d.x,y,Er(d.x,d.z-.8,.36)?9:2.4,i),d.z=Ke(d.z,m,2.2,i),h.go(a?"scared":o?"idle":"walk",{fade:.25,rate:d.z>m+.5?2:1})}else if(h.state==="stab")JT(h,i,h.slot+Et*.22,h.z0);else if(h.state==="board"){h.t+=i;let p=Le.o.position.x+1.35,y=Le.o.position.z+.3,m=p-d.x,g=y-d.z,v=Math.hypot(m,g);h.o.rotation.y=Math.atan2(m,g),h.go("walk",{rate:2.1}),v<.15||h.t>4?(h.state="gone",h.o.visible=!1,se("pling",{vol:.6})):(d.x+=m/v*Math.min(v,2.6*i),d.z+=g/v*Math.min(v,2.6*i))}else h.t+=i;h.ex.knife&&(h.ex.knife.visible=h.state==="stab"),d.y=Pi(d.x)-.008,d.z>11&&(h.o.visible=!1),h.mx.update(i)}let l=e&&e.slow>0?.5:1;for(let f of wt.values()){let h=f.z,d=Zs(h.d),p=f.o.position;f.push>0?(f.push-=i,p.z=Ke(p.z,d,14,i)):p.z=d,f.x=Ke(f.x,Yn(h.kol)+f.off,7,i);let y=h.side?1-nn((h.d-f.d0)/.2):0;if(p.x=f.x+(h.side||0)*4.4*y,p.y=Pi(p.x)-.008,y>0&&Kt.name==="bridge"){let m=(Math.abs(p.x)-5.3)/.85;p.y+=m>0?1.42-m*1.5:1.42*Math.exp(-m*m*2.2),f.o.rotation.x=.55*Math.exp(-m*m*2)}else f.o.rotation.x&&(f.o.rotation.x=0);if(f.stun>0)f.stun-=i;else if(t){let m=Math.max(.15,(d-f.wz)/Math.max(i,.001)-uo);f.v=Ke(f.v??m,m,6,i),f.go(f.clip,{rate:f.clip==="ride"?1.2*l:Vt(f.v/fm[f.name]*.92,.5*l,2.1)})}f.wz=d,f.o.rotation.y=y>.02?-h.side*1.2*y:Vt((Et-p.x)*.1,-.35,.35)*Vt(h.d,0,1),f.ex.shield?.visible&&(f.ex.shield.position.y=1.16+.02*Math.sin(vn.value*7)),(t||xe==="leave")&&f.mx.update(i)}for(let[f,h]of fn){if(h.back!==void 0){h.back+=i/.42;let p=Math.min(1,h.back),y=it?.o.position;if(!y||p>=1){Li("tyre",h.o.position.x,1.2,h.o.position.z,w(-4,4),w(3,6),w(-2,3),!0),se("bounce",{vol:.8}),Xe.remove(h.o),fn.delete(f);continue}h.o.position.set(ft(h.from.x,y.x,p),.8+Math.sin(Math.PI*p)*1.6+p*.6,ft(h.from.z,y.z,p)),h.o.rotation.x-=22*i;continue}h.t+=i;let d=h.o.position;h.gone?d.z+=9*i:d.z=Zs(h.z.d),d.x=ft(h.x0,Yn(h.z.kol??2),nn(h.t/.35)),h.gone&&(d.x=h.lx??(h.lx=d.x)),d.y=.6+Math.abs(Math.sin(h.t*5.2))*.7*Math.exp(-h.t*1.3),h.o.rotation.x+=9*i*l,d.z>12&&(Xe.remove(h.o),fn.delete(f))}for(let f=pi.length-1;f>=0;f--){let h=pi[f];h.dead+=i;let d=h.o.position;if(h.held&&h.held.state!=="stab"&&S_(h,h.held),h.held){let p=h.held;d.x=Ke(d.x,p.slot+Et*.22+p.side*.5,11,i),d.z=Ke(d.z,p.z0-.72,11,i),h.o.rotation.y=Ke(h.o.rotation.y,-p.side*.72,12,i),d.y=Pi(d.x)-.008}else if(h.grab!==void 0){let p=h.grab;p?(d.x=Ke(d.x,p.o.position.x+.1,7,i),d.z=Ke(d.z,p.o.position.z-.55,7,i),h.dead>.3&&h.dead<2.4&&Math.random()<i*26&&ni(p.o.position.x,.6,p.o.position.z,3,2.6,[0,.6,0]),Math.random()<i*2.5&&An(p.o.position.x+w(-.4,.4),p.o.position.z+w(-.4,.4),1.2,0,Math.random()<.6?mf:d_)):d.z+=2*i,h.o.rotation.y=Ke(h.o.rotation.y,0,5,i),d.y=Pi(d.x)-.008}else{let p=Math.exp(-h.dead*4.2);d.x+=h.vx*p*i,d.z+=h.vz*p*i,h.o.rotation.y+=h.spin*p*i,d.y=Pi(d.x)-.008+(h.vy?Math.max(0,h.vy*h.dead-7*h.dead*h.dead):0),h.spray>0&&(h.spray-=i,Math.sin(h.dead*21)>-.35&&ni(d.x,Vt(1.5-h.dead*2.2,.2,1.5),d.z-h.dead*.8,h.jet?3:2,h.jet||2.6,[0,1,0]))}h.mx.update(i),(d.z>11||h.dead>14)&&(pi.splice(f,1),si(h))}for(let[f,h]of Di){if(h.o.position.x=Yn(h.d.kol),h.o.position.z=h.gone?h.o.position.z+ui:Zs(h.d.d),h.o.position.y=Pi(h.o.position.x),h.fly<1){h.fly=Math.min(1,h.fly+i/.6);let d=h.fly;h.o.position.x=ft(h.from.x,h.o.position.x,d),h.o.position.z=ft(h.from.z,h.o.position.z,d),h.o.position.y+=Math.sin(Math.PI*d)*1.9}{let d=Vt(1-h.o.position.z*.075,1,2.6);h.tag.scale.set(1.5*d,.328*d,1),h.tag.position.y=1.05+.2*d,h.tag.material.opacity=h.gone?0:1}h.o.position.z>9&&(Xe.remove(h.o),Di.delete(f))}if(it){let f=e&&e.boss;f&&(it.x=Ke(it.x,Yn(f.kol)*(["aim","throw"].includes(f.state)?.55:1),f.state==="windup"?6:3,i),it.o.position.set(it.x,0,Math.min(1.2,Zs(f.d)-.5)),it.o.rotation.y=Vt((Et-it.x)*.08,-.3,.3),f.state==="charge"&&Math.random()<i*14&&(Ze=Math.max(Ze,1.8),se("thud",{vol:.4}))),it.mx.update(i)}ac-=i,wr.material.opacity=Ke(wr.material.opacity,ac>0?.55+.35*Math.sin(vn.value*22):0,14,i),wr.visible=wr.material.opacity>.02,wr.position.set(Yn(Math.max(0,v_)),.06,-6.5);let c=e&&e.bus,u=Dt.o;if(c&&t){let f=c.t,h=Vt(f/Ri,0,1),d=f<Ri?ft(17,1.5,h):Eh(f);u.visible=!0;let p=f<Ri?2.35*(h<.62?1:1-nn((h-.62)/.38)):0;u.position.set(0,p,d-3.2),u.rotation.set(0,Math.PI+(f<Ri?0:1.32*nn((f-Ri)/330)),0),Dt.lights(!0,!0),f>Ri&&!Dt.hit&&(Dt.hit=!0,Ze=11,$h(0,-2,.7)),f>Ri&&(Ze=Math.max(Ze,4),Math.random()<.8&&yn(w(-3,3),.4,d-2,w(1.4,2.4),.7,.6,"#8d96a0"),Math.random()<.7&&yn(w(-4,4),.3,d-3,.5,.2,1,"#ffd070",0,0,!0))}else xe!=="intro"&&(u.visible=!1,Dt.hit=!1)}function eA(i){for(let e of ts)e.z+=i;for(let e=ts.length-1;e>=0;e--)ts[e].z>12&&ts.splice(e,1);for(let e of pi)e.o.position.z+=i;for(let e of Ot)Mt[e].state==="taken"&&(Mt[e].o.position.z+=i);for(let e of po)e.life>0&&(e.o.position.z+=i);for(let e of tc)e.life>0&&(e.o.position.z+=i);if(xe!=="intro")for(let e of Ui)e.o.position.z+=i;it?.dead&&(it.o.position.z+=i),Is.visible&&!(_&&xe!=="intro"&&!_.done&&Le.stop)&&(Is.position.z+=i)}var Ia="in",Oe=0,Cs=0,Kn=null,Ir=[],cf={},ut=(i,e,t)=>{!cf[i]&&Oe>=e&&(cf[i]=1,t())},Ht=(i,e)=>{oe("cap").innerHTML=i||"",oe("cap").className=i?"on"+(e?" big":""):""},dn={hit:8.35,out:9.25,up:14.4,end:17.6};function Im(){Ia="in",so(0),mo("city"),dc(),xe="intro",Oe=0,Cs=11,cf={},Ir.forEach(si),Ir=[],["title2","scream","hurt"].forEach(i=>oe(i).classList.remove("on")),oe("bossbar").hidden=!0,gf(),document.body.classList.remove("playing"),document.body.classList.add("film"),ys(),Wn("quiet");for(let i of Ot)Mt[i].o.visible=!1;ae.o.visible=!1,Dt.o.visible=!0,Dt.o.position.set(0,0,0),Dt.o.rotation.set(0,Math.PI,0),Dt.blind("13 CENTRUM"),Cr=!0,Kn&&si(Kn),Kn=Ea("walker"),Kn.mesh.material=hi.walker[2],Kn.o.position.set(.2,0,-92),Kn.go("idle"),Ui.length=0,l_(w(30))}function tA(){if(Ia==="out")return iA();let i=Nt.aspect<.8,e=Oe;if(e<5.4){let n=nn(e/5.4);return pn.set(ft(3.9,2,n),ft(3.4,1.15,n),ft(-15,-9.6,n)),_n.set(0,1.9,-2.5),i?52:38}if(e<dn.hit)return pn.set(-.45,1.95+.02*Math.sin(e*19),-5.15),_n.set(.05,1.45,-16),i?62:48;if(e<dn.up){let n=nn((e-dn.out)/5);return pn.set(ft(2.5,1.7,n)*(i?1:1.2),ft(.5,.95,n),ft(-6,-4.7,n)),_n.set(i?.1:-.5,ft(1.7,1.42,n),-.6),i?50:40}let t=nn((e-dn.up-.7)/(dn.end-dn.up-.7));return Qh(0),pn.lerp(Qi.set(.95,1.75,2),1-t),_n.lerp(Qi.set(-.1,1.15,-9),1-t),ft(i?56:44,lc,t)}function nA(i){if(Ia==="out")return sA(i);Oe+=i,Uh(Oe);let e=Dt.o;if(ut("c1",.7,()=>Ht("<i>23:47</i>Line 13. Last departure.")),ut("c2",5,()=>Ht()),ut("c3",5.7,()=>Ht("Someone is standing in the road.")),ut("br",7.15,()=>{Ht(),se("brake"),se("horn",{vol:.7})}),Oe>7.15&&Oe<dn.hit&&(Cs=Ke(Cs,6.5,1.6,i)),ut("hit",dn.hit,()=>{se("crash"),se("hit0"),oe("black").classList.add("cut"),hn([60,40,200]),Cs=0,si(Kn),Kn=null,e.position.set(-3.5,0,3.3),e.rotation.set(0,Math.PI-.2,0),Ui.push({o:e,dz:-3.6}),pf(),An(.4,-3.6,2.6),An(-.3,-5,1.8)}),ut("sc",dn.out,()=>{oe("black").classList.remove("cut"),ae.o.visible=!0,ae.o.position.set(.55,0,-1.7),ae.o.rotation.y=-.05+Math.PI,ae.o.rotation.y=.25+Math.PI,ae.o.rotation.y=Math.PI*0+.18+Math.PI,ae.o.rotation.y=2.85,ae.go("ready",{once:!0,rate:1e-4}),se("hiss",{vol:.8}),Ot.forEach((t,n)=>{let s=Mt[t];s.o.visible=!0,s.o.position.set([-.55,1.7,2.4][n],0,[.9,1.2,.3][n]),s.o.rotation.y=3,s.go("scared",{from:n*.3})})}),ut("bl",10.3,()=>{Dt.blind("LAST BUS"),se("pling")}),ut("c4",10.9,()=>Ht("Everybody off.",1)),ut("bat",11.5,()=>{ae.go("ready",{once:!0,rate:.75}),se("swing",{vol:.4,delay:.9,rate:.8})}),ut("c5",12.7,()=>Ht("Stay behind me.",1)),ut("c7",dn.up+.7,()=>Ht("Hold the line!",1)),ut("c6",dn.up,()=>{Ht(),ae.go("idle",{fade:.4}),ae.o.position.set(.1,0,rc-.5),ae.o.rotation.y=Math.PI,Ot.forEach(t=>Mt[t].o.position.set(Mt[t].slot*1.5,0,Mt[t].z0+.8)),Ir=[[-1.6,-13,"walker"],[.7,-15.5,"walker"],[2.2,-19,"runner"],[-.5,-21,"brute"],[-2.6,-23,"walker"],[1.4,-26,"walker"]].map(([t,n,s],r)=>{let o=Ea(s);return o.o.position.set(t,Pi(t),n),hi[s]&&(o.mesh.material=hi[s][r%hi[s].length]),o.go(s==="runner"?"idle":"walk",{from:r*.17}),o}),se("moan1",{vol:.5}),se("moan2",{vol:.4,delay:.7})}),Oe<dn.hit)ui=Cs*i,e.position.y=.012*Math.sin(Oe*23),e.rotation.x=Oe>7.15?.018:0,Kn&&(Kn.o.position.z+=ui,Oe>5.4&&Oe<5.5&&(Kn.o.position.z=-34),Kn.mx.update(i)),es.position.set(0,1.1,-4.8),es.target.position.set(0,.7,-20),es.intensity=150;else{ui=0,es.intensity=0,ae.c.ready.timeScale<.01&&(ae.c.ready.time=0);let t=nn((Oe-dn.up)/2.4);Oe>dn.up&&(ae.o.position.x=Ke(ae.o.position.x,0,3,i),ae.o.position.z=Ke(ae.o.position.z,rc,3,i),Ot.forEach(n=>{let s=Mt[n];s.o.position.x=Ke(s.o.position.x,s.slot,3,i),s.o.position.z=Ke(s.o.position.z,s.z0,3,i),s.o.rotation.y=Ke(s.o.rotation.y,Math.PI,5,i),s.go("walk",{fade:.3})}),ae.o.rotation.y=Ke(ae.o.rotation.y,Math.PI,5,i));for(let n of Ir)n.mx.update(i),n.o.position.z+=.5*i;Ot.forEach(n=>Mt[n].mx.update(i));for(let n of Ot)Mt[n].o.position.y=0}Dt.lights(Oe<dn.hit||Math.sin(Oe*13)>-.2,Oe>dn.hit),Oe>=dn.end&&Pm()}var Ce={road:5.2,gate:10.4,yard:15.4,shut:19,face:21.6,all:25.4,end:28.6},Fn=[],xm=null;function Lm(i){if(!o_)return i();Ia="out",xm=i;let e=_?{..._.folk}:{};so(0),mo("base"),dc(),xe="intro",Oe=0,Cs=12.4,cf={},Ir.forEach(si),Ir=[],Le.o.visible=!1,Is.visible=!1,Ui.length=0,pf(),["title2","scream","hurt","slam","got"].forEach(t=>oe(t).classList.remove("on")),oe("bossbar").hidden=!0,gf(),document.body.classList.remove("playing","feasting","slow"),document.body.classList.add("film"),ys(),Dh("out"),Wn("quiet");for(let t of Ot)Mt[t].o.visible=!1,Mt[t].here=e[t]!=="lost";ae.o.visible=!1,ae.gun="bat",Am.visible=!0,Zl.visible=$l.visible=Jl.visible=!1,Dt.o.visible=!0,Dt.o.position.set(0,0,0),Dt.o.rotation.set(0,Math.PI,0),Dt.blind("SAFE ZONE"),Kt.root.position.z=-62,Kt.leaf[0].position.x=-3.3,Kt.leaf[1].position.x=3.3,Cr=!0,oe("black").classList.remove("cut"),Fn=[[-1.75,-4.7,2],[2,-4.5,-2],[-2.15,-6.6,1.85],[2.45,-6.4,-1.85],[-4.6,-3.2,1.3],[4.9,-13.5,-.9],[-4.4,-14.5,.7]].map(([t,n,s],r)=>{let o=Ea("soldier");return o.mesh.material=hi.soldier[0],o.o.position.set(t,0,n),o.o.rotation.y=s,o.o.visible=!1,o.home=[t,n,s],o.wear("rifle",a=>{let l=new Wt,c=di("rifle");return l.add(c),c.rotation.z=2.25,l.position.set(.02,.02,.235),l.scale.setScalar(1.25),a.b.chest.add(l),l}),o.eyes=o.wear("eyes",a=>{let l=new Wt;for(let c of[-1,1]){let u=new xn(Ss(Ii,"#ffd24a",1));u.scale.set(.046,.046,1),u.position.set(c*.0345,.106,.09),l.add(u)}return a.b.head.add(l),l}),o.eyes.visible=!1,o.go("idle",{from:r*.41}),o})}function iA(){let i=Nt.aspect<.8,e=Oe,t=Kt.root.position.z;if(e<Ce.road){let s=nn(e/Ce.road);return pn.set(ft(4.4,2.7,s),ft(.9,1.9,s),ft(-17,-11.5,s)),_n.set(-.2,1.7,-2),i?54:40}if(e<Ce.gate){let s=nn((e-Ce.road)/(Ce.gate-Ce.road));return pn.set(ft(i?1.2:3.4,.5,s),ft(3.6,5.4,s),ft(12.5,9.5,s)),_n.set(0,ft(3.4,3,s),-16),i?60:44}if(e<Ce.yard){let s=nn((e-Ce.gate)/(Ce.yard-Ce.gate));return pn.set(ft(1.1,.35,s),ft(2.3,1.75,s),ft(-13.2,-10.9,s)),_n.set(.2,1.3,-2),i?54:40}if(e<Ce.shut){let s=nn((e-Ce.yard)/(Ce.shut-Ce.yard));return pn.set(ft(1.9,1.6,s),ft(2.1,1.95,s),ft(-7.4,-6.6,s)),_n.set(i?.5:.9,2.3,16),i?58:44}if(e<Ce.face){let s=Fn[1].o.position,r=nn((e-Ce.shut)/(Ce.face-Ce.shut));return pn.set(s.x-.55,1.58,s.z-ft(1.55,.92,r)),_n.set(s.x+.02,1.69,s.z),i?40:30}let n=nn((e-Ce.face)/(Ce.all-Ce.face));return pn.set(ft(-.6,.2,n),ft(3.3,2.6,n),ft(-15.5,-12.2,n)),_n.set(.3,1,-3),i?62:46}function sA(i){En.toneMappingExposure=Ke(En.toneMappingExposure,Oe<Ce.gate?1.16:Oe<Ce.yard+1.5?1.75:Oe<Ce.shut?1.15:1.05,Oe<Ce.gate+.1?40:1.6,i),Oe>Ce.gate&&Oe<Ce.gate+.1&&(En.toneMappingExposure=1.75),Oe+=i,Uh(Oe,"out");let e=Dt.o,t=Kt,n=Oe>=Ce.gate,s=Ot.filter(o=>Mt[o].here),r=(o,a,l,c)=>{let u=Math.atan2(a-o.position.x,l-o.position.z)-o.rotation.y;u=Math.atan2(Math.sin(u),Math.cos(u)),o.rotation.y+=u*(1-Math.exp(-c*i))};if(ui=0,es.intensity=0,t.wave(vn.value),ut("o1",.8,()=>Ht("<i>06:12</i>One bus made it out of Oslo.")),ut("o2",4.7,()=>Ht()),ut("o3",Ce.road+.5,()=>Ht("The army base. They say it is safe.")),ut("o4",Ce.gate-.3,()=>Ht()),!n){let o=Oe<5.6?12.4:Math.max(0,12.4-(Oe-5.6)*7.8);Cs=Oe>9?Ke(Cs,4.2,2.2,i):o,t.root.position.z+=Cs*i,e.position.y=Cs>1?.012*Math.sin(Oe*23):0,e.rotation.x=Oe>5.6&&Oe<7.3?.012:0;let a=nn((Oe-7.2)/2)*3.15;t.leaf[0].position.x=-3.3-a,t.leaf[1].position.x=3.3+a}if(ut("o5",6,()=>se("brake",{vol:.35,rate:.8})),ut("o6",7.2,()=>se("metalgate",{vol:.8})),ut("gu",Ce.road,()=>Fn.slice(0,2).forEach((o,a)=>{o.o.visible=!0,o.o.position.set(a?4.6:-4.6,0,-13.6),o.o.rotation.y=a?-.25:.25})),ut("yard",Ce.gate,()=>{t.root.position.z=47,t.leaf[0].position.x=-6.45,t.leaf[1].position.x=6.45,e.position.set(-3.1,0,5.6),e.rotation.set(0,Math.PI-.05,0),se("hiss"),ae.o.visible=!0,ae.o.position.set(.55,0,-2.2),ae.o.rotation.y=Math.PI,ae.go("idle"),s.forEach((o,a)=>{let l=Mt[o];l.o.visible=!0,l.o.position.set([1.75,-.55,1.25][a],0,[-1.4,-1.1,.2][a]),l.o.rotation.y=Math.PI,l.go("idle",{from:a*.7})}),Fn.forEach(o=>{o.o.visible=!0,o.o.position.set(o.home[0],0,o.home[1]),o.o.rotation.y=o.home[2]})}),ut("sa",Ce.gate+.9,()=>Fn.slice(0,4).forEach((o,a)=>o.go("salute",{once:!0,rate:.92+.05*a}))),ut("o7",Ce.gate+1.3,()=>Ht(s.length===3?"Everyone made it.":s.length===2?"Two of them made it.":"One of them made it.")),ut("id",Ce.gate+4,()=>Fn.slice(0,4).forEach(o=>o.go("idle",{fade:.3}))),ut("o8",Ce.gate+3.4,()=>Ht("You are safe now.",1)),ut("o9",Ce.yard,()=>{Ht(),Fn.forEach((o,a)=>{o.o.visible=a>4})}),Oe>Ce.yard&&Oe<Ce.shut){let o=(1-nn((Oe-Ce.yard-.3)/2.5))*3.15;t.leaf[0].position.x=-3.3-o,t.leaf[1].position.x=3.3+o,ae.o.position.set(.55,0,-4.1);for(let a of[ae.o,...s.map(l=>Mt[l].o)])Oe>Ce.yard+.5&&r(a,0,24,3.2)}if(ut("g2",Ce.yard+.25,()=>se("metalgate",{vol:1})),ut("g3",Ce.yard+2.75,()=>{se("clang",{vol:.9,rate:.6}),se("thud",{vol:1,rate:.6}),Ze=2.5,hn(60)}),ut("o10",Ce.yard+1.4,()=>Ht("Who shut the gate?")),ut("o11",Ce.shut-.15,()=>Ht()),ut("turn",Ce.shut,()=>{Fn.forEach((o,a)=>{o.o.visible=!0,o.mesh.material=hi.soldier[1],o.eyes.visible=!0,a%3!==1&&(o.ex.rifle.visible=!1)}),Fn[1].o.rotation.y=-.35}),Oe>Ce.shut&&Oe<Ce.face){let o=Fn[1],a=nn((Oe-Ce.shut-.35)/1.25);o.o.rotation.y=ft(-.35,-2.75,a)}if(ut("mo",Ce.shut+.9,()=>se("moan1",{vol:.8,rate:.75})),ut("all",Ce.face,()=>{se("roar",{vol:.5}),ae.o.position.set(.45,0,-3.6),ae.o.rotation.y=Math.PI,ae.go("ready",{once:!0,rate:.9}),s.forEach((o,a)=>{let l=Mt[o];l.o.position.set([1.55,-.55,.75][a],0,[-2.2,-2,-1.3][a]),l.o.rotation.y=Math.PI+[.4,-.4,0][a],l.go("scared",{from:a*.3})}),Fn.forEach((o,a)=>{let[l,c]=[[-3.9,-6.9],[3.7,-6.6],[-2.2,-9.2],[2.6,-9],[-5.2,-3.4],[5.4,-3.8],[.3,-10.2]][a];o.o.position.set(l,0,c),o.o.rotation.y=Math.atan2(.4-o.o.position.x,-2.6-o.o.position.z),o.ex.rifle.visible=!1,o.go("walk",{from:a*.23,rate:.9})}),se("moan2",{vol:.6})}),Oe>Ce.face)for(let o of Fn){let a=o.o.position,l=Math.hypot(.4-a.x,-2.6-a.z);l>1.7&&(a.x+=(.4-a.x)/l*.62*i,a.z+=(-2.6-a.z)/l*.62*i)}ut("o12",Ce.face+.9,()=>Ht("Everybody back on the bus.",1)),ut("ho",Ce.all-.5,()=>{se("horn",{vol:.8})}),ut("bl",Ce.all,()=>{Ht(),oe("black").classList.add("cut"),se("engine",{vol:.7,rate:1.1}),se("slam1",{vol:.8})}),ut("o13",Ce.all+.5,()=>Ht("<i>Now running</i>NIGHT BUS",1)),ae.mx.update(i),s.forEach(o=>Mt[o].mx.update(i)),Fn.forEach(o=>{o.o.visible&&o.mx.update(i)}),Dt.lights(Oe<Ce.gate||Oe>Ce.face,Oe>Ce.gate),Oe>=Ce.end&&Pm()}function rA(){Ol(.4),oe("black").classList.remove("cut"),Ht(),Fn.forEach(si),Fn=[],Dt.o.visible=!1;for(let e of Ot)Mt[e].o.visible=!0;document.body.classList.remove("film"),Ia="in";let i=xm;xm=null,xe="leave",i()}function Pm(){if(xe!=="intro")return;if(Ia==="out")return rA();Ol(Oe<dn.end?.3:.9),oe("black").classList.remove("cut"),Ht(),Kn&&(si(Kn),Kn=null),Ir.forEach(si),Ir=[],document.body.classList.remove("film");try{localStorage.setItem(Nm+"intro","1")}catch{}let i=Oe<dn.end;cc(0,null,0,!i)}var Nm="nis-",ic=(i,e)=>{try{let t=localStorage.getItem(Nm+i);return t===null?e:JSON.parse(t)}catch{return e}},go=(i,e)=>{try{localStorage.setItem(Nm+i,JSON.stringify(e))}catch{}},Bt={run:ic("run",{})||{},done:!!ic("done",!1),diff:Vt(ic("diff",1)|0,0,2)};if(ic("pace",0)!==2){let i=Bt.run;for(let e of["trip","night"])delete i[e+0],i[e+1]&&(i[e+0]=i[e+1]),delete i[e+1],i[e+2]&&(i[e+1]=i[e+2]),delete i[e+2];go("run",i),go("pace",2)}var sc=0,oA=null,Dm=!1,aA=["Hold the line. Every zombie that gets past eats a passenger.","The replacement bus made it four hundred metres.","The next one ran out of road.","This driver took the scenic route. Once.","End of the line. Something is still on shift."];function cc(i,e,t,n){ys(),oA=e,sc=t,so(i,e?{...e}:null,t,Bt.diff),mo(_.theme),dc(),document.body.classList.remove("film"),Ui.length=0,Le.stop=!1,As.length=0,oe("bossbar").hidden=!0,oe("fade").classList.remove("on"),["scream","hurt"].forEach(s=>oe(s).classList.remove("on")),ef="",Kl=0,Ze=0,co=null,ac=0,gf(),Wn("game",_.L.song),Fh(0),fc=0,xe="play",Dt.o.visible=!1,i!=="night"?(Le.o.visible=!0,Le.o.position.set(-3.5,0,n?3.3:8.5),Le.o.rotation.set(0,Math.PI-.2,0),Le.blind("LAST BUS"),Le.lights(!1,!0),Le.wreck=!0,Ui.push({o:Le.o,dz:-3.6}),n?(Cr=!1,Ni("scream","<b>HOLD THE LINE!</b><i>Every zombie that gets past eats a passenger.</i>")):(xe="play",_m=0,oe("title2").innerHTML=`<canvas id="t2" width="300" height="60"></canvas><i>${aA[i]||"Nothing gets past."}</i>`,i_(`${i+1} ${_.L.name}`),Ni("title2"),Cr=!0)):(_m=0,oe("title2").innerHTML='<canvas id="t2" width="300" height="60"></canvas><i>It never stops. Neither do you.</i>',i_("NIGHT BUS"),Ni("title2"),Cr=!0),Nh(_.L.song)}var i_=i=>Bl(oe("t2"),Math.max(70,ao(i)+6),11,e=>ti(e,i,3,2)),_m=9;function lA(){let i=_;if(!i||i.lv==="night")return;let e=-(i.L.len-i.road)-.4;if(i.L.boss){Kt.gate&&(Kt.gate.position.z=Math.min(-26,e-26)),i.phase==="dawn"&&!Le.stop&&(Le.stop=!0,Le.wreck=!1,Ui.length=0,Le.o.visible=!0,Le.o.position.set(-3.1,0,34),Le.o.rotation.set(0,Math.PI,0),Le.blind("13 HOME"),Le.come=1,se("horn",{delay:1.2})),Le.come&&(Le.o.position.z=Ke(Le.o.position.z,-.6,1.25,.016),Le.lights(!0,!1));return}!Le.stop&&e>-52&&(!Le.wreck||Le.o.position.z>11)&&(Le.stop=!0,Le.wreck=!1,Ui.length=0,Le.o.visible=!0,Le.o.rotation.set(0,Math.PI,0),Le.come=0,Le.blind(i.lv+2+" "+Mr[i.lv+1].name),Is.visible=Em(),Is.rotation.y=Math.PI/2),Le.stop&&(Le.o.position.set(Kt.name==="bridge"?-4.15:-4.3,0,e),Is.position.set(-6.4,.13,e+5.8),Le.lights(!0,!0))}function cA(){xe="leave",document.body.classList.remove("feasting","rage"),Gh(),$n=0,ae.busy=0,ae.gun="bat",Ks={x:Le.o.position.x+1.5},document.body.classList.remove("playing");let i=_;i.rec=!1,se("hiss",{delay:1.2}),se("engine",{delay:1.3,rate:1.1}),i.L.boss?Wn("dawn"):Wn("stop")}function uA(i){if($n+=i,$n>1.5){let e=Le.o,t=Math.min(17,($n-1.5)*7.5);e.position.z-=t*i,e.position.x=Ke(e.position.x,-.9,1.1,i),e.rotation.y=Math.PI-(e.position.x<-1.2?.1:0),Le.lights(!0,!1);let n=e.position.z-5;for(let[s,r]of[...wt])r.o.position.z>n&&Math.abs(r.o.position.x-e.position.x)<1.9&&(Ca.kill(r.z,"bus",!1),se("hit1",{vol:.6}),Ze=Math.max(Ze,2.5))}if($n>(_.L.boss?5.4:4.3)){if(!_.L.boss)return ym(!0);let e=_;Bt.done=!0,go("done",!0),Lm(()=>{Lp(e),ym(!0)})}}function hA(){xe="over",document.body.classList.remove("feasting","rage"),$n=0,ae.busy=9,ae.go("kneel",{once:!0,fade:.25}),document.body.classList.remove("playing"),Wn("over")}function ym(i){let e=_,t=e.lv,n=t==="night",s=(n?"night":"trip")+e.diff,r=Bt.run[s]?.p||0;i&&((t===2||t===3)&&(Tm(),Dh("out")),t<4?Nh(Mr[t+1].song):(Bt.done=!0,go("done",!0))),sc+=e.score;let o=n?e.score:sc;e.rec=o>r,e.rec&&(Bt.run[s]={p:o,s:n?e.leg:Math.min(5,t+1+(i?1:0)),w:i&&t===4},go("run",Bt.run));let a=Ot.filter(c=>e.folk[c]!=="lost").length,l=Math.floor(e.elapsed/6e4)+":"+String(Math.floor(e.elapsed/1e3)%60).padStart(2,"0");qn={at:0,shown:0,place:n?"NIGHT BUS":`${t+1} ${e.L.name}`,word:i?t===4?"SHIFT OVER":"ALL ABOARD":n?"END OF SHIFT":"LINE LOST",won:i,score:e.score,rec:e.rec&&(i||r>0),rows:[n?["PLACES",e.leg]:["PASSENGERS",a+"/3"],["BEST COMBO",e.bestCombo],["PERFECT HITS",e.perfects],n?["TIME",l]:["TRIP TOTAL",sc],e.rec&&(i||r>0)?["NEW BEST",o]:[pa[e.diff].name+" BEST",Math.max(r,o)]]},oe("board").setAttribute("aria-label",[qn.place,qn.word,"Score "+qn.score,...qn.rows.map(c=>c.join(" "))].join(". ")),matchMedia("(prefers-reduced-motion:reduce)").matches&&(qn.shown=5),xe=i?"ticket":"overmenu",$n=0,ho=i,ji=t,pc("ticket"),vm(),requestAnimationFrame(vm)}var qn=null;function vm(){let i=oe("board"),e=qn;if(!e||!i.clientWidth)return;let t=98,n=s=>(r,o,a)=>{for(let l=0;l<9;l++)s(r*3+l%3,o*3+(l/3|0),a)};Bl(i,t,102,s=>{ti(s,e.place,3,3,"#ffb52e"),ti(s,e.word,3,13,e.won?"#8ff0dc":"#ff6a5a"),ti(n(s),e.score,1,9,"#ffe2a0"),e.rows.forEach(([r,o],a)=>{if(a>=e.shown)return;let l=56+a*9,c=a===4&&e.rec;ti(s,r,3,l,c?"#8ff0dc":"#b9812a"),ti(s,o,t-3-ao(String(o)),l,c?"#8ff0dc":"#ffe2a0")})})}function fA(i){!qn||qn.shown>=5||(qn.at+=i,qn.at>.3+qn.shown*.16&&(qn.shown++,se("click",{vol:.35}),vm(),qn.shown===5&&qn.rec&&se("pling",{vol:.7})))}var ho=!1,ji=0;function dA(){let i=_;if(ho&&ji!=="night"){if(ji>=4)return uc();let e={},t=!1;for(let r of Ot)e[r]=i.folk[r]==="lost"?t?"lost":(t=!0,"ok"):"ok";let{charge:n,combo:s}=i;cc(ji+1,e,sc,!1),_.charge=n,_.combo=_.bestCombo=s,s>=5&&Gt(s+" IN A ROW","#8ff0dc",2200)}else cc(ji==="night"?"night":0,null,0,!1)}var uf="",lm=0;function pA(i,e){for(let m of As)m.l-=e*1e3;for(;As.length&&As[0].l<=0;)As.shift();if(!oe("sign").clientWidth)return;let t=oe("sign"),n=Vt(Math.round(t.clientWidth/2.3),110,210),s=String(i.score).padStart(4,"0"),r=i.combo>1?"X"+i.combo:"",o=As[As.length-1],a=i.goreUntil>i.elapsed,l=a?"GOREFEAST "+tf:i.lv==="night"?Mr.find(m=>m.theme===i.theme).name:i.phase==="hold"?"HOLD THE DOORS":i.phase==="boss"?"THE DISPATCHER":i.phase==="dawn"?"SUNRISE":i.lv===4?"END OF THE LINE":"NEXT: "+Mr[i.lv+1].name,c=o?o.t:l,u=o?o.c:a?Math.sin(vn.value*22)>0?"#ff3a2c":"#a3120c":"#b9812a",f=29,h=n-f-(r?ao(r)+5:1),d=ao(c),p=Math.max(0,Math.floor((h-d)/2));d>h?(lm+=e*34,p=-Math.floor(lm%(d+18))):lm=0;let y=[n,s,r,c,u,p,Math.floor(t.clientWidth)].join("|");y!==uf&&(uf=y,Bl(t,n,11,m=>{ti((g,v,E)=>g>=f&&g<f+h&&m(g,v,E),c,f+p,2,u),d>h&&ti((g,v,E)=>g>=f&&g<f+h&&m(g,v,E),c,f+p+d+18,2,u),ti(m,s,2,2,"#ffe2a0"),r&&ti(m,r,n-ao(r)-2,2,i.combo>=10?"#8ff0dc":"#ffb52e")}))}var hf={},cm=(i,e)=>{hf[i]!==e&&(hf[i]=e,oe(i).innerHTML=e)},ef="",tf=0;Qp(oe("feast"),i=>{i<0?(se("gore1",{vol:.9}),Ze=Math.max(Ze,4),hn(40),mm(2)):(Ze=Math.max(Ze,2.2),i%2===0&&se("splat"+(i/2%3|0),{vol:.55,rate:.8+i*.04,pan:(i-4)*.12}))});var mA={oldman:"#6d7ea0",raincoat:"#f0bd2c",nurse:"#4fb0ab"};function gA(i,e){i.killTimes.length>1&&kh(),i.combo>=88&&i.combo%50>=38&&kh(p_((Math.floor(i.combo/50)+1)*50),"gold"),pA(i,e),oe("prog").style.transform=`scaleX(${Vt(i.phase==="walk"?i.road/i.L.len:1,0,1)})`,oe("dot").style.left=100*Vt(i.phase==="walk"?i.road/i.L.len:1,0,1)+"%",cm("folk",Ot.map(s=>`<svg viewBox="0 0 20 30" class="${i.folk[s]}" style="--c:${mA[s]}"><circle cx="10" cy="6.5" r="5"/><path d="M2 29V19a7 7 0 0 1 7-6h2a7 7 0 0 1 7 6v10z"/></svg>`).join("")),cm("ammo",(i.pass?'<em class="kniv"><img src="assets/w_knife.webp" alt="Knife"></em>':"")+(i.slow>0?`<em class="kaffe">${Math.ceil(i.slow/1e3)}s</em>`:""));let t=i.flares>0?"flare":i.rifleAmmo>0?"rifle":i.shells>0?"shotgun":"bat",n=t==="flare"?i.flares:t==="rifle"?i.rifleAmmo:t==="shotgun"?i.shells:0;t!==ef&&(t==="bat"&&ef&&!i.over&&xe==="play"&&(Gt("OUT OF AMMO","#ff6a5a",1100),se("click",{vol:.8,rate:.7})),ef=t,Ni("gun")),oe("gun").className=oe("gun").className.replace(/\b(rifle|shotgun|flare|bat|last)\b/g,"").trim()+" "+t+(n&&t!=="flare"&&n<=(t==="rifle"?4:1)?" last":""),cm("gunIn",`<img src="assets/w_${t}.webp" alt="${{flare:"Flare gun",rifle:"Auto rifle",shotgun:"Shotgun",bat:"Bat"}[t]}">`+(n?`<div><strong>${n}</strong><span>${Array.from({length:t==="rifle"?14:t==="flare"?2:4},(s,r)=>`<i class="${r<n?"on":""}"></i>`).join("")}</span></div>`:"")),oe("fill").style.transform=`scaleY(${i.charge/18})`,oe("busBtn").classList.toggle("full",i.charge>=18),i.boss&&(oe("bosshp").style.transform=`scaleX(${i.boss.hp/i.boss.max})`),document.body.classList.toggle("slow",i.slow>0),document.body.classList.toggle("feasting",i.goreUntil>i.elapsed)}function Mm(){let i=oe("logo");i&&i.clientWidth&&Bl(i,65,28,e=>{ti((t,n,s)=>{for(let r=0;r<4;r++)e(t*2+r%2,n*2+(r>>1),s)},"FLOCK",2,1,"#ffc04a"),ti(e,"REMASTERED",3,19,"#ffc04a")},"rgba(255,190,90,.10)")}var ff=!1;function pc(i){Um.forEach(s=>s()),Dm=!0,i==="ticket"&&["slam","got"].forEach(s=>oe(s).classList.remove("on"));let e=i==="ticket",t=i==="pause",n=i==="menu";oe("board").hidden=!e,oe("head").hidden=e,oe("best").hidden=!n,oe("nightB").hidden=!n||!Bt.done,oe("film").hidden=!n,oe("film2").hidden=!n||!Bt.done,oe("hint").hidden=!t&&!(n&&ff),oe("help").hidden=!n,oe("help").textContent=ff?"Close":"How to play",oe("resume").hidden=!t,oe("toMenu").hidden=n,oe("go").hidden=t,oe("go").querySelector("b").textContent=n?"NEW GAME":ho?ji===4?"BACK TO MENU":"NEXT STOP":ji==="night"?"TRY AGAIN":"NEW GAME",oe("go").querySelector("span").textContent=n?"From stop 1":ho&&ji<4?Mr[ji+1].name:!ho&&ji!=="night"?"From stop 1":"",e&&ho&&ji===4&&(oe("toMenu").hidden=!0),oe("toMenu").querySelector("span").textContent=t||e&&ho?"Ends this trip":"";{let s=Bt.run["trip"+Bt.diff];oe("best").textContent=s?`Best trip on ${pa[Bt.diff].name}: ${s.p} points, ${s.w?"all the way home":"reached stop "+s.s}`:`No trips on ${pa[Bt.diff].name} yet`}oe("diff").hidden=!n;for(let s of oe("diff").children)s.setAttribute("aria-pressed",+s.dataset.diff===Bt.diff);oe("nightB").disabled=!Bt.done,oe("nightB").querySelector("span").textContent=Bt.done?Bt.run["night"+Bt.diff]?"Best "+Bt.run["night"+Bt.diff].p:"Endless":"Finish the line first",oe("menu").className="on"+(n?" start":" dimmed")+(e?" res":""),document.body.classList.remove("playing"),Mm(),requestAnimationFrame(Mm)}function gf(){oe("menu").className="",document.body.classList.add("playing"),Dm=!1,document.activeElement&&document.activeElement.blur();for(let i in hf)delete hf[i];uf=""}function uc(){so(0),mo("city"),dc(),xe="menu",$n=0,Cr=!0,Ui.length=0,Le.stop=Le.wreck=!1,Dt.o.visible=!1,Le.o.visible=!0,Le.o.position.set(-1.6,0,9.5),Le.o.rotation.set(0,Math.PI,0),Le.blind("LAST BUS"),document.body.classList.remove("film","slow","feasting","rage"),oe("bossbar").hidden=!0,oe("title2").classList.remove("on"),pc("menu"),Wn("menu")}function xf(){xe!=="intro"&&(xe!=="play"||_.over||(xe="pause",_.paused=!0,pc("pause"),Wn("pause")))}function hc(){xe==="pause"&&(xe="play",_.paused=!1,gf(),Wn("game",_.L.song),fc=0)}var fc=0,um=0,hm=0,Kl=0;function b_(i){if(requestAnimationFrame(b_),document.hidden)return;let e=Math.min(250,Math.max(0,i-(fc||i)));fc=i,Sm(e),En.render(Xe,Nt),hm++,hm>40&&e>0&&(um=um*.96+e*.04,hm%90===0&&um>27&&Jh>.55&&(Jh*=.84,Cm(),Jh<.75&&(ii.shadow.mapSize.set(512,512),ii.shadow.map?.dispose(),ii.shadow.map=null)))}function Sm(i){if(xe==="pause"||xe==="load")return;Ra>0&&xe==="play"&&(Ra-=i,i*=.42);let e=_,t=xe==="play"&&!e.over,n=Math.min(i,100)/1e3;ui=0,vn.value+=n;let s=n;if(xe!=="leave"&&($n+=n),_m+=n,co&&(co.t-=n)<=0){let l=co;co=null;for(let c of wt.values())si(c);wt.clear();for(let c of Di.values())Xe.remove(c.o);Di.clear();for(let c of e.drop)Ca.drop(c);mo(l.n),pf(),l.f&&(Ca.back(l.f),Gt("ONE CAME BACK","#ff9a90")),oe("fade").classList.remove("on")}if(xe==="intro"?nA(n):t?(co||Bp(i,l=>{ui+=l}),e.hitStop>0&&(n*=.12),uo=Ke(uo,ui/Math.max(i/1e3,.001),6,n),lA()):xe==="menu"?(ui=.62*n,uo=.62):xe==="leave"?(uo=0,uA(n)):xe==="over"&&(uo=0,$n>2.6&&ym(!1)),xe==="pause")return;l_(ui),xe!=="intro"&&(Le.wreck&&(Le.o.position.z+=ui,Le.lights(!1,!0),Le.o.position.z>16&&(Le.o.visible=!1,Ui.length=0)),xe==="menu"&&Le.lights(!0,!0)),nm(s),eA(ui),FT(n,ui),OT(n),QT(n,e,t),kT(n),bs>0&&(bs=Math.min(1,bs+s*.2)),nc=Ke(nc,0,7,n);let r=nc*(.6+.4*Math.sin(vn.value*70)),o=e&&e.slow>0&&t?.8:1;nf.intensity=Xn.hemi[2]*(1+bs*.9)+r*5,ii.intensity=Xn.moon[1]*o+r*5,Rr=Ke(Rr,0,2.6,s),ec=Math.max(0,ec-s),sf.intensity=Xn.back[1]*(1+bs*1.6)+Rr*5;for(let l of bm)l.intensity*=1+Rr*2.2;Es.material.color.setScalar(1+r*1.6+bs*.5),bs&&Xe.fog.color.set(Xn.fog).lerp(xA.set("#d09a72"),bs*.7),xe!=="intro"&&(es.intensity=Xn.torch*(["play","over","title"].includes(xe)?1:0),es.position.set(Et+.2,1.75,.3),es.target.position.set(Et*.8,.5,-9)),zT.visible=Xn.rain>0,GT.visible=!!Xn.leaves,y_.forEach((l,c)=>{l.position.x+=n*(.18+.05*c+Xn.wind*2)*(c%2&&!Xn.wind?1:-1),Math.abs(l.position.x)>9&&(l.position.x*=-.98)});let a=e&&e.folk.oldman==="ok";if(VT.forEach((l,c)=>{let u=t&&e.z.find(d=>d.kol===c&&!d.d\u00F8d&&(a&&(d.type==="runner"||d.type==="courier"||d.type==="tyre")&&d.d>-.1&&d.d<.86||d.d>.96)),f=u&&(u.d>.85||u.type==="courier"),h=u&&(wt.get(u.id)||fn.get(u.id))?.o.position;if(h){let d=f?1.15:.95;l.position.set(h.x,h.y+(WT[u.type]||1.95)+d*.55+.05*Math.sin(vn.value*11),h.z),l.scale.set(d*.5,d,1),l.material.color.set(f?"#ff4a3a":"#ffb640")}l.material.opacity=h?1:Ke(l.material.opacity,0,22,n),l.visible=l.material.opacity>.02}),(xe==="ticket"||xe==="overmenu")&&fA(s),XT(s),(t||xe==="over"||xe==="leave")&&gA(e,s),t){let l=Vt((e.elapsed>12e3?.22:0)+e.pressure*.7+Math.min(e.combo,20)/45+(e.goreUntil>e.elapsed?.3:0)+(e.phase==="hold"?.5:0)+(e.phase==="boss"?1:0)+(e.bus?.6:0)-(e.slow>0?.7:0)+(ec>0?.5:0),0,1);Kl=Ke(Kl,l,1,s),Fh(Kl<.05?0:Kl)}}var xA=new be,Um=[],Yh={},Fm=()=>{xe==="play"&&!wh()&&_.charge<18&&se("click",{vol:.5})};function T_(i,e){let t=oe(i),n,s,r=()=>{t.classList.remove("ned"),Yh[i]=!1,clearTimeout(n),clearInterval(s)};Um.push(r),t.addEventListener("pointerdown",o=>{o.preventDefault(),r();try{t.setPointerCapture(o.pointerId)}catch{}if(t.classList.add("ned"),Yh[i]=!0,ys(),xe==="play"){if(Yh.left&&Yh.rightBtn&&_.charge>=18){Fm();return}ga(e),n=setTimeout(()=>s=setInterval(()=>ga(e),110),260)}});for(let o of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(o,r)}T_("left",-1);T_("rightBtn",1);oe("busBtn").addEventListener("pointerdown",i=>{i.preventDefault(),ys(),Fm()});s_.addEventListener("pointerdown",i=>{i.preventDefault(),xe==="play"&&ga(i.clientX<innerWidth/2?-1:1)});var Om=()=>{xe==="intro"&&Oe>.5&&Pm()};oe("skip").addEventListener("click",Om);function Js(i,e){let t=-1e9;i.addEventListener("click",n=>{let s=performance.now();i.disabled||s-t<400||xe==="load"||(t=s,n.preventDefault(),ys(),se("click",{vol:.6}),e())})}var A_=()=>{xe==="menu"?Im():dA()};Js(oe("go"),A_);for(let i of oe("diff").children)Js(i,()=>{Bt.diff=+i.dataset.diff,go("diff",Bt.diff),pc("menu")});Js(oe("resume"),hc);Js(oe("toMenu"),uc);Js(oe("film"),Im);Js(oe("help"),()=>{ff=!ff,pc("menu")});Js(oe("film2"),async()=>{oe("film2").textContent="Loading",await Tm(),oe("film2").textContent="Watch the ending",xe==="menu"&&Lm(uc)});Js(oe("nightB"),()=>cc("night",null,0,!1));Js(oe("btnMeny"),()=>xe==="play"?xf():xe==="pause"?hc():Om());oe("btnHjem").addEventListener("click",()=>{location.href="../../index.html"});addEventListener("pointerdown",()=>{ys(),xe==="menu"&&Wn("menu")},{capture:!0});addEventListener("keydown",i=>{ys(),xe==="menu"&&Wn("menu");let e=i.key;if(xe==="intro"&&["Enter"," ","Escape"].includes(e))return i.preventDefault(),Om();if(e==="Enter"&&!i.repeat&&Dm&&!(document.activeElement instanceof HTMLButtonElement))return i.preventDefault(),xe==="pause"?hc():A_();if(e==="Escape"&&!i.repeat)return i.preventDefault(),xe==="play"?xf():hc();xe==="play"&&(["ArrowLeft","ArrowRight","a","A","d","D"].includes(e)?(i.preventDefault(),ga(["ArrowLeft","a","A"].includes(e)?-1:1)):[" ","Enter","ArrowUp","w","W"].includes(e)&&(i.preventDefault(),i.repeat||Fm()))});var w_=()=>{Um.forEach(i=>i()),xf()};addEventListener("blur",w_);document.addEventListener("visibilitychange",()=>{document.hidden&&w_(),fc=0});(async()=>{try{Xp(),await bT(),a_=Hx(fo,Xe),ET(),so(0),mo("city"),Cm(),dc();let i=["walker","walker","walker","runner","runner","brute","crawler","inspector","guard","bride"].map(Ea);for(let e of["g_head","g_arm","g_leg","g_chest"])Li(e,0,-9,30,0,0,0);uc(),Sm(16),En.compile(Xe,Nt),En.render(Xe,Nt),i.forEach(si);for(let e of po)e.life=0;oe("loading").remove(),requestAnimationFrame(b_),window.NIS={dying:pi,decs:ts,bl:fi,splash:ql,SPLASH:Rm,dyingNear:e=>pi.filter(t=>Math.hypot(t.o.position.x-e.x,t.o.position.z-e.z)<1.1).length,rage:m_,loadBase:Tm,playOutro:Lm,EN:Ce,get men(){return Fn},on:Ca,FEAST:im,hitAny:Er,get world(){return Kt},tyres:fn,drops:Di,L:kp,begin:cc,pause:xf,resume:hc,toMenu:uc,playIntro:Im,get mode(){return xe},get it(){return Oe},step:Sm,render:()=>En.render(Xe,Nt),R:En,scene:Xe,cam:Nt,hero:ae,flock:Mt,zs:wt,A:Yp,save:Bt,setPlace:mo,get boss(){return it}}}catch(i){console.error(i),oe("loading").innerHTML='<b>Could not start the game.</b><small></small><a href="../flock/index.html">Play Flock 2.0 instead</a>',oe("loading").querySelector("small").textContent=String(i&&i.message||i)}})();})();
