(()=>{var dv=Object.defineProperty;var xd=(i,e)=>{for(var t in e)dv(i,t,{get:e[t],enumerable:!0})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var jg=0,ep=1,Qg=2;var Mo=1,ex=2,Ia=3,Yi=0,ei=1,Gt=2,bo=0,Fr=1,Ki=2,tp=3,np=4,cu=5;var So=100,tx=101,nx=102,ix=103,sx=104,rx=200,hu=201,ox=202,ax=203,ip=204,$l=205,lx=206,cx=207,hx=208,ux=209,fx=210,dx=211,px=212,mx=213,gx=214,Fh=0,Bh=1,kh=2,ca=3,zh=4,Gh=5,Hh=6,Vh=7,sp=0,xx=1,_x=2,ws=0,rp=1,op=2,ap=3,Zl=4,lp=5,cp=6,hp=7,Xd="attached",yx="detached",up=300,hr=301,Br=302,Jl=303,jl=304,Cr=1e3,Wi=1001,ha=1002,Ct=1003,La=1004;var Ql=1005;var xn=1006,uu=1007;var Es=1008;var gi=1009,fp=1010,dp=1011,Pa=1012,fu=1013,us=1014,ti=1015,fs=1016,du=1017,pu=1018,To=1020,pp=35902,mp=35899,gp=1021,xp=1022,$i=1023,Ss=1026,Rs=1027,mu=1028,gu=1029,kr=1030,xu=1031;var _u=1033,ec=33776,tc=33777,nc=33778,ic=33779,yu=35840,vu=35841,Mu=35842,bu=35843,Su=36196,Tu=37492,Au=37496,wu=37488,Eu=37489,sc=37490,Ru=37491,Cu=37808,Iu=37809,Lu=37810,Pu=37811,Nu=37812,Du=37813,Ou=37814,Uu=37815,Fu=37816,Bu=37817,ku=37818,zu=37819,Gu=37820,Hu=37821,Vu=36492,Wu=36494,Xu=36495,qu=36283,Yu=36284,rc=36285,Ku=36286,$u=2200,Zu=2201,vx=2202,co=2300,ho=2301,Oh=2302,qd=2303,ao=2400,lo=2401,Al=2402,Ju=2500,Mx=2501,_p=0,oc=1,Na=2,bx=3200;var ju=0,Sx=1,ur="",Rt="srgb",Jn="srgb-linear",wl="linear",vt="srgb";var Uh=7680;var Tx=519,Ax=512,wx=513,Ex=514,yp=515,Rx=516,Cx=517,vp=518,Mp=519,bp=35044;var Sp="300 es",Xi=2e3,ua=2001;function pv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var mv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mv.Float16Array=Float16Array);function gv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ix(){let i=fa("canvas");return i.style.display="block",i}var ag={},da=null;function El(...i){let e="THREE."+i.shift();da?da("log",e,...i):console.log(e,...i)}function Lx(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=Lx(i);let e="THREE."+i.shift();if(da)da("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function He(...i){i=Lx(i);let e="THREE."+i.shift();if(da)da("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function qi(...i){let e=i.join(" ");e in ag||(ag[e]=!0,Oe(...i))}function Px(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nx={[Fh]:Fh,[kh]:Hh,[zh]:zh,[ca]:Gh,[Bh]:Bh,[Hh]:kh,[Vh]:Vh,[Gh]:ca},hs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lg=1234567,Sl=Math.PI/180,uo=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Tp(i,e){return(i%e+e)%e}function xv(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function _v(i,e,t){return i!==e?(t-i)/(e-i):0}function Tl(i,e,t){return(1-t)*i+t*e}function yv(i,e,t,n){return Tl(i,e,1-Math.exp(-t*n))}function vv(i,e=1){return e-Math.abs(Tp(i,e*2)-e)}function Mv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function bv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Tv(i,e){return i+Math.random()*(e-i)}function Av(i){return i*(.5-Math.random())}function wv(i){i!==void 0&&(lg=i);let e=lg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ev(i){return i*Sl}function Rv(i){return i*uo}function Cv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Iv(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ac(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Lv(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ap(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function wp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ef={DEG2RAD:Sl,RAD2DEG:uo,generateUUID:Cs,clamp:at,euclideanModulo:Tp,mapLinear:xv,inverseLerp:_v,lerp:Tl,damp:yv,pingpong:vv,smoothstep:Mv,smootherstep:bv,randInt:Sv,randFloat:Tv,randFloatSpread:Av,seededRandom:wv,degToRad:Ev,radToDeg:Rv,isPowerOfTwo:Cv,ceilPowerOfTwo:Iv,floorPowerOfTwo:ac,setQuaternionFromProperEuler:Lv,normalize:wp,denormalize:Ap},Lp=class Lp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lp.prototype.isVector2=!0;var ke=Lp,Wt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(f!==y||l!==u||c!==d||h!==m){let g=l*u+c*d+h*m+f*y;g<0&&(u=-u,d=-d,m=-m,y=-y,g=-g);let x=1-a;if(g<.9995){let M=Math.acos(g),E=Math.sin(M);x=Math.sin(x*M)/E,a=Math.sin(a*M)/E,l=l*x+u*a,c=c*x+d*a,h=h*x+m*a,f=f*x+y*a}else{l=l*x+u*a,c=c*x+d*a,h=h*x+m*a,f=f*x+y*a;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-a*d,e[t+2]=c*m+h*d+a*u-l*f,e[t+3]=h*m-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Pp=class Pp{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _d.copy(this).projectOnVector(e),this.sub(_d)}reflect(e){return this.sub(_d.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pp.prototype.isVector3=!0;var D=Pp,_d=new D,cg=new Wt,Np=class Np{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],y=s[0],g=s[3],x=s[6],M=s[1],E=s[4],w=s[7],C=s[2],T=s[5],_=s[8];return r[0]=o*y+a*M+l*C,r[3]=o*g+a*E+l*T,r[6]=o*x+a*w+l*_,r[1]=c*y+h*M+f*C,r[4]=c*g+h*E+f*T,r[7]=c*x+h*w+f*_,r[2]=u*y+d*M+m*C,r[5]=u*g+d*E+m*T,r[8]=u*x+d*w+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=t*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=f*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yd.makeScale(e,t)),this}rotate(e){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yd.makeRotation(-e)),this}translate(e,t){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Np.prototype.isMatrix3=!0;var $e=Np,yd=new $e,hg=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ug=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pv(){let i={enabled:!0,workingColorSpace:Jn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=la(s.r),s.g=la(s.g),s.b=la(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ur?wl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jn]:{primaries:e,whitePoint:n,transfer:wl,toXYZ:hg,fromXYZ:ug,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:hg,fromXYZ:ug,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),i}var st=Pv();function nr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function la(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wo,Wh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wo===void 0&&(Wo=fa("canvas")),Wo.width=e.width,Wo.height=e.height;let s=Wo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Wo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=nr(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(nr(t[n]/255)*255):t[n]=nr(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nv=0,pa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vd(s[o].image)):r.push(vd(s[o]))}else r=vd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function vd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var Dv=0,Md=new D,_n=class i extends hs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wi,s=Wi,r=xn,o=Es,a=$i,l=gi,c=i.DEFAULT_ANISOTROPY,h=ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=Cs(),this.name="",this.source=new pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Md).x}get height(){return this.source.getSize(Md).y}get depth(){return this.source.getSize(Md).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==up)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cr:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cr:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=up;_n.DEFAULT_ANISOTROPY=1;var Dp=class Dp{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,w=(d+1)/2,C=(x+1)/2,T=(h+u)/4,_=(f+y)/4,A=(m+g)/4;return E>w&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=_/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=T/s,r=A/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=_/r,s=A/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(f-y)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dp.prototype.isVector4=!0;var gt=Dp,Xh=class extends hs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends Xh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Rl=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qh=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lu=class lu{constructor(e,t,n,s,r,o,a,l,c,h,f,u,d,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,d,m,y,g)}set(e,t,n,s,r,o,a,l,c,h,f,u,d,m,y,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=d,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lu().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Xo.setFromMatrixColumn(e,0).length(),r=1/Xo.setFromMatrixColumn(e,1).length(),o=1/Xo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,m=a*h,y=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,m=c*h,y=c*f;t[0]=u+y*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,m=c*h,y=c*f;t[0]=u-y*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,m=a*h,y=a*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+y,t[1]=l*f,t[5]=y*c+u,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=y-u*f,t[8]=m*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-y*f}else if(e.order==="XZY"){let u=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+y,t[5]=o*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ov,e,Uv)}lookAt(e,t,n){let s=this.elements;return Ei.subVectors(e,t),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),Tr.crossVectors(n,Ei),Tr.lengthSq()===0&&(Math.abs(n.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),Tr.crossVectors(n,Ei)),Tr.normalize(),nh.crossVectors(Ei,Tr),s[0]=Tr.x,s[4]=nh.x,s[8]=Ei.x,s[1]=Tr.y,s[5]=nh.y,s[9]=Ei.y,s[2]=Tr.z,s[6]=nh.z,s[10]=Ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],y=n[6],g=n[10],x=n[14],M=n[3],E=n[7],w=n[11],C=n[15],T=s[0],_=s[4],A=s[8],P=s[12],I=s[1],F=s[5],B=s[9],O=s[13],G=s[2],X=s[6],J=s[10],W=s[14],ee=s[3],q=s[7],te=s[11],Se=s[15];return r[0]=o*T+a*I+l*G+c*ee,r[4]=o*_+a*F+l*X+c*q,r[8]=o*A+a*B+l*J+c*te,r[12]=o*P+a*O+l*W+c*Se,r[1]=h*T+f*I+u*G+d*ee,r[5]=h*_+f*F+u*X+d*q,r[9]=h*A+f*B+u*J+d*te,r[13]=h*P+f*O+u*W+d*Se,r[2]=m*T+y*I+g*G+x*ee,r[6]=m*_+y*F+g*X+x*q,r[10]=m*A+y*B+g*J+x*te,r[14]=m*P+y*O+g*W+x*Se,r[3]=M*T+E*I+w*G+C*ee,r[7]=M*_+E*F+w*X+C*q,r[11]=M*A+E*B+w*J+C*te,r[15]=M*P+E*O+w*W+C*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],y=e[7],g=e[11],x=e[15],M=l*d-c*u,E=a*d-c*f,w=a*u-l*f,C=o*d-c*h,T=o*u-l*h,_=o*f-a*h;return t*(y*M-g*E+x*w)-n*(m*M-g*C+x*T)+s*(m*E-y*C+x*_)-r*(m*w-y*T+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],y=e[13],g=e[14],x=e[15],M=t*a-n*o,E=t*l-s*o,w=t*c-r*o,C=n*l-s*a,T=n*c-r*a,_=s*c-r*l,A=h*y-f*m,P=h*g-u*m,I=h*x-d*m,F=f*g-u*y,B=f*x-d*y,O=u*x-d*g,G=M*O-E*B+w*F+C*I-T*P+_*A;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/G;return e[0]=(a*O-l*B+c*F)*X,e[1]=(s*B-n*O-r*F)*X,e[2]=(y*_-g*T+x*C)*X,e[3]=(u*T-f*_-d*C)*X,e[4]=(l*I-o*O-c*P)*X,e[5]=(t*O-s*I+r*P)*X,e[6]=(g*w-m*_-x*E)*X,e[7]=(h*_-u*w+d*E)*X,e[8]=(o*B-a*I+c*A)*X,e[9]=(n*I-t*B-r*A)*X,e[10]=(m*T-y*w+x*M)*X,e[11]=(f*w-h*T-d*M)*X,e[12]=(a*P-o*F-l*A)*X,e[13]=(t*F-n*P+s*A)*X,e[14]=(y*E-m*C-g*M)*X,e[15]=(h*C-f*E+u*M)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,y=o*h,g=o*f,x=a*f,M=l*c,E=l*h,w=l*f,C=n.x,T=n.y,_=n.z;return s[0]=(1-(y+x))*C,s[1]=(d+w)*C,s[2]=(m-E)*C,s[3]=0,s[4]=(d-w)*T,s[5]=(1-(u+x))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(m+E)*_,s[9]=(g-M)*_,s[10]=(1-(u+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Xo.set(s[0],s[1],s[2]).length(),a=Xo.set(s[4],s[5],s[6]).length(),l=Xo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),rs.copy(this);let c=1/o,h=1/a,f=1/l;return rs.elements[0]*=c,rs.elements[1]*=c,rs.elements[2]*=c,rs.elements[4]*=h,rs.elements[5]*=h,rs.elements[6]*=h,rs.elements[8]*=f,rs.elements[9]*=f,rs.elements[10]*=f,t.setFromRotationMatrix(rs),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Xi,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===Xi)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===ua)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Xi,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===Xi)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===ua)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};lu.prototype.isMatrix4=!0;var Ve=lu,Xo=new D,rs=new Ve,Ov=new D(0,0,0),Uv=new D(1,1,1),Tr=new D,nh=new D,Ei=new D,fg=new Ve,dg=new Wt,ir=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dg.setFromEuler(this),this.setFromQuaternion(dg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ir.DEFAULT_ORDER="XYZ";var Cl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fv=0,pg=new D,qo=new Wt,Zs=new Ve,ih=new D,hl=new D,Bv=new D,kv=new Wt,mg=new D(1,0,0),gg=new D(0,1,0),xg=new D(0,0,1),_g={type:"added"},zv={type:"removed"},Yo={type:"childadded",child:null},bd={type:"childremoved",child:null},Sd=!0,Td=!0,Xt=class i extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new ir,n=new Wt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new $e}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=Sd,this.matrixWorldAutoUpdate=Td,this.matrixWorldNeedsUpdate=!1,this.layers=new Cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qo.setFromAxisAngle(e,t),this.quaternion.multiply(qo),this}rotateOnWorldAxis(e,t){return qo.setFromAxisAngle(e,t),this.quaternion.premultiply(qo),this}rotateX(e){return this.rotateOnAxis(mg,e)}rotateY(e){return this.rotateOnAxis(gg,e)}rotateZ(e){return this.rotateOnAxis(xg,e)}translateOnAxis(e,t){return pg.copy(e).applyQuaternion(this.quaternion),this.position.add(pg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mg,e)}translateY(e){return this.translateOnAxis(gg,e)}translateZ(e){return this.translateOnAxis(xg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ih.copy(e):ih.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zs.lookAt(hl,ih,this.up):Zs.lookAt(ih,hl,this.up),this.quaternion.setFromRotationMatrix(Zs),s&&(Zs.extractRotation(s.matrixWorld),qo.setFromRotationMatrix(Zs),this.quaternion.premultiply(qo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_g),Yo.child=e,this.dispatchEvent(Yo),Yo.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zv),bd.child=e,this.dispatchEvent(bd),bd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_g),Yo.child=e,this.dispatchEvent(Yo),Yo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hl,e,Bv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hl,kv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Td}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Td=e}};Xt.DEFAULT_UP=new D(0,1,0);var kt=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gv={type:"move"},ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},no={h:0,s:0,l:0};function Ad(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Tp(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ad(o,r,e+1/3),this.g=Ad(o,r,e),this.b=Ad(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=Dx[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=la(e.r),this.g=la(e.g),this.b=la(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return st.workingToColorSpace(Gn.copy(this),e),Math.round(at(Gn.r*255,0,255))*65536+Math.round(at(Gn.g*255,0,255))*256+Math.round(at(Gn.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Gn.copy(this),t);let n=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Rt){st.workingToColorSpace(Gn.copy(this),e);let t=Gn.r,n=Gn.g,s=Gn.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(no),os.s===0&&(os.h=no.h),no.s===0&&(no.h=os.h);let n=Tl(os.h,no.h,t),s=Tl(os.s,no.s,t),r=Tl(os.l,no.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new Ce;Ce.NAMES=Dx;var Il=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ga=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ir,this.environmentIntensity=1,this.environmentRotation=new ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},as=new D,Js=new D,wd=new D,js=new D,Ko=new D,$o=new D,yg=new D,Ed=new D,Rd=new D,Cd=new D,Id=new gt,Ld=new gt,Pd=new gt,xa=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),as.subVectors(e,t),s.cross(as);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){as.subVectors(s,t),Js.subVectors(n,t),wd.subVectors(e,t);let o=as.dot(as),a=as.dot(Js),l=as.dot(wd),c=Js.dot(Js),h=Js.dot(wd),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,js)===null?!1:js.x>=0&&js.y>=0&&js.x+js.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,js)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,js.x),l.addScaledVector(o,js.y),l.addScaledVector(a,js.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Id.setScalar(0),Ld.setScalar(0),Pd.setScalar(0),Id.fromBufferAttribute(e,t),Ld.fromBufferAttribute(e,n),Pd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Id,r.x),o.addScaledVector(Ld,r.y),o.addScaledVector(Pd,r.z),o}static isFrontFacing(e,t,n,s){return as.subVectors(n,t),Js.subVectors(e,t),as.cross(Js).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return as.subVectors(this.c,this.b),Js.subVectors(this.a,this.b),as.cross(Js).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ko.subVectors(s,n),$o.subVectors(r,n),Ed.subVectors(e,n);let l=Ko.dot(Ed),c=$o.dot(Ed);if(l<=0&&c<=0)return t.copy(n);Rd.subVectors(e,s);let h=Ko.dot(Rd),f=$o.dot(Rd);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Ko,o);Cd.subVectors(e,r);let d=Ko.dot(Cd),m=$o.dot(Cd);if(m>=0&&d<=m)return t.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector($o,a);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return yg.subVectors(r,s),a=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(yg,a);let x=1/(g+y+u);return o=y*x,a=u*x,t.copy(n).addScaledVector(Ko,o).addScaledVector($o,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ls.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ls.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ls.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ls):ls.fromBufferAttribute(r,o),ls.applyMatrix4(e.matrixWorld),this.expandByPoint(ls);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sh.copy(n.boundingBox)),sh.applyMatrix4(e.matrixWorld),this.union(sh)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ls),ls.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ul),rh.subVectors(this.max,ul),Zo.subVectors(e.a,ul),Jo.subVectors(e.b,ul),jo.subVectors(e.c,ul),!Nd(Hv,Zo,Jo,jo,rh)))return!1;Ar.subVectors(Jo,Zo),wr.subVectors(jo,Jo),io.subVectors(Zo,jo);let t=[0,-Ar.z,Ar.y,0,-wr.z,wr.y,0,-io.z,io.y,Ar.z,0,-Ar.x,wr.z,0,-wr.x,io.z,0,-io.x,-Ar.y,Ar.x,0,-wr.y,wr.x,0,-io.y,io.x,0];return Nd(t,Zo,Jo,jo,rh)?(oh.crossVectors(Ar,wr),t=[oh.x,oh.y,oh.z],Nd(t,Zo,Jo,jo,rh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ls).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ls).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qs=[new D,new D,new D,new D,new D,new D,new D,new D],ls=new D,sh=new Nn,Zo=new D,Jo=new D,jo=new D,Ar=new D,wr=new D,io=new D,ul=new D,rh=new D,oh=new D,so=new D,Hv=[1,0,0,0,1,0,0,0,1];function Nd(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){so.fromArray(i,r);let a=s.x*Math.abs(so.x)+s.y*Math.abs(so.y)+s.z*Math.abs(so.z),l=e.dot(so),c=t.dot(so),h=n.dot(so);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var on=new D,ah=new ke,Vv=0,Pn=class extends hs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bp,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?Qu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ah.fromBufferAttribute(this,t),ah.applyMatrix3(e),this.setXY(t,ah.x,ah.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ap(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wp(e,this.array)}};var _a=class extends Pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ya=class extends Pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var zt=class extends Pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wv=new Nn,fl=new D,Dd=new D,di=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fl.subVectors(e,this.center);let t=fl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fl,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fl.copy(e.center).add(Dd)),this.expandByPoint(fl.copy(e.center).sub(Dd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xv=0,Vi=new Ve,Od=new Xt,Qo=new D,Ri=new Nn,dl=new Nn,vs=new D,lh=new D,ch=new D,yn=class i extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pv(e)?ya:_a)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vi.makeRotationFromQuaternion(e),this.applyMatrix4(Vi),this}rotateX(e){return Vi.makeRotationX(e),this.applyMatrix4(Vi),this}rotateY(e){return Vi.makeRotationY(e),this.applyMatrix4(Vi),this}rotateZ(e){return Vi.makeRotationZ(e),this.applyMatrix4(Vi),this}translate(e,t,n){return Vi.makeTranslation(e,t,n),this.applyMatrix4(Vi),this}scale(e,t,n){return Vi.makeScale(e,t,n),this.applyMatrix4(Vi),this}lookAt(e){return Od.lookAt(e),Od.updateMatrix(),this.applyMatrix4(Od.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qo).negate(),this.translate(Qo.x,Qo.y,Qo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ri.setFromBufferAttribute(r),this.morphTargetsRelative?(lh.addVectors(this.boundingBox.min,Ri.min),ch.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(lh),this.boundingBox.expandByPoint(ch)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Ri.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];dl.setFromBufferAttribute(a),this.morphTargetsRelative?(lh.addVectors(Ri.min,dl.min),ch.addVectors(Ri.max,dl.max),Ri.expandByPoint(lh),Ri.expandByPoint(ch)):(Ri.expandByPoint(dl.min),Ri.expandByPoint(dl.max))}Ri.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)vs.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vs));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vs.fromBufferAttribute(a,c),l&&(Qo.fromBufferAttribute(e,c),vs.add(Qo)),s=Math.max(s,n.distanceToSquared(vs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new D,l[P]=new D;let h=new D,f=new D,u=new D,d=new ke,m=new ke,y=new ke,g=new D,x=new D;function M(P,I,F){c[P]=c[I]=c[F]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,F),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,I),y.fromBufferAttribute(r,F),f.sub(h),u.sub(h),m.sub(d),y.sub(d);let B=1/(m.x*y.y-y.x*m.y);isFinite(B)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(B),x.copy(u).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(B),a[P].add(g),a[I].add(g),a[F].add(g),l[P].add(x),l[I].add(x),l[F].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,I=E.length;P<I;++P){let F=E[P],B=F.start,O=F.count;for(let G=B,X=Math.min(e.count,B+O);G<X;G+=3)M(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let w=new D,C=new D,T=new D,_=new D;function A(P){T.fromBufferAttribute(s,P),_.copy(T);let I=a[P];w.copy(I),w.sub(T.multiplyScalar(T.dot(I))).normalize(),w.lengthSq()===0&&(Math.abs(_.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(_,w).normalize()),C.crossVectors(_,I);let B=C.dot(l[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,B)}for(let P=0,I=n.count;P<I;++P)c[P]&&A(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,f=new D;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vs.fromBufferAttribute(e,t),vs.normalize(),e.setXYZ(t,vs.x,vs.y,vs.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let x=0;x<h;x++)u[m++]=c[d++]}return new Pn(u,h,f)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bp,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vg(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Cs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Zn=new D,Ir=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Qu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix4(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyNormalMatrix(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.transformDirection(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){El("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){El("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ap(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wp(e,this.data.array)}},Ud=new D,qv=new D,Yv=new $e,cs=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ud.subVectors(n,t).cross(qv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ud),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yv.getNormalMatrix(e),s=this.coplanarPoint(Ud).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kv=0,jn=class extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=Fr,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ip,this.blendDst=$l,this.blendEquation=So,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uh,this.stencilZFail=Uh,this.stencilZPass=Uh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new cs().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ii=class extends jn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ea,pl=new D,ta=new D,na=new D,ia=new ke,ml=new ke,Ox=new Ve,hh=new D,gl=new D,uh=new D,Mg=new ke,Fd=new ke,bg=new ke,an=class extends Xt{constructor(e=new Ii){if(super(),this.isSprite=!0,this.type="Sprite",ea===void 0){ea=new yn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fo(t,5);ea.setIndex([0,1,2,0,2,3]),ea.setAttribute("position",new Ir(n,3,0,!1)),ea.setAttribute("uv",new Ir(n,2,3,!1))}this.geometry=ea,this.material=e,this.center=new ke(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&He('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ta.setFromMatrixScale(this.matrixWorld),Ox.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),na.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ta.multiplyScalar(-na.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;fh(hh.set(-.5,-.5,0),na,o,ta,s,r),fh(gl.set(.5,-.5,0),na,o,ta,s,r),fh(uh.set(.5,.5,0),na,o,ta,s,r),Mg.set(0,0),Fd.set(1,0),bg.set(1,1);let a=e.ray.intersectTriangle(hh,gl,uh,!1,pl);if(a===null&&(fh(gl.set(-.5,.5,0),na,o,ta,s,r),Fd.set(0,1),a=e.ray.intersectTriangle(hh,uh,gl,!1,pl),a===null))return;let l=e.ray.origin.distanceTo(pl);l<e.near||l>e.far||t.push({distance:l,point:pl.clone(),uv:xa.getInterpolation(pl,hh,gl,uh,Mg,Fd,bg,new ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function fh(i,e,t,n,s,r){ia.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ml.x=r*ia.x-s*ia.y,ml.y=s*ia.x+r*ia.y):ml.copy(ia),i.copy(e),i.x+=ml.x,i.y+=ml.y,i.applyMatrix4(Ox)}var er=new D,Bd=new D,dh=new D,ph=new D,po=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(er.copy(this.origin).addScaledVector(this.direction,t),er.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bd.copy(e).add(t).multiplyScalar(.5),dh.copy(t).sub(e).normalize(),ph.copy(this.origin).sub(Bd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(dh),a=ph.dot(this.direction),l=-ph.dot(dh),c=ph.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Bd).addScaledVector(dh,u),d}intersectSphere(e,t){if(e.radius<0)return null;er.subVectors(e.center,this.origin);let n=er.dot(this.direction),s=er.dot(er)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,er)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,m=t.x-o.x,y=t.y-o.y,g=t.z-o.z,x=n.x-o.x,M=n.y-o.y,E=n.z-o.z,w=Math.abs(l),C=Math.abs(c),T=Math.abs(h),_,A,P,I,F,B,O,G,X,J,W,ee;if(w>=C&&w>=T?(P=l,B=f,X=m,ee=x,l>=0?(_=c,A=h,I=u,F=d,O=y,G=g,J=M,W=E):(_=h,A=c,I=d,F=u,O=g,G=y,J=E,W=M)):C>=T?(P=c,B=u,X=y,ee=M,c>=0?(_=h,A=l,I=d,F=f,O=g,G=m,J=E,W=x):(_=l,A=h,I=f,F=d,O=m,G=g,J=x,W=E)):(P=h,B=d,X=g,ee=E,h>=0?(_=l,A=c,I=f,F=u,O=m,G=y,J=x,W=M):(_=c,A=l,I=u,F=f,O=y,G=m,J=M,W=x)),P===0)return null;let q=_/P,te=A/P,Se=1/P,Te=I-q*B,ct=F-te*B,Z=O-q*X,ye=G-te*X,we=J-q*ee,Ge=W-te*ee,ve=we*ye-Ge*Z,Qe=Te*Ge-ct*we,sn=Z*ct-ye*Te;if(s){if(ve<0||Qe<0||sn<0)return null}else if((ve<0||Qe<0||sn<0)&&(ve>0||Qe>0||sn>0))return null;let We=ve+Qe+sn;if(We===0)return null;let Mt=Se*(ve*B+Qe*X+sn*ee);return(We>0?Mt<0:Mt>0)?null:this.at(Mt/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.combine=sp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sg=new Ve,ro=new po,mh=new di,Tg=new D,gh=new D,xh=new D,_h=new D,Ag=new D,wg=new D,Eg=new D,yh=new ke,vh=new ke,Mh=new ke,kd=new gt,bh=new gt,Rg=new D,Sh=new D,pt=class extends Xt{constructor(e=new yn,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){bh.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(kd.fromBufferAttribute(o[c],t),a?bh.addScaledVector(kd,f):bh.addScaledVector(kd.sub(n),f))}n.add(bh)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mh.copy(n.boundingSphere),mh.applyMatrix4(r),ro.copy(e.ray).recast(e.near),!(mh.containsPoint(ro.origin)===!1&&(ro.intersectSphere(mh,Tg)===null||ro.origin.distanceToSquared(Tg)>(e.far-e.near)**2))&&(Sg.copy(r).invert(),ro.copy(e.ray).applyMatrix4(Sg),!(n.boundingBox!==null&&ro.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ro)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],x=o[g.materialIndex],M=Math.max(g.start,d.start),E=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let w=M,C=E;w<C;w+=3){let T=a.getX(w),_=a.getX(w+1),A=a.getX(w+2);s=Th(this,x,e,n,c,h,f,T,_,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,x=y;g<x;g+=3){let M=a.getX(g),E=a.getX(g+1),w=a.getX(g+2);s=Th(this,o,e,n,c,h,f,M,E,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],x=o[g.materialIndex],M=Math.max(g.start,d.start),E=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let w=M,C=E;w<C;w+=3){let T=w,_=w+1,A=w+2;s=Th(this,x,e,n,c,h,f,T,_,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,x=y;g<x;g+=3){let M=g,E=g+1,w=g+2;s=Th(this,o,e,n,c,h,f,M,E,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function $v(i,e,t,n,s,r,o,a){let l;if(e.side===ei?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Yi,a),l===null)return null;Sh.copy(a),Sh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Sh);return c<t.near||c>t.far?null:{distance:c,point:Sh.clone(),object:i}}function Th(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,gh),i.getVertexAttribute("position",l,xh),i.getVertexAttribute("position",c,_h);let h=$v(i,e,t,n,gh,xh,_h,Rg);if(h){let f=new D;xa.getBarycoord(Rg,gh,xh,_h,f),s&&(i.getVertexAttribute("uv",a,yh),i.getVertexAttribute("uv",l,vh),i.getVertexAttribute("uv",c,Mh),h.uv=new ke().addScaledVector(yh,f.x).addScaledVector(vh,f.y).addScaledVector(Mh,f.z)),r&&(i.getVertexAttribute("uv1",a,yh),i.getVertexAttribute("uv1",l,vh),i.getVertexAttribute("uv1",c,Mh),h.uv1=new ke().addScaledVector(yh,f.x).addScaledVector(vh,f.y).addScaledVector(Mh,f.z)),o&&(i.getVertexAttribute("normal",a,Ag),i.getVertexAttribute("normal",l,wg),i.getVertexAttribute("normal",c,Eg),h.normal=new D().addScaledVector(Ag,f.x).addScaledVector(wg,f.y).addScaledVector(Eg,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};xa.getNormal(gh,xh,_h,u.normal),h.face=u,h.barycoord=f}return h}var xl=new gt,Cg=new gt,Ig=new gt,Lg=new gt,_l=new gt,Ah=new D,zd=new di,Pg=new Ve,Gd=new po,Ll=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xd,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ah),this.boundingBox.expandByPoint(Ah)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new di),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ah),this.boundingSphere.expandByPoint(Ah)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zd.copy(this.boundingSphere),zd.applyMatrix4(s),e.ray.intersectsSphere(zd)!==!1&&(Pg.copy(s).invert(),Gd.copy(e.ray).applyMatrix4(Pg),!(this.boundingBox!==null&&Gd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(_l.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,_l),n.x=_l.x,n.y=_l.y,n.z=_l.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yx?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Cg.fromBufferAttribute(s.attributes.skinIndex,e),Ig.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(xl.copy(t),t.set(0,0,0,0)):(xl.set(t.x,t.y,t.z,1),t.set(0,0,0)),xl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Ig.getComponent(r);if(o!==0){let a=Cg.getComponent(r);Lg.copy(xl).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Lg,o)}}return t.isVector4&&(t.w=xl.w),t.applyMatrix4(this.bindMatrixInverse)}},va=class extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ma=class extends _n{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ct,h=Ct,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ng=new Ve,Zv=new Ve,Pl=class i{constructor(e=[],t=[]){this.uuid=Cs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Zv;Ng.multiplyMatrices(a,t[r]),Ng.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ma(t,e,e,$i,ti);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Oe("Skeleton: No bone found with UUID:",r),o=new va),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Li=class extends Pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sa=new Ve,Dg=new Ve,wh=[],Og=new Nn,Jv=new Ve,yl=new pt,vl=new di,pi=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sa),Og.copy(e.boundingBox).applyMatrix4(sa),this.boundingBox.union(Og)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sa),vl.copy(e.boundingSphere).applyMatrix4(sa),this.boundingSphere.union(vl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(yl.geometry=this.geometry,yl.material=this.material,yl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vl.copy(this.boundingSphere),vl.applyMatrix4(n),e.ray.intersectsSphere(vl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sa),Dg.multiplyMatrices(n,sa),yl.matrixWorld=Dg,yl.raycast(e,wh);for(let o=0,a=wh.length;o<a;o++){let l=wh[o];l.instanceId=r,l.object=this,t.push(l)}wh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ma(new Float32Array(s*this.count),s,this.count,mu,ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},oo=new di,jv=new ke(.5,.5),Eh=new D,Lr=class{constructor(e=new cs,t=new cs,n=new cs,s=new cs,r=new cs,o=new cs){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],y=r[9],g=r[10],x=r[11],M=r[12],E=r[13],w=r[14],C=r[15];if(s[0].setComponents(c-o,d-h,x-m,C-M).normalize(),s[1].setComponents(c+o,d+h,x+m,C+M).normalize(),s[2].setComponents(c+a,d+f,x+y,C+E).normalize(),s[3].setComponents(c-a,d-f,x-y,C-E).normalize(),n)s[4].setComponents(l,u,g,w).normalize(),s[5].setComponents(c-l,d-u,x-g,C-w).normalize();else if(s[4].setComponents(c-l,d-u,x-g,C-w).normalize(),t===Xi)s[5].setComponents(c+l,d+u,x+g,C+w).normalize();else if(t===ua)s[5].setComponents(l,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oo)}intersectsSprite(e){oo.center.set(0,0,0);let t=jv.distanceTo(e.center);return oo.radius=.7071067811865476+t,oo.applyMatrix4(e.matrixWorld),this.intersectsSphere(oo)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Eh.x=s.normal.x>0?e.max.x:e.min.x,Eh.y=s.normal.y>0?e.max.y:e.min.y,Eh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Eh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ug=new Ve,Yh=class i{constructor(){this.coordinateSystem=Xi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ug.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Lr),n[s].setFromProjectionMatrix(Ug,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Lr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ba=class extends jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kh=new D,$h=new D,Fg=new Ve,Ml=new po,Rh=new di,Hd=new D,Bg=new D,mo=class extends Xt{constructor(e=new yn,t=new ba){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Kh.fromBufferAttribute(t,s-1),$h.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Kh.distanceTo($h);e.setAttribute("lineDistance",new zt(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rh.copy(n.boundingSphere),Rh.applyMatrix4(s),Rh.radius+=r,e.ray.intersectsSphere(Rh)===!1)return;Fg.copy(s).invert(),Ml.copy(e.ray).applyMatrix4(Fg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=d,g=m-1;y<g;y+=c){let x=h.getX(y),M=h.getX(y+1),E=Ch(this,e,Ml,l,x,M,y);E&&t.push(E)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(d),x=Ch(this,e,Ml,l,y,g,m-1);x&&t.push(x)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let y=d,g=m-1;y<g;y+=c){let x=Ch(this,e,Ml,l,y,y+1,y);x&&t.push(x)}if(this.isLineLoop){let y=Ch(this,e,Ml,l,m-1,d,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ch(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Kh.fromBufferAttribute(a,s),$h.fromBufferAttribute(a,r),t.distanceSqToSegment(Kh,$h,Hd,Bg)>n)return;Hd.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Hd);if(!(c<e.near||c>e.far))return{distance:c,point:Bg.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var kg=new D,zg=new D,Nl=class extends mo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)kg.fromBufferAttribute(t,s),zg.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kg.distanceTo(zg);e.setAttribute("lineDistance",new zt(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Dl=class extends mo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Sa=class extends jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gg=new Ve,Yd=new po,Ih=new di,Lh=new D,Ol=class extends Xt{constructor(e=new yn,t=new Sa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ih.copy(n.boundingSphere),Ih.applyMatrix4(s),Ih.radius+=r,e.ray.intersectsSphere(Ih)===!1)return;Gg.copy(s).invert(),Yd.copy(e.ray).applyMatrix4(Gg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,y=d;m<y;m++){let g=c.getX(m);Lh.fromBufferAttribute(f,g),Hg(Lh,g,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,y=d;m<y;m++)Lh.fromBufferAttribute(f,m),Hg(Lh,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hg(i,e,t,n,s,r,o){let a=Yd.distanceSqToPoint(i);if(a<t){let l=new D;Yd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ul=class extends _n{constructor(e=[],t=hr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pr=class extends _n{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var sr=class extends _n{constructor(e,t,n=us,s,r,o,a=Ct,l=Ct,c,h=Ss,f=1){if(h!==Ss&&h!==Rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fl=class extends sr{constructor(e,t=us,n=hr,s,r,o=Ct,a=Ct,l,c=Ss){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Bl=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ta=class i extends yn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(f,2));function m(y,g,x,M,E,w,C,T,_,A,P){let I=w/_,F=C/A,B=w/2,O=C/2,G=T/2,X=_+1,J=A+1,W=0,ee=0,q=new D;for(let te=0;te<J;te++){let Se=te*F-O;for(let Te=0;Te<X;Te++){let ct=Te*I-B;q[y]=ct*M,q[g]=Se*E,q[x]=G,c.push(q.x,q.y,q.z),q[y]=0,q[g]=0,q[x]=T>0?1:-1,h.push(q.x,q.y,q.z),f.push(Te/_),f.push(1-te/A),W+=1}}for(let te=0;te<A;te++)for(let Se=0;Se<_;Se++){let Te=u+Se+X*te,ct=u+Se+X*(te+1),Z=u+(Se+1)+X*(te+1),ye=u+(Se+1)+X*te;l.push(Te,ct,ye),l.push(ct,Z,ye),ee+=6}a.addGroup(d,ee,P),d+=ee,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var kl=class i extends yn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new ke;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Aa=class i extends yn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,y=[],g=n/2,x=0;M(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(d,2));function M(){let w=new D,C=new D,T=0,_=(t-e)/n;for(let A=0;A<=r;A++){let P=[],I=A/r,F=I*(t-e)+e;for(let B=0;B<=s;B++){let O=B/s,G=O*l+a,X=Math.sin(G),J=Math.cos(G);C.x=F*X,C.y=-I*n+g,C.z=F*J,f.push(C.x,C.y,C.z),w.set(X,_,J).normalize(),u.push(w.x,w.y,w.z),d.push(O,1-I),P.push(m++)}y.push(P)}for(let A=0;A<s;A++)for(let P=0;P<r;P++){let I=y[P][A],F=y[P+1][A],B=y[P+1][A+1],O=y[P][A+1];(e>0||P!==0)&&(h.push(I,F,O),T+=3),(t>0||P!==r-1)&&(h.push(F,B,O),T+=3)}c.addGroup(x,T,0),x+=T}function E(w){let C=m,T=new ke,_=new D,A=0,P=w===!0?e:t,I=w===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,g*I,0),u.push(0,I,0),d.push(.5,.5),m++;let F=m;for(let B=0;B<=s;B++){let G=B/s*l+a,X=Math.cos(G),J=Math.sin(G);_.x=P*J,_.y=g*I,_.z=P*X,f.push(_.x,_.y,_.z),u.push(0,I,0),T.x=X*.5+.5,T.y=J*.5*I+.5,d.push(T.x,T.y),m++}for(let B=0;B<s;B++){let O=C+B,G=F+B;w===!0?h.push(G,G+1,O):h.push(G+1,G,O),A+=3}c.addGroup(x,A,w===!0?1:2),x+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wa=class i extends Aa{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zl=class i extends yn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let E=new D,w=new D,C=new D;for(let T=0;T<t.length;T+=3)d(t[T+0],E),d(t[T+1],w),d(t[T+2],C),l(E,w,C,M)}function l(M,E,w,C){let T=C+1,_=[];for(let A=0;A<=T;A++){_[A]=[];let P=M.clone().lerp(w,A/T),I=E.clone().lerp(w,A/T),F=T-A;for(let B=0;B<=F;B++)B===0&&A===T?_[A][B]=P:_[A][B]=P.clone().lerp(I,B/F)}for(let A=0;A<T;A++)for(let P=0;P<2*(T-A)-1;P++){let I=Math.floor(P/2);P%2===0?(u(_[A][I+1]),u(_[A+1][I]),u(_[A][I])):(u(_[A][I+1]),u(_[A+1][I+1]),u(_[A+1][I]))}}function c(M){let E=new D;for(let w=0;w<r.length;w+=3)E.x=r[w+0],E.y=r[w+1],E.z=r[w+2],E.normalize().multiplyScalar(M),r[w+0]=E.x,r[w+1]=E.y,r[w+2]=E.z}function h(){let M=new D;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let w=g(M)/2/Math.PI+.5,C=x(M)/Math.PI+.5;o.push(w,1-C)}m(),f()}function f(){for(let M=0;M<o.length;M+=6){let E=o[M+0],w=o[M+2],C=o[M+4],T=Math.max(E,w,C),_=Math.min(E,w,C);T>.9&&_<.1&&(E<.2&&(o[M+0]+=1),w<.2&&(o[M+2]+=1),C<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,E){let w=M*3;E.x=e[w+0],E.y=e[w+1],E.z=e[w+2]}function m(){let M=new D,E=new D,w=new D,C=new D,T=new ke,_=new ke,A=new ke;for(let P=0,I=0;P<r.length;P+=9,I+=6){M.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),w.set(r[P+6],r[P+7],r[P+8]),T.set(o[I+0],o[I+1]),_.set(o[I+2],o[I+3]),A.set(o[I+4],o[I+5]),C.copy(M).add(E).add(w).divideScalar(3);let F=g(C);y(T,I+0,M,F),y(_,I+2,E,F),y(A,I+4,w,F)}}function y(M,E,w,C){C<0&&M.x===1&&(o[E]=M.x-1),w.x===0&&w.z===0&&(o[E]=C/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Gl=class i extends zl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var go=class i extends zl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Hn=class i extends yn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],m=[],y=[],g=[];for(let x=0;x<h;x++){let M=x*u-o;for(let E=0;E<c;E++){let w=E*f-r;m.push(w,-M,0),y.push(0,0,1),g.push(E/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<a;M++){let E=M+c*x,w=M+c*(x+1),C=M+1+c*(x+1),T=M+1+c*x;d.push(E,w,T),d.push(w,C,T)}this.setIndex(d),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(y,3)),this.setAttribute("uv",new zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ao(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Vg(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Wn(i){let e={};for(let t=0;t<i.length;t++){let n=Ao(i[t]);for(let s in n)e[s]=n[s]}return e}function Vg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ep(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Ux={clone:Ao,merge:Wn},eM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eM,this.fragmentShader=tM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ao(e.uniforms),this.uniformsGroups=Qv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zh=class extends Dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vn=class extends jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ju,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qn=class extends Vn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Jh=class extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jh=class extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Rr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function nM(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Wg(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function iM(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qh=class extends Ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ao,endingEnd:ao}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lo:r=e,a=2*t-n;break;case Al:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lo:o=e,l=2*n-t;break;case Al:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),y=m*m,g=y*m,x=-u*g+2*u*y-u*m,M=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,E=(-1-d)*g+(1.5+d)*y+.5*m,w=d*g-d*y;for(let C=0;C!==a;++C)r[C]=x*o[h+C]+M*o[c+C]+E*o[l+C]+w*o[f+C];return r}},Hl=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},eu=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tu=class extends Ts{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-t)/(s-t),y=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*m;return r}let u=a*2,d=e-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],x=d*u+m*2,M=f[x],E=f[x+1],w=e*u+m*2,C=h[w],T=h[w+1],_=rM(n,t,M,C,s);r[m]=Fx(_,y,E,T,g)}return r}};function Fx(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function sM(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function rM(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Fx(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=sM(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var mi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rr(t,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rr(e.times,Array),values:Rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),bl(e.settings)&&(n.settings={inTangents:Rr(e.settings.inTangents,Array),outTangents:Rr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case co:t=this.InterpolantFactoryMethodDiscrete;break;case ho:t=this.InterpolantFactoryMethodLinear;break;case Oh:t=this.InterpolantFactoryMethodSmooth;break;case qd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return Oh;case this.InterpolantFactoryMethodBezier:return qd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;bl(this.settings)&&(Xg(this.settings.inTangents,e),Xg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;bl(this.settings)&&(qg(this.settings.inTangents,e),qg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){He("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){He("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&gv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){He("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oh,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let y=t[f+m];if(y!==t[u+m]||y!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,bl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function qg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=ho;var rr=class extends mi{constructor(e,t,n){super(e,t,n)}};rr.prototype.ValueTypeName="bool";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=co;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}};Vl.prototype.ValueTypeName="color";var or=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}};or.prototype.ValueTypeName="number";var nu=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Wt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ar=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new nu(this.times,this.values,this.getValueSize(),e)}};ar.prototype.ValueTypeName="quaternion";ar.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends mi{constructor(e,t,n){super(e,t,n)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=co;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}};Nr.prototype.ValueTypeName="vector";var xo=class{constructor(e="",t=-1,n=[],s=Ju){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Cs(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(aM(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(mi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=nM(l);l=Wg(l,1,h),c=Wg(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new or(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function oM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return or;case"vector":case"vector2":case"vector3":case"vector4":return Nr;case"color":return Vl;case"quaternion":return ar;case"bool":case"boolean":return rr;case"string":return lr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function aM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=oM(i.type);if(i.times===void 0){let n=[],s=[];iM(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),bl(i.settings)&&(t.settings={inTangents:Rr(i.settings.inTangents,Float32Array),outTangents:Rr(i.settings.outTangents,Float32Array)}),t}var bs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Yg(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Yg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Yg(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var iu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bx=new iu,As=class{constructor(e){this.manager=e!==void 0?e:Bx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};As.DEFAULT_MATERIAL_NAME="__DEFAULT";var tr={},Kd=class extends Error{constructor(e,t){super(e),this.response=t}},Ea=class extends As{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=bs.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(tr[e]!==void 0){tr[e].push({onLoad:t,onProgress:n,onError:s});return}tr[e]=[],tr[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=tr[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,m=d!==0,y=0,g=new ReadableStream({start(x){M();function M(){f.read().then(({done:E,value:w})=>{if(E)x.close();else{y+=w.byteLength;let C=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:d});for(let T=0,_=h.length;T<_;T++){let A=h[T];A.onProgress&&A.onProgress(C)}x.enqueue(w),M()}},E=>{x.error(E)})}}});return new Response(g)}else throw new Kd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{bs.add(`file:${e}`,c);let h=tr[e];delete tr[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=tr[e];if(h===void 0)throw this.manager.itemError(e),c;delete tr[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ra=new WeakMap,su=class extends As{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bs.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=ra.get(o);f===void 0&&(f=[],ra.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=fa("img");function l(){h(),t&&t(this);let f=ra.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}ra.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),bs.remove(`image:${e}`);let u=ra.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}ra.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),bs.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Dr=class extends As{constructor(e){super(e)}load(e,t,n,s){let r=new _n,o=new su(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},_o=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Wl=class extends _o{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vd=new Ve,Kg=new D,$g=new D,Ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Kg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kg),$g.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($g),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Vd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ua||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Vd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ph=new D,Nh=new Wt,Ms=new D,Xl=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ph,Nh,Ms),Ms.x===1&&Ms.y===1&&Ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ph,Nh,Ms.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ph,Nh,Ms),Ms.x===1&&Ms.y===1&&Ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ph,Nh,Ms.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Er=new D,Zg=new ke,Jg=new ke,gn=class extends Xl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Er.x,Er.y).multiplyScalar(-e/Er.z),Er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Er.x,Er.y).multiplyScalar(-e/Er.z)}getViewSize(e,t){return this.getViewBounds(e,Zg,Jg),t.subVectors(Jg,Zg)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$d=class extends Ra{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=uo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},yo=class extends _o{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new $d}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Zd=class extends Ra{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}},Or=class extends _o{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vo=class extends Xl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jd=class extends Ra{constructor(){super(new vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends _o{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Jd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var cr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ql=class extends yn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Wd=new WeakMap,Yl=class extends As{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bs.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Wd.has(o)===!0?(s&&s(Wd.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return bs.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Wd.set(l,c),bs.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});bs.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var oa=-90,aa=1,Ca=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(oa,aa,e,t);s.layers=this.layers,this.add(s);let r=new gn(oa,aa,e,t);r.layers=this.layers,this.add(r);let o=new gn(oa,aa,e,t);o.layers=this.layers,this.add(o);let a=new gn(oa,aa,e,t);a.layers=this.layers,this.add(a);let l=new gn(oa,aa,e,t);l.layers=this.layers,this.add(l);let c=new gn(oa,aa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ru=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ou=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){Wt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;Wt.multiplyQuaternionsFlat(e,o,e,t,e,n),Wt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},Rp="\\[\\]\\.:\\/",lM=new RegExp("["+Rp+"]","g"),Cp="[^"+Rp+"]",cM="[^"+Rp.replace("\\.","")+"]",hM=/((?:WC+[\/:])*)/.source.replace("WC",Cp),uM=/(WCOD+)?/.source.replace("WCOD",cM),fM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cp),dM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cp),pM=new RegExp("^"+hM+uM+fM+dM+"$"),mM=["material","materials","bones","map"],Dh=["__proto__","constructor","prototype"],jd=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lM,"")}static parseTrackName(e){let t=pM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Dh.includes(n)||Dh.includes(t.objectIndex)||Dh.includes(s)||Dh.includes(r)){He("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;He("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){He("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=jd;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var au=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:ao,endingEnd:ao};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Zu,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Mx:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Ju:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===vx;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===$u){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=lo,s.endingEnd=lo):(e?s.endingStart=this.zeroSlopeAtStart?lo:ao:s.endingStart=Al,t?s.endingEnd=this.zeroSlopeAtEnd?lo:ao:s.endingEnd=Al),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},gM=new Float32Array(1),Kl=class extends hs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let f=0;f!==r;++f){let u=s[f],d=u.name,m=h.get(d);if(m!==void 0)++m.referenceCount,o[f]=m;else{if(m=o[f],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let y=t&&t._propertyBindings[f].binding.parsedPath;m=new ou(bt.create(n,d,y),u.ValueTypeName,u.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[f]=m}a[f].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let f=a.actionByRoot,u=(e._localRoot||this._root).uuid;f.delete(u),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Hl(new Float32Array(2),new Float32Array(2),1,gM),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?xo.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Ju),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new au(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?xo.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Op=class Op{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Op.prototype.isMatrix2=!0;var Qd=Op;function Ip(i,e,t,n){let s=xM(n);switch(t){case gp:return i*e;case mu:return i*e/s.components*s.byteLength;case gu:return i*e/s.components*s.byteLength;case kr:return i*e*2/s.components*s.byteLength;case xu:return i*e*2/s.components*s.byteLength;case xp:return i*e*3/s.components*s.byteLength;case $i:return i*e*4/s.components*s.byteLength;case _u:return i*e*4/s.components*s.byteLength;case ec:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nc:case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vu:case bu:return Math.max(i,16)*Math.max(e,8)/4;case yu:case Mu:return Math.max(i,8)*Math.max(e,8)/2;case Su:case Tu:case wu:case Eu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Au:case sc:case Ru:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Iu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Du:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ku:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Gu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vu:case Wu:case Xu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qu:case Yu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case rc:case Ku:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xM(i){switch(i){case gi:case fp:return{byteLength:1,components:1};case Pa:case dp:case fs:return{byteLength:2,components:1};case du:case pu:return{byteLength:2,components:4};case us:case fu:case ti:return{byteLength:4,components:1};case pp:case mp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function o_(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function yM(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let y=u[d],g=u[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++d,u[d]=g)}u.length=d+1;for(let m=0,y=u.length;m<y;m++){let g=u[m];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var vM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,MM=`#ifdef USE_ALPHAHASH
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
#endif`,bM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,SM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,TM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,AM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wM=`#ifdef USE_AOMAP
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
#endif`,EM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,RM=`#ifdef USE_BATCHING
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
#endif`,CM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,IM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,LM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,PM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,NM=`#ifdef USE_IRIDESCENCE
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
#endif`,DM=`#ifdef USE_BUMPMAP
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
#endif`,OM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,UM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,FM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,BM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,GM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,HM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,VM=`#define PI 3.141592653589793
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
} // validated`,WM=`vec3 transformedNormal = objectNormal;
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
#endif`,XM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,YM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,KM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$M="gl_FragColor = linearToOutputTexel( gl_FragColor );",ZM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,JM=`#ifdef USE_ENVMAP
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
#endif`,jM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,QM=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o1=`#ifdef USE_GRADIENTMAP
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
}`,a1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,u1=`#ifdef USE_ANISOTROPY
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
#endif`,f1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g1=`PhysicalMaterial material;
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
#endif`,x1=`uniform sampler2D dfgLUT;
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
}`,_1=`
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
#endif`,y1=`#if defined( RE_IndirectDiffuse )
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,b1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C1=`#if defined( USE_POINTS_UV )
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
#endif`,I1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N1=`#if defined( USE_MORPHCOLORS )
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
#endif`,D1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`#ifdef USE_MORPHTARGETS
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
#endif`,U1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H1=`#ifdef USE_NORMALMAP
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
#endif`,V1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ib=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sb=`float getShadowMask() {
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
}`,rb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ob=`#ifdef USE_SKINNING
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
#endif`,ab=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lb=`#ifdef USE_SKINNING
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
#endif`,cb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ub=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,db=`#ifdef USE_TRANSMISSION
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
#endif`,pb=`#ifdef USE_TRANSMISSION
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
#endif`,mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_b=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vb=`uniform sampler2D t2D;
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
}`,Mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bb=`uniform float backgroundBlurriness;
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
}`,Sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ab=`#include <common>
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
}`,wb=`#if DEPTH_PACKING == 3200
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
}`,Eb=`#define DISTANCE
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
}`,Rb=`#define DISTANCE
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
}`,Cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ib=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lb=`uniform float scale;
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
}`,Pb=`uniform vec3 diffuse;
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
}`,Nb=`#include <common>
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
}`,Db=`uniform vec3 diffuse;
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
}`,Ob=`#define LAMBERT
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
}`,Ub=`#define LAMBERT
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
}`,Fb=`#define MATCAP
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
}`,Bb=`#define MATCAP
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
}`,kb=`#define NORMAL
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
}`,zb=`#define NORMAL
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
}`,Gb=`#define PHONG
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
}`,Hb=`#define PHONG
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
}`,Vb=`#define STANDARD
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
}`,Wb=`#define STANDARD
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
}`,Xb=`#define TOON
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
}`,qb=`#define TOON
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
}`,Yb=`uniform float size;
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
}`,Kb=`uniform vec3 diffuse;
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
}`,$b=`#include <common>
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
}`,Zb=`uniform vec3 color;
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
}`,Jb=`uniform float rotation;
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
}`,jb=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:vM,alphahash_pars_fragment:MM,alphamap_fragment:bM,alphamap_pars_fragment:SM,alphatest_fragment:TM,alphatest_pars_fragment:AM,aomap_fragment:wM,aomap_pars_fragment:EM,batching_pars_vertex:RM,batching_vertex:CM,begin_vertex:IM,beginnormal_vertex:LM,bsdfs:PM,iridescence_fragment:NM,bumpmap_pars_fragment:DM,clipping_planes_fragment:OM,clipping_planes_pars_fragment:UM,clipping_planes_pars_vertex:FM,clipping_planes_vertex:BM,color_fragment:kM,color_pars_fragment:zM,color_pars_vertex:GM,color_vertex:HM,common:VM,defaultnormal_vertex:WM,displacementmap_pars_vertex:XM,displacementmap_vertex:qM,emissivemap_fragment:YM,emissivemap_pars_fragment:KM,colorspace_fragment:$M,colorspace_pars_fragment:ZM,envmap_fragment:JM,envmap_common_pars_fragment:jM,envmap_pars_fragment:QM,envmap_pars_vertex:e1,envmap_physical_pars_fragment:u1,envmap_vertex:t1,fog_vertex:n1,fog_pars_vertex:i1,fog_fragment:s1,fog_pars_fragment:r1,gradientmap_pars_fragment:o1,lightmap_pars_fragment:a1,lights_lambert_fragment:l1,lights_lambert_pars_fragment:c1,lights_pars_begin:h1,lights_toon_fragment:f1,lights_toon_pars_fragment:d1,lights_phong_fragment:p1,lights_phong_pars_fragment:m1,lights_physical_fragment:g1,lights_physical_pars_fragment:x1,lights_fragment_begin:_1,lights_fragment_maps:y1,lights_fragment_end:v1,lightprobes_pars_fragment:M1,logdepthbuf_fragment:b1,logdepthbuf_pars_fragment:S1,logdepthbuf_pars_vertex:T1,logdepthbuf_vertex:A1,map_fragment:w1,map_pars_fragment:E1,map_particle_fragment:R1,map_particle_pars_fragment:C1,metalnessmap_fragment:I1,metalnessmap_pars_fragment:L1,morphinstance_vertex:P1,morphcolor_vertex:N1,morphnormal_vertex:D1,morphtarget_pars_vertex:O1,morphtarget_vertex:U1,normal_fragment_begin:F1,normal_fragment_maps:B1,normal_pars_fragment:k1,normal_pars_vertex:z1,normal_vertex:G1,normalmap_pars_fragment:H1,clearcoat_normal_fragment_begin:V1,clearcoat_normal_fragment_maps:W1,clearcoat_pars_fragment:X1,iridescence_pars_fragment:q1,opaque_fragment:Y1,packing:K1,premultiplied_alpha_fragment:$1,project_vertex:Z1,dithering_fragment:J1,dithering_pars_fragment:j1,roughnessmap_fragment:Q1,roughnessmap_pars_fragment:eb,shadowmap_pars_fragment:tb,shadowmap_pars_vertex:nb,shadowmap_vertex:ib,shadowmask_pars_fragment:sb,skinbase_vertex:rb,skinning_pars_vertex:ob,skinning_vertex:ab,skinnormal_vertex:lb,specularmap_fragment:cb,specularmap_pars_fragment:hb,tonemapping_fragment:ub,tonemapping_pars_fragment:fb,transmission_fragment:db,transmission_pars_fragment:pb,uv_pars_fragment:mb,uv_pars_vertex:gb,uv_vertex:xb,worldpos_vertex:_b,background_vert:yb,background_frag:vb,backgroundCube_vert:Mb,backgroundCube_frag:bb,cube_vert:Sb,cube_frag:Tb,depth_vert:Ab,depth_frag:wb,distance_vert:Eb,distance_frag:Rb,equirect_vert:Cb,equirect_frag:Ib,linedashed_vert:Lb,linedashed_frag:Pb,meshbasic_vert:Nb,meshbasic_frag:Db,meshlambert_vert:Ob,meshlambert_frag:Ub,meshmatcap_vert:Fb,meshmatcap_frag:Bb,meshnormal_vert:kb,meshnormal_frag:zb,meshphong_vert:Gb,meshphong_frag:Hb,meshphysical_vert:Vb,meshphysical_frag:Wb,meshtoon_vert:Xb,meshtoon_frag:qb,points_vert:Yb,points_frag:Kb,shadow_vert:$b,shadow_frag:Zb,sprite_vert:Jb,sprite_frag:jb},hc=class extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ul(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ta(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Ao(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ei,blending:bo});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===Es&&(t.minFilter=xn),new Ca(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},sf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ca(1,10,null),this._boxMesh=new pt(new Ta(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===hr||e.mapping===Br?(this._cubemapMaterial===null&&(this._cubemapMaterial=zx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rf(i,e,t){return new hc(i,{minFilter:Es,generateMipmaps:e,type:fs,colorSpace:Jn,depthBuffer:t})}function Ua(i,e,t){return new Dn({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:ei,blending:bo,depthTest:!1,depthWrite:!1})}function kx(i){return Ua(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zx(i){return Ua(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qb=256,Gx=256,eS=512,Bp=class{constructor(e){this._cubeMapGenerator=new sf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ac(6/r),16),Qb),a=Math.min(2*o,Gx),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=rf(o,!1,!1),n.texture.minFilter=xn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=tS());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===hr||e.mapping===Br?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ac(s),Gx),eS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function tS(){return Ua("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Ls={basic:{uniforms:Wn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Wn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Wn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Wn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Wn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ce(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Wn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Wn([_e.points,_e.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Wn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Wn([_e.common,_e.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Wn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Wn([_e.sprite,_e.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Wn([_e.common,_e.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Wn([_e.lights,_e.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Ls.physical={uniforms:Wn([Ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var tf={r:0,b:0,g:0},nS=new Ve,a_=new $e;a_.set(-1,0,0,0,1,0,0,0,1);function iS(i,e,t,n,s,r){let o=new Ce(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,m=null;function y(C){let T=C.isScene===!0?C.background:null;if(T&&T.isTexture){let _=T.mapping;(_===hr||_===Br||_===Jl||_===jl)&&C.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(C):T=e.get(T)}return T}function g(C){let T=C.background,_=d.get(C);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(C,_));let A=C.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==A){let P=T.image;if(!(P&&(T.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Bp(i)),_.renderTarget=m.fromTexture(T,A,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=A}return _.renderTarget.texture}function x(C){let T=!1,_=y(C);_===null?E(o,a):_&&_.isColor&&(E(_,1),T=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(C,T){let _=y(T);_&&_.isCubeTexture?(c===void 0&&(c=new pt(new Ta(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Ao(Ls.backgroundCube.uniforms),vertexShader:Ls.backgroundCube.vertexShader,fragmentShader:Ls.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nS.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(a_),c.material.toneMapped=st.getTransfer(_.colorSpace)!==vt,(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new pt(new Hn(2,2),new Dn({name:"BackgroundMaterial",uniforms:Ao(Ls.background.uniforms),vertexShader:Ls.background.vertexShader,fragmentShader:Ls.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==vt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function E(C,T){C.getRGB(tf,Ep(i)),t.buffers.color.setClear(tf.r,tf.g,tf.b,T,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(C,T=1){o.set(C),a=T,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,E(o,a)},render:x,addToRenderList:M,dispose:w}}function sS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(F,B,O,G,X){let J=!1,W=f(F,G,O,B);r!==W&&(r=W,c(r.object)),J=d(F,G,O,X),J&&m(F,G,O,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,w(F,B,O,G),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function f(F,B,O,G){let X=G.wireframe===!0,J=n[B.id];J===void 0&&(J={},n[B.id]=J);let W=F.isInstancedMesh===!0?F.id:0,ee=J[W];ee===void 0&&(ee={},J[W]=ee);let q=ee[O.id];q===void 0&&(q={},ee[O.id]=q);let te=q[X];return te===void 0&&(te=u(l()),q[X]=te),te}function u(F){let B=[],O=[],G=[];for(let X=0;X<t;X++)B[X]=0,O[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:O,attributeDivisors:G,object:F,attributes:{},index:null}}function d(F,B,O,G){let X=r.attributes,J=B.attributes,W=0,ee=O.getAttributes();for(let q in ee)if(ee[q].location>=0){let Se=X[q],Te=J[q];if(Te===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(Te=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(Te=F.instanceColor)),Se===void 0||Se.attribute!==Te||Te&&Se.data!==Te.data)return!0;W++}return r.attributesNum!==W||r.index!==G}function m(F,B,O,G){let X={},J=B.attributes,W=0,ee=O.getAttributes();for(let q in ee)if(ee[q].location>=0){let Se=J[q];Se===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(Se=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(Se=F.instanceColor));let Te={};Te.attribute=Se,Se&&Se.data&&(Te.data=Se.data),X[q]=Te,W++}r.attributes=X,r.attributesNum=W,r.index=G}function y(){let F=r.newAttributes;for(let B=0,O=F.length;B<O;B++)F[B]=0}function g(F){x(F,0)}function x(F,B){let O=r.newAttributes,G=r.enabledAttributes,X=r.attributeDivisors;O[F]=1,G[F]===0&&(i.enableVertexAttribArray(F),G[F]=1),X[F]!==B&&(i.vertexAttribDivisor(F,B),X[F]=B)}function M(){let F=r.newAttributes,B=r.enabledAttributes;for(let O=0,G=B.length;O<G;O++)B[O]!==F[O]&&(i.disableVertexAttribArray(O),B[O]=0)}function E(F,B,O,G,X,J,W){W===!0?i.vertexAttribIPointer(F,B,O,X,J):i.vertexAttribPointer(F,B,O,G,X,J)}function w(F,B,O,G){y();let X=G.attributes,J=O.getAttributes(),W=B.defaultAttributeValues;for(let ee in J){let q=J[ee];if(q.location>=0){let te=X[ee];if(te===void 0&&(ee==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),ee==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),te!==void 0){let Se=te.normalized,Te=te.itemSize,ct=e.get(te);if(ct===void 0)continue;let Z=ct.buffer,ye=ct.type,we=ct.bytesPerElement,Ge=ye===i.INT||ye===i.UNSIGNED_INT||te.gpuType===fu;if(te.isInterleavedBufferAttribute){let ve=te.data,Qe=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,sn=te.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let We=0;We<q.locationSize;We++)x(q.location+We,ve.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let We=0;We<q.locationSize;We++)g(q.location+We);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let We=0;We<q.locationSize;We++)E(q.location+We,Te/q.locationSize,ye,Se,Qe*we,(sn+Te/q.locationSize*We)*we,Ge)}else{if(te.isInstancedBufferAttribute){for(let ve=0;ve<q.locationSize;ve++)x(q.location+ve,te.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ve=0;ve<q.locationSize;ve++)g(q.location+ve);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ve=0;ve<q.locationSize;ve++)E(q.location+ve,Te/q.locationSize,ye,Se,Te*we,Te/q.locationSize*ve*we,Ge)}}else if(W!==void 0){let Se=W[ee];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(q.location,Se);break;case 3:i.vertexAttrib3fv(q.location,Se);break;case 4:i.vertexAttrib4fv(q.location,Se);break;default:i.vertexAttrib1fv(q.location,Se)}}}}M()}function C(){P();for(let F in n){let B=n[F];for(let O in B){let G=B[O];for(let X in G){let J=G[X];for(let W in J)h(J[W].object),delete J[W];delete G[X]}}delete n[F]}}function T(F){if(n[F.id]===void 0)return;let B=n[F.id];for(let O in B){let G=B[O];for(let X in G){let J=G[X];for(let W in J)h(J[W].object),delete J[W];delete G[X]}}delete n[F.id]}function _(F){for(let B in n){let O=n[B];for(let G in O){let X=O[G];if(X[F.id]===void 0)continue;let J=X[F.id];for(let W in J)h(J[W].object),delete J[W];delete X[F.id]}}}function A(F){for(let B in n){let O=n[B],G=F.isInstancedMesh===!0?F.id:0,X=O[G];if(X!==void 0){for(let J in X){let W=X[J];for(let ee in W)h(W[ee].object),delete W[ee];delete X[J]}delete O[G],Object.keys(O).length===0&&delete n[B]}}}function P(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function rS(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function oS(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==$i&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let A=_===fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==gi&&_!==ti&&!A&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:w,maxSamples:C,samples:T}}function aS(i){let e=this,t=null,n=0,s=!1,r=!1,o=new cs,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,E=M*4,w=x.clippingState||null;l.value=w,w=h(m,u,E,d);for(let C=0;C!==E;++C)w[C]=t[C];x.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=d+y*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<x)&&(g=new Float32Array(x));for(let E=0,w=d;E!==y;++E,w+=4)o.copy(f[E]).applyMatrix4(M,a),o.normal.toArray(g,w),g[w+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Hx=256,lS=3,cS=20,l_=256,c_=16,hS=3,uS=new D,fS=new Ce,Oa=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=uS}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(fS));let g=new Ca(n,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hx,ac(e))}_fromTexture(e,t){e.mapping===hr||e.mapping===Br?this._setSize(e.image.length===0?Hx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rf(e,!1,!1),n=Math.log2(e)-lS;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dS(),this._integrationMaterial=pS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/c_);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-hS)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(l_*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mS());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function dS(){return Ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l_}u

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
	`)}function pS(){return Ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c_}},`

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
	`)}function mS(){return Ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cS}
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
	`)}function gS(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Jl||d===jl)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new hc(m.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Jl||d===jl,y=d===hr||d===Br;if(m||y){let g=t.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Oa(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let M=u.image;return m&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Oa(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,d){return d===Jl?u.mapping=hr:d===jl&&(u.mapping=Br),u}function l(u){let d=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function xS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qi("WebGLRenderer: "+n+" extension not supported."),s}}}function _S(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function f(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let M=y!==null?y.count:g.count-1,E=g.count>=65535?ya:_a,w=new E(Math.ceil(M/3)*6,1),C=w.array;if(y!==null){let _=y.array;x=y.version;for(let A=0,P=0;A<M;A+=3){let I=_[A+0],F=_[A+1],B=_[A+2];C[P++]=I,C[P++]=F,C[P++]=F,C[P++]=B,C[P++]=B,C[P++]=I}}else{x=g.version;for(let _=0,A=0;_<M;_+=3){let P=_+0,I=_+1,F=_+2;C[A++]=P,C[A++]=I,C[A++]=I,C[A++]=F,C[A++]=F,C[A++]=P}}w.version=x;let T=r.get(m);T&&e.remove(T),r.set(m,w)}function u(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function yS(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let y=0;for(let g=0;g<d;g++)y+=u[g];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:He("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function MS(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let P=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],E=0;d===!0&&(E=1),m===!0&&(E=2),y===!0&&(E=3);let w=a.attributes.position.count*E,C=1;w>e.maxTextureSize&&(C=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let T=new Float32Array(w*C*4*f),_=new Rl(T,w,C,f);_.type=ti,_.needsUpdate=!0;let A=E*4;for(let I=0;I<f;I++){let F=g[I],B=x[I],O=M[I],G=w*C*4*I;for(let X=0;X<F.count;X++){let J=X*A;d===!0&&(s.fromBufferAttribute(F,X),T[G+J+0]=s.x,T[G+J+1]=s.y,T[G+J+2]=s.z,T[G+J+3]=0),m===!0&&(s.fromBufferAttribute(B,X),T[G+J+4]=s.x,T[G+J+5]=s.y,T[G+J+6]=s.z,T[G+J+7]=0),y===!0&&(s.fromBufferAttribute(O,X),T[G+J+8]=s.x,T[G+J+9]=s.y,T[G+J+10]=s.z,T[G+J+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new ke(w,C)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function bS(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var SS={[rp]:"LINEAR_TONE_MAPPING",[op]:"REINHARD_TONE_MAPPING",[ap]:"CINEON_TONE_MAPPING",[Zl]:"ACES_FILMIC_TONE_MAPPING",[cp]:"AGX_TONE_MAPPING",[hp]:"NEUTRAL_TONE_MAPPING",[lp]:"CUSTOM_TONE_MAPPING"};function TS(i,e,t,n,s,r){let o=new Ci(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new yn;h.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new zt([0,2,0,0,2,0],2));let f=new Zh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pt(h,f),d=new vo(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,M=null,E=[],w=!1,C=performance.now();this.setSize=function(T,_){o.setSize(T,_),a!==null&&a.setSize(T,_),l!==null&&l.setSize(T,_);for(let A=0;A<E.length;A++){let P=E[A];P.setSize&&P.setSize(T,_)}},this.setEffects=function(T){E=T,w=E.length>0&&E[0].isRenderPass===!0;let _=o.width,A=o.height;E.length>0&&a===null&&(a=new Ci(_,A,{type:fs,depthBuffer:!1,stencilBuffer:!1}),l=new Ci(_,A,{type:fs,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&E.some(I=>I.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new sr(_,A),r===!0&&(c.format=Rs,c.type=To)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let I=0;I<E.length;I++){let F=E[I];F.setSize&&F.setSize(_,A),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(T,_){if(g||T.toneMapping===ws&&E.length===0)return!1;if(M=_,_!==null){let A=_.width,P=_.height;(o.width!==A||o.height!==P)&&this.setSize(A,P)}return w===!1&&T.setRenderTarget(o),x=T.toneMapping,T.toneMapping=ws,!0},this.hasRenderPass=function(){return w},this.end=function(T){T.toneMapping=x,g=!0;let _=performance.now(),A=(_-C)/1e3;C=_;let P=o,I=a;for(let F=0;F<E.length;F++){let B=E[F];B.enabled!==!1&&(B.render(T,I,P,A),B.needsSwap!==!1&&(P=I,I=I===a?l:a))}if(m!==T.outputColorSpace||y!==T.toneMapping){m=T.outputColorSpace,y=T.toneMapping,f.defines={},st.getTransfer(m)===vt&&(f.defines.SRGB_TRANSFER="");let F=SS[y];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,T.setRenderTarget(M),T.render(u,d),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var h_=new _n,u_=new sr(1,1),f_=new Fl(1),d_=new Rl,p_=new qh,m_=new Ul,Vx=[],Wx=[],Xx=new Float32Array(16),qx=new Float32Array(9),Yx=new Float32Array(4);function Fa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vx[s];if(r===void 0&&(r=new Float32Array(s),Vx[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function af(i,e){let t=Wx[e];t===void 0&&(t=new Int32Array(e),Wx[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function AS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),Mn(t,e)}}function ES(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),Mn(t,e)}}function RS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),Mn(t,e)}}function CS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(vn(t,n))return;Yx.set(n),i.uniformMatrix2fv(this.addr,!1,Yx),Mn(t,n)}}function IS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(vn(t,n))return;qx.set(n),i.uniformMatrix3fv(this.addr,!1,qx),Mn(t,n)}}function LS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(vn(t,n))return;Xx.set(n),i.uniformMatrix4fv(this.addr,!1,Xx),Mn(t,n)}}function PS(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function NS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),Mn(t,e)}}function DS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),Mn(t,e)}}function OS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),Mn(t,e)}}function US(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function FS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),Mn(t,e)}}function BS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),Mn(t,e)}}function kS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),Mn(t,e)}}function lf(i){return i.version===0&&(i.compareFunction=Mp,i.needsUpdate=!0),i}function zS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lf(u_):r=h_,t.setTexture2D(e||r,s)}function GS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||p_,s)}function HS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lf(f_):r=m_,t.setTextureCube(e||r,s)}function VS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||d_,s)}function WS(i){switch(i){case 5126:return AS;case 35664:return wS;case 35665:return ES;case 35666:return RS;case 35674:return CS;case 35675:return IS;case 35676:return LS;case 5124:case 35670:return PS;case 35667:case 35671:return NS;case 35668:case 35672:return DS;case 35669:case 35673:return OS;case 5125:return US;case 36294:return FS;case 36295:return BS;case 36296:return kS;case 35678:case 36198:case 36298:case 36306:case 35682:return zS;case 35679:case 36299:case 36307:return GS;case 35680:case 36300:case 36308:case 36293:return HS;case 36289:case 36303:case 36311:case 36292:return VS}}function XS(i,e){i.uniform1fv(this.addr,e)}function qS(i,e){let t=Fa(e,this.size,2);i.uniform2fv(this.addr,t)}function YS(i,e){let t=Fa(e,this.size,3);i.uniform3fv(this.addr,t)}function KS(i,e){let t=Fa(e,this.size,4);i.uniform4fv(this.addr,t)}function $S(i,e){let t=Fa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ZS(i,e){let t=Fa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function JS(i,e){let t=Fa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jS(i,e){i.uniform1iv(this.addr,e)}function QS(i,e){i.uniform2iv(this.addr,e)}function eT(i,e){i.uniform3iv(this.addr,e)}function tT(i,e){i.uniform4iv(this.addr,e)}function nT(i,e){i.uniform1uiv(this.addr,e)}function iT(i,e){i.uniform2uiv(this.addr,e)}function sT(i,e){i.uniform3uiv(this.addr,e)}function rT(i,e){i.uniform4uiv(this.addr,e)}function oT(i,e,t){let n=this.cache,s=e.length,r=af(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=lf(u_):o=h_;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function aT(i,e,t){let n=this.cache,s=e.length,r=af(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||p_,r[o])}function lT(i,e,t){let n=this.cache,s=e.length,r=af(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=lf(f_):o=m_;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function cT(i,e,t){let n=this.cache,s=e.length,r=af(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||d_,r[o])}function hT(i){switch(i){case 5126:return XS;case 35664:return qS;case 35665:return YS;case 35666:return KS;case 35674:return $S;case 35675:return ZS;case 35676:return JS;case 5124:case 35670:return jS;case 35667:case 35671:return QS;case 35668:case 35672:return eT;case 35669:case 35673:return tT;case 5125:return nT;case 36294:return iT;case 36295:return sT;case 36296:return rT;case 35678:case 36198:case 36298:case 36306:case 35682:return oT;case 35679:case 36299:case 36307:return aT;case 35680:case 36300:case 36308:case 36293:return lT;case 36289:case 36303:case 36311:case 36292:return cT}}var kp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=WS(t.type)}},zp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hT(t.type)}},Gp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Up=/(\w+)(\])?(\[|\.)?/g;function Kx(i,e){i.seq.push(e),i.map[e.id]=e}function uT(i,e,t){let n=i.name,s=n.length;for(Up.lastIndex=0;;){let r=Up.exec(n),o=Up.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Kx(t,c===void 0?new kp(a,i,e):new zp(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Gp(a),Kx(t,f)),t=f}}}var Da=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);uT(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function $x(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var fT=37297,dT=0;function pT(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Zx=new $e;function mT(i){st._getMatrix(Zx,st.workingColorSpace,i);let e=`mat3( ${Zx.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case wl:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jx(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+pT(i.getShaderSource(e),a)}else return r}function gT(i,e){let t=mT(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xT={[rp]:"Linear",[op]:"Reinhard",[ap]:"Cineon",[Zl]:"ACESFilmic",[cp]:"AgX",[hp]:"Neutral",[lp]:"Custom"};function _T(i,e){let t=xT[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nf=new D;function yT(){st.getLuminanceCoefficients(nf);let i=nf.x.toFixed(4),e=nf.y.toFixed(4),t=nf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vT(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cc).join(`
`)}function MT(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bT(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function cc(i){return i!==""}function jx(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qx(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ST=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hp(i){return i.replace(ST,TT)}function TT(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hp(t)}var AT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e_(i){return i.replace(AT,wT)}function wT(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function t_(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var ET={[Mo]:"SHADOWMAP_TYPE_PCF",[Ia]:"SHADOWMAP_TYPE_VSM"};function RT(i){return ET[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var CT={[Br]:"ENVMAP_MODE_REFRACTION"};function IT(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":CT[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var LT={[sp]:"ENVMAP_BLENDING_MULTIPLY",[xx]:"ENVMAP_BLENDING_MIX",[_x]:"ENVMAP_BLENDING_ADD"};function PT(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":LT[i.combine]||"ENVMAP_BLENDING_NONE"}function NT(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=RT(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=IT(t),f=PT(t),u=vT(t),d=MT(r),m=s.createProgram(),y,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(cc).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(cc).join(`
`),g.length>0&&(g+=`
`)):(y=[t_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cc).join(`
`),g=[t_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ws?"#define TONE_MAPPING":"",t.toneMapping!==ws?it.tonemapping_pars_fragment:"",t.toneMapping!==ws?_T("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,gT("linearToOutputTexel",t.outputColorSpace),yT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cc).join(`
`)),o=Hp(o),o=jx(o,t),o=Qx(o,t),a=Hp(a),a=jx(a,t),a=Qx(a,t),o=e_(o),a=e_(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Sp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=x+y+o,E=x+g+a,w=$x(s,s.VERTEX_SHADER,M),C=$x(s,s.FRAGMENT_SHADER,E);s.attachShader(m,w),s.attachShader(m,C),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(I){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(w)||"",O=s.getShaderInfoLog(C)||"",G=F.trim(),X=B.trim(),J=O.trim(),W=!0,ee=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,C);else{let q=Jx(s,w,"vertex"),te=Jx(s,C,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+q+`
`+te)}else G!==""?Oe("WebGLProgram: Program Info Log:",G):(X===""||J==="")&&(ee=!1);ee&&(I.diagnostics={runnable:W,programLog:G,vertexShader:{log:X,prefix:y},fragmentShader:{log:J,prefix:g}})}s.deleteShader(w),s.deleteShader(C),_=new Da(s,m),A=bT(s,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,fT)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dT++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=C,this}var DT=0,Vp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wp(e),t.set(e,n)),n}},Wp=class{constructor(e){this.id=DT++,this.code=e,this.usedTimes=0}};function OT(i){return i===kr||i===sc||i===rc}function UT(i,e,t,n,s,r){let o=new Cl,a=new Vp,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,A,P,I,F,B){let O=I.fog,G=F.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=e.get(_.envMap||X,J),ee=u[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&Oe("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let te=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Se=te!==void 0?te.length:0,Te=0;G.morphAttributes.position!==void 0&&(Te=1),G.morphAttributes.normal!==void 0&&(Te=2),G.morphAttributes.color!==void 0&&(Te=3);let ct,Z,ye,we;if(ee){let xe=Ls[ee];ct=xe.vertexShader,Z=xe.fragmentShader}else{ct=_.vertexShader,Z=_.fragmentShader;let xe=a.getVertexShaderStage(_),nt=a.getFragmentShaderStage(_);a.update(_,xe,nt),ye=xe.id,we=nt.id}let Ge=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Qe=F.isInstancedMesh===!0,sn=F.isBatchedMesh===!0,We=!!_.map,Mt=!!_.matcap,Ot=!!W,ht=Ot&&W.isPMREMTexture===!0,In=!!_.aoMap,Yt=!!_.lightMap,ki=!!_.bumpMap&&_.wireframe===!1,Ut=!!_.normalMap,ns=!!_.displacementMap,Ln=!!_.emissiveMap,wi=!!_.metalnessMap,zi=!!_.roughnessMap,Gi=_.anisotropy>0,U=_.clearcoat>0,Hi=_.diffuseRoughness>0,Ft=_.dispersion>0,Bt=_.retroreflectivity>0,ue=_.iridescence>0,pn=_.sheen>0,Xe=_.transmission>0,Je=Gi&&!!_.anisotropyMap,R=U&&!!_.clearcoatMap,b=U&&!!_.clearcoatNormalMap,k=U&&!!_.clearcoatRoughnessMap,ie=Hi&&!!_.diffuseRoughnessMap,j=ue&&!!_.iridescenceMap,le=ue&&!!_.iridescenceThicknessMap,fe=pn&&!!_.sheenColorMap,K=pn&&!!_.sheenRoughnessMap,$=!!_.specularMap,ce=!!_.specularColorMap,Ae=!!_.specularIntensityMap,L=Xe&&!!_.transmissionMap,Y=Xe&&!!_.thicknessMap,se=!!_.gradientMap,ae=!!_.alphaMap,me=_.alphaTest>0,ge=!!_.alphaHash,qe=!!_.extensions,re=ws;_.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(re=i.toneMapping);let tt=ht?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ne={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:ct,fragmentShader:Z,defines:_.defines,customVertexShaderID:ye,customFragmentShaderID:we,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:sn,batchingColor:sn&&F._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&F.instanceColor!==null,instancingMorph:Qe&&F.morphTexture!==null,outputColorSpace:Ge===null?i.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:We,matcap:Mt,envMap:Ot,envMapMode:Ot&&W.mapping,envMapPMREM:ht,envMapMaxLod:ht?tt.length-1:null,envMapSize:ht?tt[0].width:null,aoMap:In,lightMap:Yt,bumpMap:ki,normalMap:Ut,displacementMap:ns,emissiveMap:Ln,normalMapObjectSpace:Ut&&_.normalMapType===Sx,normalMapTangentSpace:Ut&&_.normalMapType===ju,packedNormalMap:Ut&&_.normalMapType===ju&&OT(_.normalMap.format),metalnessMap:wi,roughnessMap:zi,anisotropy:Gi,anisotropyMap:Je,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:Hi,diffuseRoughnessMap:ie,dispersion:Ft,retroreflection:Bt,iridescence:ue,iridescenceMap:j,iridescenceThicknessMap:le,sheen:pn,sheenColorMap:fe,sheenRoughnessMap:K,specularMap:$,specularColorMap:ce,specularIntensityMap:Ae,transmission:Xe,transmissionMap:L,thicknessMap:Y,gradientMap:se,opaque:_.transparent===!1&&_.blending===Fr&&_.alphaToCoverage===!1,alphaMap:ae,alphaTest:me,alphaHash:ge,combine:_.combine,mapUv:We&&d(_.map.channel),aoMapUv:In&&d(_.aoMap.channel),lightMapUv:Yt&&d(_.lightMap.channel),bumpMapUv:ki&&d(_.bumpMap.channel),normalMapUv:Ut&&d(_.normalMap.channel),displacementMapUv:ns&&d(_.displacementMap.channel),emissiveMapUv:Ln&&d(_.emissiveMap.channel),metalnessMapUv:wi&&d(_.metalnessMap.channel),roughnessMapUv:zi&&d(_.roughnessMap.channel),anisotropyMapUv:Je&&d(_.anisotropyMap.channel),clearcoatMapUv:R&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:le&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(_.sheenRoughnessMap.channel),specularMapUv:$&&d(_.specularMap.channel),specularColorMapUv:ce&&d(_.specularColorMap.channel),specularIntensityMapUv:Ae&&d(_.specularIntensityMap.channel),transmissionMapUv:L&&d(_.transmissionMap.channel),thicknessMapUv:Y&&d(_.thicknessMap.channel),alphaMapUv:ae&&d(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ut||Gi),vertexNormals:!!G.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(We||ae),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||G.attributes.normal===void 0&&Ut===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Te,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:We&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===vt,decodeVideoTextureEmissive:Ln&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Gt,flipSided:_.side===ei,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:qe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&_.extensions.multiDraw===!0||sn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function y(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)A.push(P),A.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(g(A,_),x(A,_)),A.push(_.customProgramCacheKey),A.join()}function g(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapPMREM),_.push(A.envMapMaxLod),_.push(A.envMapSize),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.diffuseRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbeGrids),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function x(_,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let A=u[_.type],P;if(A){let I=Ls[A];P=Ux.clone(I.uniforms)}else P=_.uniforms;return P}function E(_,A){let P=h.get(A);return P!==void 0?++P.usedTimes:(P=new NT(i,A,_,s),c.push(P),h.set(A,P)),P}function w(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function C(_){a.remove(_)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:M,acquireProgram:E,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:T}}function FT(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function BT(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function n_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function i_(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,y,g,x){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:x},i[e]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=m,M.materialVariant=o(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=g,M.group=x),e++,M}function l(u,d,m,y,g,x,M){M.reversedDepth===!0&&(g=-g);let E=a(u,d,m,y,g,x);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(u,d,m,y,g,x){let M=a(u,d,m,y,g,x);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,d){t.length>1&&t.sort(u||BT),n.length>1&&n.sort(d||n_),s.length>1&&s.sort(d||n_)}function f(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function kT(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new i_,i.set(n,[o])):s>=r.length?(o=new i_,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function zT(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ce};break;case"SpotLight":t={position:new D,direction:new D,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function GT(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var HT=0;function VT(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function WT(i){let e=new zT,t=GT(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Ve,o=new Ve;function a(c){let h=0,f=0,u=0,d=0,m=0,y=0,g=0,x=0,M=0,E=0,w=0,C=0,T=0,_=0,A=0,P=0;c.sort(VT);for(let F=0,B=c.length;F<B;F++){let O=c[F],G=O.color,X=O.intensity,J=O.distance,W=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===kr?W=O.shadow.map.texture:W=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=G.r*X,f+=G.g*X,u+=G.b*X;else if(O.isSunLight){let ee=e.get(O);if(ee.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let q=O.shadow,te=t.get(O);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=te,n.sunShadowMap[m]=W;let Se=q.getViewportCount();for(let Te=0;Te<Se;Te++)n.sunShadowMatrix[y+Te]=q.getMatrix(Te),n.sunShadowCascade[y+Te]=q._cascadeData[Te];y+=Se,m++}n.sun[d]=ee,d++}else if(O.isDirectionalLight){let ee=e.get(O);if(ee.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let q=O.shadow,te=t.get(O);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,n.directionalShadow[g]=te,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=O.shadow.matrix,C++}n.directional[g]=ee,g++}else if(O.isSpotLight){let ee=e.get(O);ee.position.setFromMatrixPosition(O.matrixWorld),ee.color.copy(G).multiplyScalar(X),ee.distance=J,ee.coneCos=Math.cos(O.angle),ee.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ee.decay=O.decay,n.spot[M]=ee;let q=O.shadow;if(O.map&&(n.spotLightMap[A]=O.map,A++,q.updateMatrices(O),O.castShadow&&P++),n.spotLightMatrix[M]=q.matrix,O.castShadow){let te=t.get(O);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,n.spotShadow[M]=te,n.spotShadowMap[M]=W,_++}M++}else if(O.isRectAreaLight){let ee=e.get(O);ee.color.copy(G).multiplyScalar(X),ee.halfWidth.set(O.width*.5,0,0),ee.halfHeight.set(0,O.height*.5,0),n.rectArea[E]=ee,E++}else if(O.isPointLight){let ee=e.get(O);if(ee.color.copy(O.color).multiplyScalar(O.intensity),ee.distance=O.distance,ee.decay=O.decay,O.castShadow){let q=O.shadow,te=t.get(O);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,te.shadowCameraNear=q.camera.near,te.shadowCameraFar=q.camera.far,n.pointShadow[x]=te,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=O.shadow.matrix,T++}n.point[x]=ee,x++}else if(O.isHemisphereLight){let ee=e.get(O);ee.skyColor.copy(O.color).multiplyScalar(X),ee.groundColor.copy(O.groundColor).multiplyScalar(X),n.hemi[w]=ee,w++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.sunLength!==d||I.directionalLength!==g||I.pointLength!==x||I.spotLength!==M||I.rectAreaLength!==E||I.hemiLength!==w||I.numSunShadows!==m||I.numDirectionalShadows!==C||I.numPointShadows!==T||I.numSpotShadows!==_||I.numSpotMaps!==A)&&(n.sun.length=d,n.directional.length=g,n.spot.length=M,n.rectArea.length=E,n.point.length=x,n.hemi.length=w,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+A-P,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=P,I.sunLength=d,I.directionalLength=g,I.pointLength=x,I.spotLength=M,I.rectAreaLength=E,I.hemiLength=w,I.numSunShadows=m,I.numDirectionalShadows=C,I.numPointShadows=T,I.numSpotShadows=_,I.numSpotMaps=A,n.version=HT++)}function l(c,h){let f=0,u=0,d=0,m=0,y=0,g=0,x=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let w=c[M];if(w.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(x),f++}else if(w.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),u++}else if(w.isSpotLight){let C=n.spot[m];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),m++}else if(w.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(x),o.identity(),r.copy(w.matrixWorld),r.premultiply(x),o.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),y++}else if(w.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(x),d++}else if(w.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function s_(i){let e=new WT(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function XT(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new s_(i),e.set(s,[a])):r>=o.length?(a=new s_(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var qT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YT=`uniform sampler2D shadow_pass;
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
}`,KT=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],$T=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],r_=new Ve,lc=new D,Fp=new D;function ZT(i,e,t){let n=new Lr,s=new ke,r=new ke,o=new gt,a=new Jh,l=new jh,c={},h=t.maxTextureSize,f={[Yi]:ei,[ei]:Yi,[Gt]:Gt},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:qT,fragmentShader:YT}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new yn;m.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new pt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mo;let x=this.type;this.render=function(T,_,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===ex&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mo);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),B=i.state;B.setBlending(bo),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let O=x!==this.type;O&&_.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(X=>X.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,X=T.length;G<X;G++){let J=T[G],W=J.shadow;if(W===void 0){Oe("WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ee=W.getFrameExtents();s.multiply(ee),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,W.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||O===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ia){if(J.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Ci(s.x,s.y,{format:kr,type:fs,minFilter:xn,magFilter:xn,generateMipmaps:!1}),W.map.texture.name=J.name+".shadowMap",W.map.depthTexture=new sr(s.x,s.y,ti),W.map.depthTexture.name=J.name+".shadowMapDepth",W.map.depthTexture.format=Ss,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ct,W.map.depthTexture.magFilter=Ct}else J.isPointLight?(W.map=new hc(s.x),W.map.depthTexture=new Fl(s.x,us)):(W.map=new Ci(s.x,s.y),W.map.depthTexture=new sr(s.x,s.y,us)),W.map.depthTexture.name=J.name+".shadowMap",W.map.depthTexture.format=Ss,this.type===Mo?(W.map.depthTexture.compareFunction=q?vp:yp,W.map.depthTexture.minFilter=xn,W.map.depthTexture.magFilter=xn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ct,W.map.depthTexture.magFilter=Ct);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let te=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();J.isPointLight!==!0&&W.updateMatrices(J,A);let Se=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:A.layers;for(let Te=0;Te<te;Te++){let ct=W.getCamera(Te);if(J.isPointLight){let Z=W.camera,ye=W.matrix,we=J.distance||Z.far;we!==Z.far&&(Z.far=we,Z.updateProjectionMatrix()),lc.setFromMatrixPosition(J.matrixWorld),Z.position.copy(lc),Fp.copy(Z.position),Fp.add(KT[Te]),Z.up.copy($T[Te]),Z.lookAt(Fp),Z.updateMatrixWorld(),ye.makeTranslation(-lc.x,-lc.y,-lc.z),r_.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),W._frustum.setFromProjectionMatrix(r_,Z.coordinateSystem,Z.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(W.map),i.clear());let Z=W.getViewport(Te);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),B.viewport(o)}n=W.getFrustum(Te),w(_,A,ct,J,Se,this.type)}W.isPointLightShadow!==!0&&this.type===Ia&&M(W,A),W.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(P,I,F)};function M(T,_){let A=e.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ci(s.x,s.y,{format:kr,type:fs}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,A,u,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,A,d,y,null)}function E(T,_,A,P){let I=null,F=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)I=F;else if(I=A.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=I.uuid,O=_.uuid,G=c[B];G===void 0&&(G={},c[B]=G);let X=G[O];X===void 0&&(X=I.clone(),G[O]=X,_.addEventListener("dispose",C)),I=X}if(I.visible=_.visible,I.wireframe=_.wireframe,P===Ia?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:f[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=i.properties.get(I);B.light=A}return I}function w(T,_,A,P,I,F){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===Ia)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let G=e.update(T),X=T.material;if(Array.isArray(X)){let J=G.groups;for(let W=0,ee=J.length;W<ee;W++){let q=J[W],te=X[q.materialIndex];if(te&&te.visible){let Se=E(T,te,P,F);T.onBeforeShadow(i,T,_,A,G,Se,q),i.renderBufferDirect(A,null,G,Se,T,q),T.onAfterShadow(i,T,_,A,G,Se,q)}}}else if(X.visible){let J=E(T,X,P,F);T.onBeforeShadow(i,T,_,A,G,J,null),i.renderBufferDirect(A,null,G,J,T,null),T.onAfterShadow(i,T,_,A,G,J,null)}}let O=T.children;for(let G=0,X=O.length;G<X;G++)w(O[G],_,A,P,I,F)}function C(T){T.target.removeEventListener("dispose",C);for(let A in c){let P=c[A],I=T.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function JT(i,e){function t(){let L=!1,Y=new gt,se=null,ae=new gt(0,0,0,0);return{setMask:function(me){se!==me&&!L&&(i.colorMask(me,me,me,me),se=me)},setLocked:function(me){L=me},setClear:function(me,ge,qe,re,tt){tt===!0&&(me*=re,ge*=re,qe*=re),Y.set(me,ge,qe,re),ae.equals(Y)===!1&&(i.clearColor(me,ge,qe,re),ae.copy(Y))},reset:function(){L=!1,se=null,ae.set(-1,0,0,0)}}}function n(){let L=!1,Y=!1,se=null,ae=null,me=null;return{setReversed:function(ge){if(Y!==ge){let qe=e.get("EXT_clip_control");ge?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),Y=ge;let re=me;me=null,this.setClear(re)}},getReversed:function(){return Y},setTest:function(ge){ge?ve(i.DEPTH_TEST):Qe(i.DEPTH_TEST)},setMask:function(ge){se!==ge&&!L&&(i.depthMask(ge),se=ge)},setFunc:function(ge){if(Y&&(ge=Nx[ge]),ae!==ge){switch(ge){case Fh:i.depthFunc(i.NEVER);break;case Bh:i.depthFunc(i.ALWAYS);break;case kh:i.depthFunc(i.LESS);break;case ca:i.depthFunc(i.LEQUAL);break;case zh:i.depthFunc(i.EQUAL);break;case Gh:i.depthFunc(i.GEQUAL);break;case Hh:i.depthFunc(i.GREATER);break;case Vh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=ge}},setLocked:function(ge){L=ge},setClear:function(ge){me!==ge&&(me=ge,Y&&(ge=1-ge),i.clearDepth(ge))},reset:function(){L=!1,se=null,ae=null,me=null,Y=!1}}}function s(){let L=!1,Y=null,se=null,ae=null,me=null,ge=null,qe=null,re=null,tt=null;return{setTest:function(Ne){L||(Ne?ve(i.STENCIL_TEST):Qe(i.STENCIL_TEST))},setMask:function(Ne){Y!==Ne&&!L&&(i.stencilMask(Ne),Y=Ne)},setFunc:function(Ne,xe,nt){(se!==Ne||ae!==xe||me!==nt)&&(i.stencilFunc(Ne,xe,nt),se=Ne,ae=xe,me=nt)},setOp:function(Ne,xe,nt){(ge!==Ne||qe!==xe||re!==nt)&&(i.stencilOp(Ne,xe,nt),ge=Ne,qe=xe,re=nt)},setLocked:function(Ne){L=Ne},setClear:function(Ne){tt!==Ne&&(i.clearStencil(Ne),tt=Ne)},reset:function(){L=!1,Y=null,se=null,ae=null,me=null,ge=null,qe=null,re=null,tt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],y=null,g=!1,x=null,M=null,E=null,w=null,C=null,T=null,_=null,A=new Ce(0,0,0),P=0,I=!1,F=null,B=null,O=null,G=null,X=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ee=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=ee>=1):q.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=ee>=2);let te=null,Se={},Te=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),Z=new gt().fromArray(Te),ye=new gt().fromArray(ct);function we(L,Y,se,ae){let me=new Uint8Array(4),ge=i.createTexture();i.bindTexture(L,ge),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<se;qe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(Y+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ge}let Ge={};Ge[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Ge[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ge[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(i.DEPTH_TEST),o.setFunc(ca),Ut(!1),ns(ep),ve(i.CULL_FACE),Yt(bo);function ve(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Qe(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function sn(L,Y){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[L]===Y?!1:(i.bindFramebuffer(L,Y),u[L]=Y,!0)}function We(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function Mt(L,Y){let se=m,ae=!1;if(L){se=d.get(Y),se===void 0&&(se=[],d.set(Y,se));let me=L.textures;if(se.length!==me.length||se[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,qe=me.length;ge<qe;ge++)se[ge]=i.COLOR_ATTACHMENT0+ge;se.length=me.length,ae=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,ae=!0);ae&&i.drawBuffers(se)}function Ot(L){return y!==L?(i.useProgram(L),y=L,!0):!1}let ht={[So]:i.FUNC_ADD,[tx]:i.FUNC_SUBTRACT,[nx]:i.FUNC_REVERSE_SUBTRACT};ht[ix]=i.MIN,ht[sx]=i.MAX;let In={[rx]:i.ZERO,[hu]:i.ONE,[ox]:i.SRC_COLOR,[ip]:i.SRC_ALPHA,[fx]:i.SRC_ALPHA_SATURATE,[hx]:i.DST_COLOR,[lx]:i.DST_ALPHA,[ax]:i.ONE_MINUS_SRC_COLOR,[$l]:i.ONE_MINUS_SRC_ALPHA,[ux]:i.ONE_MINUS_DST_COLOR,[cx]:i.ONE_MINUS_DST_ALPHA,[dx]:i.CONSTANT_COLOR,[px]:i.ONE_MINUS_CONSTANT_COLOR,[mx]:i.CONSTANT_ALPHA,[gx]:i.ONE_MINUS_CONSTANT_ALPHA};function Yt(L,Y,se,ae,me,ge,qe,re,tt,Ne){if(L===bo){g===!0&&(Qe(i.BLEND),g=!1);return}if(g===!1&&(ve(i.BLEND),g=!0),L!==cu){if(L!==x||Ne!==I){if((M!==So||C!==So)&&(i.blendEquation(i.FUNC_ADD),M=So,C=So),Ne)switch(L){case Fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ki:i.blendFunc(i.ONE,i.ONE);break;case tp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case np:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:He("WebGLState: Invalid blending: ",L);break}else switch(L){case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tp:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case np:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",L);break}E=null,w=null,T=null,_=null,A.set(0,0,0),P=0,x=L,I=Ne}return}me=me||Y,ge=ge||se,qe=qe||ae,(Y!==M||me!==C)&&(i.blendEquationSeparate(ht[Y],ht[me]),M=Y,C=me),(se!==E||ae!==w||ge!==T||qe!==_)&&(i.blendFuncSeparate(In[se],In[ae],In[ge],In[qe]),E=se,w=ae,T=ge,_=qe),(re.equals(A)===!1||tt!==P)&&(i.blendColor(re.r,re.g,re.b,tt),A.copy(re),P=tt),x=L,I=!1}function ki(L,Y){L.side===Gt?Qe(i.CULL_FACE):ve(i.CULL_FACE);let se=L.side===ei;Y&&(se=!se),Ut(se),L.blending===Fr&&L.transparent===!1?Yt(bo):Yt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ae=L.stencilWrite;a.setTest(ae),ae&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),wi(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(L){F!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),F=L)}function ns(L){L!==jg?(ve(i.CULL_FACE),L!==B&&(L===ep?i.cullFace(i.BACK):L===Qg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Qe(i.CULL_FACE),B=L}function Ln(L){L!==O&&(W&&i.lineWidth(L),O=L)}function wi(L,Y,se){L?(ve(i.POLYGON_OFFSET_FILL),(G!==Y||X!==se)&&(G=Y,X=se,o.getReversed()&&(Y=-Y,se=-se),i.polygonOffset(Y,se))):Qe(i.POLYGON_OFFSET_FILL)}function zi(L){L?ve(i.SCISSOR_TEST):Qe(i.SCISSOR_TEST)}function Gi(L){L===void 0&&(L=i.TEXTURE0+J-1),te!==L&&(i.activeTexture(L),te=L)}function U(L,Y,se){se===void 0&&(te===null?se=i.TEXTURE0+J-1:se=te);let ae=Se[se];ae===void 0&&(ae={type:void 0,texture:void 0},Se[se]=ae),(ae.type!==L||ae.texture!==Y)&&(te!==se&&(i.activeTexture(se),te=se),i.bindTexture(L,Y||Ge[L]),ae.type=L,ae.texture=Y)}function Hi(){let L=Se[te];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ft(){try{i.compressedTexImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function Bt(){try{i.compressedTexImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function ue(){try{i.texSubImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function pn(){try{i.texSubImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function Xe(){try{i.compressedTexSubImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function R(){try{i.texStorage2D(...arguments)}catch(L){He("WebGLState:",L)}}function b(){try{i.texStorage3D(...arguments)}catch(L){He("WebGLState:",L)}}function k(){try{i.texImage2D(...arguments)}catch(L){He("WebGLState:",L)}}function ie(){try{i.texImage3D(...arguments)}catch(L){He("WebGLState:",L)}}function j(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function le(L,Y){f[L]!==Y&&(i.pixelStorei(L,Y),f[L]=Y)}function fe(L){Z.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function K(L){ye.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ye.copy(L))}function $(L,Y){let se=c.get(Y);se===void 0&&(se=new WeakMap,c.set(Y,se));let ae=se.get(L);ae===void 0&&(ae=i.getUniformBlockIndex(Y,L.name),i.uniformBlockBinding(Y,ae,ae),se.set(L,ae))}function ce(L,Y,se){let me=c.get(Y).get(L);l[me]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,se),l[me]=se)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},te=null,Se={},u={},l={},d=new WeakMap,m=[],y=null,g=!1,x=null,M=null,E=null,w=null,C=null,T=null,_=null,A=new Ce(0,0,0),P=0,I=!1,F=null,B=null,O=null,G=null,X=null,Z.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:Qe,bindFramebuffer:sn,getBoundFramebuffer:We,drawBuffers:Mt,useProgram:Ot,setBlending:Yt,setMaterial:ki,setFlipSided:Ut,setCullFace:ns,setLineWidth:Ln,setPolygonOffset:wi,setScissorTest:zi,activeTexture:Gi,bindTexture:U,unbindTexture:Hi,compressedTexImage2D:Ft,compressedTexImage3D:Bt,texImage2D:k,texImage3D:ie,pixelStorei:le,getParameter:j,updateUBOMapping:$,uniformBlockBinding:ce,texStorage2D:R,texStorage3D:b,texSubImage2D:ue,texSubImage3D:pn,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Je,scissor:fe,viewport:K,reset:Ae}}function jT(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,y=new FinalizationRegistry(R=>m.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,b){return g?new OffscreenCanvas(R,b):fa("canvas")}function M(R,b,k){let ie=1,j=Je(R);if((j.width>k||j.height>k)&&(ie=k/Math.max(j.width,j.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let le=Math.floor(ie*j.width),fe=Math.floor(ie*j.height);u===void 0&&(u=x(le,fe));let K=b?x(le,fe):u;return K.width=le,K.height=fe,K.getContext("2d").drawImage(R,0,0,le,fe),Oe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+le+"x"+fe+")."),K}else return"data"in R&&Oe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function E(R){return R.type===ti&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function w(R){i.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,b,k,ie,j,le=!1){if(R!==null){if(i[R]!==void 0)return i[R];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let fe;ie&&(fe=e.get("EXT_texture_norm16"),fe||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8),k===i.UNSIGNED_SHORT&&fe&&(K=fe.R16_EXT),k===i.SHORT&&fe&&(K=fe.R16_SNORM_EXT)),b===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),b===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8),k===i.UNSIGNED_SHORT&&fe&&(K=fe.RG16_EXT),k===i.SHORT&&fe&&(K=fe.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),b===i.RGB&&(k===i.UNSIGNED_SHORT&&fe&&(K=fe.RGB16_EXT),k===i.SHORT&&fe&&(K=fe.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),b===i.RGBA){let $=le?wl:st.getTransfer(j);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=$===vt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&fe&&(K=fe.RGBA16_EXT),k===i.SHORT&&fe&&(K=fe.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(R,b){let k;return R?b===null||b===us||b===To?k=i.DEPTH24_STENCIL8:b===ti?k=i.DEPTH32F_STENCIL8:b===Pa&&(k=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===us||b===To?k=i.DEPTH_COMPONENT24:b===ti?k=i.DEPTH_COMPONENT32F:b===Pa&&(k=i.DEPTH_COMPONENT16),k}function A(R,b){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ct&&R.minFilter!==xn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function P(R){let b=new WeakRef(R);n.get(R).__ref=b,m.add(b),y.register(R,b,b)}function I(R){let b=n.get(R).__ref;b!==void 0&&(m.delete(b),y.unregister(b))}function F(R){O(R.target)}function B(R){G(R.target)}function O(R){R.removeEventListener("dispose",F),I(R),J(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function G(R){R.removeEventListener("dispose",B),I(R),ee(R)}function X(){for(let R of m){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?G(b):O(b))}m.clear(),f.clear()}function J(R){let b=n.get(R);if(b.__webglInit===void 0)return;let k=R.source,ie=d.get(k);if(ie){let j=ie[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&W(R),Object.keys(ie).length===0&&d.delete(k)}n.remove(R)}function W(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let k=R.source,ie=d.get(k);delete ie[b.__cacheKey],o.memory.textures--}function ee(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&O(k),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let le=0;le<b.__webglFramebuffer[j].length;le++)i.deleteFramebuffer(b.__webglFramebuffer[j][le]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ie=R.textures;for(let j=0,le=ie.length;j<le;j++){let fe=n.get(ie[j]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),o.memory.textures--),n.remove(ie[j])}n.remove(R)}let q=0;function te(){q=0}function Se(){return q}function Te(R){q=R}function ct(){let R=q;return R>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function Z(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ye(R,b){let k=n.get(R);if(R.isVideoTexture&&pn(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let ie=R.image;if(ie===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Yt(k,R,b);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+b)}function we(R,b){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Yt(k,R,b);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+b)}function Ge(R,b){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Yt(k,R,b);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+b)}function ve(R,b){let k=n.get(R);if(R.version>0&&k.__version!==R.version){ki(k,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+b)}let Qe={[Cr]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[ha]:i.MIRRORED_REPEAT},sn={[Ct]:i.NEAREST,[La]:i.NEAREST_MIPMAP_NEAREST,[Ql]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[uu]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},We={[Ax]:i.NEVER,[Mp]:i.ALWAYS,[wx]:i.LESS,[yp]:i.LEQUAL,[Ex]:i.EQUAL,[vp]:i.GEQUAL,[Rx]:i.GREATER,[Cx]:i.NOTEQUAL};function Mt(R,b){let k=b.magFilter,ie=b.minFilter;if(b.type===ti&&b.format!==Ss&&b.format!==Rs&&e.has("OES_texture_float_linear")===!1&&((k!==Ct||ie!==Ct&&ie!==La)&&qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Ct,ie=ie!==Ct&&ie!==xn&&b.mipmaps.length>0?La:Ct),i.texParameteri(R,i.TEXTURE_WRAP_S,Qe[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Qe[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Qe[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,sn[k]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,sn[ie]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,We[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ct||b.minFilter!==Ql&&b.minFilter!==Es||b.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ot(R,b){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",F),P(b));let ie=b.source,j=d.get(ie);j===void 0&&(j={},d.set(ie,j));let le=Z(b);if(le!==R.__cacheKey){j[le]===void 0&&(j[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[le].usedTimes++;let fe=j[R.__cacheKey];fe!==void 0&&(j[R.__cacheKey].usedTimes--,fe.usedTimes===0&&W(b)),R.__cacheKey=le,R.__webglTexture=j[le].texture}return k}function ht(R,b,k){return Math.floor(Math.floor(R/k)/b)}function In(R,b,k,ie){let le=R.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,k,ie,b.data);else{le.sort((Ae,L)=>Ae.start-L.start);let fe=0;for(let Ae=1;Ae<le.length;Ae++){let L=le[fe],Y=le[Ae],se=L.start+L.count,ae=ht(Y.start,b.width,4),me=ht(L.start,b.width,4);Y.start<=se+1&&ae===me&&ht(Y.start+Y.count-1,b.width,4)===ae?L.count=Math.max(L.count,Y.start+Y.count-L.start):(++fe,le[fe]=Y)}le.length=fe+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Ae=0,L=le.length;Ae<L;Ae++){let Y=le[Ae],se=Math.floor(Y.start/4),ae=Math.ceil(Y.count/4),me=se%b.width,ge=Math.floor(se/b.width),qe=ae,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,me,ge,qe,re,k,ie,b.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function Yt(R,b,k){let ie=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ie=i.TEXTURE_3D);let j=Ot(R,b),le=b.source;t.bindTexture(ie,R.__webglTexture,i.TEXTURE0+k);let fe=n.get(le);if(le.version!==fe.__version||j===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let re=st.getPrimaries(st.workingColorSpace),tt=b.colorSpace===ur?null:st.getPrimaries(b.colorSpace),Ne=b.colorSpace===ur||re===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let $=M(b.image,!1,s.maxTextureSize);$=Xe(b,$);let ce=r.convert(b.format,b.colorSpace),Ae=r.convert(b.type),L=T(b.internalFormat,ce,Ae,b.normalized,b.colorSpace,b.isVideoTexture);Mt(ie,b);let Y,se=b.mipmaps,ae=b.isVideoTexture!==!0,me=fe.__version===void 0||j===!0,ge=le.dataReady,qe=A(b,$);if(b.isDepthTexture)L=_(b.format===Rs,b.type),me&&(ae?t.texStorage2D(i.TEXTURE_2D,1,L,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,L,$.width,$.height,0,ce,Ae,null));else if(b.isDataTexture)if(se.length>0){ae&&me&&t.texStorage2D(i.TEXTURE_2D,qe,L,se[0].width,se[0].height);for(let re=0,tt=se.length;re<tt;re++)Y=se[re],ae?ge&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Y.width,Y.height,ce,Ae,Y.data):t.texImage2D(i.TEXTURE_2D,re,L,Y.width,Y.height,0,ce,Ae,Y.data);b.generateMipmaps=!1}else ae?(me&&t.texStorage2D(i.TEXTURE_2D,qe,L,$.width,$.height),ge&&In(b,$,ce,Ae)):t.texImage2D(i.TEXTURE_2D,0,L,$.width,$.height,0,ce,Ae,$.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ae&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,L,se[0].width,se[0].height,$.depth);for(let re=0,tt=se.length;re<tt;re++)if(Y=se[re],b.format!==$i)if(ce!==null)if(ae){if(ge)if(b.layerUpdates.size>0){let Ne=Ip(Y.width,Y.height,b.format,b.type);for(let xe of b.layerUpdates){let nt=Y.data.subarray(xe*Ne/Y.data.BYTES_PER_ELEMENT,(xe+1)*Ne/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,xe,Y.width,Y.height,1,ce,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,$.depth,ce,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,L,Y.width,Y.height,$.depth,0,Y.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,$.depth,ce,Ae,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,L,Y.width,Y.height,$.depth,0,ce,Ae,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ae&&me&&t.texStorage2D(i.TEXTURE_2D,qe,L,se[0].width,se[0].height);for(let re=0,tt=se.length;re<tt;re++)Y=se[re],b.format!==$i?ce!==null?ae?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,Y.width,Y.height,ce,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,re,L,Y.width,Y.height,0,Y.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ge&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Y.width,Y.height,ce,Ae,Y.data):t.texImage2D(i.TEXTURE_2D,re,L,Y.width,Y.height,0,ce,Ae,Y.data)}else if(b.isDataArrayTexture)if(ae){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,L,$.width,$.height,$.depth),ge)if(b.layerUpdates.size>0){let re=Ip($.width,$.height,b.format,b.type);for(let tt of b.layerUpdates){let Ne=$.data.subarray(tt*re/$.data.BYTES_PER_ELEMENT,(tt+1)*re/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,$.width,$.height,1,ce,Ae,Ne)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ce,Ae,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,$.width,$.height,$.depth,0,ce,Ae,$.data);else if(b.isData3DTexture)ae?(me&&t.texStorage3D(i.TEXTURE_3D,qe,L,$.width,$.height,$.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ce,Ae,$.data)):t.texImage3D(i.TEXTURE_3D,0,L,$.width,$.height,$.depth,0,ce,Ae,$.data);else if(b.isFramebufferTexture){if(me)if(ae)t.texStorage2D(i.TEXTURE_2D,qe,L,$.width,$.height);else{let re=$.width,tt=$.height;for(let Ne=0;Ne<qe;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,L,re,tt,0,ce,Ae,null),re>>=1,tt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let re=i.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==re){re.appendChild($),f.add(b),re.onpaint=nt=>{let rn=nt.changedElements;for(let is of f)rn.includes(is.image)&&(is.needsUpdate=!0)},re.requestPaint();return}let tt;try{tt=re.getElementImageDefaultSize($)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;re.requestPaint();return}let Ne=Math.ceil(tt.width),xe=Math.ceil(tt.height);if(Ne===0||xe===0)return;(me||R.__width!==Ne||R.__height!==xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ne,xe,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ne,R.__height=xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Ne,height:xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(ae&&me){let re=Je(se[0]);t.texStorage2D(i.TEXTURE_2D,qe,L,re.width,re.height)}for(let re=0,tt=se.length;re<tt;re++)Y=se[re],ae?ge&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ce,Ae,Y):t.texImage2D(i.TEXTURE_2D,re,L,ce,Ae,Y);b.generateMipmaps=!1}else if(ae){if(me){let re=Je($);t.texStorage2D(i.TEXTURE_2D,qe,L,re.width,re.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Ae,$)}else t.texImage2D(i.TEXTURE_2D,0,L,ce,Ae,$);E(b)&&b.mipmapsAutoUpdate===!0&&w(ie),fe.__version=le.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ki(R,b,k){if(b.image.length!==6)return;let ie=Ot(R,b),j=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let le=n.get(j);if(j.version!==le.__version||ie===!0){t.activeTexture(i.TEXTURE0+k);let fe=st.getPrimaries(st.workingColorSpace),K=b.colorSpace===ur?null:st.getPrimaries(b.colorSpace),$=b.colorSpace===ur||fe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ce=b.isCompressedTexture||b.image[0].isCompressedTexture,Ae=b.image[0]&&b.image[0].isDataTexture,L=[];for(let xe=0;xe<6;xe++)!ce&&!Ae?L[xe]=M(b.image[xe],!0,s.maxCubemapSize):L[xe]=Ae?b.image[xe].image:b.image[xe],L[xe]=Xe(b,L[xe]);let Y=L[0],se=r.convert(b.format,b.colorSpace),ae=r.convert(b.type),me=T(b.internalFormat,se,ae,b.normalized,b.colorSpace),ge=b.isVideoTexture!==!0,qe=le.__version===void 0||ie===!0,re=j.dataReady,tt=A(b,Y);Mt(i.TEXTURE_CUBE_MAP,b);let Ne;if(b.isDepthTexture){if(me=_(b.format===Rs,b.type),qe)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,Y.width,Y.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,Y.width,Y.height,0,se,ae,null)}else if(ce){ge&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,me,Y.width,Y.height);for(let xe=0;xe<6;xe++){Ne=L[xe].mipmaps;for(let nt=0;nt<Ne.length;nt++){let rn=Ne[nt];b.format!==$i?se!==null?ge?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt,0,0,rn.width,rn.height,se,rn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt,me,rn.width,rn.height,0,rn.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt,0,0,rn.width,rn.height,se,ae,rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt,me,rn.width,rn.height,0,se,ae,rn.data)}}}else{if(Ne=b.mipmaps,ge&&qe){Ne.length>0&&tt++;let xe=Je(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,me,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ae){ge?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,L[xe].width,L[xe].height,se,ae,L[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,L[xe].width,L[xe].height,0,se,ae,L[xe].data);for(let nt=0;nt<Ne.length;nt++){let is=Ne[nt].image[xe].image;ge?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt+1,0,0,is.width,is.height,se,ae,is.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt+1,me,is.width,is.height,0,se,ae,is.data)}}else{ge?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,se,ae,L[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,se,ae,L[xe]);for(let nt=0;nt<Ne.length;nt++){let rn=Ne[nt];ge?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt+1,0,0,se,ae,rn.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,nt+1,me,se,ae,rn.image[xe])}}}E(b)&&b.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),le.__version=j.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Ut(R,b,k,ie,j,le){let fe=r.convert(k.format,k.colorSpace),K=r.convert(k.type),$=T(k.internalFormat,fe,K,k.normalized,k.colorSpace),ce=n.get(b),Ae=n.get(k);if(Ae.__renderTarget=b,!ce.__hasExternalTextures){let L=Math.max(1,b.width>>le),Y=Math.max(1,b.height>>le);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,le,$,L,Y,b.depth,0,fe,K,null):t.texImage2D(j,le,$,L,Y,0,fe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ue(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,j,Ae.__webglTexture,0,Bt(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,j,Ae.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ns(R,b,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let ie=b.depthTexture,j=ie&&ie.isDepthTexture?ie.type:null,le=_(b.stencilBuffer,j),fe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(b),le,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(b),le,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,le,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,R)}else{let ie=b.textures;for(let j=0;j<ie.length;j++){let le=ie[j],fe=r.convert(le.format,le.colorSpace),K=r.convert(le.type),$=T(le.internalFormat,fe,K,le.normalized,le.colorSpace);ue(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(b),$,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(b),$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ln(R,b,k){let ie=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(b.depthTexture);j.__renderTarget=b;let le=ie?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||le.width!==b.width||le.height!==b.height)&&(le.width=b.width,le.height=b.height,b.depthTexture.needsUpdate=!0),ie?ve(b.depthTexture,0):ye(b.depthTexture,0);let fe=j.__webglTexture,K=Bt(b),$=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ce=b.depthTexture.format===Rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ss)ue(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,$,fe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ce,$,fe,0);else if(b.depthTexture.format===Rs)ue(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,$,fe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ce,$,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wi(R){let b=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ie){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ie.removeEventListener("dispose",j)};ie.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=ie}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let ie=0;ie<6;ie++)Ln(b.__webglFramebuffer[ie],R,ie);else R.texture.mipmaps.length>0?Ln(b.__webglFramebuffer[0],R,0):Ln(b.__webglFramebuffer,R,0);else if(k){b.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ie]),b.__webglDepthbuffer[ie]===void 0)b.__webglDepthbuffer[ie]=i.createRenderbuffer(),ns(b.__webglDepthbuffer[ie],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=b.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ns(b.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function zi(R,b,k){let ie=n.get(R);b!==void 0&&Ut(ie.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&wi(R)}function Gi(R){let b=R.texture,k=n.get(R),ie=n.get(b);R.addEventListener("dispose",B),P(R);let j=R.textures,le=R.isWebGLCubeRenderTarget===!0,fe=j.length>1;if(fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=b.version,o.memory.textures++),le){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let $=0;$<b.mipmaps.length;$++)k.__webglFramebuffer[K][$]=i.createFramebuffer()}else k.__webglFramebuffer[K]=i.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)k.__webglFramebuffer[K]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(fe)for(let K=0,$=j.length;K<$;K++){let ce=n.get(j[K]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ue(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let $=j[K];k.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let ce=r.convert($.format,$.colorSpace),Ae=r.convert($.type),L=T($.internalFormat,ce,Ae,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),Y=Bt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,L,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,k.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ns(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)Ut(k.__webglFramebuffer[K][$],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else Ut(k.__webglFramebuffer[K],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(b)?w(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let K=0,$=j.length;K<$;K++){let ce=j[K],Ae=n.get(ce),L=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Ae.__webglTexture),Mt(L,ce),Ut(k.__webglFramebuffer,R,ce,i.COLOR_ATTACHMENT0+K,L,0),E(ce)&&w(L)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ie.__webglTexture),Mt(K,b),b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)Ut(k.__webglFramebuffer[$],R,b,i.COLOR_ATTACHMENT0,K,$);else Ut(k.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,K,0);E(b)?w(K):b.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&wi(R)}function U(R){let b=R.textures;for(let k=0,ie=b.length;k<ie;k++){let j=b[k];if(E(j)&&j.mipmapsAutoUpdate===!0){let le=C(R),fe=n.get(j).__webglTexture;t.bindTexture(le,fe),w(le),t.unbindTexture()}}}let Hi=[];function Ft(R){if(R.samples>0){if(ue(R)===!1){let b=R.textures,k=R.width,ie=R.height,j=i.COLOR_BUFFER_BIT,le=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(R),K=b.length>1;if(K)for(let ce=0;ce<b.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ce=0;ce<b.length;ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ce]);let Ae=n.get(b[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,k,ie,0,0,k,ie,j,i.NEAREST),l===!0&&(Hi.length=0,Hi.push(i.COLOR_ATTACHMENT0+ce),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Hi.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Hi))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ce=0;ce<b.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ce]);let Ae=n.get(b[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,Ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Bt(R){return Math.min(s.maxSamples,R.samples)}function ue(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function pn(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Xe(R,b){let k=R.colorSpace,ie=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Jn&&k!==ur&&(st.getTransfer(k)===vt?(ie!==$i||j!==gi)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",k)),b}function Je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ct,this.resetTextureUnits=te,this.getTextureUnits=Se,this.setTextureUnits=Te,this.setTexture2D=ye,this.setTexture2DArray=we,this.setTexture3D=Ge,this.setTextureCube=ve,this.rebindTextures=zi,this.setupRenderTarget=Gi,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=wi,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=ue,this.dispose=X}function QT(i,e){function t(n,s=ur){let r,o=st.getTransfer(s);if(n===gi)return i.UNSIGNED_BYTE;if(n===du)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fp)return i.BYTE;if(n===dp)return i.SHORT;if(n===Pa)return i.UNSIGNED_SHORT;if(n===fu)return i.INT;if(n===us)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===fs)return i.HALF_FLOAT;if(n===gp)return i.ALPHA;if(n===xp)return i.RGB;if(n===$i)return i.RGBA;if(n===Ss)return i.DEPTH_COMPONENT;if(n===Rs)return i.DEPTH_STENCIL;if(n===mu)return i.RED;if(n===gu)return i.RED_INTEGER;if(n===kr)return i.RG;if(n===xu)return i.RG_INTEGER;if(n===_u)return i.RGBA_INTEGER;if(n===ec||n===tc||n===nc||n===ic)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ec)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ic)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yu||n===vu||n===Mu||n===bu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Su||n===Tu||n===Au||n===wu||n===Eu||n===sc||n===Ru)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Su||n===Tu)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Au)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wu)return r.COMPRESSED_R11_EAC;if(n===Eu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sc)return r.COMPRESSED_RG11_EAC;if(n===Ru)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cu||n===Iu||n===Lu||n===Pu||n===Nu||n===Du||n===Ou||n===Uu||n===Fu||n===Bu||n===ku||n===zu||n===Gu||n===Hu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Iu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Du)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ou)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ku)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hu)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vu||n===Wu||n===Xu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Vu)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qu||n===Yu||n===rc||n===Ku)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===qu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ku)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===To?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var eA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tA=`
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

}`,Xp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Bl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dn({vertexShader:eA,fragmentShader:tA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qp=class extends hs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,y=typeof XRWebGLBinding<"u",g=new Xp,x={},M=t.getContextAttributes(),E=null,w=null,C=[],T=[],_=new ke,A=null,P=null,I=new gn;I.viewport=new gt;let F=new gn;F.viewport=new gt;let B=[I,F],O=new ru,G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ye=C[Z];return ye===void 0&&(ye=new ma,C[Z]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Z){let ye=C[Z];return ye===void 0&&(ye=new ma,C[Z]=ye),ye.getGripSpace()},this.getHand=function(Z){let ye=C[Z];return ye===void 0&&(ye=new ma,C[Z]=ye),ye.getHandSpace()};function J(Z){let ye=T.indexOf(Z.inputSource);if(ye===-1)return;let we=C[ye];we!==void 0&&(we.update(Z.inputSource,Z.frame,c||o),we.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ee);for(let Z=0;Z<C.length;Z++){let ye=T[Z];ye!==null&&(T[Z]=null,C[Z].disconnect(ye))}G=null,X=null,g.reset();for(let Z in x)delete x[Z];if(e.setRenderTarget(E),d=null,u=null,f=null,s=null,w=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(_.width,_.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ee),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ge=null,ve=null;M.depth&&(ve=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=M.stencil?Rs:Ss,Ge=M.stencil?To:us);let Qe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Qe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Ci(u.textureWidth,u.textureHeight,{format:$i,type:gi,depthTexture:new sr(u.textureWidth,u.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let we={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Ci(d.framebufferWidth,d.framebufferHeight,{format:$i,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(Z){for(let ye=0;ye<Z.removed.length;ye++){let we=Z.removed[ye],Ge=T.indexOf(we);Ge>=0&&(T[Ge]=null,C[Ge].disconnect(we))}for(let ye=0;ye<Z.added.length;ye++){let we=Z.added[ye],Ge=T.indexOf(we);if(Ge===-1){for(let Qe=0;Qe<C.length;Qe++)if(Qe>=T.length){T.push(we),Ge=Qe;break}else if(T[Qe]===null){T[Qe]=we,Ge=Qe;break}if(Ge===-1)break}let ve=C[Ge];ve&&ve.connect(we)}}function q(Z,ye){ye===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ye.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ye=Z.near,we=Z.far;g.texture!==null&&(g.depthNear>0&&(ye=g.depthNear),g.depthFar>0&&(we=g.depthFar)),O.near=F.near=I.near=ye,O.far=F.far=I.far=we,(G!==O.near||X!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),G=O.near,X=O.far),O.layers.mask=Z.layers.mask|6,I.layers.mask=O.layers.mask&-5,F.layers.mask=O.layers.mask&-3;let Ge=Z.parent,ve=O.cameras;q(O,Ge);for(let Qe=0;Qe<ve.length;Qe++)q(ve[Qe],Ge);O.projectionMatrix.copy(I.projectionMatrix),O.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),te(Z,O,Ge)};function te(Z,ye,we){we===null?Z.matrix.copy(ye.matrixWorld):(Z.matrix.copy(we.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ye.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ye.projectionMatrix),Z.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=uo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(Z){return x[Z]};let Se=null;function Te(Z,ye){if(h=ye.getViewerPose(c||o),m=ye,h!==null){let we=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let Ge=!1;we.length!==O.cameras.length&&(O.cameras.length=0,Ge=!0);for(let We=0;We<we.length;We++){let Mt=we[We],Ot=null;if(d!==null)Ot=d.getViewport(Mt);else{let In=f.getViewSubImage(u,Mt);Ot=In.viewport,We===0&&(e.setRenderTargetTextures(w,In.colorTexture,In.depthStencilTexture),e.setRenderTarget(w))}let ht=B[We];ht===void 0&&(ht=new gn,ht.layers.enable(We),ht.viewport=new gt,B[We]=ht),ht.matrix.fromArray(Mt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Mt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),We===0&&(O.matrix.copy(ht.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ge===!0&&O.cameras.push(ht)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let We=f.getDepthInformation(we[0]);We&&We.isValid&&We.texture&&g.init(We,s.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let We=0;We<we.length;We++){let Mt=we[We].camera;if(Mt){let Ot=x[Mt];Ot||(Ot=new Bl,x[Mt]=Ot);let ht=f.getCameraImage(Mt);Ot.sourceTexture=ht}}}}for(let we=0;we<C.length;we++){let Ge=T[we],ve=C[we];Ge!==null&&ve!==void 0&&ve.update(Ge,ye,c||o)}Se&&Se(Z,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),m=null}let ct=new o_;ct.setAnimationLoop(Te),this.setAnimationLoop=function(Z){Se=Z},this.dispose=function(){}}},nA=new Ve,g_=new $e;g_.set(-1,0,0,0,1,0,0,0,1);function iA(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Ep(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,M,E,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),u(g,x),x.isMeshPhysicalMaterial&&d(g,x,w)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,M,E):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===ei&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===ei&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let M=e.get(x),E=M.envMap,w=M.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(nA.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(g_),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,M,E){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*M,g.scale.value=E*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,M){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ei&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let M=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sA(i,e,t,n){let s={},r={};function o(M,E){let w=E.program;n.uniformBlockBinding(M,w,s[M.id])}function a(M,E){let w=s[M.id];w===void 0&&(m(M),w=l(M),s[M.id]=w,M.addEventListener("dispose",g));let C=E.program;n.updateUBOMapping(M,C);let T=e.render.frame;r[M.id]!==T&&(c(M),r[M.id]=T)}function l(M){let E=i.createBuffer(),w=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],w=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,_=w.length;T<_;T++){let A=w[T];if(Array.isArray(A))for(let P=0,I=A.length;P<I;P++)h(A[P],T,P,C);else h(A,T,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,E,w,C){if(u(M,E,w,C)===!0){let T=M.__offset,_=M.value;if(Array.isArray(_)){let A=0;for(let P=0;P<_.length;P++){let I=_[P],F=y(I,!0);f(I,M.__data,A),A+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,M.__data)}}function f(M,E,w){typeof M=="number"||typeof M=="boolean"?E[w]=M:M.isMatrix3?(E[w]=M.elements[0],E[w+1]=M.elements[1],E[w+2]=M.elements[2],E[w+3]=0,E[w+4]=M.elements[3],E[w+5]=M.elements[4],E[w+6]=M.elements[5],E[w+7]=0,E[w+8]=M.elements[6],E[w+9]=M.elements[7],E[w+10]=M.elements[8],E[w+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-w),w):M.toArray(E,w)}function u(M,E,w,C){let T=M.value,_=E+"_"+w;if(Array.isArray(T)){C[_]===void 0&&(C[_]=[]);let A=C[_],P=!1;for(let I=0;I<T.length;I++)d(T[I],A,I)===!0&&(P=!0);return P}return d(T,C,_)}function d(M,E,w){if(E[w]===void 0)return typeof M=="number"||typeof M=="boolean"?E[w]=M:ArrayBuffer.isView(M)?E[w]=M.slice():E[w]=M.clone(),!0;{let C=E[w];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return E[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function m(M){let E=M.uniforms,w=0,C=16;for(let _=0,A=E.length;_<A;_++){let P=Array.isArray(E[_])?E[_]:[E[_]];for(let I=0,F=P.length;I<F;I++){let B=P[I],O=Array.isArray(B.value)?B.value:[B.value],G=Array.isArray(E[_])||Array.isArray(B.value),X=w;for(let W=0,ee=O.length;W<ee;W++){let q=O[W],te=y(q,G),Se=w%C,Te=Se%te.boundary,ct=Se+Te;w+=Te,ct!==0&&C-ct<te.storage&&(w+=C-ct),W===0&&(X=w),w+=te.storage}let J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((w-X)/Float32Array.BYTES_PER_ELEMENT),B.__offset=X}}let T=w%C;return T>0&&(w+=C-T),M.__size=w,M.__cache={},this}function y(M,E){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(M){let E=M.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:x}}var rA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Is=null;function oA(){return Is===null&&(Is=new Ma(rA,16,16,kr,fs),Is.name="DFG_LUT",Is.minFilter=xn,Is.magFilter=xn,Is.wrapS=Wi,Is.wrapT=Wi,Is.generateMipmaps=!1,Is.needsUpdate=!0),Is}var of=class{constructor(e={}){let{canvas:t=Ix(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=gi}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=d,g=new Set([_u,xu,gu]),x=new Set([gi,us,Pa,To,du,pu]),M=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,T=null,_=[],A=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,B=null,O=null,G=null,X=null;this._outputColorSpace=Rt;let J=0,W=0,ee=null,q=-1,te=null,Se=new gt,Te=new gt,ct=null,Z=new Ce(0),ye=0,we=t.width,Ge=t.height,ve=1,Qe=null,sn=null,We=new gt(0,0,we,Ge),Mt=new gt(0,0,we,Ge),Ot=!1,ht=new Lr,In=new Yh,Yt=!1,ki=!1,Ut=new Ve,ns=new D,Ln=new gt,wi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zi=!1;function Gi(){return ee===null?ve:1}let U=n;function Hi(S,N){return t.getContext(S,N)}let Ft,Bt,ue,pn,Xe,Je,R,b,k,ie,j,le,fe,K,$,ce,Ae,L,Y,se,ae,me,ge;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",xe,!1),U===null){let N="webgl2";if(U=Hi(N,S),U===null)throw Hi(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(S){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),He("WebGLRenderer: "+S.message),S}function qe(){Ft=new xS(U),Ft.init(),ae=new QT(U,Ft),Bt=new oS(U,Ft,e,ae),ue=new JT(U,Ft),Bt.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),O=U.createFramebuffer(),G=U.createFramebuffer(),X=U.createFramebuffer(),pn=new vS(U),Xe=new FT,Je=new jT(U,Ft,ue,Xe,Bt,ae,pn),R=new gS(I),b=new yM(U),me=new sS(U,b),k=new _S(U,b,pn,me),ie=new bS(U,k,b,me,pn),L=new MS(U,Bt,Je),$=new aS(Xe),j=new UT(I,R,Ft,Bt,me,$),le=new iA(I,Xe),fe=new kT,K=new XT(Ft),Ae=new iS(I,R,ue,ie,m,l),ce=new ZT(I,ie,Bt),ge=new sA(U,pn,Bt,ue),Y=new rS(U,Ft,pn),se=new yS(U,Ft,pn),pn.programs=j.programs,I.capabilities=Bt,I.extensions=Ft,I.properties=Xe,I.renderLists=fe,I.shadowMap=ce,I.state=ue,I.info=pn}y!==gi&&(P=new TS(y,t.width,t.height,a,s,r));let re=new qp(I,U);this.xr=re,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=Ft.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ft.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(S){S===void 0||S===ve||(ve=S,this.setSize(we,Ge,!1))},this.getSize=function(S){return S.set(we,Ge)},this.setSize=function(S,N,V=!0){if(re.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}we=S,Ge=N,t.width=Math.floor(S*ve),t.height=Math.floor(N*ve),V===!0&&(t.style.width=S+"px",t.style.height=N+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(we*ve,Ge*ve).floor()},this.setDrawingBufferSize=function(S,N,V){we=S,Ge=N,ve=V,t.width=Math.floor(S*V),t.height=Math.floor(N*V),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(y===gi){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Se)},this.getViewport=function(S){return S.copy(We)},this.setViewport=function(S,N,V,z){S.isVector4?We.set(S.x,S.y,S.z,S.w):We.set(S,N,V,z),ue.viewport(Se.copy(We).multiplyScalar(Gi()).round())},this.getScissor=function(S){return S.copy(Mt)},this.setScissor=function(S,N,V,z){S.isVector4?Mt.set(S.x,S.y,S.z,S.w):Mt.set(S,N,V,z),ue.scissor(Te.copy(Mt).multiplyScalar(Gi()).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(S){ue.setScissorTest(Ot=S)},this.setOpaqueSort=function(S){Qe=S},this.setTransparentSort=function(S){sn=S},this.getClearColor=function(S){return S.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,V=!0){let z=0;if(S){let H=!1;if(ee!==null){let de=ee.texture.format;H=g.has(de)}if(H){let de=ee.texture.type,Ee=x.has(de),pe=Ae.getClearColor(),be=Ae.getClearAlpha(),Be=pe.r,Ye=pe.g,ut=pe.b;Ee?(M[0]=Be,M[1]=Ye,M[2]=ut,M[3]=be,U.clearBufferuiv(U.COLOR,0,M)):(E[0]=Be,E[1]=Ye,E[2]=ut,E[3]=be,U.clearBufferiv(U.COLOR,0,E))}else z|=U.COLOR_BUFFER_BIT}N&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),P!==null&&P.dispose(),Ae.dispose(),fe.dispose(),K.dispose(),Je.dispose(),Xe.dispose(),R.dispose(),ie.dispose(),k.dispose(),me.dispose(),ge.dispose(),j.dispose(),re.dispose(),re.removeEventListener("sessionstart",J0),re.removeEventListener("sessionend",j0),Qr.stop()};function tt(S){S.preventDefault(),El("WebGLRenderer: Context Lost."),F=!0}function Ne(){El("WebGLRenderer: Context Restored."),F=!1;let S=pn.autoReset,N=ce.enabled,V=ce.autoUpdate,z=ce.needsUpdate,H=ce.type;qe(),pn.autoReset=S,ce.enabled=N,ce.autoUpdate=V,ce.needsUpdate=z,ce.type=H}function xe(S){He("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function nt(S){let N=S.target;N.removeEventListener("dispose",nt),rn(N)}function rn(S){is(S),Xe.remove(S)}function is(S){let N=Xe.get(S).programs;N!==void 0&&(N.forEach(function(V){j.releaseProgram(V)}),(S.isShaderMaterial||S.isNodeMaterial)&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,V,z,H,de){N===null&&(N=wi);let Ee=H.isMesh&&H.matrixWorld.determinantAffine()<0,pe=hv(S,N,V,z,H);ue.setMaterial(z,Ee);let be=V.index,Be=1;if(z.wireframe===!0){if(be=k.getWireframeAttribute(V),be===void 0)return;Be=2}let Ye=V.drawRange,ut=V.attributes.position,Pe=Ye.start*Be,ot=(Ye.start+Ye.count)*Be;de!==null&&(Pe=Math.max(Pe,de.start*Be),ot=Math.min(ot,(de.start+de.count)*Be)),be!==null?(Pe=Math.max(Pe,0),ot=Math.min(ot,be.count)):ut!=null&&(Pe=Math.max(Pe,0),ot=Math.min(ot,ut.count));let Kt=ot-Pe;if(Kt<0||Kt===1/0)return;me.setup(H,z,pe,V,be);let Et,At=Y;if(be!==null&&(Et=b.get(be),At=se,At.setIndex(Et)),H.isMesh)z.wireframe===!0?(ue.setLineWidth(z.wireframeLinewidth*Gi()),At.setMode(U.LINES)):At.setMode(U.TRIANGLES);else if(H.isLine){let Bn=z.linewidth;Bn===void 0&&(Bn=1),ue.setLineWidth(Bn*Gi()),H.isLineSegments?At.setMode(U.LINES):H.isLineLoop?At.setMode(U.LINE_LOOP):At.setMode(U.LINE_STRIP)}else H.isPoints?At.setMode(U.POINTS):H.isSprite&&At.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(Ft.get("WEBGL_multi_draw"))At.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Bn=H._multiDrawStarts,Re=H._multiDrawCounts,$n=H._multiDrawCount,yt=be?b.get(be).bytesPerElement:1,eo=Xe.get(z).currentProgram.getUniforms();for(let kn=0;kn<$n;kn++)eo.setValue(U,"_gl_DrawID",kn),At.render(Bn[kn]/yt,Re[kn])}else if(H.isInstancedMesh)At.renderInstances(Pe,Kt,H.count);else if(V.isInstancedBufferGeometry){let Bn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Re=Math.min(V.instanceCount,Bn);At.renderInstances(Pe,Kt,Re)}else At.render(Pe,Kt)};function Z0(S,N,V,z){B!==null&&S.isNodeMaterial&&B.setObject(z,S),Yt===!0&&$.setState(S,V,!1),S.transparent===!0&&S.side===Gt&&S.forceSinglePass===!1?(S.side=ei,S.needsUpdate=!0,cl(S,N,z),S.side=Yi,S.needsUpdate=!0,cl(S,N,z),S.side=Gt):cl(S,N,z)}this.compile=function(S,N,V=null){V===null&&(V=S),B!==null&&B.renderStart(S,N,V),T=K.get(V),T.init(N),A.push(T),V.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),S!==V&&S.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),B!==null&&B.updateLights(T.state.lightsArray),ki=this.localClippingEnabled,Yt=$.init(this.clippingPlanes,ki),Yt===!0&&$.setGlobalState(this.clippingPlanes,N),B!==null&&ce.render(T.state.shadowsArray,V,N);let z=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let de=H.material;if(de)if(Array.isArray(de))for(let Ee=0;Ee<de.length;Ee++){let pe=de[Ee];Z0(pe,V,N,H),z.add(pe)}else Z0(de,V,N,H),z.add(de)}),T=A.pop(),B!==null&&B.renderEnd(),z},this.compileAsync=function(S,N,V=null){let z=this.compile(S,N,V);return new Promise(H=>{function de(){if(z.forEach(function(Ee){let be=Xe.get(Ee).currentProgram;(be===void 0||be.isReady())&&z.delete(Ee)}),z.size===0){H(S);return}setTimeout(de,10)}Ft.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let md=null;function lv(S){md&&md(S)}function J0(){Qr.stop()}function j0(){Qr.start()}let Qr=new o_;Qr.setAnimationLoop(lv),typeof self<"u"&&Qr.setContext(self),this.setAnimationLoop=function(S){md=S,re.setAnimationLoop(S),S===null?Qr.stop():Qr.start()},re.addEventListener("sessionstart",J0),re.addEventListener("sessionend",j0),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(S,N);let V=re.enabled===!0&&re.isPresenting===!0,z=P!==null&&(ee===null||V)&&P.begin(I,ee);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(N),N=re.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,N,ee),T=K.get(S,A.length),T.init(N),T.state.textureUnits=Je.getTextureUnits(),A.push(T),Ut.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?In.setFromArrayCamera(N):ht.setFromProjectionMatrix(Ut,Xi,N.reversedDepth),ki=this.localClippingEnabled,Yt=$.init(this.clippingPlanes,ki),C=fe.get(S,_.length),C.init(),_.push(C),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ee=I.xr.getDepthSensingMesh();Ee!==null&&gd(Ee,N,-1/0,I.sortObjects)}gd(S,N,0,I.sortObjects),C.finish(),B!==null&&B.updateLights(T.state.lightsArray),I.sortObjects===!0&&C.sort(Qe,sn),zi=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,zi&&Ae.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),Yt===!0&&$.beginShadows();let H=T.state.shadowsArray;if(ce.render(H,S,N),Yt===!0&&$.endShadows(),(z&&P.hasRenderPass())===!1){let Ee=C.opaque,pe=C.transmissive;if(T.setupLights(),N.isArrayCamera){let be=N.cameras;if(pe.length>0)for(let Be=0,Ye=be.length;Be<Ye;Be++){let ut=be[Be];eg(Ee,pe,S,ut)}zi&&Ae.render(S);for(let Be=0,Ye=be.length;Be<Ye;Be++){let ut=be[Be];Q0(C,S,ut,ut.viewport)}}else pe.length>0&&eg(Ee,pe,S,N),zi&&Ae.render(S),Q0(C,S,N)}ee!==null&&W===0&&(Je.updateMultisampleRenderTarget(ee),Je.updateRenderTargetMipmap(ee)),z&&P.end(I),S.isScene===!0&&S.onAfterRender(I,S,N),me.resetDefaultState(),q=-1,te=null,A.pop(),A.length>0?(T=A[A.length-1],Je.setTextureUnits(T.state.textureUnits),Yt===!0&&$.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?C=_[_.length-1]:C=null,B!==null&&B.renderEnd()};function gd(S,N,V,z){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Ee=N.isArrayCamera?In:ht;if(!S.frustumCulled||S.intersectsFrustum(Ee)){z&&Ln.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ut);let pe=ie.update(S),be=S.material;be.visible&&C.push(S,pe,be,V,Ln.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Ee=N.isArrayCamera?In:ht;if(!S.frustumCulled||S.intersectsFrustum(Ee)){let pe=ie.update(S),be=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ln.copy(S.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ln.copy(pe.boundingSphere.center)),Ln.applyMatrix4(S.matrixWorld).applyMatrix4(Ut)),Array.isArray(be)){let Be=pe.groups;for(let Ye=0,ut=Be.length;Ye<ut;Ye++){let Pe=Be[Ye],ot=be[Pe.materialIndex];ot&&ot.visible&&C.push(S,pe,ot,V,Ln.z,Pe,N)}}else be.visible&&C.push(S,pe,be,V,Ln.z,null,N)}}}let de=S.children;for(let Ee=0,pe=de.length;Ee<pe;Ee++)gd(de[Ee],N,V,z)}function Q0(S,N,V,z){let{opaque:H,transmissive:de,transparent:Ee}=S;T.setupLightsView(V),Yt===!0&&$.setGlobalState(I.clippingPlanes,V),z&&ue.viewport(Se.copy(z)),H.length>0&&eh(H,N,V),de.length>0&&eh(de,N,V),Ee.length>0&&eh(Ee,N,V),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function eg(S,N,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Pe=Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new Ci(1,1,{generateMipmaps:!0,type:Pe?fs:gi,minFilter:Es,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let de=T.state.transmissionRenderTarget[z.id],Ee=z.viewport||Se;de.setSize(Ee.z*I.transmissionResolutionScale,Ee.w*I.transmissionResolutionScale);let pe=I.getRenderTarget(),be=I.getActiveCubeFace(),Be=I.getActiveMipmapLevel();I.setRenderTarget(de),I.getClearColor(Z),ye=I.getClearAlpha(),ye<1&&I.setClearColor(16777215,.5),I.clear(),zi&&Ae.render(V);let Ye=I.toneMapping;I.toneMapping=ws;let ut=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),Yt===!0&&$.setGlobalState(I.clippingPlanes,z),eh(S,V,z),Je.updateMultisampleRenderTarget(de),Je.updateRenderTargetMipmap(de),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let ot=0,Kt=N.length;ot<Kt;ot++){let Et=N[ot],{object:At,geometry:Bn,material:Re,group:$n}=Et;if(Re.side===Gt&&At.layers.test(z.layers)){let yt=Re.side;Re.side=ei,Re.needsUpdate=!0,tg(At,V,z,Bn,Re,$n),Re.side=yt,Re.needsUpdate=!0,Pe=!0}}Pe===!0&&(Je.updateMultisampleRenderTarget(de),Je.updateRenderTargetMipmap(de))}I.setRenderTarget(pe,be,Be),I.setClearColor(Z,ye),ut!==void 0&&(z.viewport=ut),I.toneMapping=Ye}function eh(S,N,V){let z=N.isScene===!0?N.overrideMaterial:null;for(let H=0,de=S.length;H<de;H++){let Ee=S[H],{object:pe,geometry:be,group:Be}=Ee,Ye=Ee.material;Ye.allowOverride===!0&&z!==null&&(Ye=z),pe.layers.test(V.layers)&&tg(pe,N,V,be,Ye,Be)}}function tg(S,N,V,z,H,de){B!==null&&H.isNodeMaterial&&B.setObject(S,H),S.onBeforeRender(I,N,V,z,H,de),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(I,N,V,z,S,de),H.transparent===!0&&H.side===Gt&&H.forceSinglePass===!1?(H.side=ei,H.needsUpdate=!0,I.renderBufferDirect(V,N,z,H,S,de),H.side=Yi,H.needsUpdate=!0,I.renderBufferDirect(V,N,z,H,S,de),H.side=Gt):I.renderBufferDirect(V,N,z,H,S,de),S.onAfterRender(I,N,V,z,H,de)}function ng(S){let N=0;for(let V of S)V.texture!==null&&N++;return N}function cl(S,N,V){N.isScene!==!0&&(N=wi);let z=Xe.get(S),H=T.state.lights,de=T.state.shadowsArray,Ee=H.state.version,pe=j.getParameters(S,H.state,de,N,V,T.state.lightProbeGridArray),be=j.getProgramCacheKey(pe),Be=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let Ye=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=R.get(S.envMap||z.environment,Ye),z.envMapRotation=z.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Be===void 0&&(S.addEventListener("dispose",nt),Be=new Map,z.programs=Be,z.programVariants=new Map);let ut=Be.get(be);if(ut!==void 0){if(z.currentProgram===ut&&z.lightsStateVersion===Ee)return sg(S,pe),ut}else pe.uniforms=j.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,V,pe),S.onBeforeCompile(pe,I),ut=j.acquireProgram(pe,be),Be.set(be,ut),z.uniforms=pe.uniforms;let Pe=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pe.clippingPlanes=$.uniform),sg(S,pe),z.needsLights=fv(S),z.lightsStateVersion=Ee,z.needsLights&&(Pe.ambientLightColor.value=H.state.ambient,Pe.sunLights.value=H.state.sun,Pe.sunLightShadows.value=H.state.sunShadow,Pe.directionalLights.value=H.state.directional,Pe.directionalLightShadows.value=H.state.directionalShadow,Pe.spotLights.value=H.state.spot,Pe.spotLightShadows.value=H.state.spotShadow,Pe.rectAreaLights.value=H.state.rectArea,Pe.ltc_1.value=H.state.rectAreaLTC1,Pe.ltc_2.value=H.state.rectAreaLTC2,Pe.pointLights.value=H.state.point,Pe.pointLightShadows.value=H.state.pointShadow,Pe.hemisphereLights.value=H.state.hemi,Pe.sunShadowMatrix.value=H.state.sunShadowMatrix,Pe.sunShadowCascade.value=H.state.sunShadowCascade,Pe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pe.spotLightMatrix.value=H.state.spotLightMatrix,Pe.spotLightMap.value=H.state.spotLightMap,Pe.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=ng(T.state.lightProbeGridArray),z.currentProgram=ut,z.uniformsList=null,ut}function cv(S,N,V,z,H){let de=Xe.get(S),Ee=de.currentProgram.id+","+z+","+H,pe=de.programVariants.get(Ee);return pe===void 0?(pe=cl(S,N,V),de.programVariants.set(Ee,pe)):(de.currentProgram=pe,de.uniformsList=null,de.outputColorSpace=z,de.toneMapping=H),pe}function ig(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Da.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function sg(S,N){let V=Xe.get(S);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function hv(S,N,V,z,H){N.isScene!==!0&&(N=wi),Je.resetTextureUnits();let de=N.fog,Ee=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,pe=ee===null?I.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:st.workingColorSpace,be=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Be=R.get(z.envMap||Ee,be),Ye=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ut=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Pe=!!V.morphAttributes.position,ot=!!V.morphAttributes.normal,Kt=!!V.morphAttributes.color,Et=ws;z.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Et=I.toneMapping);let At=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Bn=At!==void 0?At.length:0,Re=Xe.get(z),$n=T.state.lights;if(Yt===!0&&(ki===!0||S!==te)){let Nt=S===te&&z.id===q;$.setState(z,S,Nt)}let yt=!1,eo=!1;z.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==$n.state.version||H.isBatchedMesh&&Re.batching===!1||!H.isBatchedMesh&&Re.batching===!0||H.isBatchedMesh&&Re.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Re.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Re.instancing===!1||!H.isInstancedMesh&&Re.instancing===!0||H.isSkinnedMesh&&Re.skinning===!1||!H.isSkinnedMesh&&Re.skinning===!0||H.isInstancedMesh&&Re.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Re.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Re.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Re.instancingMorph===!1&&H.morphTexture!==null||Re.envMap!==Be||z.fog===!0&&Re.fog!==de||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==$.numPlanes||Re.numIntersection!==$.numIntersection)||Re.vertexAlphas!==Ye||Re.vertexTangents!==ut||Re.morphTargets!==Pe||Re.morphNormals!==ot||Re.morphColors!==Kt||Re.morphTargetsCount!==Bn||Re.numLightProbeGrids!==ng(T.state.lightProbeGridArray)?yt=!0:(Re.outputColorSpace!==pe||Re.toneMapping!==Et)&&(eo=!0):(yt=!0,Re.__version=z.version);let kn=Re.currentProgram;(yt===!0||eo===!0)&&(kn=eo===!0?cv(z,N,H,pe,Et):cl(z,N,H),B&&z.isNodeMaterial&&B.onUpdateProgram(z,kn,Re));let th=!1,Sr=!1,to=!1,mt=kn.getUniforms(),Tn=Re.uniforms;if(ue.useProgram(kn.program)&&(th=!0,Sr=!0,to=!0),z.id!==q&&(q=z.id,Sr=!0),th||te!==S){ue.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),mt.setValue(U,"projectionMatrix",S.projectionMatrix),mt.setValue(U,"viewMatrix",S.matrixWorldInverse);let mn=mt.map.cameraPosition;mn!==void 0&&mn.setValue(U,ns.setFromMatrixPosition(S.matrixWorld)),Bt.logarithmicDepthBuffer&&mt.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&mt.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),te!==S&&(te=S,Sr=!0,to=!0)}if(Re.needsLights&&($n.state.sunShadowMap.length>0&&mt.setValue(U,"sunShadowMap",$n.state.sunShadowMap,Je),$n.state.directionalShadowMap.length>0&&mt.setValue(U,"directionalShadowMap",$n.state.directionalShadowMap,Je),$n.state.spotShadowMap.length>0&&mt.setValue(U,"spotShadowMap",$n.state.spotShadowMap,Je),$n.state.pointShadowMap.length>0&&mt.setValue(U,"pointShadowMap",$n.state.pointShadowMap,Je)),H.isSkinnedMesh){mt.setOptional(U,H,"bindMatrix"),mt.setOptional(U,H,"bindMatrixInverse");let Nt=H.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),mt.setValue(U,"boneTexture",Nt.boneTexture,Je))}H.isBatchedMesh&&(mt.setOptional(U,H,"batchingTexture"),mt.setValue(U,"batchingTexture",H._matricesTexture,Je),mt.setOptional(U,H,"batchingIdTexture"),mt.setValue(U,"batchingIdTexture",H._indirectTexture,Je),mt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&mt.setValue(U,"batchingColorTexture",H._colorsTexture,Je));let ss=V.morphAttributes;if((ss.position!==void 0||ss.normal!==void 0||ss.color!==void 0)&&L.update(H,V,kn),(Sr||Re.receiveShadow!==H.receiveShadow)&&(Re.receiveShadow=H.receiveShadow,mt.setValue(U,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(Tn.envMapIntensity.value=N.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=oA()),Sr){if(mt.setValue(U,"toneMappingExposure",I.toneMappingExposure),Re.needsLights&&uv(Tn,to),de&&z.fog===!0&&le.refreshFogUniforms(Tn,de),le.refreshMaterialUniforms(Tn,z,ve,Ge,T.state.transmissionRenderTarget[S.id]),Re.needsLights&&Re.numLightProbeGrids>0){let Nt=w,mn=0;for(let ys of T.state.lightProbeGridArray)ys.texture!==null&&(Nt.textures[mn]=ys.texture,Nt.min[mn]=ys.boundingBox.min,Nt.max[mn]=ys.boundingBox.max,Nt.resolution[mn]=ys.resolution,Nt.intensity[mn]=ys.intensity,mn++);for(let ys in Nt)Nt[ys].length=mn;Tn.probesSH.value=Nt.textures,Tn.probesMin.value=Nt.min,Tn.probesMax.value=Nt.max,Tn.probesResolution.value=Nt.resolution,Tn.probesIntensity.value=Nt.intensity}Da.upload(U,ig(Re),Tn,Je)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Da.upload(U,ig(Re),Tn,Je),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&mt.setValue(U,"center",H.center),mt.setValue(U,"modelViewMatrix",H.modelViewMatrix),mt.setValue(U,"normalMatrix",H.normalMatrix),mt.setValue(U,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let Nt=z.uniformsGroups;for(let mn=0,ys=Nt.length;mn<ys;mn++){let og=Nt[mn];ge.update(og,kn),ge.bind(og,kn)}}return kn}function uv(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function fv(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(S,N,V){let z=Xe.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Xe.get(S.texture).__webglTexture=N,Xe.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let V=Xe.get(S);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,V=0){ee=S,J=N,W=V;let z=null,H=!1,de=!1;if(S){let pe=Xe.get(S);if(pe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(U.FRAMEBUFFER,pe.__webglFramebuffer),Se.copy(S.viewport),Te.copy(S.scissor),ct=S.scissorTest,ue.viewport(Se),ue.scissor(Te),ue.setScissorTest(ct),q=-1;return}else if(pe.__webglFramebuffer===void 0)Je.setupRenderTarget(S);else if(pe.__hasExternalTextures)Je.rebindTextures(S,Xe.get(S.texture).__webglTexture,Xe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ye=S.depthTexture;if(pe.__boundDepthTexture!==Ye){if(Ye!==null&&Xe.has(Ye)&&(S.width!==Ye.image.width||S.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(S)}}let be=S.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(de=!0);let Be=Xe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Be[N])?z=Be[N][V]:z=Be[N],H=!0):S.samples>0&&Je.useMultisampledRTT(S)===!1?z=Xe.get(S).__webglMultisampledFramebuffer:Array.isArray(Be)?z=Be[V]:z=Be,Se.copy(S.viewport),Te.copy(S.scissor),ct=S.scissorTest}else Se.copy(We).multiplyScalar(ve).round(),Te.copy(Mt).multiplyScalar(ve).round(),ct=Ot;if(V!==0&&(z=O),ue.bindFramebuffer(U.FRAMEBUFFER,z)&&ue.drawBuffers(S,z),ue.viewport(Se),ue.scissor(Te),ue.setScissorTest(ct),H){let pe=Xe.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,pe.__webglTexture,V)}else if(de){let pe=N;for(let be=0;be<S.textures.length;be++){let Be=Xe.get(S.textures[be]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+be,Be.__webglTexture,V,pe)}}else if(S!==null&&V!==0){let pe=Xe.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pe.__webglTexture,V)}q=-1};function rg(S){let N=Xe.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=Bt.textureFormatReadable(S.format),N.__typeReadable=Bt.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,V,z,H,de,Ee,pe=0){if(!(S&&S.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Xe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ee!==void 0&&(be=be[Ee]),Array.isArray(be)&&(be=be[0]),be){let Be=ue.getBoundFramebuffer(U.READ_FRAMEBUFFER);ue.bindFramebuffer(U.READ_FRAMEBUFFER,be);try{let Ye=S.textures[pe],ut=Ye.format,Pe=Ye.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pe);let ot=rg(Ye);if(ot.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-z&&V>=0&&V<=S.height-H&&U.readPixels(N,V,z,H,ae.convert(ut),ae.convert(Pe),de)}finally{ue.bindFramebuffer(U.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(S,N,V,z,H,de,Ee,pe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Xe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ee!==void 0&&(be=be[Ee]),Array.isArray(be)&&(be=be[0]),be)if(N>=0&&N<=S.width-z&&V>=0&&V<=S.height-H){let Be=ue.getBoundFramebuffer(U.READ_FRAMEBUFFER);ue.bindFramebuffer(U.READ_FRAMEBUFFER,be);let Ye=S.textures[pe],ut=Ye.format,Pe=Ye.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pe);let ot=rg(Ye);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Kt),U.bufferData(U.PIXEL_PACK_BUFFER,de.byteLength,U.STREAM_READ),U.readPixels(N,V,z,H,ae.convert(ut),ae.convert(Pe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(U.READ_FRAMEBUFFER,Be);let Et=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Px(U,Et,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Kt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,de),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Kt),U.deleteSync(Et),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,V=0){let z=Math.pow(2,-V),H=Math.floor(S.image.width*z),de=Math.floor(S.image.height*z),Ee=N!==null?N.x:0,pe=N!==null?N.y:0;Je.setTexture2D(S,0),ue.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,Ee,pe,H,de),ue.unbindTexture()},this.copyTextureToTexture=function(S,N,V=null,z=null,H=0,de=0){let Ee,pe,be,Be,Ye,ut,Pe,ot,Kt,Et=S.isCompressedTexture?S.mipmaps[de]:S.image;if(V!==null)Ee=V.max.x-V.min.x,pe=V.max.y-V.min.y,be=V.isBox3?V.max.z-V.min.z:1,Be=V.min.x,Ye=V.min.y,ut=V.isBox3?V.min.z:0;else{let mt=Math.pow(2,-H);Ee=Math.floor(S.width*mt),pe=Math.floor(S.height*mt),S.isDataArrayTexture?be=Et.depth:S.isData3DTexture?be=Math.floor(Et.depth*mt):be=1,Be=0,Ye=0,ut=0}z!==null?(Pe=z.x,ot=z.y,Kt=z.z):(Pe=0,ot=0,Kt=0);let At=ae.convert(N.format),Bn=ae.convert(N.type),Re;N.isData3DTexture?(Je.setTexture3D(N,0),Re=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Je.setTexture2DArray(N,0),Re=U.TEXTURE_2D_ARRAY):(Je.setTexture2D(N,0),Re=U.TEXTURE_2D),ue.activeTexture(U.TEXTURE0),ue.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ue.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ue.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let $n=ue.getParameter(U.UNPACK_ROW_LENGTH),yt=ue.getParameter(U.UNPACK_IMAGE_HEIGHT),eo=ue.getParameter(U.UNPACK_SKIP_PIXELS),kn=ue.getParameter(U.UNPACK_SKIP_ROWS),th=ue.getParameter(U.UNPACK_SKIP_IMAGES);ue.pixelStorei(U.UNPACK_ROW_LENGTH,Et.width),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Et.height),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,Be),ue.pixelStorei(U.UNPACK_SKIP_ROWS,Ye),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,ut);let Sr=S.isDataArrayTexture||S.isData3DTexture,to=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let mt=Xe.get(S),Tn=Xe.get(N),ss=Xe.get(mt.__renderTarget),Nt=Xe.get(Tn.__renderTarget);ue.bindFramebuffer(U.READ_FRAMEBUFFER,ss.__webglFramebuffer),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let mn=0;mn<be;mn++)Sr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(S).__webglTexture,H,ut+mn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(N).__webglTexture,de,Kt+mn)),U.blitFramebuffer(Be,Ye,Be+Ee,Ye+pe,Pe,ot,Pe+Ee,ot+pe,U.DEPTH_BUFFER_BIT,U.NEAREST);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||Xe.has(S)){let mt=Xe.get(S),Tn=Xe.get(N);ue.bindFramebuffer(U.READ_FRAMEBUFFER,G),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,X);for(let ss=0;ss<be;ss++)Sr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.__webglTexture,H,ut+ss):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mt.__webglTexture,H),to?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Tn.__webglTexture,de,Kt+ss):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Tn.__webglTexture,de),H!==0?U.blitFramebuffer(Be,Ye,Be+Ee,Ye+pe,Pe,ot,Pe+Ee,ot+pe,U.COLOR_BUFFER_BIT,U.NEAREST):to?U.copyTexSubImage3D(Re,de,Pe,ot,Kt+ss,Be,Ye,Ee,pe):U.copyTexSubImage2D(Re,de,Pe,ot,Be,Ye,Ee,pe);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else to?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Re,de,Pe,ot,Kt,Ee,pe,be,At,Bn,Et.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Re,de,Pe,ot,Kt,Et.width,Et.height,be,At,Et.data):U.texSubImage3D(Re,de,Pe,ot,Kt,Ee,pe,be,At,Bn,Et):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,de,Pe,ot,Ee,pe,At,Bn,Et.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,de,Pe,ot,Et.width,Et.height,At,Et.data):U.texSubImage2D(U.TEXTURE_2D,de,Pe,ot,Ee,pe,At,Bn,Et);ue.pixelStorei(U.UNPACK_ROW_LENGTH,$n),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,eo),ue.pixelStorei(U.UNPACK_SKIP_ROWS,kn),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,th),de===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Re),ue.unbindTexture()},this.initRenderTarget=function(S){Xe.get(S).__webglFramebuffer===void 0&&Je.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Je.setTextureCube(S,0):S.isData3DTexture?Je.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Je.setTexture2DArray(S,0):Je.setTexture2D(S,0),ue.unbindTexture()},this.resetState=function(){J=0,W=0,ee=null,ue.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var aA=new Float64Array(1),u3=new Int32Array(aA.buffer);function Yp(i,e){if(e===_p)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Na||e===oc){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Na)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function cf(i){let e=new Map,t=new Map,n=i.clone();return __(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function __(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)__(i.children[n],e.children[n],t)}var ka=class extends As{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new em(t)}),this.register(function(t){return new tm(t)}),this.register(function(t){return new nm(t)}),this.register(function(t){return new um(t)}),this.register(function(t){return new fm(t)}),this.register(function(t){return new dm(t)}),this.register(function(t){return new sm(t)}),this.register(function(t){return new rm(t)}),this.register(function(t){return new om(t)}),this.register(function(t){return new am(t)}),this.register(function(t){return new Qp(t)}),this.register(function(t){return new lm(t)}),this.register(function(t){return new im(t)}),this.register(function(t){return new hm(t)}),this.register(function(t){return new cm(t)}),this.register(function(t){return new Jp(t)}),this.register(function(t){return new hf(t,rt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new hf(t,rt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new pm(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=cr.extractUrlBase(e);o=cr.resolveURL(c,this.path)}else o=cr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ea(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===S_){try{o[rt.KHR_BINARY_GLTF]=new mm(e)}catch(f){s&&s(f);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new bm(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case rt.KHR_MATERIALS_UNLIT:o[f]=new jp;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[f]=new gm(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[f]=new xm;break;case rt.KHR_MESH_QUANTIZATION:o[f]=new _m;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function lA(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function qt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Jp=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ce(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Jn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ur(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Or(h),c.distance=f;break;case"spot":c=new yo(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ps(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},jp=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return en}extendParams(e,t,n){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Jn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Rt))}return Promise.all(s)}},Qp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},em=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ke(r,r)}return Promise.all(s)}},tm=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},nm=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},im=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},sm=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Jn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Rt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},rm=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},om=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],Jn),Promise.all(s)}},am=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},lm=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],Jn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Rt)),Promise.all(s)}},cm=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},hm=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},um=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},fm=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},dm=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},hf=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}},pm=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Zi.TRIANGLES&&c.mode!==Zi.TRIANGLE_STRIP&&c.mode!==Zi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,d=[];for(let m of f){let y=new Ve,g=new D,x=new Wt,M=new D(1,1,1),E=new pi(m.geometry,m.material,u);for(let C=0;C<u;C++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,C),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,C),l.SCALE&&M.fromBufferAttribute(l.SCALE,C),E.setMatrixAt(C,y.compose(g,x,M));let w=null;for(let C in l)if(C==="_COLOR_0"){let T=l[C];E.instanceColor=new Li(T.array,T.itemSize,T.normalized)}else if(C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"){if(w===null){let _=E.geometry;w=new yn,w.name=_.name;for(let A in _.attributes)w.setAttribute(A,_.attributes[A]);for(let A in _.morphAttributes)w.morphAttributes[A]=_.morphAttributes[A];_.index!==null&&w.setIndex(_.index),w.morphTargetsRelative=_.morphTargetsRelative;for(let A of _.groups)w.addGroup(A.start,A.count,A.materialIndex);_.boundingBox!==null&&(w.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(w.boundingSphere=_.boundingSphere.clone()),w.drawRange.start=_.drawRange.start,w.drawRange.count=_.drawRange.count,w.userData=Object.assign({},_.userData),E.geometry=w}let T=l[C];w.setAttribute(C,new Li(T.array,T.itemSize,T.normalized))}Xt.prototype.copy.call(E,m),this.parser.assignFinalMaterial(E),d.push(E)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},S_="glTF",uc=12,y_={JSON:1313821514,BIN:5130562},mm=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,uc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==S_)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-uc,r=new DataView(e,uc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===y_.JSON){let c=new Uint8Array(e,uc+o,a);this.content=n.decode(c)}else if(l===y_.BIN){let c=uc+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gm=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let f=vm[h]||h.toLowerCase();a[f]=o[h]}for(let h in e.attributes){let f=vm[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[e.attributes[h]],d=Ba[u.componentType];c[f]=d.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let y=d.attributes[m],g=l[m];g!==void 0&&(y.normalized=g)}f(d)},a,c,Jn,u)})})}},xm=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},_m=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},uf=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,f=(n-t)/h,u=f*f,d=u*f,m=e*c,y=m-c,g=-2*d+3*u,x=d-u,M=1-g,E=x-u+f;for(let w=0;w!==a;w++){let C=o[y+w+a],T=o[y+w+l]*h,_=o[m+w+a],A=o[m+w]*h;r[w]=M*C+E*T+g*_+x*A}return r}},cA=new Wt,ym=class extends uf{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return cA.fromArray(r).normalize().toArray(r),r}},Zi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ba={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},v_={9728:Ct,9729:xn,9984:La,9985:uu,9986:Ql,9987:Es},M_={33071:Wi,33648:ha,10497:Cr},Kp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vm={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},hA={CUBICSPLINE:void 0,LINEAR:ho,STEP:co},$p={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function uA(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Vn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yi})),i.DefaultMaterial}function wo(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ps(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function fA(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function dA(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function pA(i){let e,t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Zp(t.attributes):e=i.indices+":"+Zp(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Zp(i.targets[n]);return e}function Zp(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Mm(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function mA(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var gA=new Ve,bm=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new lA,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Dr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Yl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ea(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return wo(r,a,s),Ps(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(cr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Kp[s.type],a=Ba[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Pn(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Kp[s.type],c=Ba[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,y,g;if(d&&d!==f){let x=Math.floor(u/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,E=t.cache.get(M);E||(y=new c(a,x*d,s.count*d/h),E=new fo(y,d/h),t.cache.add(M,E)),g=new Ir(E,l,u%d/h,m)}else a===null?y=new c(s.count*l):y=new c(a,u,s.count*l),g=new Pn(y,l,m);if(s.sparse!==void 0){let x=Kp.SCALAR,M=Ba[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,C=new M(o[1],E,s.sparse.count*x),T=new c(o[2],w,s.sparse.count*l);a!==null&&(g=new Pn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,A=C.length;_<A;_++){let P=C[_];if(g.setX(P,T[_*l]),l>=2&&g.setY(P,T[_*l+1]),l>=3&&g.setZ(P,T[_*l+2]),l>=4&&g.setW(P,T[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=v_[u.magFilter]||xn,h.minFilter=v_[u.minFilter]||Es,h.wrapS=M_[u.wrapS]||Cr,h.wrapT=M_[u.wrapT]||Cr,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ct&&h.minFilter!==xn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(d,m){t.parse(u,d,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(d,m){let y=d;t.isImageBitmapLoader===!0&&(y=function(g){let x=new _n(g);x.needsUpdate=!0,d(x)}),t.load(cr.resolveURL(u,r.path),y,void 0,m)})})}let f=h.then(function(u){return c===!0&&a.revokeObjectURL(l),Ps(u,o),u.userData.mimeType=o.mimeType||mA(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Sa,jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ba,jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Vn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){let f=s[rt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new Ce(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Jn),a.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,Rt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Gt);let h=r.alphaMode||$p.OPAQUE;if(h===$p.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===$p.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==en&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ke(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==en&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==en){let f=r.emissiveFactor;a.emissive=new Ce().setRGB(f[0],f[1],f[2],Jn)}return r.emissiveTexture!==void 0&&o!==en&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Rt)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),Ps(f,r),t.associations.set(f,{materials:e}),r.extensions&&wo(s,f,r),f})}createUniqueName(e){let t=bt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return b_(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=pA(c),f=s[h];if(f)o.push(f.promise);else{let u;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=b_(new yn,c,t),c.mode===Zi.TRIANGLE_STRIP?u=u.then(d=>Yp(d,oc)):c.mode===Zi.TRIANGLE_FAN&&(u=u.then(d=>Yp(d,Na))),s[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?uA(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let d=0,m=h.length;d<m;d++){let y=h[d],g=o[d],x,M=c[d];if(g.mode===Zi.TRIANGLES||g.mode===Zi.TRIANGLE_STRIP||g.mode===Zi.TRIANGLE_FAN||g.mode===void 0){let E=r.isSkinnedMesh===!0,w=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");E&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=E&&w?new Ll(y,M):new pt(y,M),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===Zi.LINES)x=new Nl(y,M);else if(g.mode===Zi.LINE_STRIP)x=new mo(y,M);else if(g.mode===Zi.LINE_LOOP)x=new Dl(y,M);else if(g.mode===Zi.POINTS)x=new Ol(y,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&dA(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Ps(x,r),g.extensions&&wo(s,x,g),t.assignFinalMaterial(x),f.push(x)}for(let d=0,m=f.length;d<m;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&wo(s,f[0],r),f[0];let u=new kt;r.extensions&&wo(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,m=f.length;d<m;d++)u.add(f[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new gn(ef.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new vo(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ps(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let f=o[c];if(f){a.push(f);let u=new Ve;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Pl(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let d=s.channels[f],m=s.samplers[d.sampler],y=d.target,g=y.node,x=s.parameters!==void 0?s.parameters[m.input]:m.input,M=s.parameters!==void 0?s.parameters[m.output]:m.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",M)),c.push(m),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],m=f[2],y=f[3],g=f[4],x=[];for(let E=0,w=u.length;E<w;E++){let C=u[E],T=d[E],_=m[E],A=y[E],P=g[E];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let I=n._createAnimationTracks(C,T,_,A,P);if(I)for(let F=0;F<I.length;F++)x.push(I[F])}let M=new xo(r,void 0,x);return Ps(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,gA)});for(let d=0,m=f.length;d<m;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,m=f[0];h.pivot=new D().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new va:c.length>1?h=new kt:c.length===1?h=c[0]:h=new Xt,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=o),Ps(h,r),r.extensions&&wo(n,h,r),r.matrix!==void 0){let f=new Ve;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new kt;n.name&&(r.name=s.createUniqueName(n.name)),Ps(r,n),n.extensions&&wo(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,f=l.length;h<f;h++){let u=l[h];u.parent!==null?r.add(cf(u)):r.add(u)}let c=h=>{let f=new Map;for(let[u,d]of s.associations)(u instanceof jn||u instanceof _n)&&f.set(u,d);return h.traverse(u=>{let d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}zr[r.path]===zr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(zr[r.path]){case zr.weights:h=or;break;case zr.rotation:h=ar;break;case zr.translation:case zr.scale:h=Nr;break;default:n.itemSize===1?h=or:h=Nr;break}let f=s.interpolation!==void 0?hA[s.interpolation]:ho,u=this._getArrayFromAccessor(n);for(let d=0,m=l.length;d<m;d++){let y=new h(l[d]+"."+zr[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Mm(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ar?ym:uf;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function xA(i,e,t){let n=e.attributes,s=new Nn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let h=Mm(Ba[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,m=u.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),u.normalized){let y=Mm(Ba[u.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new di;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function b_(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=vm[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return st.workingColorSpace!==Jn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Ps(i,e),xA(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?fA(i,e.targets,t):i})}var Vm={};xd(Vm,{ALL:()=>mr,BUS_IN:()=>Ji,BUS_RUN:()=>Bm,DIFF:()=>mc,FETCH:()=>X_,FOLK:()=>lt,FULL:()=>Ha,HOME:()=>H_,INTRO:()=>MA,KOL:()=>_A,LOOT:()=>I_,MINI:()=>Eo,MOL:()=>dr,NIGHT:()=>L_,ODDS:()=>ff,RANK:()=>Pi,S:()=>p,SAVED:()=>G_,SCALE:()=>yA,SNAP:()=>df,STOPS:()=>Hr,STREET:()=>vA,ammo:()=>xi,busZ:()=>_f,crew3:()=>Im,depthZ:()=>On,draw:()=>pf,flytt:()=>Va,gun:()=>_c,guns:()=>xc,liv:()=>gc,mPerTick:()=>Rm,onEvent:()=>Nm,refill:()=>gf,reset:()=>Ro,restore:()=>Pm,seed:()=>Om,setCrew:()=>mf,setSolid:()=>Dm,setSpare:()=>Lm,setWish:()=>Fm,special:()=>xf,tick:()=>Hm,zDepth:()=>Cm});var _A=5,yA=20,vA=.35,Ha=18,MA=2100;var Ds=.8181818181818181,Em=Math.log(1+.034*.55*.35),Rm=20*Em,On=i=>20*Math.log(Math.max(.06,i+Ds)/(1+Ds)),Cm=i=>(1+Ds)*Math.exp(i/20)-Ds,bA=(i,e,t)=>(i+Ds)*Math.pow(1+.034*(t||1)*.55,e)-Ds,dc=.86,Gr=1.1,SA=.4,T_=650,Ga=1.16,TA=.2,AA=.93,R_=1.04,C_={walker:[.58,.32,1,2],runner:[1.12,.38,1,3],brute:[.46,.18,2,5],crawler:[.4,.12,1,2],inspector:[.66,.2,1,4],guard:[.55,.14,1,5],bride:[.62,.06,1,3],groom:[.62,.06,1,3],courier:[1.75,.3,1,5],gasser:[.54,.18,1,4],tyre:[1.55,.15,1,1]},Hr=[{name:"CENTRUM",theme:"city",song:"s1",len:58,lanes:[0,1,2,3,4],iv:[168,138],next:[18,26],mix:{runner:.1,crawler:.1,brute:.05,inspector:.06}},{name:"TUNNEL",theme:"tunnel",song:"s2",len:68,lanes:[0,1,2,3,4],iv:[148,116],next:[14,20],mix:{runner:.12,crawler:.18,brute:.07,inspector:.08,gasser:.12}},{name:"THE BRIDGE",theme:"bridge",song:"s3",len:78,lanes:[0,1,2,3,4],side:.24,iv:[156,126],next:[20,28],mix:{runner:.14,brute:.08,inspector:.1,guard:.14,courier:.1}},{name:"SUBURBIA",theme:"suburb",song:"s4",len:76,lanes:[0,1,2,3,4],iv:[142,112],next:[15,21],side:.42,mix:{runner:.14,crawler:.08,brute:.08,couple:.16,gasser:.08,courier:.08}},{name:"THE DEPOT",theme:"depot",song:"s5",len:46,lanes:[0,1,2,3,4],iv:[146,122],next:[16,22],boss:!0,mix:{runner:.16,brute:.1,inspector:.08,guard:.12,gasser:.1,courier:.07}}],I_={CENTRUM:{hagle:35,flare:15,rifle:10,kaffe:20,spray:10,kniv:10},TUNNEL:{hagle:23,flare:17,rifle:15,kaffe:18,spray:15,kniv:10,mini:2},"THE BRIDGE":{hagle:22,flare:20,rifle:12,kaffe:8,spray:20,kniv:15,mini:3},SUBURBIA:{hagle:22,flare:18,rifle:12,kaffe:15,spray:12,kniv:10,stopp:8,mini:3},"THE DEPOT":{hagle:21,flare:25,rifle:10,spray:15,kniv:15,stopp:10,mini:4},"NIGHT BUS":{hagle:25,flare:18,rifle:10,kaffe:14,spray:14,kniv:10,stopp:6,mini:3}},L_={name:"NIGHT BUS",night:!0,song:"s6",len:56,lanes:[0,1,2,3,4],iv:[150,52],next:[15,20],side:0,mix:{runner:.15,crawler:.09,brute:.09,inspector:.08,guard:.08,couple:.08,courier:.08,gasser:.09}},P_=["city","tunnel","bridge","suburb","depot"],mr=["oldman","raincoat","nurse","butcher","bouncer","cop","punk","hunter","ronin","prepper","collector","tourist"],lt=["oldman","raincoat","nurse"],Pi={oldman:"COMMON",raincoat:"COMMON",nurse:"COMMON",collector:"COMMON",tourist:"COMMON",butcher:"RARE",bouncer:"RARE",cop:"RARE",punk:"RARE",hunter:"RARE",ronin:"LEGENDARY",prepper:"LEGENDARY"},ff={COMMON:55,RARE:37,LEGENDARY:8};function pf(i,e=[]){let t=i.filter(a=>!e.includes(a)&&!(Pi[a]==="LEGENDARY"&&e.some(l=>Pi[l]==="LEGENDARY"))),n=Object.keys(ff).filter(a=>t.some(l=>Pi[l]===a)),s=Math.random()*n.reduce((a,l)=>a+ff[l],0),r=n[0];for(let a of n)if(r=a,(s-=ff[a])<0)break;let o=t.filter(a=>Pi[a]===r);return o[Math.random()*o.length|0]||null}var Im=i=>{let e=[];for(let t=0;t<3;t++){let n=pf(i,e);n&&e.push(n)}return e.sort(()=>Math.random()-.5)},mf=i=>lt.splice(0,3,...i),N_=()=>null,Lm=i=>{N_=i},Os=i=>p.folk[i]==="ok";function gf(i){let e=lt.findIndex(n=>i[n]==="lost");if(e<0)return null;let t=N_()||lt[e];return delete i[lt[e]],lt[e]=t,i[t]="ok",t}var mc=[{name:"EASY",sp:1.2,gap:.95},{name:"NORMAL",sp:1.5,gap:.87},{name:"HARD",sp:1.9,gap:.78}],p=null,Pm=i=>{p=i},Me=()=>{},D_=0,Nm=i=>{Me=i},O_=()=>!1,Dm=i=>{O_=i},Ns=(i,e,t)=>{for(let n=e;;n+=.4){if(O_(i,Math.min(n,t)))return!0;if(n>=t)return!1}},pc=(i,e,t,n)=>p.lanes.filter(s=>s!==i&&!Ns(s,e,t)&&!(n&&n(s))).sort((s,r)=>Math.abs(s-i)-Math.abs(r-i)||Math.abs(s-2)-Math.abs(r-2))[0];function wA(){if(!(p.over||p.done)){if(Ns(p.kol,-1.1,.55)){let i=pc(p.kol,-1.1,.55);i!==void 0&&(p.kol=i,Me("bump"),zm())}for(let i of p.z){let e=On(i.d);if(i.d\u00F8d||e>1.2||!Ns(i.kol,e-.3,e+2.2))continue;let t=pc(i.kol,e-.3,e+2.2,n=>p.z.some(s=>s!==i&&!s.d\u00F8d&&s.kol===n&&Math.abs(s.d-i.d)<.1))??pc(i.kol,e-.3,e+2.2);t!==void 0&&Math.abs(t-i.kol)<=2&&(i.home??=i.kol,i.kol=t)}for(let i of p.z){if(i.d\u00F8d||i.home===void 0)continue;if(i.home===i.kol){i.home=void 0;continue}let e=On(i.d),t=i.kol+Math.sign(i.home-i.kol);e>-5||!p.lanes.includes(t)||Ns(t,e-1.6,e+4.6)||p.z.some(n=>n!==i&&!n.d\u00F8d&&n.kol===t&&Math.abs(n.d-i.d)<.1)||(i.kol=t)}for(let i of p.z)if(i.type==="bride"&&!i.d\u00F8d){let e=p.z.find(t=>t.id===i.mate&&!t.d\u00F8d);e&&e.kol===i.kol&&Math.abs(e.d-i.d)<.13&&(i.d=Math.max(-.2,e.d-.13))}for(let i of p.drop){let e=On(i.d);if(e<-4&&Ns(i.kol,e-.7,e+.7)){let t=pc(i.kol,e-.7,e+.7);t!==void 0&&(i.kol=t)}}}}var $t=Math.random,pr=i=>i[Math.floor($t()*i.length)];function Ro(i,e,t=0,n=0){let s=mc[n],r=i==="night"?L_:Hr[i],o={...r,len:r.len*s.sp**.8,iv:r.iv.map(a=>a/s.sp)};return p={lv:i,L:o,diff:n,sp:s.sp,gap:s.gap,perfRow:0,quick:[],theme:o.theme||P_[0],leg:0,kol:2,paused:!1,z:[],drop:[],elapsed:0,combo:0,bestCombo:0,kills:0,perfects:0,movedAt:-9999,moveSerial:0,usedMove:-1,hitStop:0,killTimes:[],goreUntil:0,score:0,total:t,tick:0,meter:0,nesteZ:4,nesteDrop:44,hugg:0,rifleAmmo:0,rifleCd:0,shells:0,shotCd:0,flares:0,flareCd:0,shot:null,guns:[],berserk:0,intro:4,pressure:0,interval:o.iv[0],over:!1,done:!1,acc:0,road:0,walk:1,phase:"walk",holdT:0,folk:e||Object.fromEntries(lt.map(a=>[a,"ok"])),copT:7e3,copShot:null,molT:5e3,mol:null,fire:null,fetch:null,flashT:9e3,flash:null,mini:0,miniCd:0,miniZ:null,held:null,charge:0,bus:null,slow:0,pass:!1,tossT:24e3,boss:null,nextLightning:2e4+$t()*2e4},p.lanes=o.lanes,Os("butcher")&&(p.pass=!0),p}var gc=()=>lt.filter(i=>p.folk[i]!=="lost").length,U_=(i,e,t)=>{let n={id:++D_,type:i,kol:t,d:(1+Ds)*Math.exp(-e*Em)-Ds};p.drop.push(n),Me("drop",n)};function A_(){let i=p.L.mix,e=Math.min(1,p.elapsed/6e4)*.25,t=$t();for(let n in i){let s=i[n]*(1+e);if(t<s)return n;t-=s}return"walker"}function za(i,e,t,n){let s=On(t);home=e,i!=="tyre"&&Ns(e,s-.5,s+2.6)&&(e=pc(e,s-.5,s+2.6)??e);let[r,o,a]=C_[i],l={id:++D_,type:i,kol:e,d:t,hp:a,maks:a,fart:(r+$t()*o)*(p.L.night?1+Math.min(.7,p.leg*.06):1),sl\u00E5tt:0,d\u00F8d:!1,home:home===e?void 0:home,...n};return i==="guard"&&(l.shield=!0),i==="inspector"&&(l.swap=.4+$t()*.18),p.z.push(l),Me("spawn",l),l}function Om(i){let e=i.map(([t,n,s])=>za(t,n,Cm(s)));return p.nesteZ=46,e}function EA(){let i=new Set(p.z.filter(c=>c.d<.4).map(c=>c.kol)),e=p.lanes.filter(c=>!i.has(c));if(e.length<2)return;let t=pr(e);$t()<.38+p.pressure*.25&&e.includes(p.kol)&&(t=p.kol);let n=e.filter(c=>c!==t),s=n.filter(c=>Math.abs(c-t)>1),r=n.filter(c=>Math.abs(c-t)===1),o=A_();if(o==="couple"){let c=-.08-$t()*.06,h=On(c),f=m=>e.includes(m)&&!Ns(m,h-.5,h+2.6),u=[0,1,2,3].filter(m=>f(m)&&f(m+1)),d=u.includes(t)?t:u.includes(t-1)?t-1:pr(u);if(u.length){let m=$t()<.5?1:0,y=za("groom",d+m,c),g=za("bride",d+1-m,c);g.fart=y.fart,y.mate=g.id,g.mate=y.id;return}o="walker"}s.length&&$t()<.65&&(n=s);let a=A_();(a==="couple"||a===o&&o!=="walker")&&(a="walker");let l=(c,h,f)=>{let u=p.L.side||{suburb:.42,bridge:.24}[p.theme]||0;$t()<u&&c!=="courier"?za(c,h,.1+$t()*.16,{side:h<2?-1:h>2?1:$t()<.5?-1:1,d0:0}):za(c,h,f)};l(o,t,-.04-$t()*.06),p.phase!=="boss"&&l(a,pr(n),-.15-$t()*.1)}function Um(i){let e=p.charge;Os("punk")&&(i*=1.5),p.charge=Math.min(18,p.charge+i),e<18&&p.charge>=18&&Me("charged")}function _i(i,e){if(i.d\u00F8d)return;i.d\u00F8d=!0,p.killTimes=p.killTimes.filter(s=>p.elapsed-s<=5e3);let t=p.boss&&p.boss.hp<=0;t||p.killTimes.push(p.elapsed);let n=!t&&p.killTimes.length>=4;if(n&&(p.goreUntil<=p.elapsed&&Me("gorefeast"),p.goreUntil=p.elapsed+3e3),p.score+=e==="shotgun"?5:e==="rifle"||e==="mini"?3:C_[i.type][3],e!=="bus"&&e!=="mini"&&i.type!=="tyre"&&Um(e==="perfect"?2:1),i.type==="tyre"&&p.boss&&(e==="bat"||e==="perfect")&&(p.back={t:420,n:e==="perfect"?3:2}),Me("kill",i,e,n),i.type!=="tyre"){if(p.kills++,p.combo++,p.bestCombo=Math.max(p.bestCombo,p.combo),p.combo>=100&&p.combo%50===0){p.berserk=p.combo===100?8e3:1e4;for(let s of p.z)!s.d\u00F8d&&s!==i&&s.type!=="tyre"&&fr(s,.34,11)}([5,10,20,30,50,75].includes(p.combo)||p.combo>=100&&p.combo%50===0)&&Me("combo",p.combo),p.quick=p.quick.filter(s=>p.elapsed-s<420),p.quick.push(p.elapsed),e!=="bus"&&p.quick.length===4&&Me("multi",4),e!=="bus"&&p.quick.length===5&&Me("multi",5),e==="bus"&&p.bus&&++p.bus.n===6&&Me("multi",6),e==="perfect"?(p.perfRow++,[3,5,8,12].includes(p.perfRow)&&Me("perfects",p.perfRow)):e==="bat"&&(p.perfRow=0)}if(i.mate){let s=p.z.find(r=>r.id===i.mate&&!r.d\u00F8d);s&&!s.mad&&(s.mad=!0,s.fart=1.45,Me("mad",s))}if(i.type==="gasser"&&e!=="knife"&&e!=="bus"){Me("boom",i);for(let s of p.z)!s.d\u00F8d&&Math.abs(s.kol-i.kol)<=1&&Math.abs(s.d-i.d)<.3&&_i(s,"blast");p.boss&&Math.abs(p.boss.kol-i.kol)<=1&&Math.abs(p.boss.d-i.d)<.3&&ds(4,"blast")}}var fr=(i,e=TA,t=7)=>{i.d=Math.max(-.06,i.d-e),i.sl\u00E5tt=t,Me("push",i)},w_=i=>lt.indexOf(i)+1,F_=i=>lt.filter(e=>p.folk[e]==="ok").sort((e,t)=>Math.abs(w_(e)-i.kol)-Math.abs(w_(t)-i.kol))[0],RA=2600,B_=i=>p.knifeT>0&&F_(i)===p.knifeF;function k_(i){if(p.over||p.done)return;let e=F_(i);if(e&&B_(i))return Me("slip",i);let t=$t()<(e==="bouncer"?.2:e==="ronin"?.6:0);if((p.pass||t)&&e){t||(p.pass=!1),p.knifeT=RA,p.knifeF=e,p.hitStop=110,Me("stab",i,e,t),i.type==="boss"?ds(4,"knife"):_i(i,"knife");return}if(p.combo=0,p.killTimes=[],p.goreUntil=0,!e)return Me("slip",i);p.folk[e]="lost",p.hitStop=90,gc()||(p.over=!0),Me("lost",i,e)}var xi=()=>Os("hunter")?{rifle:20,hagle:3,flare:3,max:6}:{rifle:14,hagle:2,flare:2,max:4},CA=[104,128,146];function IA(){if(Am&&!p.wished)return p.wished=!0,Am;let i=Object.entries(I_[p.L.name]).filter(([n])=>n!==p.lastLoot&&!(n==="rifle"&&p.rifled===p.leg+1)&&!(n==="kniv"&&p.pass)&&!(n==="stopp"&&p.charge>=18)),e=$t()*i.reduce((n,[,s])=>n+s,0),t=i[0][0];for(let[n,s]of i)if(t=n,(e-=s)<0)break;return p.lastLoot=t,t==="rifle"&&(p.rifled=p.leg+1),t}var LA=i=>i==="mini"?p.mini:i==="rifle"?p.rifleAmmo:i==="shotgun"?p.shells:p.flares,xc=()=>p.guns.filter(i=>LA(i)>0),_c=()=>xc()[0]||null,Sm={rifle:"rifle",hagle:"shotgun",flare:"flare",mini:"mini"},Eo={rounds:180,gap:50,per:7,spin:420},Am=null,Fm=i=>{Am=i};function z_(i){let e=i.type;if(Sm[e]&&(p.guns=xc(),p.guns.includes(Sm[e])||p.guns.push(Sm[e])),e==="rifle")p.rifleAmmo=Math.min(2*xi().rifle,p.rifleAmmo+xi().rifle),p.rifleCd=0;else if(e==="mini")p.mini=Math.min(2*Eo.rounds,p.mini+Eo.rounds);else if(e==="hagle")p.shells=Math.min(xi().max,p.shells+xi().hagle);else if(e==="flare")p.flares=Math.min(2*xi().flare,p.flares+xi().flare);else if(e==="liv"){let t=lt.find(n=>p.folk[n]==="lost");t&&(p.folk[t]="ok",Me("back",t))}else if(e==="kaffe")p.slow=6500;else if(e==="spray"){for(let t of p.z)t.type==="tyre"?_i(t,"spray"):fr(t,.34,11);p.boss&&p.boss.state==="charge"&&km(),BA()}else e==="kniv"?p.pass=!0:e==="stopp"&&Um(18);p.score+=2,Me("pickup",i)}function xf(){return!p||p.charge<18||p.over||p.paused||p.done?!1:p.bus||p.intro>0?(p.want=!0,!0):(p.want=!1,p.charge=0,p.bus={t:0,boss:!1,n:0},Me("bus"),!0)}var Ji=480,Bm=950,_f=i=>1.5-34*Math.min(1,Math.max(0,(i-Ji)/Bm));function PA(i){let e=p.bus;if(e){if(e.t+=i,e.t>Ji){let t=Cm(_f(e.t));for(let n of p.z)!n.d\u00F8d&&n.d>=t&&n.d<Ga&&_i(n,"bus");p.boss&&!e.boss&&p.boss.d>=t&&(e.boss=!0,ds(9,"bus"))}e.t>Ji+Bm+250&&(p.bus=null)}}function km(){p.boss.state="stun",p.boss.t=0}function ds(i,e){let t=p.boss;if(!(!t||t.hp<=0)&&(t.hp-=i,Um(1),Me("bosshit",t,e),(e==="bat"||e==="perfect"||e==="bus"||e==="blast")&&km(),t.hp<=0)){t.hp=0;for(let n of p.z)_i(n,"bus");p.boss=null,p.score+=100,p.phase="dawn",p.holdT=0,p.lanes=p.lanes.filter(n=>n>1),p.kol<2&&(p.kol=2),Me("bossdead",t)}}function NA(i){let e=p.boss;if(!e)return;e.t+=i;let t=e.hp<e.max/2,n=(r,o)=>{e.d+=(r-e.d)*(1-Math.exp(-i/o))},s=r=>{e.state=r,e.t=0,Me("boss",e,r)};if(e.state==="enter")n(.34,900),e.t>2600&&s("roar");else if(e.state==="roar")e.t>1700&&s("aim");else if(e.state==="aim")n(.32,500),e.pick||(e.pick=!0,e.kol=$t()<.5?p.kol:pr(p.lanes),Me("aim",e.kol)),e.t>(t?480:720)&&(e.pick=!1,e.thrown=!1,s("throw"));else if(e.state==="throw")!e.thrown&&e.t>560&&(e.thrown=!0,za("tyre",e.kol,e.d+.05)),e.t>(t?780:1e3)&&(e.n++,e.n>=(t?4:3)?(e.n=0,e.kol=$t()<.35?p.kol:pr(p.lanes),Me("aim",e.kol,!0),s("windup")):s("aim"));else if(e.state==="windup")e.t>(t?750:1e3)&&s("charge");else if(e.state==="charge")if(e.d+=i*(t?8e-4:66e-5),e.d>=dc&&e.d<=Gr&&e.kol===p.kol&&p.hugg<=0){let r=p.elapsed-p.movedAt<=380&&p.usedMove!==p.moveSerial;r&&(p.usedMove=p.moveSerial,p.perfects++),p.hugg=7,p.hitStop=r?120:80,Me("swing",e,r),ds(r?6:4,r?"perfect":"bat")}else e.d>=Ga&&(k_({id:-1,type:"boss",kol:e.kol,d:e.d}),p.boss&&s("retreat"));else e.state==="stun"?(n(.36,380),e.t>1500&&s("aim")):e.state==="retreat"&&(n(.32,420),e.t>1500&&s("aim"))}function DA(){if(p.tick++,p.meter++,p.pressure=p.elapsed/(p.elapsed+(p.L.night?15e4:6e4)),p.interval=p.L.iv[0]-(p.L.iv[0]-p.L.iv[1])*p.pressure*(p.L.night?1:1.4),p.meter%6===0&&p.phase!=="dawn"&&p.score++,!(p.intro>0||p.phase==="dawn")){if(p.tick>=p.nesteDrop&&p.phase==="walk"&&p.L.len-p.road>16){let i=gc()<3&&p.folk.nurse==="ok"&&!p.healed&&$t()<.5?(p.healed=p.lv!=="night","liv"):IA(),e=new Set([...p.z.filter(n=>n.d<.1),...p.drop.filter(n=>n.d<.15)].map(n=>n.kol)),t=p.lanes.filter(n=>!e.has(n));t.length&&U_(i,123,pr(t)),p.nesteDrop=p.tick+CA[p.diff]+Math.floor($t()*48)}if(p.tick>=p.nesteZ){EA();let[i,e]=p.L.next,t=Math.floor(p.pressure*(p.L.night?7:5)),n=p.phase==="boss"?2.1:p.phase==="hold"?.82:1;p.nesteZ=p.tick+Math.max(9,Math.round((i-t+Math.floor($t()*(e-i)))*n*p.gap))}}}function OA(i){if(p.phase!=="walk")return p.walk=0,0;let e=p.L.len-p.road;p.walk=p.L.night?1:Math.min(1,.12+e/2.2);let t=Rm*i*p.walk;if(p.road+=t,e<=.02||p.road>=p.L.len)if(p.L.night){p.road=0,p.leg++,p.theme=P_[p.leg%5];let n=gf(p.folk);Os("butcher")&&(p.pass=!0),p.score+=25,p.z=[],p.drop=[],p.nesteZ=p.tick+8,Me("leg",p.theme,n)}else p.L.boss?(p.phase="boss",p.boss={hp:32,max:32,kol:2,d:-.1,state:"enter",t:0,n:0},Me("boss",p.boss,"enter")):(p.phase="hold",p.holdT=0,Me("hold"));return t}var G_=25,H_=100;function UA(i){if(p.phase!=="hold"&&p.phase!=="dawn")return;p.holdT+=i;let[e,t]=p.phase==="dawn"?[4500,1100]:[3800,3800],n=lt.filter(Os),s=lt.filter(r=>p.folk[r]==="aboard").length;if(n.length&&p.holdT>=e+t*s){let r=n.shift();p.folk[r]="aboard";let o=p.L.boss?H_:G_;p.score+=o,p.saved=(p.saved||0)+o,Me("board",r,o)}n.length!==p.waiting&&(p.waiting=n.length,p.lastT=p.holdT),!n.length&&p.holdT>=p.lastT+1500&&(p.done=!0,p.score+=20,Me("cleared"))}function zm(){p.drop=p.drop.filter(i=>i.d>=AA&&i.d<=R_&&i.kol===p.kol?(z_(i),!1):p.fetch&&p.fetch.d===i||i.d<Ga&&!(i.life<=0)?!0:(Me("dropgone",i),!1))}var fc=(i,e)=>p.z.filter(t=>!t.d\u00F8d&&t.type!=="tyre"&&t.kol===p.kol&&t.d>=i&&t.d<=e).sort((t,n)=>n.d-t.d)[0],Tm=i=>p.boss&&p.boss.kol===p.kol&&p.boss.d>=i&&p.boss.d<=Gr&&!["enter","roar","retreat"].includes(p.boss.state)?p.boss:null,V_=.36,FA=240,W_=.115,wm=[420,560];function BA(){let i=t=>p.z.filter(n=>!n.d\u00F8d&&Math.abs(n.kol-t.kol)<=1&&Math.abs(n.d-t.d)<W_).length,e=p.z.filter(t=>!t.d\u00F8d&&t.type!=="tyre").sort((t,n)=>i(n)-i(t)||n.d-t.d)[0];p.can={can:!0,t:0,z:e||null,kol:p.kol,d:.3},Me("can",p.can,wm)}function E_(i){let e=i.z?i.z.kol:i.kol,t=i.z?i.z.d:p.boss?p.boss.d:i.d;p.hitStop=i.can?45:70,Me(i.can?"canboom":"flareboom",{kol:e,d:t});let n=i.can?W_:V_;for(let s of[...p.z])!s.d\u00F8d&&Math.abs(s.kol-e)<=1&&Math.abs(s.d-t)<n&&_i(s,"blast");p.boss&&Math.abs(p.boss.kol-e)<=1&&Math.abs(p.boss.d-t)<n&&ds(i.can?2:5,"blast"),p.z=p.z.filter(s=>!s.d\u00F8d)}function Gm(){if(p.paused||p.over||p.intro>0||p.hitStop>0||p.done)return;let i=_c();if(i!==p.held&&(p.held=i,i==="mini"&&(p.miniCd=Eo.spin,p.miniZ=null,Me("spinup"))),i==="mini"){if(p.miniCd>0)return;(a=>a&&!a.d\u00F8d&&p.z.includes(a)&&a.d<Ga)(p.miniZ)||(p.miniZ=p.z.filter(a=>!a.d\u00F8d&&a.d>.24).sort((a,l)=>l.d-a.d)[0]||null);let s=p.miniZ,r=!s&&p.boss&&!["enter","roar","retreat"].includes(p.boss.state)&&p.boss.hp>0?p.boss:null;if(!s&&!r)return;p.mini--,p.miniCd+=Eo.gap;let o=s||r;o.lead=(o.lead||0)+1,Me("mini",o,p.mini),r?o.lead%9===0&&ds(1,"rifle"):o.lead>=Eo.per&&(o.lead=0,s.shield?(s.shield=!1,Me("unshield",s)):--s.hp<=0?_i(s,"mini"):Me("hurt",s),p.z=p.z.filter(a=>!a.d\u00F8d)),p.mini<=0&&Me("spindown");return}if(i==="flare"&&!p.shot&&p.flareCd<=0){let n=fc(.3,Gr),s=n?p.z.filter(o=>!o.d\u00F8d&&Math.abs(o.kol-n.kol)<=1&&Math.abs(o.d-n.d)<V_).length:0,r=Tm(.3);if(n&&(s>=2||n.d>.8||n.hp>1)||r){let o=n||r;p.flares--,p.flareCd=900,p.shot={ms:FA,z:n||null,kol:o.kol,d:o.d},Me("flare",o);return}}if(i==="rifle"){if(p.rifleCd===0){let n=fc(0,Gr),s=!n&&Tm(0);if(n||s){p.rifleAmmo--,p.rifleCd=160,Me("rifle",n||s),s?ds(1,"rifle"):n.shield&&n.d>=.72?(n.shield=!1,Me("unshield",n),fr(n)):n.shield?Me("clang",n):--n.hp<=0?_i(n,"rifle"):(n.sl\u00E5tt=1,Me("hurt",n)),p.z=p.z.filter(r=>!r.d\u00F8d);return}}if(fc(dc,Gr))return}else if(i==="shotgun"){let n=fc(dc,Gr);if(p.shotCd>(n?T_-220:0)){if(n)return}else{let s=fc(SA,Gr),r=!s&&Tm(.3);if(s||r){p.shells--,p.shotCd=T_,p.hitStop=45,Me("shotgun",s||r),r?ds(3,"shotgun"):(s.shield&&(s.shield=!1,Me("unshield",s)),--s.hp<=0?_i(s,"shotgun"):fr(s)),p.z=p.z.filter(o=>!o.d\u00F8d);return}}}if(p.hugg>0)return;let e=p.z.filter(n=>!n.d\u00F8d&&n.sl\u00E5tt<=0&&n.kol===p.kol&&n.d>=dc&&n.d<=Gr).sort((n,s)=>s.d-n.d)[0];if(!e)return;let t=p.elapsed-p.movedAt<=320&&p.usedMove!==p.moveSerial&&e.d<=.99;if(t&&(p.usedMove=p.moveSerial,p.perfects++,p.score+=2),p.hugg=7,p.hitStop=t?60:32,Me("swing",e,t),e.shield&&!t?(e.shield=!1,Me("unshield",e),fr(e)):(e.shield&&(e.shield=!1,Me("unshield",e)),e.hp-=t?2:1,e.hp<=0?_i(e,t?"perfect":"bat"):fr(e)),p.berserk>0){p.hugg=4;for(let n of[...p.z])!n.d\u00F8d&&n.type!=="tyre"&&Math.abs(n.kol-p.kol)===1&&n.d>=dc-.16&&n.d<=Ga&&(n.shield=!1,n.hp-=2,n.hp<=0?_i(n,"bat"):fr(n))}p.z=p.z.filter(n=>!n.d\u00F8d)}function kA(i,e){if(p.hitStop>0)return;let t=Math.min(i,250);for(;t>0&&!p.over&&p.hitStop===0;){let n=Math.min(t,8.333333333333334),s=n/p.interval,r=s*(p.slow>0?.48:1);t-=n,e(OA(s));for(let o of p.drop)o.d=(o.d+Ds)*Math.exp(Em*s*p.walk)-Ds,o.life!==void 0&&(o.life-=n);zm();for(let o of p.z){if(o.daze>0){o.daze-=n;continue}if(o.sl\u00E5tt>0){o.sl\u00E5tt=Math.max(0,o.sl\u00E5tt-r);continue}if(o.d=bA(o.d,r,o.fart),o.swap&&o.d>o.swap){o.swap=0;let a=On(o.d),l=[o.kol-1,o.kol+1].filter(f=>p.lanes.includes(f)&&!Ns(f,a-.3,a+2.2)&&!p.z.some(u=>u!==o&&u.kol===f&&Math.abs(u.d-o.d)<.14)),c=l.filter(f=>f!==p.kol),h=pr(c.length?c:l);h!==void 0&&(o.kol=h,o.home=void 0,Me("swap",o))}}Gm(),p.z=p.z.filter(o=>o.d\u00F8d?!1:o.d>=Ga?o.type!=="tyre"&&B_(o)?(fr(o,.3,11),!0):(k_(o),!1):!0)}}function Va(i){if(!p||p.over||p.paused||p.done)return;let e=p.lanes.indexOf(p.kol),t=p.lanes[Math.max(0,Math.min(p.lanes.length-1,e+i))];if(t!==p.kol&&Ns(t,-.5,.5))return Me("bump");t!==p.kol&&(p.kol=t,p.movedAt=p.elapsed,p.moveSerial++,Me("move",i),zm(),Gm())}var X_=760;function zA(i){if(p.fetch){if(!Os("collector")||!p.drop.includes(p.fetch.d)){p.drop=p.drop.filter(t=>t!==p.fetch.d),Me("dropgone",p.fetch.d),p.fetch=null;return}if((p.fetch.ms+=i)>=X_){let t=p.fetch.d;p.drop=p.drop.filter(n=>n!==t),p.fetch=null,Me("fetched",t),z_(t)}return}if(!Os("collector")||p.phase==="dawn"||p.knifeT>0&&p.knifeF==="collector")return;let e=p.drop.find(t=>t.d>R_&&t.life===void 0);e&&(p.fetch={d:e,ms:0},Me("fetch",e))}var df={every:15e3,wait:470,daze:1900};function GA(i){if(p.flash){if(!p.hitStop&&(p.flash.ms+=i)>=df.wait){p.flash=null;let e=p.z.filter(t=>!t.d\u00F8d&&t.type!=="tyre"&&t.d>.3);for(let t of e)t.daze=df.daze;Me("flashed",e),p.boss&&p.boss.state==="charge"&&km()}return}!Os("tourist")||p.intro>0||p.phase==="dawn"||(p.flashT-=i)>0||(p.z.some(e=>!e.d\u00F8d&&e.type!=="tyre"&&e.d>.66&&e.d<1.02&&e.kol!==p.kol)||p.boss&&p.boss.state==="charge"?(p.flashT=df.every,p.flash={ms:0},Me("snap")):p.flashT=200)}var dr={every:8e3,wind:740,fly:520,burn:5600,reach:1.7};function HA(i){if(p.fire){let r=p.fire;if(r.ms-=i,r.z+=Math.max(0,p.road-r.road),r.road=p.road,r.ms<=0||r.z>-.6||r.theme!==p.theme)p.fire=null,Me("fireout");else for(let o of[...p.z])if(!o.d\u00F8d&&o.type!=="tyre"&&o.kol===r.kol&&Math.abs(On(o.d)-r.z)<dr.reach&&!(o.burnt>p.elapsed)&&(o.burnt=p.elapsed+420,o.shield&&(o.shield=!1,Me("unshield",o)),--o.hp<=0?_i(o,"fire"):Me("hurt",o),p.over))return;p.z=p.z.filter(o=>!o.d\u00F8d)}if(p.mol){let r=p.mol;if(p.hitStop||(r.ms+=i)<dr.wind+dr.fly)return;p.mol=null;let o=r.t,a=o&&!o.d\u00F8d&&p.z.includes(o),l=a?o.kol:p.boss&&r.boss?p.boss.kol:r.kol,c=a?On(o.d):p.boss&&r.boss?On(p.boss.d):r.z;p.fire={kol:l,z:Math.min(c,-1.8),ms:dr.burn,road:p.road,theme:p.theme},Me("molhit",p.fire);for(let h of[...p.z])if(!h.d\u00F8d&&h.type!=="tyre"&&Math.abs(h.kol-l)<=1&&Math.abs(On(h.d)-c)<3&&(h.shield=!1,h.burnt=p.elapsed+420,--h.hp<=0?_i(h,"fire"):Me("hurt",h),p.over))return;p.z=p.z.filter(h=>!h.d\u00F8d),p.boss&&p.boss.kol===l&&Math.abs(On(p.boss.d)-c)<2.2&&ds(3,"blast");return}if(!Os("prepper")||p.intro>0||p.phase==="dawn"||p.fire||p.hitStop||(p.molT-=i)>0)return;let e=p.z.filter(r=>!r.d\u00F8d&&r.type!=="tyre"&&r.d>.3&&r.d<.84),t=r=>e.filter(o=>Math.abs(o.kol-r.kol)<=1&&Math.abs(On(o.d)-On(r.d))<3).length*2+r.hp+3*r.d-(r.kol===p.kol?2:0),n=e.sort((r,o)=>t(o)-t(r)||o.d-r.d)[0],s=!n&&p.boss&&p.boss.state!=="enter";if(!n&&!s){p.molT=700;return}p.molT=dr.every,p.mol={ms:0,t:n,boss:!!s,kol:n?n.kol:p.boss.kol,z:On(n?n.d:p.boss.d)},Me("molotov",p.mol)}function Hm(i,e){if(p.over||p.paused||p.done)return;p.elapsed+=i;let t=Math.min(i,p.hitStop);p.hitStop=Math.max(0,p.hitStop-i);let n=i-t;for(p.acc+=Math.min(1e3,n);p.acc>=p.interval&&!p.over&&p.hitStop===0;)p.acc-=p.interval,DA();if(kA(n,e),wA(),p.over)return;if(p.want&&!p.bus&&p.intro===0&&xf(),PA(i),p.back&&(p.back.t-=n)<=0){let r=p.back.n;if(p.back=null,ds(r,"tyre"),p.over)return}if(p.hitStop===0&&NA(Math.min(n,100)*(p.slow>0?.6:1)*p.sp**.6),p.over)return;if(UA(n),p.z=p.z.filter(r=>!r.d\u00F8d),p.can&&!p.hitStop&&(p.can.t+=Math.min(i,100))>=wm[0]+wm[1]){let r=p.can;if(p.can=null,E_(r),p.over)return}let s=Math.min(i,100);if(p.rifleCd=Math.max(0,p.rifleCd-s),p.miniCd=Math.max(-Eo.gap,p.miniCd-s),p.miniCd<0&&p.held!=="mini"&&(p.miniCd=0),p.shotCd=Math.max(0,p.shotCd-s),p.flareCd=Math.max(0,p.flareCd-s),p.knifeT>0&&(p.knifeT-=s),p.berserk>0&&(p.berserk-=s)<=0&&(p.berserk=0,Me("calm")),p.shot&&!p.hitStop&&(p.shot.ms-=s)<=0){let r=p.shot;if(p.shot=null,E_(r),p.over)return}if(p.hugg=Math.max(0,p.hugg-s/23),p.slow>0&&(p.slow=Math.max(0,p.slow-s),p.slow||Me("slowend")),p.intro>0&&p.elapsed>=2100&&(p.intro=0,Me("go")),p.folk.raincoat==="ok"&&p.intro===0&&p.phase!=="dawn"&&(p.tossT-=s)<=0&&(p.tossT=p.phase==="boss"?24e3:52e3,!p.rifleAmmo&&!p.shells&&!p.flares&&!p.drop.some(r=>r.type==="hagle"&&r.d>.3))){let r=p.phase==="walk",o=r?-6:0,a=p.lanes.filter(l=>l!==p.kol&&Math.abs(l-p.kol)<=2&&!Ns(l,o-.7,o+.7));a.length&&(U_("hagle",r?6/Rm:0,pr(a)),Me("toss",p.drop[p.drop.length-1]))}if(p.copShot){if(!p.hitStop&&(p.copShot.ms-=s)<=0){let r=p.copShot.z;if(p.copShot=null,r.type===void 0?p.boss&&ds(1,"rifle"):!r.d\u00F8d&&p.z.includes(r)&&(Me("copshot",r),r.shield?(r.shield=!1,Me("unshield",r)):--r.hp<=0?(_i(r,"cop"),p.z=p.z.filter(o=>!o.d\u00F8d)):(fr(r,.06,3),Me("hurt",r))),p.over)return}}else if(Os("cop")&&p.intro===0&&p.phase!=="dawn"&&!p.hitStop&&(p.copT-=s)<=0){let r=p.z.filter(a=>!a.d\u00F8d&&a.type!=="tyre"&&a.d>.18&&a.d<1),o=!r.length&&p.boss&&p.boss.state!=="enter"?p.boss:null;r.length||o?(p.copT=6500,p.copShot={z:o||pr(r),ms:480},Me("cop",p.copShot.z)):p.copT=700}HA(s),!p.over&&(zA(s),GA(s),p.elapsed>p.nextLightning&&(p.nextLightning=p.elapsed+26e3+$t()*24e3,Me("lightning")),Gm())}var Jm={};xd(Jm,{ambience:()=>Zm,cutFilm:()=>Mc,film:()=>wf,load:()=>$m,play:()=>Q,prepare:()=>Tf,readyReel:()=>Af,scene:()=>Un,setHeat:()=>Ef,unlock:()=>ms});var K_="?v=13";var q_={s1:99.3103448275862,s2:68.57142857142857,s3:55.65217391304348,s4:55.38461538461539,s5:63.1578947368421,s6:65.08474576271186,music_menu:58.18181818181818,rain:7.5,wind:7.5},et,vc,Xa,Wa,yf=null,vf=null,Wm=null,Mf=-1,yc=null,$_={},ji={},Xn={},qm=()=>window.BASound?BASound.mode():"all",ps=(i,e,t)=>i.gain.setTargetAtTime(e,et.currentTime,t),VA=i=>q_[i]||q_[i.slice(0,2)],Vr=i=>ji[i]&&ji[i]!=="loading",Sf=i=>$_[i]||=fetch("assets/"+i+".mp3"+(i==="sfx"?K_:"")).then(e=>{if(!e.ok)throw new Error(i);return e.arrayBuffer()}),Ym=null;function $m(){try{Ym=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,44100,44100),["sfx","music_intro","intro_amb","music_menu"].forEach(Io)}catch{Ym=null}["sfx","music_menu","music_intro","intro_amb","s1_base","s1_heat","rain"].forEach(Sf),fetch("assets/sfx.json"+K_).then(i=>i.json()).then(i=>{yf=i})}function Tf(i){[i+"_base",i+"_heat"].forEach(e=>{Sf(e),et&&Io(e)})}function Io(i){ji[i]||(ji[i]="loading",Sf(i).then(e=>new Promise((t,n)=>(et||Ym).decodeAudioData(e.slice(0),t,n))).then(e=>{ji[i]=e,vf&&et&&Un(vf.s,vf.song,!0)}).catch(()=>{delete ji[i],delete $_[i]}))}function ms(){if(!et){et=new(window.AudioContext||window.webkitAudioContext);let i=et.createDynamicsCompressor();i.threshold.value=-9,i.ratio.value=5,i.release.value=.18,i.connect(et.destination),vc=et.createGain(),vc.connect(i),Xa=et.createGain(),Xa.connect(vc),Wa=et.createGain(),Wa.gain.value=.85,Wa.connect(vc),Y_(),window.BASound&&BASound.onChange(Y_),["sfx","music_intro","intro_amb","music_menu","rain","s1_base","s1_heat","music_over","music_stop","wind"].forEach(Io)}et.state!=="running"&&!document.hidden&&et.resume()}function Y_(){et&&(ps(vc,qm()==="off"?0:1,.04),ps(Xa,qm()==="all"?.8:0,.06))}document.addEventListener("visibilitychange",()=>{et&&(document.hidden?et.suspend():et.resume())});function bf(i,e,t,n){let s=et.createBufferSource(),r=et.createGain();return s.buffer=ji[i],s.loop=!0,s.loopStart=.15,s.loopEnd=.15+VA(i),r.gain.value=0,s.connect(r).connect(n||Xa),s.start(t||et.currentTime,.15),ps(r,e,.25),Xn[i]={s,g:r}}function Z_(i,e){let t=Xn[i];t&&(ps(t.g,0,e),t.s.stop(et.currentTime+e*6),delete Xn[i])}var Xm=i=>{for(let e of Object.keys(Xn))/^s\d/.test(e)&&e.slice(0,2)!==i&&Z_(e,.25)};function Un(i,e,t){if(vf={s:i,song:e},!et)return;let n=i+(e||"");if(n===Wm&&!t)return;let s=n!==Wm;if(Wm=n,s&&yc&&i!=="quiet"&&(yc(),yc=null),i==="menu"?(Xm(),Vr("music_menu")&&!Xn.music_menu&&bf("music_menu",.9)):Z_("music_menu",.3),i==="game"){Xm(e);let o=e+"_base",a=e+"_heat";for(let l of Object.keys(ji))/^s\d_/.test(l)&&l.slice(0,2)!==e&&!Xn[l]&&delete ji[l];if(Io(o),Io(a),Vr(o)&&Vr(a)&&!Xn[o]){let l=et.currentTime+.06;bf(o,.85,l),bf(a,0,l),Mf=-1}Xn[o]&&ps(Xn[o].g,.85,.15)}if(i==="pause")for(let o in Xn)/^s\d/.test(o)&&ps(Xn[o].g,o.endsWith("base")?.25:0,.15);(i==="quiet"||i==="over"||i==="stop"||i==="dawn")&&Xm();let r={over:"music_over",stop:"music_stop",dawn:"music_dawn"}[i];r&&(Vr(r)?yc||(yc=WA(r,.9)):Io(r))}function WA(i,e){let t=et.createBufferSource(),n=et.createGain();return t.buffer=ji[i],n.gain.value=e,t.connect(n).connect(Xa),t.start(),()=>{try{ps(n,0,.2),t.stop(et.currentTime+1.4)}catch{}}}var Co=null,Km={in:["music_intro","intro_amb"],out:["music_outro","outro_amb"]},Af=i=>{Km[i].forEach(Sf),et&&Km[i].forEach(e=>Io(e))};function wf(i,e="in"){let[t,n]=Km[e];if(!et||et.state!=="running"||!Vr(t)||!Vr(n)||Co&&Math.abs(et.currentTime-Co.t0-i)<.3)return;Co&&Mc(.05);let s=[t,n].map((r,o)=>{let a=et.createBufferSource(),l=et.createGain();return a.buffer=ji[r],l.gain.value=0,a.connect(l).connect(o?Wa:Xa),a.start(0,Math.min(i,a.buffer.duration-.05)),ps(l,o?.62:.72,.04),{s:a,g:l}});Co={t0:et.currentTime-i,src:s}}function Mc(i=.5){if(Co){for(let{s:e,g:t}of Co.src){ps(t,0,i/3);try{e.stop(et.currentTime+i*2)}catch{}}Co=null}}function Zm(i,e){if(et)for(let[t,n]of[["rain",i],["wind",e]])n>0&&!Xn[t]&&Vr(t)?bf(t,n,0,Wa):Xn[t]&&ps(Xn[t].g,n,.5)}function Ef(i){let e=Object.keys(Xn).find(t=>t.endsWith("_heat"));!et||!e||Math.abs(i-Mf)<.02||(ps(Xn[e].g,i*.85,i>Mf?.5:1.1),Mf=i)}function Q(i,e={}){if(!et||!Vr("sfx")||!yf||!yf[i]||qm()==="off")return;let[t,n]=yf[i],s=et.createBufferSource(),r=et.createGain();s.buffer=ji.sfx,s.playbackRate.value=e.rate||.94+Math.random()*.12,r.gain.value=e.vol??1;let o=r;if(e.pan&&et.createStereoPanner){let a=et.createStereoPanner();a.pan.value=Math.max(-1,Math.min(1,e.pan)),r.connect(a),o=a}s.connect(r),o.connect(Wa),s.start(et.currentTime+(e.delay||0),t,n+.05)}var XA={A:"7C1211127C",B:"7F49494936",C:"3E41414122",D:"7F4141413E",E:"7F49494941",F:"7F09090901",G:"3E41415173",H:"7F0808087F",I:"00417F4100",J:"2040413F01",K:"7F08142241",L:"7F40404040",M:"7F021C027F",N:"7F0408107F",O:"3E4141413E",P:"7F09090906",Q:"3E4151215E",R:"7F09192946",S:"2649494932",T:"03017F0103",U:"3F4040403F",V:"1F2040201F",W:"3F4038403F",X:"6314081463",Y:"0304780403",Z:"6159494D43",0:"3E5149453E",1:"00427F4000",2:"7249494946",3:"2141494D33",4:"1814127F10",5:"2745454539",6:"3C4A494931",7:"4121110907",8:"3649494936",9:"464949291E","!":"00005F0000",".":"0060600000",":":"0000140000","-":"0808080808","+":"08083E0808","/":"2010080402","'":"0008070300","?":"0201590906","&":"3649562050","%":"2313086462","\xB7":"0000080000",">":"0041221408",",":"0080703000"},Lo=i=>i.length*6-1;function yi(i,e,t,n,s){e=String(e).toUpperCase();for(let r of e){let o=XA[r];if(o)for(let a=0;a<5;a++){let l=parseInt(o.substr(a*2,2),16);for(let c=0;c<8;c++)l>>c&1&&i(t+a,n+c,s)}t+=6}}function bc(i,e,t,n,s="rgba(255,190,90,.07)"){let r=Math.min(3,window.devicePixelRatio||1),o=i.clientWidth;if(!o)return;let a=Math.max(1,Math.floor(o*r/e));(i.width!==a*e||i.height!==a*t)&&(i.width=a*e,i.height=a*t);let l=i.getContext("2d");l.clearRect(0,0,i.width,i.height);let c=Math.max(1,a*.8),h=(a-c)/2;l.fillStyle=s;for(let f=0;f<t;f++)for(let u=0;u<e;u++)l.fillRect(u*a+h,f*a+h,c,c);n((f,u,d)=>{f>=0&&f<e&&u>=0&&u<t&&(l.fillStyle=d||"#ffb52e",l.fillRect(f*a+h,u*a+h,c,c))})}var a0={};xd(a0,{alive:()=>Cf,bump:()=>r0,burst:()=>Pf,clock:()=>YA,setup:()=>i0,start:()=>Lf,tick:()=>o0,warm:()=>If});var ft=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i),Rf=(i,e,t)=>Math.min(t,Math.max(e,i)),j_='Impact,"Haettenschweiler","Anton","Arial Black","Roboto Condensed",sans-serif',t0={meat:{grad:["#ff5340","#d8141f","#8c0811","#5a040a"],edge:"#170103",dark:"60,0,6",lite:"255,150,120",wet:"255,232,220",drip:"#a90c15",drops:["#b80f19","#7a0910"]},gold:{grad:["#fff6c8","#ffc62a","#f2660c","#8e1c04"],edge:"#1c0500",dark:"120,30,0",lite:"255,246,190",wet:"255,255,240",drip:"#ff7a12",drops:["#ffb42a","#ff5a10"]}},Us=1.15,Po=2.05,Sc=t0.meat,Tc={},cn,xt,gs=null,jm=0,ln=9,qa=0,Wr=[],n0=[],Qm=0,e0=()=>{};function i0(i,e){cn=i,e0=e}var Cf=()=>ln<Po,YA=()=>ln;function KA(i,e,t){let n=document.createElement("canvas").getContext("2d");n.font=`900 ${e}px ${j_}`;let s=Math.ceil(n.measureText(i).width),r=Math.ceil(e*.2),o=s+r*2,a=Math.ceil(e*1.05)+r*2,l=()=>{let T=document.createElement("canvas");return T.width=o,T.height=a,T},c=l(),h=c.getContext("2d",{willReadFrequently:!0});h.font=n.font,h.textBaseline="alphabetic",h.fillStyle="#fff",h.fillText(i,r,r+e*.9);let f=h.getImageData(0,0,o,a).data,u=(T,_)=>T>=0&&_>=0&&T<o&&_<a&&f[(_*o+T)*4+3]>120,d=[],m=[];for(let T=1;T<a-1;T+=2)for(let _=1;_<o-1;_+=2)u(_,T)&&(!u(_-2,T)||!u(_+2,T)||!u(_,T-2)||!u(_,T+2))&&(d.push([_,T]),!u(_,T+3)&&T>r+e*.5&&m.push([_,T]));for(let T=0;T<54;T++){let[_,A]=d[Math.random()*d.length|0];h.globalCompositeOperation=Math.random()<.5?"source-over":"destination-out",h.beginPath(),h.ellipse(_,A,ft(e*.008,e*.026),ft(e*.008,e*.022),ft(3),0,7),h.fill()}h.globalCompositeOperation="source-atop";let y=h.createLinearGradient(0,r,0,r+e);y.addColorStop(0,t.grad[0]),y.addColorStop(.3,t.grad[1]),y.addColorStop(.75,t.grad[2]),y.addColorStop(1,t.grad[3]),h.fillStyle=y,h.fillRect(0,0,o,a);for(let T=0;T<46;T++){h.strokeStyle=T%3?`rgba(${t.dark},${ft(.18,.5)})`:`rgba(${t.lite},${ft(.12,.4)})`,h.lineWidth=ft(e*.006,e*.022);let _=ft(o),A=ft(a),P=ft(e*.12,e*.4);h.beginPath(),h.moveTo(_,A),h.quadraticCurveTo(_+ft(-P,P)*.4,A+P*.5,_+ft(-P,P)*.5,A+P),h.stroke()}for(let T=0;T<16;T++)h.fillStyle=`rgba(${t.wet},${ft(.35,.9)})`,h.beginPath(),h.ellipse(ft(o),r+ft(e*.75),ft(e*.01,e*.04),ft(e*.006,e*.016),ft(-.6,.1),0,7),h.fill();let g=l(),x=g.getContext("2d"),M=l(),E=M.getContext("2d");E.drawImage(c,0,0),E.globalCompositeOperation="source-in",E.fillStyle=t.edge,E.fillRect(0,0,o,a);let w=e*.034;for(let T=0;T<14;T++)x.drawImage(M,Math.cos(T*.449)*w,Math.sin(T*.449)*w+w*.35);x.drawImage(c,0,0);let C=[];for(let T=0;T<4&&m.length;T++){let[_,A]=m[Math.random()*m.length|0];C.push({x:_-o/2,y:A-a/2-e*.02,w:ft(e*.022,e*.05),l:ft(e*.25,e*.95),s:ft(.05,.4)})}return{c:g,w:s,W:o,H:a,drips:C}}function Q_(i,e){let t=cn.clientWidth,n=Math.min(2,window.devicePixelRatio||1);(jm!==t||cn.height!==Math.round(cn.clientHeight*n))&&(Tc={},cn.width=Math.round(t*n),cn.height=Math.round(cn.clientHeight*n),jm=t,xt=cn.getContext("2d"));let s=i+e;if(Tc[s])return Tc[s];let r=Math.min(cn.width*.94,620*n),o=document.createElement("canvas").getContext("2d"),a=[];o.font=`900 100px ${j_}`;let l=i.split("|"),c=cn.height*(l.length>1?.3:.4);return l.forEach((h,f)=>{let u=Math.min(cn.height*(f?.24:.42),r/([...h].reduce((g,x)=>g+o.measureText(x).width,0)*1.02)*100),d=[...h].map(g=>g===" "?{gap:u*.26}:KA(g,u,t0[e])),m=d.reduce((g,x)=>g+(x.gap||x.w*1.02),0),y=(cn.width-m)/2;f&&(c+=a[0].h*.52+u*.62);for(let g of d){if(g.gap){y+=g.gap;continue}g.x=y+g.w*.51,g.y=c,g.h=u,y+=g.w*1.02,a.push(g)}}),Tc[s]=a}function If(i="GOREFEAST",e="meat"){ln<Po||!cn.clientWidth||(!Tc[i+e]||jm!==cn.clientWidth)&&Q_(i,e)}function s0(i,e,t,n){let s=gs[0].h;for(let r=0;r<t;r++){let o=ft(6.3),a=ft(.4,1)*n*s;Wr.push({x:i,y:e,vx:Math.cos(o)*a,vy:Math.sin(o)*a-s*1.2,r:ft(s*.012,s*.05),l:ft(.5,1.1)})}Wr.length>260&&Wr.splice(0,Wr.length-260)}function Lf(i="GOREFEAST",e="meat",t=1.15){if(cn.clientWidth){ln=Po,gs=Q_(i,e),Sc=t0[e],Us=Math.max(t,gs.length*.055+.75),Po=Us+.9,ln=0,Qm=0,qa=0,Wr=[],n0=[];for(let n of gs)n.a=ft(-.1,.1),n.dy=ft(-.07,.07)*n.h,n.from=ft(-.9,.9),n.beat=ft(6.3);cn.style.visibility="visible"}}function r0(){if(ln>Us)return;qa=1;let i=gs[Math.random()*gs.length|0];s0(i.x,i.y,18,7)}function Pf(){ln<Us&&(ln=Us)}function $A(){for(let i of gs){let n=i.W/3,s=i.H/4;for(let r=0;r<3;r++)for(let o=0;o<4;o++){let a=(r-1)*n,l=(o-1.5)*s,c=ft(3,9)*i.h;n0.push({c:i.c,sx:r*n,sy:o*s,w:n,h:s,x:i.x+a,y:i.y+i.dy+l,vx:a*ft(3,9)+ft(-1,1)*c*.5,vy:l*ft(2,7)-ft(.2,1)*c*.7,a:i.a,va:ft(-14,14)})}s0(i.x,i.y,12,10)}}function o0(i){if(ln>=Po||!gs)return;let e=ln;ln+=i;let t=gs[0].h;if(xt.clearRect(0,0,cn.width,cn.height),ln>=Po){cn.style.visibility="hidden";return}qa=Math.max(0,qa-i*5),gs.forEach((s,r)=>{Qm<=r&&ln>=r*.055+.1&&(Qm=r+1,s0(s.x,s.y,16,8),e0(r))}),e<Us&&ln>=Us&&($A(),e0(-1));let n=Rf((ln-Us)/(Po-Us),0,1);ln<Us&&gs.forEach((s,r)=>{let o=(ln-r*.055)/.1;if(o<=0)return;let a=1-Rf(o,0,1),l=Math.max(0,ln-r*.055-.1),c=Math.exp(-l*13)*Math.cos(l*46)*.32,h=Math.max(0,Math.sin(ln*15+r*.35))**6*.1,f=1+a*a*3.4+h+qa*.14,u=(Math.exp(-l*9)+qa)*t*.05;if(xt.save(),xt.globalAlpha=Rf(o*1.5,0,1),xt.translate(s.x+s.from*t*2*a+ft(-1,1)*u,s.y+s.dy+ft(-1,1)*u-a*t*.8),xt.rotate(s.a+s.from*a*1.2+Math.sin(ln*9+s.beat)*.018),xt.scale(f*(1+c),f*(1-c)),l>0)for(let d of s.drips){let m=d.l*Rf((l-d.s)*1.25,0,1)**1.4;m<=0||(xt.fillStyle=Sc.edge,J_(d.x,d.y,d.w*1.5,m+d.w*.5),xt.fillStyle=Sc.drip,J_(d.x,d.y,d.w,m),xt.fillStyle="rgba(255,170,150,.7)",xt.fillRect(d.x-d.w*.35,d.y+m*.35,d.w*.22,m*.45))}xt.drawImage(s.c,-s.W/2,-s.H/2),xt.restore()});for(let s of n0)s.vy+=26*t*i,s.x+=s.vx*i,s.y+=s.vy*i,s.a+=s.va*i,xt.save(),xt.globalAlpha=1-n*n,xt.translate(s.x,s.y),xt.rotate(s.a),xt.drawImage(s.c,s.sx,s.sy,s.w,s.h,-s.w/2,-s.h/2,s.w,s.h),xt.restore();for(let s=Wr.length-1;s>=0;s--){let r=Wr[s];if(r.l-=i,r.vy+=24*t*i,r.x+=r.vx*i,r.y+=r.vy*i,r.l<=0||r.y>cn.height+20){Wr.splice(s,1);continue}let o=Math.hypot(r.vx,r.vy),a=Math.min(3.2,1+o/(t*9));xt.save(),xt.translate(r.x,r.y),xt.rotate(Math.atan2(r.vy,r.vx)),xt.fillStyle=s%3?Sc.drops[0]:Sc.drops[1],xt.beginPath(),xt.ellipse(0,0,r.r*a,r.r/Math.sqrt(a),0,0,7),xt.fill(),xt.restore()}}function J_(i,e,t,n){xt.beginPath(),xt.moveTo(i-t,e-t),xt.quadraticCurveTo(i-t*.45,e+n*.5,i-t*.6,e+n),xt.arc(i,e+n,t*.72,Math.PI,0,!0),xt.quadraticCurveTo(i+t*.45,e+n*.5,i+t,e-t),xt.fill()}var v=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i),Ni=30,ZA=new D(0,1,0),ey=new Ve,ty=new Wt,JA=new D,jA=new D;function Fs(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Pr(s);return n&&(r.colorSpace=Rt),r}var vi=Fs(128,128,(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"#fff"),t.addColorStop(.35,"rgba(255,255,255,.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}),Df=Fs(64,256,(i,e,t)=>{let n=i.createImageData(e,t);for(let s=0;s<t;s++)for(let r=0;r<e;r++){let o=Math.abs(r/e-.5)*2,a=s/t,l=Math.pow(1-o,1.7)*Math.sin(Math.PI*Math.pow(a,.6))*(.65+.35*Math.sin(s*.55+Math.sin(s*.13)*3));n.data.set([255,255,255,Math.min(1,Math.max(0,l))*255],(s*e+r)*4)}i.putImageData(n,0,0)}),Ka=(i,e,t=1)=>new en({map:i,color:e,transparent:!0,opacity:t,blending:Ki,depthWrite:!1}),Bs=(i,e,t=1)=>new Ii({map:i,color:e,transparent:!0,opacity:t,blending:Ki,depthWrite:!1}),gr=new Hn(1,1);gr.rotateX(-Math.PI/2);var ny=(i,e)=>new Dn({transparent:!0,depthWrite:!1,side:Gt,blending:Ki,uniforms:{c:{value:new Ce(i)},k:{value:e}},vertexShader:"varying float h; varying vec3 n; varying vec3 e; void main(){ h = uv.y; vec4 p = modelViewMatrix*vec4(position,1.); n = normalMatrix*normal; e = -p.xyz; gl_Position = projectionMatrix*p; }",fragmentShader:"uniform vec3 c; uniform float k; varying float h; varying vec3 n; varying vec3 e; void main(){ float f = pow(abs(dot(normalize(n),normalize(e))),2.2); float d = smoothstep(55.,14.,length(e)); gl_FragColor = vec4(c,k*f*h*h*d); }"}),Ac=(i,e,t,n,s,r,o)=>{for(let a=0;a<t;a++){let l=v(e),c=v(n,s),h=v(50,170),f=i.createRadialGradient(l,c,0,l,c,h);f.addColorStop(0,v()<.5?r:o),f.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=f,i.setTransform(1,0,0,.38,0,c*.62),i.fillRect(0,-200,e,1600)}i.setTransform(1,0,0,1,0,0)},Ya=(i,e,t,n)=>{let s=i.createLinearGradient(0,0,0,t);n.forEach(([r,o])=>s.addColorStop(r,o)),i.fillStyle=s,i.fillRect(0,0,e,t)},iy=(i,e,t,n,s,r=1)=>{let o=i.createRadialGradient(n,s,0,n,s,240);o.addColorStop(0,`rgba(214,226,240,${.95*r})`),o.addColorStop(.12,`rgba(200,216,236,${.85*r})`),o.addColorStop(.135,`rgba(150,176,210,${.28*r})`),o.addColorStop(1,"rgba(90,120,160,0)"),i.fillStyle=o,i.fillRect(0,0,e,t)},wc=(i,e,t,n,s,r,o)=>{i.fillStyle=r,i.fillRect(t,s,n,e-s);for(let a=s+14;a<e;a+=17)for(let l=t+7;l<t+n-9;l+=13)Math.random()<o&&(i.fillStyle=Math.random()<.8?`rgba(255,${180+v(40)|0},110,${v(.25,.8)})`:"rgba(150,200,255,.5)",i.fillRect(l,a,6,8))},QA={city:(i,e,t)=>{Ya(i,e,t,[[0,"#070a14"],[.55,"#141c2b"],[.86,"#2b3546"],[1,"#3a3b45"]]),iy(i,e,t,715,250),Ac(i,e,150,60,620,"rgba(12,16,27,.22)","rgba(66,82,108,.09)");for(let n=0;n<20;n++)wc(i,t,n*54-20,v(40,72),v(600,760),"#141b28",.07);for(let n=0;n<16;n++)wc(i,t,n*68-20,v(48,80),v(690,820),"#0f1520",.11);wc(i,t,405,214,452,"#111724",.3),i.fillStyle="#0d121d",i.fillRect(440,424,144,30),i.fillRect(508,330,6,96),i.fillStyle="#ff4a3a",i.beginPath(),i.arc(511,330,5,0,7),i.fill()},tunnel:(i,e,t)=>{Ya(i,e,t,[[0,"#050505"],[1,"#0a0807"]])},bridge:(i,e,t)=>{Ya(i,e,t,[[0,"#060b16"],[.5,"#13233a"],[.74,"#2c4a66"],[.8,"#54707f"],[.805,"#0d1a26"],[1,"#132433"]]),iy(i,e,t,330,330,.9),Ac(i,e,190,40,700,"rgba(10,18,32,.26)","rgba(96,124,150,.10)");for(let n=0;n<30;n++)wc(i,824,n*36-20,v(18,40),v(760,806),"#0c1622",.1);for(let n=0;n<240;n++)i.fillStyle=`rgba(150,190,215,${v(.03,.16)})`,i.fillRect(v(e),v(828,t),v(10,70),1.5)},suburb:(i,e,t)=>{Ya(i,e,t,[[0,"#0b1430"],[.45,"#27325c"],[.72,"#59527e"],[.88,"#9a6a7c"],[1,"#c78f78"]]);for(let n=0;n<130;n++)i.fillStyle=`rgba(255,255,255,${v(.1,.7)})`,i.fillRect(v(e),v(480),2,2);Ac(i,e,80,240,760,"rgba(26,28,58,.26)","rgba(190,130,150,.10)");for(let n=0;n<3;n++){i.fillStyle=["#2c2c4a","#20223c","#15182c"][n],i.beginPath(),i.moveTo(0,t);for(let s=0;s<=e;s+=8)i.lineTo(s,780+n*48-34*Math.sin(s/140+n*2)-15*Math.sin(s/47+n)-(n?v(9):0));i.lineTo(e,t),i.fill()}},base:(i,e,t)=>{Ya(i,e,t,[[0,"#3a5684"],[.36,"#7f8fae"],[.6,"#e0a98a"],[.74,"#ffcf86"],[.82,"#fff0c4"],[.9,"#ffdc9a"],[1,"#d99a68"]]);let n=i.createRadialGradient(560,830,0,560,830,420);n.addColorStop(0,"rgba(255,255,236,1)"),n.addColorStop(.1,"rgba(255,248,206,1)"),n.addColorStop(.13,"rgba(255,228,160,.65)"),n.addColorStop(1,"rgba(255,190,110,0)"),i.fillStyle=n,i.fillRect(0,0,e,t),Ac(i,e,60,300,720,"rgba(190,110,100,.13)","rgba(255,226,180,.16)");for(let s=0;s<3;s++){i.fillStyle=["#a98a86","#7d6c74","#4d4a55"][s],i.beginPath(),i.moveTo(0,t);for(let r=0;r<=e;r+=6)i.lineTo(r,856+s*30-40*Math.sin(r/170+s*2.3)-16*Math.sin(r/52+s)-(s>1?v(12):0));i.lineTo(e,t),i.fill()}},depot:(i,e,t)=>{Ya(i,e,t,[[0,"#24355e"],[.4,"#6a5a86"],[.62,"#d17a5c"],[.76,"#ffb95e"],[.82,"#ffe6a6"],[.9,"#ffc873"],[1,"#c8794c"]]);let n=i.createRadialGradient(512,800,0,512,800,300);n.addColorStop(0,"rgba(255,252,226,1)"),n.addColorStop(.16,"rgba(255,240,180,1)"),n.addColorStop(.2,"rgba(255,214,130,.6)"),n.addColorStop(1,"rgba(255,170,90,0)"),i.fillStyle=n,i.fillRect(0,0,e,t),Ac(i,e,46,360,740,"rgba(150,70,80,.2)","rgba(255,210,150,.16)");for(let s=0;s<30;s++)wc(i,t,s*36-20,v(20,44),v(850,930),"#3c2a3c",0)}},l0={city:{fog:"#141d2a",near:12,far:58,hemi:["#8fb0d8","#2a2420",1.15],moon:["#a9c6f2",2.3,[-6,12,8]],back:["#ffb070",1,[3,5,-12]],env:.62,exp:1.42,rain:1,wind:0,wet:1,lamp:["#ffb866",17],torch:0},tunnel:{fog:"#0b0908",near:6,far:46,hemi:["#8a7360","#241a14",1],moon:["#ffc79a",.75,[-2,14,7]],back:["#ff5a30",.9,[0,4,-14]],env:.34,exp:1.5,rain:0,wind:.12,wet:.5,lamp:["#ff8a48",30],torch:90},bridge:{fog:"#22384c",near:13,far:66,hemi:["#9cc0de","#26323c",1.35],moon:["#c2dcf6",2.6,[-8,11,4]],back:["#7fa8c8",.9,[4,5,-12]],env:.7,exp:1.38,rain:1.5,wind:1,wet:1,lamp:["#ffd9a0",14],torch:14},suburb:{fog:"#4d4866",near:15,far:72,hemi:["#b0aee0","#3a3026",1.5],moon:["#d9c2ea",1.9,[7,10,6]],back:["#ff9a78",1.7,[-4,4,-14]],env:.75,exp:1.3,rain:0,wind:.25,wet:.12,lamp:["#ffc07a",15],torch:8,leaves:1},base:{fog:"#cfa98c",near:26,far:120,hemi:["#ffe3c4","#4a4438",1.5],moon:["#ffdcae",2.6,[7,9,-10]],back:["#ffc27a",2.2,[2,5,-16]],env:.8,exp:1.16,rain:0,wind:.12,wet:0,lamp:["#ffe6b8",0],torch:0},depot:{fog:"#4a3a3c",near:16,far:84,hemi:["#b9a8a8","#33302e",1.35],moon:["#e6d8d4",1.7,[-5,13,7]],back:["#ffa458",3.4,[1,5,-16]],env:.7,exp:1.28,rain:0,wind:0,wet:0,lamp:["#fff0d0",22],torch:0}},sy={h_hotel:["GRAV|HOTEL","THE GRIEF","HOTEL|PLAGA"],h_bar:["DEADDYS|SOFTBAR","LAST|BRAIN","HJERNEKOK","BL\xC5MERKE"],h_cafe:["D\xD8DT|BR\xD8D","KAFFE-|BEINERIET","TERROR-|CAFEEN"],h_apotek:["VIRUS-|APOTEK","APOTEK 0","SMERTE-|APOTEK"],h_kino:["KLINGEN-|BLOD","GRIMLE|KINO","KOLLAPSEUM"],h_flats:["LIKFUGLEN","LUMPA"]},ew={h_hotel:'900 $px "Arial Narrow","Roboto Condensed",Arial,sans-serif',h_bar:'italic 900 $px "Trebuchet MS","Segoe UI",Arial,sans-serif',h_cafe:'italic 700 $px Georgia,"Times New Roman",serif',h_apotek:"700 $px Arial,Helvetica,sans-serif",h_kino:'900 $px Impact,"Arial Black",sans-serif',h_flats:'italic 700 $px "Segoe Script","Snell Roundhand",Georgia,serif'};function tw(i,e,t){return Fs(512,224,(n,s,r)=>{n.fillStyle="#0b0a0d",n.fillRect(0,0,s,r),n.strokeStyle="#2b2830",n.lineWidth=10,n.strokeRect(5,5,s-10,r-10);let o=e.split("|"),a=s-70,c=o.length>1?94:118,h=u=>ew[i].replace("$",u);n.font=h(c);let f=Math.max(...o.map(u=>n.measureText(u).width));if(f>a&&(c=Math.floor(c*a/f)),n.font=h(c),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",i==="h_kino")for(let u=0;u<22;u++)for(let d of[22,r-22])n.fillStyle=u%7===3?"#4a3a20":"#ffe2a0",n.beginPath(),n.arc(26+u*(s-52)/21,d,6,0,7),n.fill();else n.strokeStyle=t,n.lineWidth=4,n.shadowColor=t,n.shadowBlur=16,n.strokeRect(20,20,s-40,r-40);o.forEach((u,d)=>{let m=r/2+(d-(o.length-1)/2)*c*.98+c*.04;n.shadowColor=t,n.shadowBlur=22,n.strokeStyle=t,n.lineWidth=c*.1,n.strokeText(u,s/2,m),n.shadowBlur=12,n.fillStyle="#fff6ea",n.fillText(u,s/2,m)}),n.shadowBlur=0})}var Nf={h_hotel:"#ff4a3a",h_bar:"#55e0c0",h_cafe:"#ffa040",h_apotek:"#50d870",h_kino:"#ff5aa0",h_flats:"#7ab8ff"},nw=/^(car_|bus_|barrier|drum|tyres|pump|bin|postbox|trash)/;function c0(i,e,t,n,s,r,o){let a=s-e,l=r-t;if(a*a+l*l>90)return!1;let c=Math.cos(n),h=Math.sin(n),f=a*c-l*h,u=a*h+l*c;return f>i.min.x-o&&f<i.max.x+o&&u>i.min.z-o&&u<i.max.z+o}function ry(i,e){class t{constructor(f,u,d){this.items=[],this.meshes=[],this.box=new Nn,i[f].updateMatrixWorld(!0);let m=new Ve().copy(i[f].matrixWorld).invert();i[f].traverse(y=>{if(!y.isMesh)return;let g=y.geometry.clone();g.applyMatrix4(new Ve().multiplyMatrices(m,y.matrixWorld));let x=new pi(g,y.material,u);x.frustumCulled=!1,x.receiveShadow=!0,x.count=0,d.add(x),g.computeBoundingBox(),this.box.union(g.boundingBox),this.meshes.push(x)})}flush(){let f=0;for(let u of this.items)if(!u.off){ty.setFromAxisAngle(ZA,u.ry),ey.compose(JA.set(u.x,u.y,u.z),ty,jA.setScalar(u.s||1));for(let d of this.meshes)d.setMatrixAt(f,ey);f++}for(let u of this.meshes)u.count=f,u.instanceMatrix.needsUpdate=!0}}class n{constructor(f){this.name=f,this.root=new kt,this.inst={},this.scroll=[],this.solids=[],this.lamps=[],e.add(this.root),this.sky=Fs(1024,1024,QA[f]),l[f](this),this.root.visible=!1}put(f,u,d,m={}){let y=this.inst[f]||=new t(f,40,this.root);for(let[g,x,M,E]of u){let w={x:g,z:x,y:m.y??(m.flat?.002:Math.abs(g)>1.9?.13:.002),ry:M||0,s:E||1,big:m.big};y.items.push(w),this.scroll.push({it:w,span:d,parts:m.parts?m.parts(g):null}),nw.test(f)&&this.solids.push({it:w,box:y.box})}}hit(f,u,d){return this.solids.some(m=>!m.it.off&&c0(m.box,m.it.x,m.it.z,m.it.ry,f,u,d))}fx(f){return f.renderOrder=3,this.root.add(f),f}lamp(f,u,d,m=0){this.lamps.push({it:f,x:u,y:d,dz:m})}move(f,u,d){for(let m of this.scroll){let y=m.it;if(y.z+=f,y.z>Ni&&m.span<1e8&&(y.z-=m.span),d||(y.off=y.big&&u!==null&&y.x<0&&Math.abs(y.z-u)<y.big),m.parts)for(let[g,x,M,E]of m.parts)g.position.set(x,M,y.z+E),g.visible=!y.off}for(let m in this.inst)this.inst[m].flush()}}let s=(h,f,u,d,m)=>{let y=new pt(gr,Ka(vi,f,m));return y.scale.set(u,1,d),h.fx(y)},r=(h,f,u,d,m)=>{let y=new pt(gr,Ka(Df,f,m));return y.scale.set(u,1,d),h.fx(y)},o=(h,f,u,d)=>{let m=new an(Bs(vi,f,d));return m.scale.set(u,u,1),h.fx(m)},a=(h,f,u,d,m,y=.13)=>{let g=ny(m,.17);h.inst.lamp=new t("lamp",12,h.root);for(let x=0;x<d;x++){let M=x%2?1:-1,E={x:M*f,y,z:20-x*u,ry:M<0?Math.PI/2:-Math.PI/2,s:1},w=M*(f-1.15),C=h.fx(new pt(new wa(1.9,4.1,20,1,!0),g));h.inst.lamp.items.push(E),h.lamp(E,w,3.9),h.scroll.push({it:E,span:u*d,parts:[[s(h,m,5.2,5.2,.3),w,.16,0],[r(h,m,1,7.5,.4),w*.8,.17,2.2],[o(h,m,2.3,.75),w,4.2,0],[C,w,2.15,0]]})}},l={city(h){h.put("street",Array.from({length:8},(y,g)=>[0,Ni-6-12*g]),96,{y:0});let f=["h_hotel","h_bar","h_cafe","h_apotek","h_flats","h_kino"],u=[[0,2,4,1,3,5,0,2,1],[3,5,1,0,2,4,3,1,5]],d=9.35,m={};[-1,1].forEach((y,g)=>{for(let x=0;x<9;x++){let M=f[u[g][x]],E=Ni-2-x*d-(g?3.5:0);h.put(M,[[y*5.2,E,y<0?Math.PI/2:-Math.PI/2]],d*9,{big:7.6,parts:()=>{if(!Nf[M])return null;let w=y<0?-3.5:3.5,C=o(h,Nf[M],4.6,.3),T=m[M]=(m[M]??-1)+1,_=h.fx(new pt(new Hn(2.5,1.09),new en({map:tw(M,sy[M][T%sy[M].length],Nf[M]),side:Gt}))),A=(T+g)%3===0;_.renderOrder=0;let P=h.fx(new pt(_.geometry,_.material));return P.renderOrder=0,P.rotation.y=Math.PI,_.material.side=Yi,_.onBeforeRender=P.onBeforeRender=()=>{let I=performance.now()/1e3+T*3.1;_.material.color.setScalar(A&&Math.sin(I*2.3)+Math.sin(I*5.1)>1.2&&Math.sin(I*61)>-.2?.22:1.08)},[[r(h,Nf[M],1.5,8,.32),y*3,.15,w+1.4],[C,y*4,5.5,w],[_,y*4.02,5.4,w+.14],[P,y*4.02,5.4,w-.14]]}})}}),a(h,3.75,10.5,8,"#ffb45e"),h.put("car_red",[[4.05,-27,.12],[-4,-61,3.3]],92),h.put("car_blue",[[-4.05,-12,3.02],[4,-49,.2]],92),h.put("bin",[[4.3,-7,-1.57],[-4.35,-24,1.57],[4.3,-58,-1.57]],92),h.put("hydrant",[[-3.45,-3],[3.45,-36],[-3.45,-53,2]],92),h.put("bike",[[4.25,-17,.35],[-4.3,-47,2.8]],92),h.put("barrier",[[-4.2,-68,1.2],[4.1,-40,-1.1]],92),h.put("manhole",[[-.9,-6],[1.1,-31,1],[-1.2,-55,2]],92,{flat:1})},tunnel(h){let f=Array.from({length:8},(u,d)=>[0,Ni-6-12*d]);h.put("tunnel",f,96,{y:0});for(let u of h.scroll)for(let d of[-1,1]){let m=d*-3,y=d*4.5;u.parts=[...u.parts||[],[s(h,"#ff7a38",4.6,5,.34),y*.82,.05,m],[r(h,"#ff8a48",.9,7,.34),y*.6,.06,m+1.6],[o(h,"#ff8a50",2,.8),d*4.55,3.7,m]],h.lamp(u.it,d*4,3.5,m)}h.put("car_blue",[[-3.95,-16,3],[4,-55,.15]],92,{y:.002}),h.put("car_red",[[4,-33,-.2]],92,{y:.002}),h.put("barrier",[[-3.7,-44,.5],[3.8,-8,-.6]],92,{y:.002}),h.put("drum",[[3.7,-20],[4.1,-20.6],[-3.9,-62],[3.9,-68]],92,{y:.002}),h.put("manhole",[[.9,-24],[-1.1,-50]],92,{flat:1})},bridge(h){h.put("bridge",Array.from({length:8},(d,m)=>[0,Ni-6-12*m]),96,{y:0}),h.put("tower",[[0,-8],[0,-56]],96,{y:0}),h.put("cable",[[0,16],[0,-32]],96,{y:0});let f=[];for(let d=0;d<13;d++)for(let m of[-1,1])f.push([m*(4.28+v(-.05,.05)),Ni-3-d*7.1-(m>0?3:0),(m<0?Math.PI:0)+v(-.05,.05)]);let u=[[-3.1,-15.5,.07],[3.1,-50,-.07]];h.put("car_red",f.filter((d,m)=>m%3===0),92.3,{y:.002,big:6.6}),h.put("car_blue",f.filter((d,m)=>m%3===1),92.3,{y:.002,big:6.6}),h.put("barrier",f.filter((d,m)=>m%9===5).map(([d,m])=>[d,m,1.4]),92.3,{y:.002,big:6.6});for(let d of h.scroll)if(d.it.big&&v()<.45){let m=d.it.ry>1?-1:1;d.parts=[[o(h,"#ff3a24",1.1,.8),d.it.x,.85,m>0?-2.2:2.2],[r(h,"#ff4a30",1.2,4,.28),d.it.x*.8,.03,3]]}a(h,5,12,8,"#ffd9a0",.4),h.sea=new pt(new Hn(260,260).rotateX(-Math.PI/2),new Vn({color:"#0d2030",roughness:.28,metalness:.1})),h.sea.position.y=-14,h.root.add(h.sea)},suburb(h){h.put("lawn",Array.from({length:8},(g,x)=>[0,Ni-6-12*x]),96,{y:0});let f=["v_red","v_white","v_yellow"];[-1,1].forEach((g,x)=>{for(let M=0;M<7;M++)h.put(f[(M*2+x)%3],[[g*8.2,Ni-6-M*13.7-(x?6:0),g<0?Math.PI/2:-Math.PI/2]],95.9,{y:.12,big:9})});let u=[],d=[],m=[],y=[];for(let g=0;g<24;g++)for(let x of[-1,1]){let M=Ni-2-g*4;(g+(x>0?1:0))%7!==3&&(((g>>2)+(x>0?1:0))%3===2?d.push([x*3.75,M,Math.PI/2]):u.push([x*3.7,M,Math.PI/2]))}h.put("fence",u,96,{y:.12,big:6}),h.put("hedge",d,96,{y:.1,big:6});for(let g=0;g<7;g++)m.push([(g%2?1:-1)*v(5.2,6.2),Ni-9-g*13.7,v(6),v(.8,1.1)]),y.push([(g%2?-1:1)*v(5.4,6.4),Ni-3-g*13.7,v(6),v(.8,1.15)]);h.put("tree",m,95.9,{big:5}),h.put("tree2",y,95.9,{big:5}),h.put("postbox",[[-3.42,-4],[3.42,-19],[-3.42,-33],[3.42,-52]],96),h.put("trash",[[3.42,-9],[-3.42,-22],[-3.42,-46],[3.42,-60]],96),h.put("car_red",[[-1.95,-46,.12]],96,{y:.002}),h.put("bike",[[3.1,-28,1.3],[-3.2,-64,1.8]],96),a(h,3.2,16,6,"#ffc07a")},base(h){let f=(x,M,E=0)=>h.put(x,M,1e9,{y:E});f("b_field",Array.from({length:14},(x,M)=>[0,-18+12*M])),f("b_yard",[0,1,2,3,4].flatMap(x=>[-18,0,18].map(M=>[M,-30-12*x])),-.01);let u=[];for(let x=0;x<7;x++)for(let M of[-1,1])u.push([M*(6.2+4*x),-24]);f("b_wall",u),f("b_posts",[[0,-24]]),f("b_tower",[[-7.4,-28.2,0],[7.4,-28.2,0]]),f("b_tent",[[-9.6,-40,Math.PI/2],[9.8,-42,-Math.PI/2],[-10.4,-50,Math.PI/2],[10.4,-52,-Math.PI/2],[-9.8,-60,Math.PI/2]]),f("b_truck",[[5.6,-34,.35],[-6.2,-66,2.9],[2.2,-70,3.3]]),f("b_sand",[[-5.6,-20.6,.1],[5.8,-20.4,-.12],[-4.6,-33,1.4],[7,-47.6,1.5]]),f("b_crate",[[-5.4,-36.2,.4],[-5.9,-37.8,1.3],[6,-49,.2]]),f("b_mast",[[-6.6,-45],[7.4,-56]]),f("b_pole",[[3.6,-61]]),f("tree",[[-9,2,1,1.2],[10,-8,2,1.1],[-12,26,.4,1.3],[8.5,20,4,1],[-8,48,3,1.1],[11,44,5,1.2]]),f("tree2",[[8,34,1,1.1],[-10,-10,2,1],[-9.5,62,2,1.2],[9.5,64,3,1]]),f("car_red",[[6.2,9,1.2]]),f("car_blue",[[-5.9,31,.5]]),h.leaf=[["b_leafL",-3.3],["b_leafR",3.3]].map(([x,M])=>{let E=i[x].clone();return E.position.set(M,0,-24),h.root.add(E),E});let d=new pt(new Hn(6,1.3),new Vn({roughness:.7,map:Fs(1024,222,(x,M,E)=>{x.fillStyle="#e9e4d2",x.fillRect(0,0,M,E),x.strokeStyle="#2c3322",x.lineWidth=12,x.strokeRect(12,12,M-24,E-24),x.fillStyle="#2c3322",x.font='900 118px "Arial Narrow","Roboto Condensed",Arial,sans-serif',x.textAlign="center",x.textBaseline="middle",x.fillText("SAFE ZONE",M/2,92),x.font='700 42px "Arial Narrow",Arial,sans-serif',x.fillText("SURVIVORS THIS WAY",M/2,176);for(let w=0;w<60;w++)x.fillStyle=`rgba(90,60,34,${v(.04,.2)})`,x.fillRect(v(M),v(E),v(2,8),v(8,60))})}));d.position.set(0,7.55,-23.66),h.root.add(d);let m=new pt(new Hn(2.4,1.5,14,4),new Vn({side:Gt,roughness:.9,map:Fs(352,256,(x,M,E)=>{x.fillStyle="#ba1f2e",x.fillRect(0,0,M,E),x.fillStyle="#f4f1ea",x.fillRect(96,0,64,E),x.fillRect(0,96,M,64),x.fillStyle="#1c2d5a",x.fillRect(112,0,32,E),x.fillRect(0,112,M,32)})}));m.position.set(4.85,7.4,-61),h.root.add(m);let y=m.geometry.attributes.position,g=y.array.slice();h.wave=x=>{for(let M=0;M<y.count;M++){let E=g[M*3]+1.2;y.setZ(M,Math.sin(E*3.1-x*5.5)*.12*E),y.setY(M,g[M*3+1]-.05*E*E+.03*Math.sin(E*2-x*4))}y.needsUpdate=!0},h.halos=[-1,1].map(x=>{let M=o(h,"#ffe9c0",2,.8);return M.position.set(x*7.4,8.75,-26.1),M})},depot(h){h.put("hall",Array.from({length:8},(d,m)=>[0,Ni-6-12*m]),96,{y:0});for(let d of h.scroll)for(let m of[-1,1]){let y=h.fx(new pt(new wa(3.2,8.4,20,1,!0),h.cm||=ny("#ffe6c0",.1)));d.parts=[...d.parts||[],[s(h,"#ffe6c0",7,7,.16),m*4.5,.02,0],[y,m*4.5,4.3,0]],h.lamp(d.it,m*4,6.5)}let f=[],u=[];for(let d=0;d<8;d++)for(let m of[-1,1])((d+(m>0))%2?f:u).push([m*6,Ni-6-d*11.6-(m>0?4:0),m<0?.12:Math.PI-.12]);h.put("bus_blue",f,92.8,{y:0,big:8}),h.put("bus_green",u,92.8,{y:0,big:8}),h.put("pump",[[-3.75,-16],[3.8,-46]],92,{y:0}),h.put("tyres",[[3.7,-9,.4],[-3.7,-31,2],[3.6,-34],[-3.7,-60,1]],92,{y:0}),h.put("drum",[[-3.7,-10],[-3.9,-10.8],[3.8,-23],[3.7,-61]],92,{y:0}),h.gate=i.gate.clone(),h.gate.position.set(0,0,-60),h.root.add(h.gate)}},c={};return h=>c[h]||=new n(h)}var ne=i=>document.getElementById(i),wt=(i,e,t)=>Math.min(t,Math.max(e,i)),ze=(i,e,t,n)=>e+(i-e)*Math.exp(-t*n),Ke=(i,e,t)=>i+(e-i)*t,fn=i=>(i=wt(i,0,1),i*i*(3-2*i)),iw=1.25,Ht=i=>(i-2)*iw,Oi=On,Fn=matchMedia("(pointer: coarse)").matches,Mr=.1,Sy=ne("view"),Cn=new of({canvas:Sy,antialias:!0,powerPreference:"high-performance"});Cn.toneMapping=Zl;Cn.shadowMap.enabled=!0;Cn.shadowMap.type=Mo;var De=new ga,Pt=new gn(50,1,.3,190);De.fog=new Il("#141d2a",12,58);De.background=new Ce("#141d2a");var Jf=new Wl("#fff","#222",1),Ti=new Ur("#fff",2);Ti.target.position.set(0,0,-4);Ti.castShadow=!0;Ti.shadow.mapSize.set(Fn?1024:2048,Fn?1024:2048);Object.assign(Ti.shadow.camera,{left:-8,right:8,top:13,bottom:-12,near:1,far:34});Ti.shadow.bias=-.0012;Ti.shadow.normalBias=.03;var jf=new Ur("#fff",1),Tt=new Or("#ffcf86",0,14,1.6),_s=new yo("#ffe9c4",0,34,.42,.6,1.3),D0=[0,1].map(()=>{let i=new Or("#ffb866",16,12,1.7);return De.add(i),i});_s.position.set(0,1.7,0);De.add(Jf,Ti,Ti.target,jf,Tt,_s,_s.target);var Ty=Fs(256,256,(i,e)=>{for(let t=0;t<46;t++){let n=v(6.3),s=v(70),r=v(22,54),o=e/2+Math.cos(n)*s,a=e/2+Math.sin(n)*s,l=i.createRadialGradient(o,a,0,o,a,r);l.addColorStop(0,"rgba(255,255,255,.12)"),l.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=l,i.fillRect(0,0,e,e)}}),sw=Fs(1024,512,i=>{i.fillStyle="#fff";let e=(s,r,o,a=v(.75,1.2),l=v(3))=>{i.beginPath(),i.ellipse(s,r,Math.max(.4,o),Math.max(.4,o*a),l,0,7),i.fill()},t=(s,r)=>{i.save(),i.beginPath(),i.rect(s%4*256+2,(s>>2)*256+2,252,252),i.clip(),i.translate(s%4*256+128,(s>>2)*256+128),r(),i.restore()},n=(s,r,o,a)=>{for(let l=0;l<s;l++){let c=v(6.3),h=v(34);e(Math.cos(c)*h,Math.sin(c)*h,v(12,34))}for(let l=0;l<r;l++){let c=v(6.3),h=v(45,o);e(Math.cos(c)*h,Math.sin(c)*h,v(1.5,a)*(1.25-h/150))}};t(0,()=>n(13,46,118,8)),t(1,()=>{n(9,20,110,6);for(let s=0;s<11;s++){let r=s*.571+v(.3),o=v(58,112);i.lineWidth=v(3,8),i.strokeStyle="#fff",i.lineCap="round",i.beginPath(),i.moveTo(Math.cos(r)*22,Math.sin(r)*22),i.lineTo(Math.cos(r)*o,Math.sin(r)*o),i.stroke(),e(Math.cos(r)*o,Math.sin(r)*o,v(4,9))}}),t(2,()=>{for(let s=0;s<4;s++){let r=v(-62,62),o=v(-62,62);for(let a=0;a<5;a++)e(r+v(-15,15),o+v(-15,15),v(8,22))}for(let s=0;s<34;s++)e(v(-112,112),v(-112,112),v(1.5,6))}),t(3,()=>{for(let s=0;s<6;s++)e(v(-12,12),104+v(-10,8),v(8,16));for(let s=0;s<120;s++){let r=Math.random()**.8*216,o=v(-.42,.42),a=v(1.4,8.5)*(1.1-r/300);e(Math.sin(o)*r,104-Math.cos(o)*r,a*v(1.2,2.6),v(.3,.6),o-Math.PI/2)}}),t(4,()=>{let s=0;for(let r=112;r>-112;r-=5)s+=v(-2.2,2.2),e(s,r,Math.max(1.6,15*((r+118)/230)**.8*v(.6,1.2))),Math.random()<.5&&e(s+v(-26,26),r+v(-8,8),v(1.2,4.5))}),t(5,()=>{for(let s=0;s<30;s++){let r=s*.21,o=52+13*Math.sin(r*3+1)+8*Math.sin(r*7);e(Math.cos(r)*o,Math.sin(r)*o*.86,v(24,38))}e(0,0,62,.9)}),t(6,()=>{for(let s=0;s<230;s++){let r=v(6.3),o=Math.random()**.7*120;e(Math.cos(r)*o,Math.sin(r)*o,v(.8,3.6))}}),t(7,()=>{for(let s=0;s<7;s++){let r=-34+s*11+v(-4,4),o=v(70,112),a=v(-112,-40);i.strokeStyle=`rgba(255,255,255,${v(.45,1)})`,i.lineWidth=v(4,13),i.lineCap="round",i.beginPath(),i.moveTo(r,o);for(let l=o;l>a;l-=16)r+=v(-4,4),i.lineTo(r,l);i.stroke()}for(let s=0;s<7;s++)e(v(-34,34),88+v(-18,18),v(12,24))})},!1),Xs=new pt(new Hn(170,124),new en({fog:!1,depthWrite:!1}));Xs.position.set(0,30,-112);Xs.renderOrder=-10;De.add(Xs);var Ws=new pt(Xs.geometry,new en({fog:!1,depthWrite:!1,color:"#5a6473"}));Ws.position.set(0,30,96);Ws.rotation.y=Math.PI;Ws.renderOrder=-10;De.add(Ws);{let i=new ga;i.background=new Ce("#0c1220");let e=(t,n,s,r,o,a,l)=>{let c=new pt(new Hn(a,l),new en({color:new Ce(t).multiplyScalar(n),side:Gt}));c.position.set(s,r,o),c.lookAt(0,0,0),i.add(c)};e("#a8c4f0",7,-4,14,6,9,5),e("#ffb060",9,-9,4,-6,2,3),e("#ffb060",9,9,3,-9,2,3),e("#ff5a4a",5,8,5,-3,2.5,1.4),e("#6fe0c8",4,-8,6,-12,2.5,1.4),e("#34445e",2.2,0,3,-16,26,9),e("#ffc98a",2,0,5,16,14,3),e("#1a1512",1,0,-8,0,40,40),De.environment=new Oa(Cn).fromScene(i,.03).texture}var Vf=["hero","walker","runner","brute","crawler","inspector","guard","bride","boss"],ai={},Fo={},Kn={},_0={walker:.6,runner:3.3,brute:.7,crawler:1,inspector:.78,guard:.72,bride:.52,boss:1},oy=null,Ay=!1;function wy(){return oy||=(async()=>{let i=new ka,[e,t,n]=await Promise.all([i.loadAsync("assets/base.glb"),i.loadAsync("assets/soldier.glb"),new Dr().loadAsync("assets/soldier_1.webp")]);ai.base=e,ai.soldier=t;for(let a of[...e.scene.children])Fo[a.name]=a;let s=Math.min(8,Cn.capabilities.getMaxAnisotropy());e.scene.traverse(a=>{if(!a.isMesh)return;a.receiveShadow=!0;let l=a.material;for(let c of["map","normalMap","roughnessMap"])l[c]&&(l[c].anisotropy=s);["canvas","army","grass"].includes(l.name)&&(l.side=Gt)});for(let a of Object.keys(Fo))a.startsWith("b_")&&Fo[a].traverse(l=>{l.isMesh&&["canvas","army"].includes(l.material.name)&&(l.material.side=Gt)});n.flipY=!1,n.colorSpace=Rt,n.anisotropy=s;let r;t.scene.traverse(a=>{a.isMesh&&(r=a.material,r.color.setScalar(.86),a.castShadow=a.receiveShadow=!0)}),r.envMapIntensity=1.15;let o=r.clone();o.map=n,Kn.soldier=[r,o],Ay=!0})().catch(i=>{oy=null,console.warn(i)})}var rw=["oldman","raincoat","nurse"],ow=(new URLSearchParams(location.search).get("crew")||"").split(",").filter(i=>mr.includes(i)).slice(0,3);Fm(["mini","rifle","hagle","flare","kaffe","spray","kniv","stopp"].find(i=>i===new URLSearchParams(location.search).get("boost"))||null);var Ey=i=>{let e=ow.filter(t=>i.includes(t));return[...e,...Im(i.filter(t=>!e.includes(t)))].slice(0,3)},Ry=async i=>{let e=new ka;[ai[i],Py[i]]=await Promise.all([e.loadAsync(`assets/${i}.glb`),rw.includes(i)?e.loadAsync(`assets/stab_${i}.glb`).then(t=>t.animations):[]])},Cy=i=>ai[i].scene.traverse(e=>{e.isMesh&&e.material.color.setScalar(i==="boss"?1.15:Vf.includes(i)&&i!=="hero"?1.02:.86)});async function ay(){for(let i of mr)if(!ai[i])try{await Ry(i),ai[i].scene.traverse(e=>{if(e.isMesh){e.frustumCulled=!1,e.castShadow=e.receiveShadow=!0,e.material.envMapIntensity=1.15;for(let t of["map","normalMap","roughnessMap"])e.material[t]&&(e.material[t].anisotropy=Math.min(8,Cn.capabilities.getMaxAnisotropy()))}}),Cy(i),Dy(i)}catch(e){delete ai[i],console.warn(e)}}var cd=()=>{let i=Ey(mr.filter(e=>Ze[e]));i.length===3&&mf(i)};async function aw(){let i=new ka,e=new Dr,t={walker:3,runner:3,brute:1,crawler:1},n=0,s=Vf.length+2+8+3,r=Ey(mr);mf(r);let o=()=>{ne("bar").style.width=100*++n/s+"%"};await Promise.all([...["world","extra",...Vf].map(async c=>{ai[c]=await i.loadAsync(`assets/${c}.glb`),o()}),...Object.entries(t).flatMap(([c,h])=>Array.from({length:h},async(f,u)=>{let d=await e.loadAsync(`assets/${c}_${u+1}.webp`);d.flipY=!1,d.colorSpace=Rt,(Kn[c]||=[])[u]=d,o()})),...r.map(async c=>{await Ry(c),o()})]);for(let c of mr)new Image().src=`assets/card_${c}.webp`;for(let c of[...ai.world.scene.children,...ai.extra.scene.children])Fo[c.name]=c;let a=Math.min(8,Cn.capabilities.getMaxAnisotropy()),l=new Set;for(let c in ai)ai[c].scene.traverse(h=>{if(!h.isMesh)return;let f=h.material;if(h.frustumCulled=!1,h.castShadow=c!=="world",h.receiveShadow=!0,l.has(f))return;l.add(f);for(let d of["map","normalMap","roughnessMap","emissiveMap"])f[d]&&(f[d].anisotropy=a);c!=="world"&&(f.envMapIntensity=_0[c]?1.7:1.15,_0[c]&&f.color.setScalar(c==="boss"?1.9:1.35),f.emissiveMap&&(f.emissiveIntensity=c==="hero"?.8:c==="boss"?3.2:2.6));let u={windows:.85,signs:2.1}[f.name];u&&(f.emissiveIntensity=u),f.name==="asphalt"&&(f.normalScale.set(.8,.8),f.color.set("#c8d2de")),f.name==="paving"&&f.color.set("#b9c2cc"),f.name==="glassd"&&(f.envMapIntensity=1.6),(f.name==="leaf"||f.name==="roof")&&(f.side=Gt)});for(let c of[...Vf,...r])Cy(c);for(let c in Kn){let h;ai[c].scene.traverse(f=>{f.isMesh&&(h=f.material)}),Kn[c]=Kn[c].map(f=>{let u=h.clone();return u.map=f,f.anisotropy=a,u}),Kn[c].unshift(h)}}var Sn=(i,e=!0)=>{let t=Fo[i].clone();return t.position.set(0,0,0),t.traverse(n=>{n.isMesh&&(n.castShadow=e,n.frustumCulled=!1)}),t},jt=null,Iy,ii=l0.city;var Fi=new Ve,qs=new Wt,Go=new D(0,1,0),dn=new D,Si=new D;function Ho(i){let e=Iy(i);jt&&jt!==e&&(jt.root.visible=!1),jt=e,e.root.visible=!0,ii=l0[i];let t=ii;De.fog.color.set(t.fog),De.background.set(t.fog),De.fog.near=t.near,De.fog.far=t.far,Jf.color.set(t.hemi[0]),Jf.groundColor.set(t.hemi[1]),Ti.color.set(t.moon[0]),Ti.position.set(...t.moon[2]),jf.color.set(t.back[0]),jf.position.set(...t.back[2]),De.environmentIntensity=t.env,Cn.toneMappingExposure=t.exp,Xs.material.map=Ws.material.map=e.sky,Xs.material.needsUpdate=Ws.material.needsUpdate=!0,Ws.scale.set(i==="base"?3.4:1,i==="base"?1.25:1,1),Ws.material.color.set(i==="base"?"#b4aab2":"#5a6473"),Xs.visible=i!=="tunnel",Ws.visible=i!=="tunnel",Xs.position.y=i==="bridge"?24:30,D0.forEach(n=>n.color.set(t.lamp[0])),T0.uniforms.o.value=t.rain,T0.uniforms.w.value=t.wind,Xy.uniforms.o.value=t.leaves?1:0,qy.forEach(n=>{n.material.color.set(t.fog).lerp(new Ce("#c8d4e4"),.42),n.material.opacity=i==="tunnel"?.1:i==="depot"?.08:.19}),zs=0,Zm(t.rain?.3:0,t.wind*.6)}var zs=0,al=!1;function Ly(i){jt.move(i,Ie.o.visible&&Ie.o.position.x<-1&&!(jt.name==="depot"&&!Ie.wreck)?Ie.o.position.z:null,al);let e=jt.lamps.slice().sort((t,n)=>Math.abs(t.it.z+t.dz+4)-Math.abs(n.it.z+n.dz+4));D0.forEach((t,n)=>{let s=e[n];if(!s)return t.intensity=0;let r=s.it.z+s.dz;t.position.set(s.x,s.y,r),t.intensity=ii.lamp[1]*wt(1.5-Math.abs(r+4)/14,0,1)*(jt.name==="tunnel"?.82+.18*Math.sin(Qt.value*31+n*2)*Math.sin(Qt.value*7):1)})}function ly(){let i=new kt,e=Sn("bus"),t=document.createElement("canvas");t.width=384,t.height=72;let n=new Pr(t);n.flipY=!1,n.colorSpace=Rt;let s=new en({map:n,side:Gt}),r=new en({color:"#ff9a2a"});e.traverse(h=>{h.isMesh&&h.material.name==="blind"&&(h.material=s),h.isMesh&&h.material.name==="blinkl"&&(h.material=r)}),i.add(e);let o=[-.86,.86].map(h=>{let f=new an(Bs(vi,"#ffe9c0",.9));return f.scale.set(1.5,1.5,1),f.position.set(h,.72,4.95),i.add(f),f}),a=new pt(gr,Ka(Df,"#ffe6b8",.5));a.scale.set(4.6,1,15),a.position.set(0,.05,12),a.renderOrder=3,i.add(a);let l=[-1.04,1.04].map(h=>{let f=new an(Bs(vi,"#ff3a24",.7));return f.scale.set(.9,.9,1),f.position.set(h,1,-4.85),i.add(f),f});De.add(i),i.visible=!1;let c="";return{o:i,blind(h){if(h===c)return;c=h;let f=t.getContext("2d"),u=96,d=4;f.fillStyle="#0a0806",f.fillRect(0,0,384,72);let m=Math.round((u-Lo(h))/2);f.fillStyle="rgba(255,180,60,.09)";for(let y=0;y<18;y++)for(let g=0;g<u;g++)f.fillRect(g*d,y*d,3,3);yi((y,g,x)=>{f.fillStyle="#ffc04a",f.fillRect(y*d,g*d,3.4,3.4)},h,m,5),n.needsUpdate=!0},lights(h,f){o.forEach(u=>u.visible=h),a.visible=h,r.color.set(f&&Math.sin(Qt.value*8)>0?"#ffb040":"#5a3410")}}}var Ie,Vt,Ks,Vc=class{constructor(e){this.name=e,this.o=cf(ai[e].scene),this.b={},this.o.traverse(t=>{t.isMesh&&(t.frustumCulled=!1,t.castShadow=!0,this.mesh=t),t.isBone&&(this.b[t.name]=t)}),this.mx=new Kl(this.o),this.c={};for(let t of[...ai[e].animations,...Py[e]||[]])this.c[t.name]=this.mx.clipAction(t);this.ex={},De.add(this.o)}go(e,{fade:t=.12,once:n=!1,rate:s=1,from:r=0}={}){let o=this.c[e];if(o)return this.cur===o&&!n?(o.timeScale=s,o):(o.reset(),o.time=r,o.timeScale=s,o.setLoop(n?$u:Zu),o.clampWhenFinished=n,this.cur&&this.cur!==o&&o.crossFadeFrom(this.cur,t,!1),o.play(),this.cur=o,o)}reset(){this.mx.stopAllAction(),this.cur=null,this.o.visible=!0,this.o.scale.setScalar(1),this.o.rotation.set(0,0,0);for(let e in this.b)this.b[e].scale.setScalar(1);for(let e in this.ex)this.ex[e].visible=!1;for(let e of["shootT","grab","held","jet","push","stun","v","spray","clip","warnT"])delete this[e]}wear(e,t){return this.ex[e]?(this.ex[e].visible=!0,this.ex[e]):this.ex[e]=t(this)}},Py={},Ny={},sl=i=>{let e=(Ny[i]||=[]).pop()||new Vc(i);return e.reset(),e},Ai=i=>{i.o.visible=!1,i.mx.stopAllAction(),(Ny[i.name]||=[]).push(i)},lw={groom:"walker",gasser:"walker",courier:"runner"},cw={walker:[.95,1.07],runner:[.95,1.04],brute:[.96,1.05],crawler:[.96,1.04],guard:[1,1.04],inspector:[1,1.05],bride:[1,1],boss:[1.12,1.12]},oe,O0,Lc,Pc,Nc,Gs,je=null,Ze={},hw=[[-1.05,2.75],[.05,3.3],[1.1,2.6]],_t=new Map,un=new Map,si=new Map,Bi=[],Qa=(i,e=1.35,t=.06,n=0)=>s=>{let r=new kt;return r.add(Sn(i)),r.position.set(0,t,0),r.rotation.y=n,r.scale.setScalar(e),s.b.handR.add(r),r};function U0(i){if(i.name==="bouncer"&&i.wear("bat",Qa("bat",1.05,.075)),i.name==="cop"&&i.wear("pistol",Qa("pistol",1.5,.05,Math.PI)),i.name==="hunter"&&i.wear("sling",e=>{let t=new kt,n=Sn("rifle");return t.add(n),n.rotation.y=Math.PI/2,t.rotation.z=-.62,t.position.set(-.13,-.1,-.2),t.scale.setScalar(1.45),e.b.chest.add(t),t}),i.name==="ronin"){let e=(...t)=>n=>{let s=new kt;for(let a of t)s.add(Sn(a));n.b.hips.add(s),n.o.updateMatrixWorld(!0);let r=n.b.hips.getWorldQuaternion(new Wt).invert(),o=n.o.getWorldQuaternion(new Wt);return s.quaternion.copy(r).multiply(o).multiply(new Wt().setFromUnitVectors(Go,Si.set(.1,-.46,-1).normalize())),dn.set(.185,.1,.13).applyQuaternion(o),s.position.copy(dn.applyQuaternion(r)),s.scale.setScalar(1.12),s};i.wear("saya",e("saya")),i.wear("hilt",e("katana_in"))}i.name==="tourist"&&i.wear("camera",Qa("camera",1.25,.07)),i.name==="prepper"&&(i.wear("bottle",Qa("molotov",1.55,.06)),i.ex.bottle.visible=!1)}function Dy(i){let e=Ze[i]=new Vc(i);return e.state="gone",e.o.visible=!1,U0(e),e}function hd(){for(let i in Ze)lt.includes(i)||(Ze[i].state="gone",Ze[i].o.visible=!1,Ze[i].mx.stopAllAction());lt.forEach((i,e)=>{[Ze[i].slot,Ze[i].z0]=hw[e]})}Lm(()=>pf(mr.filter(i=>Ze[i]),lt));var Oy=()=>{let i=new kt,e=Sn("mini_b");return i.add(Sn("mini"),e),i.b=e,i};function uw(){oe=new Vc("hero");let i=(e,t)=>{let n=new kt;return n.add(Sn(e)),n.position.set(0,.075,0),n.rotation.y=t,n.scale.setScalar(1.12),oe.b.handR.add(n),n};O0=i("bat",0),Lc=i("shotgun",Math.PI),Pc=i("rifle",Math.PI),Nc=i("flaregun",Math.PI),Nc.scale.setScalar(2.1),Lc.scale.setScalar(1.7),Pc.scale.setScalar(1.7),Gs=Oy(),Gs.position.set(0,.075,0),Gs.rotation.y=Math.PI,Gs.scale.setScalar(1.5),oe.b.handR.add(Gs),Lc.visible=Pc.visible=Nc.visible=Gs.visible=!1;for(let e of lt)Dy(e);hd(),Ie=ly(),Vt=ly(),Ks=Sn("stop"),Ks.visible=!1,De.add(Ks)}function fw(i,e){let t=Kn[i.name];if(t){let r=e.type==="groom"?2:e.type==="courier"?1:e.type==="gasser"?3:i.name==="walker"?[0,0,1,3][Math.random()*4|0]:i.name==="runner"?[0,2,3][Math.random()*3|0]:Math.random()*t.length|0;i.mesh.material=t[r]}e.shield&&i.wear("shield",r=>{let o=Sn("shield");return o.position.set(.12,1.16,.5),r.o.add(o),o}),e.type==="courier"&&i.wear("bike",r=>{let o=Sn("bike");return r.o.add(o),o}),e.type==="gasser"&&i.wear("jerry",r=>{let o=Sn("jerry");o.position.set(0,.16,-.2),r.b.chest.add(o);let a=new an(Bs(vi,"#ff7a2a",.55));return a.scale.set(1.1,1.1,1),a.position.set(0,.2,-.2),o.add(a),o});let[n,s]=cw[i.name];i.size=v(n,s),i.o.scale.setScalar(i.size),i.clip=e.type==="courier"?"ride":"walk"}function Zc(){for(let i of _t.values())Ai(i);_t.clear();for(let i of un.values())De.remove(i.o);un.clear();for(let i of Bi)Ai(i);Bi.length=0;for(let i of si.values())De.remove(i.o);si.clear();for(let i of il)De.remove(i.o);il.length=Vs.length=0;for(let i in Ze)Ze[i].fetch=null;for(let i of Bo)i.life=0;fd(),je&&(Ai(je),je=null),ts.length=0,oe.reset(),oe.o.rotation.y=Math.PI,oe.o.position.set(0,0,Mr),oe.go("walk"),oe.busy=0,oe.gun="bat",St=0,xr=null,Vt.o.visible=Ie.o.visible=Ks.visible=!1,hd(),lt.forEach((i,e)=>{let t=Ze[i],n=p.folk[i];t.reset(),U0(t),t.o.rotation.y=Math.PI,t.state=n==="lost"?"gone":"ok",t.o.visible=n!=="lost",t.o.position.set(t.slot,0,t.z0),t.go("walk",{from:e*.31})})}var St=0,Of=0,xr=null,F0=Fn?560:1e3,Dc=new pi(new go(1,1),new Vn({color:"#780b11",roughness:.36,envMapIntensity:.9}),F0),Ui=[];Dc.frustumCulled=!1;De.add(Dc);var ud=Fn?100:170,ci=new pi(gr,new Vn({color:"#6a060b",alphaMap:sw,transparent:!0,roughness:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,envMapIntensity:.5}),ud),ui=[];ci.frustumCulled=!1;ci.receiveShadow=!0;ci.renderOrder=2;De.add(ci);var y0=new Li(new Float32Array(ud),1);ci.geometry=gr.clone();ci.geometry.setAttribute("aKind",y0);ci.setColorAt(0,new Ce(1,1,1));var cy=new Ce;ci.material.onBeforeCompile=i=>{i.vertexShader=`attribute float aKind;
`+i.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vAlphaMapUv = vec2((uv.x+mod(aKind,4.))*.25, (uv.y+1.-floor(aKind/4.))*.5);`)};var dw=new Ve().makeScale(0,0,0);function fd(){ui.length=Ui.length=0;for(let i=0;i<ud;i++)ci.setMatrixAt(i,dw);ci.instanceMatrix.needsUpdate=!0}var Uy=()=>jt&&(jt.name==="city"||jt.name==="suburb"),ri=i=>Uy()&&Math.abs(i)>1.96?.135:.008,v0=3,Fy=4,dd=5,By=6,ky=7,Oc=(i,e)=>Math.atan2(-i,-e)+v(-.35,.35);function En(i,e,t,n=0,s=[0,0,1,1,2,2,By,dd][Math.random()*8|0],r=v(6.3)){ui.push({x:i,z:e,s:t*v(.8,1.3),r,g:-n*7,kind:s,c:v(.72,1.3)}),ui.length>ud&&ui.shift()}function fi(i,e,t,n,s,r=[0,.5,-1],o=1){for(let a=0;a<n;a++){let l=v(6.3),c=v(-.4,1),h=s*v(.25,1);Ui.push({x:i+v(-.1,.1),y:e+v(-.12,.12),z:t+v(-.1,.1),vx:(Math.cos(l)*.8+r[0]*1.2)*h,vy:(c*.9+r[1])*h+.8,vz:(Math.sin(l)*.8+r[2]*1.2)*h,s:v(.012,.042)*o,l:1.4}),Ui.length>F0&&Ui.shift()}}var Ec=(i,e,t,n,s,r,o,a)=>{Ui.push({x:i,y:e,z:t,vx:n,vy:s,vz:r,s:o,l:1.5,g:a}),Ui.length>F0&&Ui.shift()},B0={arc(i,e,t){let n=44*t,s=v(.25,.7);for(let r=0;r<n;r++){let o=Math.random();Ec(i.x+v(-.05,.05),i.y+o*.25,i.z,e*(1.6+6.2*o)+v(-s,s),4.6-2.8*o*o+v(-s,s),-1.2-1.4*o+v(-s,s),v(.014,.042)*(1.25-o*.5))}En(i.x+e*1.1,i.z-.9,v(1.3,2.4)*t**.4,.16,Fy,Oc(e,-.5))},spit(i,e,t){fi(i.x,i.y,i.z,20*t,6,[e*.8,.35,-.8],1.15);for(let n=0;n<2;n++)En(i.x+e*v(.2,1.2),i.z-v(.3,1.4),v(.3,.7),.12)},jet(i,e,t,n){fi(i.x,i.y,i.z,14*t,4,[e*.5,.6,-.3],1),n&&(n.spray=v(.6,1.5),n.jet=v(2.2,4.6)),En(i.x+e*.3,i.z-.6,v(1.2,2)*t**.3,.5,dd)},clot(i,e,t){for(let n=0;n<8*t;n++)Ec(i.x+v(-.12,.12),i.y+v(-.1,.2),i.z,e*v(1,4)+v(-1.4,1.4),v(1.2,4.4),v(-4,.4),v(.03,.066),1.15);fi(i.x,i.y,i.z,18*t,4.5,[e*.6,.5,-.5],1);for(let n=0;n<3;n++)En(i.x+e*v(0,1.3)+v(-.4,.4),i.z-v(.1,1.3),v(.5,1.2),.2,n%3)},sheet(i,e,t){for(let n=0;n<62*t;n++){let s=v(-.95,.95)+e*.5,r=v(3,8.5);Ec(i.x,i.y+v(-.2,.2),i.z,Math.sin(s)*r,v(.2,2.6),-Math.cos(s)*r,v(.014,.036))}En(i.x+e*.6,i.z-1.3,v(2,3)*t**.35,.1,v0,Oc(e*.6,-1))},mist(i,e,t){for(let n=0;n<38*t;n++)Ec(i.x+v(-.15,.15),i.y+v(-.2,.3),i.z,e*v(0,4)+v(-2.6,2.6),v(-.8,3),v(-5,1),v(.007,.018),.3);for(let n=0;n<3;n++)Dt(i.x+e*.25*n,i.y+v(-.1,.3),i.z-.25*n,v(.8,1.7)*t**.3,v(.35,.7),.55,n%2?"#a3141e":"#7c0a12",e*.8,-1.2);En(i.x+e*.5,i.z-.7,v(1.3,2.1),.25,By)},pop(i,e,t){fi(i.x,i.y,i.z,74*t,6.4,[e*.3,.6,0],1.3),Dt(i.x,i.y,i.z,1.2,.4,.5,"#a01820");for(let n=0;n<4;n++){let s=n*1.57+v(1),r=v(.6,1.6);En(i.x+Math.cos(s)*r,i.z+Math.sin(s)*r,v(.5,1.4),.08+r*.09,n%2?v0:void 0,n%2?Oc(Math.cos(s),Math.sin(s)):void 0)}},drip(i,e,t){for(let n=0;n<16*t;n++)Ec(i.x+v(-.16,.16),i.y+v(-.3,.1),i.z+.1,v(-.5,.5)+e*.5,v(-.5,1),v(-.5,.5),v(.024,.044));En(i.x+v(-.2,.2),i.z-.2,v(.7,1.4),.3,2)}},hy={bat:"arc arc spit jet clot sheet mist pop",perfect:"arc sheet pop clot jet",shotgun:"sheet sheet pop clot mist",blast:"pop clot sheet",cop:"spit jet mist drip arc",mini:"spit mist jet arc clot",fire:"mist drip pop",rifle:"spit spit mist jet drip arc",bus:"pop clot sheet",knife:"jet drip arc clot"},pw={brute:1.35,guard:1.1,crawler:.65,courier:.9},uy="";function Cc(i,e,t,n,s,r,o){let a,l=(hy[s]||hy.bat).split(" ");do a=l[Math.random()*l.length|0];while(a===uy&&l.some(c=>c!==a));return uy=a,s!=="bat"&&s!=="perfect"&&s!=="knife"&&(n=n||v(-.7,.7)),B0[a]({x:i,y:e,z:t},n*v(.55,1.15),[.4,.65,.9,1,1.25,1.7,2.3][Math.random()*7|0]*(pw[r]||1)*(Fn?.65:1),o),a}var mw=(i,e)=>{i.b[e]?.scale.setScalar(.001)};function gw(i,e,t){fi(i,e,t,Fn?95:160,8,[0,.8,0],2.3),fi(i,e+.3,t,Fn?30:52,8.5,[0,.55,1.1],2.2),t<-2&&fi(i,1.5,-1.6,Fn?24:42,6.5,[0,.8,0],1.9);for(let n=0;n<10;n++){let s=v(6.3),r=v(.4,3.6);En(wt(i+Math.cos(s)*r,-4.2,4.2),t+Math.sin(s)*r,v(.6,1.7),.08+r*.09,n%3===0?v0:n%3===1?Fy:void 0,n%3<2?Oc(Math.cos(s),Math.sin(s)):void 0)}["g_arm","g_leg","g_chest","g_arm","g_head"].forEach(n=>{let s=v(6.3),r=v(3,7);ni(n,i,e+v(-.2,.5),t,Math.cos(s)*r,v(4,8.5),Math.sin(s)*r)});for(let n=0;n<3;n++)Dt(i+v(-.6,.6),e+v(-.3,.8),t+v(-.5,.5),v(2,3.6),v(.45,.9),.75,n%2?"#a0101a":"#6a0810")}var fy=ne("gore"),dy=18,xw=0,h0=null;function M0(i){if(!h0){h0=[0,1,2,3,4,5,6].map(e=>{let t=document.createElement("canvas");t.width=220,t.height=340;let n=t.getContext("2d"),s=(r,o,a,l=1)=>{n.beginPath(),n.ellipse(r,o,a,a*l,v(3),0,7),n.fill()};if(n.fillStyle="#7d0a10",e===4)for(let r=0;r<150;r++){let o=v(6.3),a=Math.random()**.7*106;s(110+Math.cos(o)*a,110+Math.sin(o)*a,v(.8,4.2))}else if(e===5)for(let r=0;r<70;r++){let o=v(190),a=-.75+v(-.22,.22);s(34+Math.cos(a)*o,190+Math.sin(a)*o,v(2,9)*(1.1-o/260),.45)}else if(e===6)for(let r=0;r<4;r++)n.lineCap="round",n.strokeStyle=`rgba(125,10,16,${v(.5,1)})`,n.lineWidth=v(9,17),n.beginPath(),n.moveTo(62+r*26,70+v(16)),n.quadraticCurveTo(70+r*25,130,56+r*27+v(16),196+v(50)),n.stroke(),s(62+r*26,66+v(12),v(9,14));else for(let r=0;r<12;r++){let o=v(6.3),a=v(30);s(110+Math.cos(o)*a,110+Math.sin(o)*a,v(12,34),v(.7,1.2))}for(let r=0;r<40;r++){let o=v(6.3),a=v(44,104);s(110+Math.cos(o)*a,110+Math.sin(o)*a,v(1.5,9))}for(let r=0;r<4;r++){let o=110+v(-42,42),a=v(3,7),l=v(70,185);n.beginPath(),n.moveTo(o-a,110),n.lineTo(o-a*.45,110+l),n.arc(o,110+l,a*.95,Math.PI,0,!0),n.lineTo(o+a,110),n.fill()}n.globalCompositeOperation="source-atop",n.fillStyle="rgba(255,120,110,.28)";for(let r=0;r<9;r++)s(110+v(-46,46),100+v(-46,40),v(2,7),.5);return t.toDataURL()});for(let e=0;e<dy;e++)fy.appendChild(document.createElement("i"))}for(let e=0;e<i;e++){let t=fy.children[xw++%dy],n=Math.random()<.7,s=n?Math.random()<.5?v(-8,20):v(80,108):v(20,80),r=n?v(110,230):v(46,96);t.style.cssText=`left:${s}%;top:${v(2,72)}%;width:${r}px;height:${r*1.545}px;background-image:url(${h0[Math.random()*7|0]});--r:${v(-24,24)}deg;--t:${v(1.1,2.1).toFixed(2)}s`,t.className="",t.offsetWidth,t.className="on"}}var _w={100:"BERSERKER",150:"MEGA BERSERKER",200:"BLOODBATH",250:"INHUMAN",300:"LEGEND OF LINE 13"},zy=i=>`${i}!!|${_w[i]||"MEGA BERSERKER"}`;function Gy(i){Lf(zy(i),"gold",1.7),ne("slam").classList.remove("on"),Qf=Qt.value,Wf=3,$r=620,bi=11,Qi=2.6,Uc=12,Ue=7,Bc=1,Lt([40,30,40,30,160]),document.body.classList.add("rage"),Q("slam2",{vol:1.1}),Q("roar",{vol:.75,rate:1.25}),Q("thunder",{vol:.7,delay:.1}),Q("slam1",{vol:.8,delay:.75});for(let e=0;e<60;e++){let t=e%2?1:-1;oi.push({x:t*v(.6,3.8),y:v(0,.6),z:v(-10,2),vx:-t*v(0,1.6),vy:v(3,9),l:v(.8,1.9)})}for(let e=0;e<12;e++)Dt((e%2?1:-1)*v(1.6,3.8),v(.1,.8),v(-9,1),v(1.8,3.4),v(.5,1),.9,e%3?"#ff7a1a":"#ffd05a",0,0,!0)}var $r=0,bi=0,Qi=0,Qf=-9,Wf=0,Uc=0;function Uf(i,e,t){let n=Qt.value-Qf;if(!(Wf===3&&n<3)&&!(n<(i>Wf?1:[8,5,1.5][i]))){Qf=Qt.value,Wf=i,$r=[160,260,420][i],bi=[3.5,6,9][i],Qi=[.7,1.1,1.7][i],Uc=[3,6,10][i],Ue=Math.max(Ue,2.5+i*2),Lt([25,20,40+i*40]),Q("slam"+i,{vol:[.7,.85,1][i],rate:1}),Pf(),ne("slam").className="shout t"+i,Mi("slam",`<b>${e}</b><i>${t}</i>`);for(let s=0;s<10+i*8;s++){let r=s%2?1:-1;oi.push({x:r*v(2.1,3.6),y:v(0,.5),z:v(-9,2),vx:-r*v(.1,1.4),vy:v(2.5,6.5),l:v(.7,1.5)})}for(let s=0;s<4+i*3;s++)Dt((s%2?1:-1)*v(2.2,3.6),v(.2,.9),v(-7,1),v(1.4,2.8),v(.35,.7),.8,s%3?"#ff9a3a":"#ffd27a",0,0,!0)}}var tn={t:9,z:null,from:new D,o:new kt};{let i=new an(Bs(vi,"#ff4a2a",1)),e=new an(Bs(vi,"#fff2d8",1));i.scale.set(1.5,1.5,1),e.scale.set(.42,.42,1),tn.o.add(i,e),tn.o.visible=!1,De.add(tn.o)}var el=[],yr=null,ed=()=>{yr&&(De.remove(yr.o),yr=null)};function yw(i){if(!yr)return;if(!p?.can){(yr.late+=i)>.4&&ed();return}let e=yr,t=e.o,n=p.can.t,[s,r]=e.at;if(n<s){let m=n/s;t.position.set(e.x+Math.sin(n*.09)*.05,.25+Math.abs(Math.sin(m*9))*.3,Mr-.75),t.rotation.set(-m*1.45,n*.012,Math.sin(n*.07)*.35);for(let y=0;y<2;y++)Dt(t.position.x+v(-.3,.3),t.position.y+.3,t.position.z-v(.2,1),v(.8,1.5),.5,.9,"#ffffff",v(-1.5,1.5),-3);return}e.gone||(e.gone=!0,Q("flare",{vol:.8,rate:.8}),Ue=Math.max(Ue,3));let o=Math.min(1,(n-s)/r),a=o*o*(1.6-.6*o),l=p.can.z,c=l&&_t.get(l.id)?.o.position||!l&&je?.o.position||dn.set(e.x,0,-9),h=.55*Math.sin(Math.PI*o);o<.97&&(e.to=[c.x,c.z]);let f=t.position.x,u=t.position.y,d=t.position.z;t.position.set(Ke(e.x,e.to[0],a)+Math.cos(o*21)*h*.6,Ke(.55,.9,o)+Math.sin(o*21)*h*.6+Math.sin(Math.PI*o)*.9,Ke(Mr-.75,e.to[1],a)),t.up.set(0,1,0),t.quaternion.setFromUnitVectors(Go,Si.set(t.position.x-f,t.position.y-u,t.position.z-d).normalize()),t.rotateY(o*26);for(let m=0;m<3;m++)Dt(Ke(f,t.position.x,m/3),Ke(u,t.position.y,m/3),Ke(d,t.position.z,m/3),v(.6,1.15),v(.6,1),1,m%2?"#ffffff":"#e8eff6",v(-.6,.6),1.2)}function Hy(i,e){if(hn){let r=Ze.prepper,o=hn.m,a=wt((o.ms-dr.wind)/dr.fly,0,1);if(!p?.mol||p.mol!==o)hn.o&&(hn.o.visible=!1),r&&(r.ex.bottle.visible=!1),hn=null;else if(a>0){hn.out||(hn.out=!0,r.ex.bottle.visible=!1,hn.o=Hy.o||=(()=>{let f=Sn("molotov");return f.scale.setScalar(1.7),De.add(f),f})(),hn.o.visible=!0,hn.from=r.b.handR.getWorldPosition(new D),Q("swing",{vol:.55,rate:.9}));let l=o.t&&_t.get(o.t.id)?.o.position||o.boss&&je?.o.position,c=hn.o;l&&(hn.to=[l.x,l.z]);let h=hn.to||[Ht(o.kol),o.z];c.position.set(Ke(hn.from.x,h[0],a),Ke(hn.from.y,.15,a)+Math.sin(Math.PI*a)*2.1,Ke(hn.from.z,h[1],a)),c.rotation.set(-a*15,a*3,0),Dt(c.position.x,c.position.y+.1,c.position.z,.5,.3,.9,"#ff9a3a",0,0,!0)}else if(r?.ex.bottle.visible&&Math.random()<i*30){let l=r.b.handR.getWorldPosition(dn);Dt(l.x,l.y+.3,l.z,.32,.22,.7,"#ffb04a",0,0,!0)}}let t=Za;if(!t.o.visible)return;t.t+=i;let n=t.q,s=n&&he!=="menu"?Math.min(1,t.t*5)*wt(n.ms/700,0,1):0;if(t.k=n?s:ze(t.k,0,9,i),n?t.z=n.z:t.z+=e,t.m.uniforms.t.value=Qt.value,t.m.uniforms.k.value=t.k*(1+.35*Math.exp(-t.t*5)),t.o.position.set(t.x,ri(t.x),t.z),t.k<.02&&!n){t.o.visible=!1;return}Tt.intensity<34*t.k&&(Tt.position.set(t.x,1.1,t.z),Tt.intensity=(30+8*Math.sin(Qt.value*23))*t.k),Math.random()<i*9&&Dt(t.x+v(-.4,.4),v(1.3,1.9),t.z+v(-.6,.6),v(.9,1.6),v(.8,1.3),.38,"#241f1c",v(-.2,.3)),Math.random()<i*12&&oi.push({x:t.x+v(-.5,.5),y:v(.2,1),z:t.z+v(-.9,.9),vx:v(-.5,.5),vy:v(1.5,3.6),l:v(.4,.9)})}function vw(i,e){if(Gw(i,e),yw(i),Hy(i,e),bw(i,e),tn.o.visible){tn.t+=i/.24;let t=tn.z&&(_t.get(tn.z.id)?.o.position||tn.z.hp!==void 0&&!tn.z.type&&je?.o.position)||dn.set(tn.from.x,0,-9),n=Math.min(1,tn.t),s=tn.o.position;s.set(Ke(tn.from.x,t.x,n),Ke(1.55,1.1,n)+Math.sin(Math.PI*n)*.35,Ke(tn.from.z,t.z,n)),Tt.position.copy(s),Tt.intensity=Math.max(Tt.intensity,90),Dt(s.x,s.y,s.z,.55,.55,.55,"#ff9a7a",0,0,!1),tn.t>1.6&&(tn.o.visible=!1)}for(let t=el.length-1;t>=0;t--){let n=el[t];if(n.l-=i,n.z+=e,n.l<=0||n.z>8){el.splice(t,1);continue}Math.random()<i*26&&Dt(n.x+v(-1.1,1.1),v(.1,.5),n.z+v(-.8,.8),v(.7,1.5)*wt(n.l,.3,1),v(.3,.6),.8,Math.random()<.5?"#ff7a22":"#ffc04a",0,0,!0)}if(p&&p.berserk>0&&he==="play"){let t=oe.b.handR.getWorldPosition(Si);for(let n=0;n<2;n++)oi.push({x:t.x+v(-.2,.2),y:t.y+v(0,.7),z:t.z+v(-.2,.2),vx:v(-.6,.6),vy:v(.5,2.4),l:v(.25,.6)});Math.random()<i*22&&Dt(St+v(-.5,.5),v(.1,1.7),Mr+.25,v(.7,1.4),v(.25,.5),.5,Math.random()<.5?"#ff6a1a":"#ffb63a",0,0,!0)}}var oi=[],tl=new pi(new go(1,0),new en({color:"#ffb347"}),150);tl.frustumCulled=!1;tl.count=0;De.add(tl);function Mw(i){for(;oi.length>150;)oi.shift();for(let e=oi.length-1;e>=0;e--){let t=oi[e];t.l-=i,t.vy-=5*i,t.x+=t.vx*i,t.y+=t.vy*i,t.z+=(t.vz||0)*i+(t.z<3?1.5*i:0),(t.l<=0||t.y<0)&&oi.splice(e,1)}oi.forEach((e,t)=>{let n=.03*wt(e.l*(e.k?4:2),0,1);if(e.k){Si.set(e.vx,e.vy,e.vz);let s=Si.length();qs.setFromUnitVectors(Go,Si.divideScalar(s||1)),Fi.compose(dn.set(e.x,e.y,e.z),qs,Si.set(n*.42,n*(.9+s*.55),n*.42))}else Fi.compose(dn.set(e.x,e.y,e.z),qs.identity(),Si.set(n,n*(1+Math.abs(e.vy)*.45),n));tl.setMatrixAt(t,Fi)}),tl.count=oi.length,tl.instanceMatrix.needsUpdate=!0}var Bo=[];function ni(i,e,t,n,s,r,o,a){let l=Bo.find(c=>c.life<=0&&c.n===i);if(!l){if(Bo.length>(Fn?60:90))return;let c=Sn(i);De.add(c),l={o:c,n:i},Bo.push(l)}l.o.visible=!0,l.o.position.set(e,t,n),l.o.rotation.set(v(6),v(6),v(6)),Object.assign(l,{v:new D(s,r,o),w:new D(v(-11,11),v(-8,8),v(-11,11)),life:5,rest:!1,hits:0,dry:a})}var Fc=[];function u0(){let i=Fc.find(e=>e.life<=0);if(!i){if(Fc.length>(p?.mini>0?26:14))return;i={o:Sn("casing")},De.add(i.o),Fc.push(i)}i.o.visible=!0,i.o.position.set(St+.22,1.3,-.35),i.v=new D(v(1.2,2.2),v(1.6,2.6),v(.1,.8)),i.life=1.6}var Yn=new an(Bs(vi,"#ffd68a",0));De.add(Yn);var $s=new pt(new Aa(.012,.012,1,5).rotateX(Math.PI/2),new en({color:"#ffe9a8",transparent:!0,opacity:0,blending:Ki,depthWrite:!1}));De.add($s);var Zr=$s.clone();Zr.material=$s.material.clone();De.add(Zr);var Vy=Array.from({length:40},()=>{let i=new an(new Ii({map:Ty,color:"#9aa6b4",transparent:!0,opacity:0,depthWrite:!1}));return i.life=0,De.add(i),i});function Dt(i,e,t,n,s,r,o="#9aa6b4",a=0,l=0,c){let h=Vy.reduce((f,u)=>f.life<u.life?f:u);h.position.set(i,e,t),Object.assign(h,{s:n,life:s,max:s,k:r,vx:a,vz:l}),h.material.color.set(o),h.material.rotation=v(6),h.material.blending=c?Ki:Fr}var b0="float h3(vec3 p){ p = fract(p*.3183099+.1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); } float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); } float fb(vec3 p){ return .55*n3(p)+.28*n3(p*2.1+3.)+.17*n3(p*4.3+7.); }",hn=null,Za=(()=>{let i=new Dn({transparent:!0,depthWrite:!1,side:Gt,blending:cu,blendSrc:hu,blendDst:$l,uniforms:{t:{value:0},k:{value:0}},vertexShader:"attribute float seed; uniform float t; varying vec2 v; varying float sd; void main(){ v = uv; sd = seed; vec4 p = instanceMatrix*vec4(position,1.); p.x += sin(t*3.1+seed*9.)*.09*uv.y; gl_Position = projectionMatrix*modelViewMatrix*p; }",fragmentShader:`uniform float t,k; varying vec2 v; varying float sd; ${b0} void main(){ vec2 p = vec2(v.x*2.-1., v.y); float n = fb(vec3(p.x*1.9+sd*7., p.y*2.3-t*2.6, t*.7+sd*3.)); float w = (1.-p.y)*.86*k; float a = smoothstep(0.,.34, w-abs(p.x)*(.55+.9*p.y)-(1.-n)*.62+.26)*smoothstep(0.,.10+.22*n,p.y+.02-abs(p.x)*.05); float h = a*(1.15-p.y)+(n-.5)*.5; vec3 c = mix(vec3(.75,.10,.01), vec3(1.6,.50,.05), smoothstep(.2,.55,h)); c = mix(c, vec3(1.7,1.12,.36), smoothstep(.70,1.15,h)); a *= .92; if (a < .01) discard; gl_FragColor = vec4(c*a*.72, a*.72);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`}),e=new Hn(1,1).translate(0,.5,0),t=9,n=new pi(e,i,t),s=new Float32Array(t);for(let r=0;r<t;r++){s[r]=r*.618%1;let o=Math.floor(r/3),a=r%3;Fi.compose(dn.set((a-1)*.34+(o-1)*.07,-.02,(o-1)*.92+a%2*.22),qs.setFromAxisAngle(Go,(a-1)*.22),Si.set(.95+s[r]*.35,1.15+s[r]*.75,1)),n.setMatrixAt(r,Fi)}return e.setAttribute("seed",new Li(s,1)),n.frustumCulled=!1,n.renderOrder=5,n.visible=!1,De.add(n),{o:n,m:i,q:null,t:0,x:0,k:0}})(),ts=[],Ff=(i,e,t=1)=>{t*=1+wt((-e-5)/20,0,.7),Tt.position.set(i,1.8,e),Tt.intensity=170*t;let n=S0.find(s=>s.t>=1)||S0[0];n.t=0,n.k=t,n.o.position.set(i,.9*t,e),n.o.rotation.set(v(6),v(6),v(6)),n.o.visible=!0,n.m.uniforms.s.value=v(50),wn.position.set(i,1.2*t,e),wn.life=1,wn.k=t,Xf.push({x:i,z:e,k:t,t:0});for(let s=0;s<(Fn?16:30)*t;s++){let r=v(6.3),o=v(2,9)*t;oi.push({x:i,y:v(.3,1.4),z:e,vx:Math.cos(r)*o,vy:v(3,10),vz:Math.sin(r)*o,l:v(.5,1.5)})}for(let s=0;s<(Fn?10:22)*t;s++){let r=v(6.3),o=v(1.5,7);_r.push({x:i+Math.cos(r)*.4,y:.2,z:e+Math.sin(r)*.4,vx:Math.cos(r)*o,vy:v(4,11)*t**.5,vz:Math.sin(r)*o+1.5,s:v(.03,.11),r:v(6),w:v(-12,12),l:2.2})}ui.push({x:i,z:e,s:3.4*t,r:v(6.3),g:0,kind:1,c:1,soot:!0},{x:i+v(-.4,.4),z:e+v(-.4,.4),s:2.2*t,r:v(6.3),g:0,kind:5,c:1,soot:!0}),Ue=Math.max(Ue,8.5*t),bi=Math.max(bi,5.5*t),Qi=Math.max(Qi,.75*t)},S0=Array.from({length:4},()=>{let i=new Dn({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},s:{value:0}},vertexShader:`uniform float t,s; varying vec3 q; varying float up; varying vec3 vn, ve; ${b0} void main(){ q = position*1.5+s; float n = fb(q+vec3(0.,-t*1.6,0.)); vec3 p = position*(.40+1.15*n); vec4 w = modelMatrix*vec4(p,1.); up = p.y; vn = normalize(mat3(modelMatrix)*position); ve = normalize(cameraPosition-w.xyz); gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float t,s; varying vec3 q; varying float up; varying vec3 vn, ve; ${b0} void main(){ float n = fb(q*1.7+vec3(0.,-t*2.2,0.)); float rim = clamp(dot(normalize(vn), normalize(ve)), 0., 1.); float heat = n*1.25-t*1.05+.10+.22*rim; vec3 c = mix(vec3(.05,.035,.03), vec3(.85,.13,.02), smoothstep(.12,.42,heat)); c = mix(c, vec3(1.7,.55,.06), smoothstep(.38,.68,heat)); c = mix(c, vec3(2.6,1.9,.8), smoothstep(.72,1.02,heat)); float a = smoothstep(t*1.02-.30, t*1.02-.06, n)*(1.-smoothstep(.7,1.,t))*smoothstep(.02, .42, rim+(n-.5)*.9); if (a < .02) discard; gl_FragColor = vec4(c*1.12, a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`}),e=new pt(new go(1,Fn?4:6),i);return e.visible=!1,e.renderOrder=6,e.frustumCulled=!1,De.add(e),{o:e,m:i,t:1,k:1}}),Xf=[],wn=new an(new Ii({map:vi,color:"#fff0cc",transparent:!0,opacity:0,depthWrite:!1,blending:Ki,fog:!1}));wn.life=0;wn.renderOrder=7;De.add(wn);var _r=[],nl=new pi(new Gl(1,0),new Vn({color:"#34302e",roughness:.95}),70);nl.frustumCulled=!1;nl.count=0;De.add(nl);function bw(i,e){for(let t of S0)if(t.t<1){t.t+=i/.62;let n=1-Math.pow(1-Math.min(1,t.t),4);t.m.uniforms.t.value=Math.min(1,t.t),t.o.position.z+=e,t.o.position.y+=i*1.5*t.k,t.o.scale.setScalar(t.k*(.5+1.15*n)),t.t>=1&&(t.o.visible=!1)}wn.life=Math.max(0,wn.life-i/.09),wn.material.opacity=wn.life,wn.scale.setScalar(wn.k*(3.5+5*(1-wn.life))||1),wn.visible=wn.life>0;for(let t=Xf.length-1;t>=0;t--){let n=Xf[t],s=n.t;if(n.t+=i,n.z+=e,n.t>.85){Xf.splice(t,1);continue}if(Math.floor(s*22)!==Math.floor(n.t*22)){let r=n.t/.85;Dt(n.x+v(-.5,.5)*n.k,.8+3.1*r*n.k,n.z+v(-.4,.4),v(1.9,3.1)*n.k*(1-.35*r),v(1,1.8),.72,r<.35&&Math.random()<.5?"#6a3a20":"#1d1a19",v(-.5,.5),v(0,.7))}}for(;_r.length>70;)_r.shift();for(let t=_r.length-1;t>=0;t--){let n=_r[t];n.l-=i,n.vy-=17*i,n.x+=n.vx*i,n.y+=n.vy*i,n.z+=n.vz*i+e,n.y<n.s*.6&&(n.y=n.s*.6,n.vy*=-.32,n.vx*=.55,n.vz*=.55,n.w*=.4),n.r+=n.w*i,(n.l<=0||n.z>9)&&_r.splice(t,1)}_r.forEach((t,n)=>{Fi.compose(dn.set(t.x,t.y,t.z),qs.setFromAxisAngle(Si.set(.6,.3,.74),t.r),Si.set(t.s*1.3,t.s,t.s*.9)),nl.setMatrixAt(n,Fi)}),nl.count=_r.length,nl.instanceMatrix.needsUpdate=!0}function Sw(i){for(let e=Ui.length-1;e>=0;e--){let t=Ui[e];if(t.vy-=13*(t.g??1)*i,t.g<1){let n=Math.exp(-3.5*i);t.vx*=n,t.vy*=n,t.vz*=n}t.x+=t.vx*i,t.y+=t.vy*i,t.z+=t.vz*i,t.l-=i,he!=="load"&&(t.x-Pt.position.x)**2+(t.y-Pt.position.y)**2+(t.z-Pt.position.z)**2<22&&(t.l=0),t.y<ri(t.x)&&(t.l=0,Math.random()<.13&&En(t.x,t.z,.22+t.s*7)),t.l<=0&&Ui.splice(e,1)}Ui.forEach((e,t)=>{dn.set(e.vx,e.vy,e.vz);let n=dn.length();qs.setFromUnitVectors(Go,dn.normalize());let s=e.s>.045;Fi.compose(dn.set(e.x,e.y,e.z),qs,Si.set(e.s*(s?.7+.4*Math.sin(t*2.4):1),e.s*(1+Math.min(n,s?3:9)*.28),e.s*(s?.75+.35*Math.cos(t*1.7):1))),Dc.setMatrixAt(t,Fi)}),Dc.count=Ui.length,Dc.instanceMatrix.needsUpdate=!0,ui.forEach((e,t)=>{e.g=Math.min(1,e.g+i*7),qs.setFromAxisAngle(Go,e.r);let n=e.g<0?0:e.s*(.5+.5*e.g);Fi.compose(dn.set(e.x,ri(e.x)+.004+t*25e-5,e.z),qs,Si.set(n,1,n)),ci.setMatrixAt(t,Fi),y0.array[t]=e.kind,ci.setColorAt(t,e.soot?cy.setRGB(.1,.62,.55):cy.setRGB(e.c,e.c*e.c*.9,e.c*e.c*.9))}),ci.count=ui.length,ci.instanceMatrix.needsUpdate=y0.needsUpdate=ci.instanceColor.needsUpdate=!0;for(let e of Bo){if(e.life<=0){e.o.visible=!1;continue}if(e.life-=i,e.rest)continue;e.v.y-=12*i,e.o.position.addScaledVector(e.v,i),e.o.rotation.x+=e.w.x*i,e.o.rotation.y+=e.w.y*i,e.o.rotation.z+=e.w.z*i;let t=ri(e.o.position.x)+.08;!e.dry&&Math.random()<i*20&&fi(e.o.position.x,e.o.position.y,e.o.position.z,1,.6,[0,0,0]),e.o.position.y<t&&(e.o.position.y=t,e.hits++===0&&(e.dry||En(e.o.position.x,e.o.position.z,.7),Q(e.dry?"clang":"thud",{vol:.18,rate:1.5})),e.v.multiplyScalar(.42),e.v.y=Math.abs(e.v.y)*.6,e.w.multiplyScalar(.45),e.v.length()<.5&&(e.rest=!0))}for(let e of Fc){if(e.life<=0){e.o.visible=!1;continue}e.life-=i,e.v.y-=11*i,e.o.position.addScaledVector(e.v,i),e.o.rotation.x+=18*i,e.o.position.y<.03&&(e.o.position.y=.03,e.v.y=Math.abs(e.v.y)*.4,e.v.multiplyScalar(.6))}he==="menu"?(Tt.position.set(Xr.x-.9,2.3,Xr.z+1.1),Tt.intensity=22):Tt.intensity=ze(Tt.intensity,0,Tt.intensity>120?9:15,i),Yn.material.opacity=ze(Yn.material.opacity,0,20,i),$s.material.opacity=ze($s.material.opacity,0,22,i),Zr.material.opacity=ze(Zr.material.opacity,0,13,i);for(let e of Vy){e.life>0&&(e.life-=i);let t=wt(e.life/(e.max||1),0,1);e.material.opacity=e.k?e.k*Math.sin(Math.PI*Math.sqrt(t)):0,e.position.y+=i*.6,e.position.x+=(e.vx||0)*i,e.position.z+=(e.vz||0)*i,e.scale.setScalar((e.s||1)*(1.9-t))}for(let e of ts)Math.random()<i*9&&Dt(e.o.position.x+v(-.5,.5),v(1.6,2.6),e.o.position.z+e.dz,v(1.2,2),v(1,1.8),.5,"#26221f",v(-.2,.5))}var Qt={value:0},Wy=(i,e,t,n,s)=>{let r=new ql,o=new Hn(1,1);r.index=o.index,r.setAttribute("position",o.attributes.position),r.setAttribute("uv",o.attributes.uv);let a=new Float32Array(i*4);for(let c=0;c<i;c++)a.set([Math.random(),Math.random(),Math.random(),v(e,t)],c*4);r.setAttribute("s",new Li(a,4)),r.instanceCount=i;let l=new pt(r,n);return l.frustumCulled=!1,l.renderOrder=s,l.onBeforeRender=()=>{},De.add(l),l},T0=new Dn({transparent:!0,depthWrite:!1,uniforms:{t:Qt,o:{value:1},w:{value:0}},vertexShader:"attribute vec4 s; uniform float t,w; varying float a; void main(){ float f = fract(s.y - t*s.w); vec3 p = vec3((s.x-.5)*19., f*11., -s.z*27.+8.); p += vec3(.035+w*.13,.34,0.)*position.y*(.8+s.w); p.x += f*(.9+w*4.); vec4 m = viewMatrix*vec4(p,1.); m.x += position.x*.010*(1.+ -m.z*.055); a = (.12+.26*position.y)*smoothstep(30.,8.,-m.z)*smoothstep(1.2,3.,-m.z); gl_Position = projectionMatrix*m; }",fragmentShader:"varying float a; uniform float o; void main(){ gl_FragColor = vec4(.72,.82,.95,a*o); }"}),Tw=Wy(Fn?520:900,.9,1.35,T0,8),Xy=new Dn({transparent:!0,depthWrite:!1,side:Gt,uniforms:{t:Qt,o:{value:0}},vertexShader:"attribute vec4 s; uniform float t; varying vec2 u; varying float c; void main(){ float f = fract(s.y - t*.07*s.w); vec3 p = vec3((s.x-.5)*16.+sin(t*1.3+s.z*30.)*.7+f*2., f*7., -s.z*24.+6.); float a = t*3.*s.w+s.x*40.; vec2 q = mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*.17; p += vec3(q.x, q.y*sin(a*.7), q.y*cos(a*.7)); u = uv; c = s.x; gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"varying vec2 u; varying float c; uniform float o; void main(){ vec2 q = u*2.-1.; if (abs(q.x) > 1.-q.y*q.y) discard; gl_FragColor = vec4(mix(vec3(.62,.32,.10),vec3(.74,.52,.16),c),.9*o); }"}),Aw=Wy(Fn?50:90,.7,1.4,Xy,8),qy=Array.from({length:7},(i,e)=>{let t=new an(new Ii({map:Ty,color:"#8fa6c0",transparent:!0,opacity:.2,depthWrite:!1,fog:!1}));return t.scale.set(17,5.5,1),t.position.set(v(-6,6),1.4,-15-e*5),t.renderOrder=5,De.add(t),t}),ww=(()=>{let i=document.createElement("canvas");i.width=64,i.height=128;let e=i.getContext("2d");e.font="900 122px Arial",e.textAlign="center",e.lineJoin="round",e.lineWidth=16,e.strokeStyle="#140a08",e.strokeText("!",32,108),e.fillStyle="#fff",e.fillText("!",32,108);let t=new Pr(i);return t.colorSpace=Rt,t})(),Ew=Array.from({length:5},()=>{let i=new an(new Ii({map:ww,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,fog:!1}));return i.renderOrder=9,i.visible=!1,De.add(i),i}),Rw={brute:2.45,guard:2.2,crawler:1.05,courier:2.15,tyre:1.5},qr=new pt(gr,Ka(Df,"#ff4a30",0));qr.scale.set(1.15,1,17);qr.renderOrder=5;De.add(qr);var Yy=-1,Wc=0,Ue=0,td=0,he="load",hi=0,Jr=!0,qf=1,Yf=9,Xc=50,$a=new D(0,1,0),Xr=new D(0,3,-5),Rn=new D,bn=new D;function k0(){let i=innerWidth,e=innerHeight,t=i/e;Cn.setPixelRatio(Math.min(devicePixelRatio||1,Fn?1.75:2)*qf),Cn.setSize(i,e,!1),Xs.scale.x=Ws.scale.x=t>1.2?1.6:1,Pt.aspect=t,Xc=t<.8?58:46,Yf=Math.max(3.25/(Math.tan(Xc*Math.PI/360)*t),8.6),Pt.updateProjectionMatrix(),P0(),sd=""}addEventListener("resize",k0);var Kf=i=>{let e=Pt.aspect>1;return bn.set(td+St*.6*i,Yf*((e?.55:.6)-.18*i)+(p?.bus&&e?1.5:0),Yf*(.8-.22*i)),Rn.set(td*.7+St*.6*i,.3+.3*i+(je?.5:0),-(e?4.6:Yf*.17)*(1-i)),Xc};function Cw(i){let e=Pt.aspect<.8,t=Xc,n=4.5;if(td=ze(td,St*.16,5,i),he==="intro")t=qw(),Xr.copy(bn),$a.copy(Rn),Pt.fov=t;else if(he==="menu"){let r=Math.sin(hi*.16)*.42-.18,o=e?5:4.6;bn.set(Math.sin(r)*o+(e?0:-1.1),1.2+.12*Math.sin(hi*.3),.1-Math.cos(r)*o),Rn.set(e?0:1.35,e?.78:1.18,.1),t=e?44:38,n=3}else if(he==="leave"){Kf(0);let r=fn(hi/3.2);bn.x-=1.6*r,bn.y-=1.2*r,bn.z-=1.2*r,Rn.x-=1.6*r,Rn.z-=7*r,n=2.4}else if(he==="title"){t=Kf(0);let r=1-fn(hi/1.9);bn.lerp(dn.set(2.2,.9,-3.6),r*.9),Rn.lerp(dn.set(0,1.35,2),r*.9),n=30}else t=Kf(he==="over"?fn(hi/2.2):0);Jr&&he!=="intro"&&(Xr.copy(bn),$a.copy(Rn),Pt.fov=t,Jr=!1),he!=="intro"&&(Xr.lerp(bn,1-Math.exp(-n*i)),$a.lerp(Rn,1-Math.exp(-n*i)),Pt.fov=ze(Pt.fov,t,5,i)),Ue=ze(Ue,0,8,i);let s=ii.wind*.025*Math.sin(Qt.value*2.1);Pt.position.set(Xr.x+v(-1,1)*Ue*.05+s,Xr.y+v(-1,1)*Ue*.05,Xr.z),bi=ze(bi,0,5,i),he==="play"&&(Pt.fov-=bi*.9),Pt.lookAt($a.x+v(-1,1)*Ue*.02+s,$a.y,$a.z),Pt.rotation.z+=ii.wind*.006*Math.sin(Qt.value*1.3),Pt.updateProjectionMatrix(),he==="play"&&(Pt.fov+=bi*.9)}var Hs=[],It=(i,e="#ffb52e",t=1500)=>{Hs.push({t:i,c:e,l:t,m:t}),Hs.length>3&&Hs.shift()},Lt=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}},ks=i=>(i-2)*.35,Mi=(i,e)=>{let t=ne(i);e!==void 0&&(t.innerHTML=e),t.classList.remove("on"),t.offsetWidth,t.classList.add("on")},Jc={oldman:"#8fa2c8",raincoat:"#f0bd2c",nurse:"#4fb0ab",butcher:"#efe7da",bouncer:"#c6e03a",cop:"#5b9bea",punk:"#ff4fa0",hunter:"#ff7d2e",ronin:"#b98cff",prepper:"#c9a56a",collector:"#ff6a5c",tourist:"#7fe06a"},Iw={runner:"runner",brute:"brute",courier:"bikebell",guard:"brute",bride:"scream2"},Vo={oldman:"THE OLD MAN",raincoat:"THE GIRL IN THE RAINCOAT",nurse:"THE NURSE",butcher:"THE BUTCHER",bouncer:"THE BOUNCER",cop:"THE OFFICER",punk:"THE PUNK",hunter:"THE HUNTER",ronin:"THE RONIN",prepper:"THE PREPPER",collector:"THE COLLECTOR",tourist:"THE TOURIST"},Ky={oldman:"Spots the fast ones early",raincoat:"Throws you a shotgun",nurse:"Brings back the fallen",butcher:"Brings a knife to every stop",bouncer:"Hits back one time in five",cop:"Shoots a zombie now and then",punk:"BACKUP fills faster",hunter:"More ammo in every gun",ronin:"Cuts back six times in ten",prepper:"Sets a lane on fire now and then",collector:"Picks up the crates you miss",tourist:"Stuns them with the flash"},Lw=i=>i.map(e=>`<span><b style="color:${Jc[e]}">${e==="raincoat"?"RAINCOAT GIRL":Vo[e]}</b> ${Ky[e]}</span>`).join(""),py={inspector:"INSPECTOR: CHANGES LANE",guard:"GUARD: BREAK THE SHIELD",groom:"NEWLYWEDS: HIT BOTH",courier:"COURIER: VERY FAST",gasser:"PETROL: SHOOT IT"},my=new Set,$y=()=>$y.b||=new Nn().setFromObject(Fo.bus),Yr=(i,e,t)=>jt.hit(i,e,t)||Ie.o.visible&&c0($y(),Ie.o.position.x,Ie.o.position.z,Ie.o.rotation.y,i,e,t);Dm((i,e)=>Yr(Ht(i),e+Mr,.4));var Kr={flare:["FLARE GUN","2 shots. Takes everyone around it","#ff6a3a"],hagle:["SHOTGUN","+2 shells","#ffb45a"],rifle:["AUTO RIFLE","14 rounds","#7af0dc"],liv:["REVIVE","One passenger comes back","#ff8a8a"],kaffe:["SLOW MOTION","Coffee","#e2ab70"],spray:["PUSH BACK","Shoves them back, then blows up among them","#bfe6ff"],mini:["MINIGUN","180 rounds. Finds them in every lane","#ffd23a"],kniv:["KNIFE","The next one who gets grabbed stabs back","#e4edf2"],stopp:["FULL BACKUP","The bus is ready","#ff7a5a"]},Pw={},Nw=i=>Pw[i]||=Fs(384,84,(e,t,n)=>{let[s,,r]=Kr[i];e.font='900 50px "Roboto Condensed","Arial Narrow",Arial,sans-serif';let o=Math.min(t-40,e.measureText(s).width),a=(t-o)/2-18;e.fillStyle="rgba(12,9,7,.9)",e.beginPath(),e.roundRect?e.roundRect(a,4,o+36,n-8,12):e.rect(a,4,o+36,n-8),e.fill(),e.lineWidth=5,e.strokeStyle=r,e.stroke(),e.fillStyle=r,e.textAlign="center",e.textBaseline="middle",e.fillText(s,t/2,n/2+3,t-40)});function Dw(i){for(let e of Bi)if(e.grab===i){delete e.grab;let t=e.o.position;e.dead=0,e.vx=(t.x<0?-1:1)*v(2.5,4),e.vz=v(1,3),e.vy=0,e.spin=v(-2,2),e.go("die",{once:!0,fade:.08,rate:1.3}),t.z<9&&fi(t.x,.9,t.z,40,5,[0,.7,.3],1.2)}}var Rc={oldman:[[.72,"clot"],[1.03,"jet"]],raincoat:[[.32,"spit"],[.57,"arc"],[.81,"spit"],[1.05,"pop"]],nurse:[[.33,"arc"],[.81,"jet"]],butcher:[[.66,"pop"]],bouncer:[[.38,"arc","mush1"],[.99,"sheet","mush3"]],cop:[[.36,"spit"],[.78,"jet"]],punk:[[.36,null,"thud"],[.9,"jet"]],hunter:[[.78,"drip"],[1.32,"jet"]],ronin:[[.31,"arc","slice"],[.82,"sheet","slice"]],prepper:[[.35,"spit"],[.65,"arc"],[.96,"jet"]],collector:[[.48,"spit"],[.96,"jet"]],tourist:[[.22,"spit"],[.54,"spit"],[.85,"arc"],[1.16,"jet"]]},Ow={oldman:1.75,raincoat:1.5,nurse:1.35,butcher:1.5,bouncer:1.5,cop:1.4,punk:1.5,hunter:1.7,ronin:1.55,prepper:1.5,collector:1.5,tourist:1.45},Zy=(i,e)=>{delete i.held,i.dead=0;let t=i.o.position;i.vx=(t.x-e.o.position.x)*1.6,i.vz=-v(1.6,2.6),i.vy=0,i.spin=v(-1,1),i.go("die",{once:!0,fade:.08})};function Uw(i,e,t,n){let s=i.o.position,r=i.prey,o=i.side,a=Rc[i.name].at(-1)[0];for(i.t+=e,s.x=ze(s.x,t-o*.12,8,e),s.z=ze(s.z,n,8,e),i.o.rotation.y=ze(i.o.rotation.y,Math.PI-o*(i.t<a+.3?.72:0),14,e);i.cut<Rc[i.name].length&&i.t>=Rc[i.name][i.cut][0];){let[,l,c]=Rc[i.name][i.cut++],h=r?r.o.position:i.tyre||je?.o.position||s,f=i.low?.45:1.25;Q(c||"stab"+(Math.random()*3|0),{vol:1.05,pan:wt(s.x*.3,-1,1)}),Ue=Math.max(Ue,2.2),Lt(20),!i.tyre&&l&&B0[l]({x:h.x-o*.1,y:f,z:h.z+.15},o*.8,v(.7,1.5)*(Fn?.65:1),r?.held===i?r:null),r&&r.held===i&&(i.cut===Rc[i.name].length?(Zy(r,i),i.name==="ronin"&&!i.low&&(r.b.head.scale.setScalar(.001),ni("g_head",h.x,1.7,h.z,-o*2.2,4.6,-1.4),r.spray=1.2,r.jet=3.4),l==="jet"&&(r.spray=1.1,r.jet=3.6),Q("splat1",{vol:.5})):r.go("hit",{once:!0,fade:.03,rate:1.5}))}i.t>=Ow[i.name]&&(i.state="ok",i.o.rotation.y=Math.PI,i.prey=null)}var gy=["splat0","splat1","splat2","mush0","mush1","mush2","mush3","mush0","mush1","mush2","mush3"],xy="",Fw=()=>{let i;do i=gy[Math.random()*gy.length|0];while(i===xy);return xy=i},rl={spawn(i){if(Gf(i.type),i.type==="tyre"){let n=Sn("tyre"),s=p.boss;n.position.set(Ht(i.kol),.6,Oi(i.d)),De.add(n),un.set(i.id,{o:n,z:i,x0:je?je.o.position.x:0,t:0}),Q("bounce",{pan:ks(i.kol)});return}let e=sl(lw[i.type]||i.type);e.z=i,e.off=v(-.1,.1),fw(e,i),e.x=Ht(i.kol)+e.off,e.d0=i.d,e.o.position.set(e.x+(i.side||0)*4.4,0,Oi(i.d)),e.wz=e.o.position.z,e.go(e.clip,{from:v(.8)}),_t.set(i.id,e);let t=Iw[i.type]||"moan"+(Math.random()*4|0);(i.type==="courier"||i.type==="runner"||Math.random()<.5)&&Q(t,{vol:i.type==="walker"?.2:i.type==="courier"?.7:.36,pan:ks(i.kol),delay:v(.3)}),py[i.type]&&!my.has(i.type)&&p.intro===0&&(my.add(i.type),It(py[i.type],"#ff8a6a",2600))},push(i){let e=_t.get(i.id);e&&(e.push=.3,e.go("hit",{once:!0,fade:.04}),e.stun=.42)},hurt(i){let e=_t.get(i.id);if(e){e.go("hit",{once:!0,fade:.04,rate:1.6}),e.stun=.22;let t=e.o.position;Cc(t.x,1.3,t.z+.2,0,"rifle","crawler"),Q("hit1",{vol:.4})}},clang(i){let e=_t.get(i.id);Q("clang",{vol:.5,rate:v(1.1,1.4)}),e&&Dt(e.o.position.x,1.2,e.o.position.z+.6,.5,.18,.9,"#ffe6a0",0,0,!0)},unshield(i){let e=_t.get(i.id);if(!e)return;e.ex.shield&&(e.ex.shield.visible=!1);let t=e.o.position;ni("shield",t.x,1.2,t.z+.5,v(-3,3),v(3,5),v(-3,1),!0),Q("clang",{vol:.9}),Ue=Math.max(Ue,2.6),It("SHIELD BROKEN")},swap(i){_t.get(i.id)&&Q("whistle",{vol:.45,pan:ks(i.kol)})},mad(i){Q("scream",{vol:.6,pan:ks(i.kol)}),It("NOW YOU MADE IT PERSONAL","#ff8a6a")},swing(i,e){oe.melee=!0,oe.gun="bat",oe.go("swing",{once:!0,fade:.03,from:.055}),oe.busy=.37;let t=_t.get(i.id)?.o.position||un.get(i.id)?.o.position||je?.o.position||oe.o.position,n=i.type!=="tyre"&&!i.shield;if(Q("swing",{vol:.4}),n){let s={pan:ks(i.kol),rate:i.type==="brute"||!i.type?.78:void 0};Q(Fw(),{...s,rate:(s.rate||1)*v(.9,1.12),vol:e?1.25:1.05}),Q("hit"+(Math.random()*3|0),{...s,vol:.5})}else Q("bounce",{vol:.8,pan:ks(i.kol)});(i.type==="brute"||!i.type)&&Q("thud",{vol:.7}),Ue=Math.max(Ue,e?3.6:1.8),n&&fi(t.x,i.type==="crawler"?.45:1.5,t.z+.2,v(5,e?34:20),5,[-.7,.45,-.1],1.1),e?(Q("perfect",{vol:.55,rate:1}),It("PERFECT","#8ff0dc",900),Lt(25)):Lt(14)},flare(i){oe.melee=!1,oe.gun="flare",oe.go("fire",{once:!0,fade:.03,rate:.9}),oe.busy=.42;let e=Ht(p.kol);St=e,tn.t=0,tn.z=i,tn.from.set(e+.28,1.55,-1.1),tn.o.visible=!0,Tt.position.set(e+.2,1.6,-1.3),Tt.intensity=120,Yn.position.set(e+.3,1.55,-1.1),Yn.material.opacity=1,Yn.scale.setScalar(2.4),Dt(e+.3,1.55,-1.3,1.2,1,.5),Q("flare",{vol:1}),Ue=Math.max(Ue,3),Lt(30)},can(i,e){ed();let t=Sn("p_spray");t.scale.setScalar(1.15),De.add(t),yr={o:t,at:e,x:Ht(p.kol)+.42,to:[0,-9],late:0}},canboom({kol:i,d:e}){let t=yr?.to[0]??Ht(i),n=yr?.to[1]??Oi(e);ed(),Ff(t,n,.85);for(let s=0;s<7;s++){let r=s*.9;Dt(t+Math.cos(r)*.7,v(.4,1.6),n+Math.sin(r)*.7,v(1.7,3),v(.9,1.4),1,"#ffffff",Math.cos(r)*2.2,Math.sin(r)*2.2)}ni("g_arm",t,1,n,v(-3,3),v(4,6),v(-2,2)),Q("boom",{vol:1.05,rate:1.18}),Q("clang",{vol:.6,rate:.7,delay:.03}),Lt([35,20,45]),It("KABLAM","#ff6a5a",900),Ue=Math.max(Ue,5.5),bi=Math.max(bi,3),En(t,n,1.8)},flareboom({kol:i,d:e}){let t=Ht(i),n=Oi(e);tn.o.visible=!1,Ff(t,n,1.45),Tt.color.set("#ff7a4a"),Q("bigboom",{vol:1.25}),Lt([50,30,90]),It("KABOOM","#ff7a3a",1100),Qi=Math.max(Qi,1.5),bi=Math.max(bi,6),$r=Math.max($r,130),Ue=Math.max(Ue,12),En(t,n,2.4);for(let s=0;s<14;s++){let r=v(6.3),o=v(2,7);oi.push({x:t,y:v(.3,1.2),z:n,vx:Math.cos(r)*o,vy:v(2,8),vz:Math.sin(r)*o,l:v(.6,1.5)})}for(let s=0;s<7;s++){let r=s*.9,o=v(.6,1.5);Dt(t+Math.cos(r)*o,v(.2,.9),n+Math.sin(r)*o,v(1.4,2.4),v(.5,1),.9,s%2?"#ff5a22":"#ffc45a",0,0,!0)}el.push({x:t,z:n,l:2.6})},calm(){document.body.classList.remove("rage"),It("BACK TO WORK","#e0b080",900)},shotgun(i){oe.melee=!1,oe.gun="shotgun",oe.go("fire",{once:!0,fade:.03}),oe.busy=.3,_y(i,1),Q("shotgun"),Q("pump",{vol:.55,delay:.26}),setTimeout(u0,330),Ue=4.6,Lt([20,20,35])},rifle(i){oe.melee=!1,oe.gun="rifle",oe.go("fire",{once:!0,fade:.02,rate:2.2}),oe.busy=.14,_y(i,.55),Q("rifle",{vol:.62}),u0(),Ue=Math.max(Ue,1.3),Lt(8)},kill(i,e,t){if(i.type!=="tyre"&&Gf(i.type,1),i.type==="tyre"){let c=un.get(i.id);if(c&&je&&(e==="bat"||e==="perfect")){un.delete(i.id),un.set("b"+i.id,c),c.back=0,c.from=c.o.position.clone();return}c&&(un.delete(i.id),De.remove(c.o),ni("tyre",c.o.position.x,.8,c.o.position.z,v(-5,5),v(4,7),v(-9,-4),!0));return}let n=_t.get(i.id);if(!n)return;_t.delete(i.id);let s=n.o.position,r=i.type==="crawler",o=r?.4:i.type==="brute"?1.5:1.25,a=e==="bat"||e==="perfect"?-1:0;if(e==="knife")return;if((t||Math.random()<.6)&&En(s.x,s.z-.3,t?2.2:v(.7,1.8)),(e==="shotgun"||e==="rifle")&&Q("splat"+(Math.random()*3|0),{vol:.4,delay:.07,pan:ks(i.kol)}),t&&(Zf++,Cf()&&r0(),gw(s.x,o,s.z),Zf%2&&M0(1),Q("gore"+(Math.random()*2|0),{vol:e==="bat"||e==="perfect"?.95:.6,delay:e==="bat"||e==="perfect"?0:.08,pan:ks(i.kol)}),Ue=Math.max(Ue,3.4)),n.ex.bike?.visible&&(n.ex.bike.visible=!1,ni("bike",s.x,.7,s.z,v(-3,3),v(3,6),v(-5,-1),!0)),n.ex.shield?.visible&&(n.ex.shield.visible=!1,ni("shield",s.x,1.2,s.z,v(-3,3),4,-3,!0)),e==="shotgun"||e==="blast"||i.type==="gasser"||t&&e!=="bus"||e==="bus"&&Math.random()<.45){let c=e==="bus"?2.1:e==="blast"||i.type==="gasser"?1.7:e==="shotgun"?1.35:1;["g_head","g_arm","g_arm","g_leg","g_leg","g_chest"].forEach((h,f)=>{r&&h==="g_leg"||ni(h,s.x+v(-.2,.2),o+[.45,.15,.1,-.6,-.6,0][f]*(r?.2:1),s.z,(v(-2.6,2.6)+a*2)*c,v(2,5.2)*c,v(-5.5,-1)*c)}),t&&fi(s.x,o,s.z,60,6,[a*.6,.6,-.7],1.35),Cc(s.x,o,s.z,a,e,i.type),Ai(n);return}n.go("die",{once:!0,fade:.05,rate:e==="rifle"?1.2:1.05}),n.dead=0;let l=e==="bus"?4:1;if(n.vx=(a||(e==="bus"?v(-1,1):0))*v(1.2,2.2)*(i.type==="brute"?.4:1)*l,n.vz=-v(1.4,2.4)*l,n.vy=e==="bus"?v(3,6):0,n.spin=(a||v(-1,1))*v(.6,1.5)*l,Bi.push(n),e==="perfect"||e==="bat"&&Math.random()<.3)n.b.head.scale.setScalar(.001),ni("g_head",s.x,r?.5:o+.4,s.z,a*v(3,5),v(3,5),v(-3.5,-1)),n.spray=v(.5,1);else if(Math.random()<.28){let c=Math.random()<.5?"L":"R";mw(n,"uarm"+c),ni("g_arm",s.x,o+.2,s.z,a*v(1,4)+v(-1,1),v(2,5),v(-4,-1))}Cc(s.x,o+.2,s.z,a,e,i.type,n),En(s.x+n.vx*.34,s.z+n.vz*.3,v(.8,1.7),.34,Math.random()<.5?ky:dd,Oc(n.vx,n.vz))},boom(i){Ff(Ht(i.kol),Oi(i.d),1.1),Q("boom",{vol:1.15,rate:v(.92,1.06)}),$r=Math.max($r,90),el.push({x:Ht(i.kol),z:Oi(i.d),l:1.8}),Lt([40,30,60]),It("BOOM","#ff8a4a",900)},gorefeast(){Zf=0,Qt.value-Qf>.9&&!Cf()&&(Lf(),bi=Math.max(bi,5)),Q("thunder",{vol:.35,rate:1.5}),Q("gore0",{vol:1.1,rate:.8}),M0(4),Lt([30,20,60])},combo(i){if(It(i+" IN A ROW","#8ff0dc"),i>=100)return Gy(i);let e={10:"ON A ROLL",20:"NO BRAKES",30:"FULL SPEED",50:"UNSTOPPABLE",75:"OUT OF CONTROL"}[i];e&&Uf(i>=50?2:i>=20?1:0,e,i+" in a row")},multi(i){Uf(i===4?0:1,{4:"MULTIKILL",5:"MASSACRE",6:"CLEAN SWEEP"}[i],{4:"Four at once",5:"Five at once",6:"Backup got them all"}[i])},perfects(i){Uf(i>=8?2:i>=5?1:0,"PERFECT x"+i,"Dead on time")},lost(i,e){by("f:"+e),Hc("x:"+e);let t=Ze[e],n=_t.get(i.id);_t.delete(i.id);let s=un.get(i.id);if(s&&(un.delete(i.id),s.z={d:9},s.gone=1,un.set("x"+i.id,s)),t.state="taken",t.t=0,t.go("taken",{once:!0,fade:.1}),n){if(n.grab=t,n.dead=0,Bi.push(n),n.ex.bike&&(n.ex.bike.visible=!1),n.ex.shield?.visible){n.ex.shield.visible=!1;let r=n.o.position;ni("shield",r.x,1.1,r.z,(r.x<0?-1:1)*2.6,3.4,-1.5,!0)}n.go(n.c.grab?"grab":"walk",{fade:.1})}Q(e==="oldman"?"scream2":"scream",{vol:.95}),Q("hit2",{vol:.7,delay:.25}),Ue=6,Mi("hurt"),Lt([80,40,120,40,80]),Mi("scream",gc()?`<b>${Vo[e]}</b><i>got eaten. Hold the line!</i>`:`<b>NOBODY LEFT</b><i>${p.lv==="night"?"The bus is empty.":"The line is lost. Back to stop 1."}</i>`),p.over&&sE()},slip(i){let e=_t.get(i.id);e&&(_t.delete(i.id),e.grab=null,e.dead=0,Bi.push(e))},stab(i,e,t){let n=Ze[e],s=_t.get(i.id),r=un.get(i.id),o=n.slot>.5?-1:1;if(_t.delete(i.id),Object.assign(n,{state:"stab",t:0,cut:0,side:o,prey:s||null,low:i.type==="crawler"||!!r,tyre:null}),e!=="bouncer"&&n.wear("knife",e==="ronin"?Qa("katana",1.12,.06):Qa(e==="butcher"?"cleaver":"knife")),n.go(n.low?"stablow":"stab",{once:!0,fade:.08}),r&&(un.delete(i.id),n.tyre={x:r.o.position.x,z:r.o.position.z},De.remove(r.o),ni("tyre",r.o.position.x,.5,r.o.position.z,v(-1,1),1.5,-1,!0),Q("hiss",{vol:.7,delay:.3})),s){if(s.held=n,s.dead=0,Bi.push(s),s.ex.bike&&(s.ex.bike.visible=!1),s.ex.shield?.visible){s.ex.shield.visible=!1;let a=s.o.position;ni("shield",a.x,1.2,a.z,o*3,4,-2,!0)}s.go(s.c.idle?"idle":"walk",{fade:.1,rate:1})}e==="bouncer"?Q("swing",{vol:.8,delay:.2}):e==="ronin"?Q("katana",{vol:.95,rate:1}):Q("shing",{vol:.85}),It(e==="ronin"?"CUT DOWN":t?"NOT TONIGHT":e==="bouncer"?"HIT BACK":"STABBED BACK","#dfe8ee",1600),Mi("scream",`<b style="color:#9ff0c0">${Vo[e]}</b><i>${e==="bouncer"?"clubbed it":e==="butcher"?"chopped it":e==="ronin"?"cut it down":"stabbed it"} and survived</i>`),Ue=Math.max(Ue,2.5),Lt([15,30,30])},cop(i){let e=Ze.cop;!e||e.state!=="ok"||(e.shootT=1.1,e.mark=i.id!==void 0?_t.get(i.id)||null:je,e.go("shoot",{once:!0,fade:.1}))},copshot(i){let e=Ze.cop,t=_t.get(i.id);if(!e?.ex.pistol||!t)return;let n=e.ex.pistol.getWorldPosition(new D),s=t.o.position,r=i.type==="crawler"?.4:1.35;Q("pistol",{vol:.9,rate:.95+Math.random()*.1,pan:wt(n.x*.3,-1,1)}),Zr.position.set((n.x+s.x)/2,(n.y+r)/2,(n.z+s.z)/2),Zr.lookAt(s.x,r,s.z),Zr.scale.set(1,1,Math.hypot(s.x-n.x,r-n.y,s.z-n.z)),Zr.material.opacity=.95,Yn.position.copy(n),Yn.position.z-=.3,Yn.material.opacity=1,Yn.scale.setScalar(.9),Dt(n.x,n.y,n.z-.35,.4,.5,.4),Ue=Math.max(Ue,.8)},molotov(i){let e=Ze.prepper;!e||e.state!=="ok"||(e.shootT=1.2,e.mark=i.t?_t.get(i.t.id)||null:je,e.ex.bottle.visible=!0,e.go("throw",{once:!0,fade:.1}),hn={m:i,t:0,out:!1},Q("lighter",{vol:.8,delay:.12}))},molhit(i){hn&&(hn.o.visible=!1),hn=null;let e=Ht(i.kol);Za.q=i,Za.t=0,Za.x=e,Za.o.visible=!0,Tt.position.set(e,1.4,i.z),Tt.intensity=120,el.push({x:e-1.1,z:i.z,l:.9},{x:e+1.1,z:i.z,l:.9}),Q("molotov",{vol:1.05,pan:ks(i.kol)}),Ue=Math.max(Ue,3.5),Lt([30,20,30]),It("MOLOTOV","#ffb04a",1100);for(let t=0;t<14;t++){let n=v(6.3),s=v(1,4);oi.push({x:e,y:.4,z:i.z,vx:Math.cos(n)*s,vy:v(2,6),vz:Math.sin(n)*s,l:v(.4,1.1)})}ui.push({x:e,z:i.z,s:2.3,r:v(6.3),g:0,kind:1,c:1,soot:!0})},fireout(){Za.q=null},back(i){let e=Ze[i];Dw(e),e.reset(),U0(e),e.o.rotation.y=Math.PI,e.state="ok",e.o.position.set(e.slot*2.2,0,7.5),e.go("walk",{rate:2})},drop(i){by("p:"+i.type);let e=new kt,t=Sn(i.type==="flare"?"p_hagle":"p_"+i.type),n={flare:"#ff5a2a",liv:"#ff5a5a",hagle:"#ffb45a",rifle:"#7af0dc",kaffe:"#d9a066",spray:"#bfe6ff",kniv:"#e4edf2",stopp:"#ff6a4a",mini:"#ffd23a"}[i.type];e.add(t);let s=new pt(gr,Ka(vi,n,.75));s.scale.set(1.7,1,1.7),s.position.y=.02,s.renderOrder=3;let r=new an(Bs(vi,n,.42));if(r.scale.set(.7,3.4,1),r.position.y=1.3,e.add(s,r),["hagle","rifle","flare","mini"].includes(i.type)){let a=i.type==="flare",l=i.type==="mini"?Oy():Sn(a?"flaregun":i.type==="hagle"?"shotgun":"rifle");l.scale.setScalar(a?1.75:1.02),l.rotation.set(a?1.2:.35,0,Math.PI/2),l.position.set(a?.3:.4,a?.5:.47,.1),t.add(l)}let o=new an(new Ii({map:Nw(i.type),transparent:!0,depthTest:!1,depthWrite:!1,fog:!1}));o.renderOrder=8,o.position.y=1.25,e.add(o),e.scale.setScalar(1.12),t.rotation.y=v(-.5,.5),e.position.set(Ht(i.kol),ri(Ht(i.kol)),Oi(i.d)),De.add(e),si.set(i.id,{o:e,d:i,tag:o})},pickup(i){Hc("p:"+i.type);let e=si.get(i.id);e&&(De.remove(e.o),si.delete(i.id));let t=i.type,n=[Kr[t][0],Kr[t][2]],s={hagle:`+${xi().hagle} shells`,rifle:`${xi().rifle} rounds`,flare:`${xi().flare} shots. Takes everyone around it`}[t];if(It(...n),Lt([10,15,10]),Mi("got",`${["hagle","rifle","flare","kniv","mini"].includes(t)?`<img src="assets/w_${{hagle:"shotgun",kniv:"knife"}[t]||t}.webp" alt="">`:""}<b style="color:${Kr[t][2]}">${Kr[t][0]}</b><i>${s||Kr[t][1]}</i>`),t==="liv")Q("heal",{rate:1});else if(t==="kaffe")Q("slurp");else if(t==="spray"){Q("spray");for(let r=0;r<9;r++)Dt(St+v(-2.4,2.4),v(.4,1.4),v(-3,-.4),v(1.4,2.4),v(.7,1.2),.8,"#eef6fc",v(-1,1),v(-7,-3))}else t==="kniv"?Q("shing",{vol:.7}):Q("pickup",{rate:1}),(t==="hagle"||t==="rifle")&&Q("pump",{vol:.7,delay:.1}),t==="mini"&&(Q("legend",{vol:.8}),Uf(1,"MINIGUN","Hold on"),Lt([30,30,30,30,90])),t==="stopp"&&Q("pling",{delay:.1})},spinup(){Q("minispin",{vol:.9})},spindown(){Q("minidown",{vol:.85}),Do=0},mini(i,e){let t=_t.get(i.id),n=t?t.o.position:un.get(i.id)?.o.position||je?.o.position;if(!n)return;oe.melee=!1,oe.gun="mini",oe.busy=.12,oe.go("gunwalk",{fade:.08,rate:.5}),St=Ht(p.kol),Do=.16,Jy=Math.atan2(n.x-St,-(n.z-Mr)),Qt.value-yy>.42&&(yy=Qt.value,Q("mini",{vol:.95,rate:1}));let s=Gs.b.localToWorld(dn.set(0,.64,0)),r=s.x,o=s.y,a=s.z,l=i.type==="crawler"?.35:i.type==="brute"?1.4:1.15,c=e%5<2,h=n.x+(c?v(-.9,.9):v(-.12,.12)),f=c?.02:l+v(-.35,.35),u=n.z+(c?v(-1.2,1.6):.1);Bw(r,o,a,h,f,u),Yn.position.set(r,o,a-.12),Yn.material.opacity=1,Yn.scale.setScalar(v(1.3,2.4)),Tt.color.set("#ffc46a"),Tt.position.set(r,o+.1,a-.5),Tt.intensity=v(50,95),kw(h,f+.06,u,c?v(.55,1):v(.35,.6));let d=c?10:5;for(let m=0;m<d;m++){let y=v(1.5,5.5),g=v(6.3);oi.push({x:h,y:f+.03,z:u,vx:Math.cos(g)*y*.8,vy:v(1.4,c?6:3),vz:Math.sin(g)*y*.8+1.2,l:v(.2,.55),k:1.7})}c?(zw(h,u),Dt(h,.2,u,v(.5,.9),v(.25,.45),.62,"#8f867c",v(-.4,.4),v(0,.8)),e%6===1&&_r.push({x:h,y:.08,z:u,vx:v(-2,2),vy:v(2,5),vz:v(-.5,2.5),s:v(.018,.045),r:v(6),w:v(-12,12),l:1.2}),e%4===1&&Q("ricochet",{vol:.32,rate:v(.8,1.35),pan:ks(i.kol??2)})):(fi(h,f,u,Fn?4:7,v(1.6,3.2),[v(-.4,.4),.5,-.7],.8),t&&e%2===0&&(t.go("hit",{once:!0,fade:.03,rate:2.2}),t.stun=.12)),e%2===0&&u0(),Ue=Math.max(Ue,1.9),e%5===0&&Lt(12)},fetch(i){let e=Ze.collector,t=si.get(i.id);!e||e.state!=="ok"||(e.shootT=.98,e.mark=null,e.fetch=i,e.go("pick",{once:!0,fade:.1}))},fetched(i){let e=Ze.collector,t=si.get(i.id);e&&(e.fetch=null),It("GOT IT FOR YOU","#ff9a8c",1200),Q("swing",{vol:.5}),t&&(si.delete(i.id),t.tag.visible=!1,il.push({o:t.o,t:0,from:[t.o.position.x,.8,t.o.position.z]}))},snap(){let i=Ze.tourist;!i||i.state!=="ok"||(i.shootT=1.05,i.mark=null,i.go("snap",{once:!0,fade:.1}),Q("camwind",{vol:.6}))},flashed(i){let e=Ze.tourist;if(Q("camera",{vol:1}),e?.ex.camera){let t=e.ex.camera.getWorldPosition(new D);wn.position.copy(t),wn.life=1,wn.k=.9,Tt.color.set("#e8f0ff"),Tt.position.set(t.x,t.y+.4,t.z-1.4),Tt.intensity=130}Qi=Math.max(Qi,1.5),Lt([20,10,20]),It("SAY CHEESE","#eaf4ff",1200);for(let t of i){let n=_t.get(t.id);n&&(n.stun=1.9,n.go("hit",{once:!0,fade:.06,rate:.32}))}},dropgone(i){let e=si.get(i.id);e&&(e.gone=1)},toss(i){let e=si.get(i.id);e&&(e.fly=0,e.from=Ze.raincoat.o.position.clone()),It("SHOTGUN INCOMING","#ffb45a",2e3),Q("swing",{vol:.5}),Q("thud",{vol:.35,delay:.6,rate:1.5})},move(){Q("step"+(Math.random()*2|0),{vol:.6})},lightning(){ii.rain&&(Bc=1,Q("thunder",{vol:.8,delay:.35,rate:1}))},slowend(){It("BACK TO WORK","#e0b080",900)},charged(){It("BACKUP READY","#ff8a6a",2200),zo("ram",0)||Mi("scream","<b>BACKUP READY</b><i>Press BACKUP. The bus runs over everyone in the street.</i>"),Q("pling",{rate:1.25})},bus(){vr("ram",1),Q("backup",{vol:1.15,rate:1}),Vt.blind("EXPRESS"),Lt([30,60,200])},bump(){Q("thud",{vol:.3,rate:1.3}),Ue=Math.max(Ue,1.2),Lt(12)},hold(){It("HOLD THE DOORS","#8ff0dc",3e3),Q("pling"),Q("hiss",{delay:.3})},board(i,e){let t=Ze[i];t.state="board",t.t=0,It("ONE ABOARD +"+e,"#8ff0dc",1200)},cleared(){nE()},boss(i,e){if(e==="enter")Gf("boss"),je=sl("boss"),je.o.scale.setScalar(1.12),je.x=0,je.o.position.set(0,0,-30),je.go("walk"),It("THE DISPATCHER","#ff6a5a",3600),Mi("scream","<b>THE DISPATCHER</b><i>You are not on the roster.</i>"),Q("roar",{vol:.7}),ne("bossbar").hidden=!1;else if(je){let t={roar:["roar",1.7],throw:["throw",1],aim:["idle",0],windup:["roar",1],charge:["walk",0],stun:["hit",.7],retreat:["walk",0]}[e];t&&(t[1]?je.go(t[0],{once:!0,rate:e==="throw"&&i.hp<i.max/2?1.25:e==="windup"?1.6:1}):je.go(t[0],{rate:e==="charge"?2.6:1})),(e==="roar"||e==="windup")&&Q(e==="roar"?"roar":"roar2")}},aim(i,e){Yy=i,Wc=e?1.5:1.1,e?It("HIT HIM!","#ff6a5a",1300):p.told||(p.told=!0,It("HIT THE TYRES","#ffb52e",3e3),Mi("scream","<b>HIT THE TYRES</b><i>Stand in front of them. They fly back at him.</i>"))},bosshit(i,e){if(!je)return;let t=je.o.position;e==="rifle"?fi(t.x,1.9,t.z+.6,v(6,16),5,[0,.4,-.6],1.3):Cc(t.x,1.9,t.z+.6,v(-.8,.8),e,"brute"),e!=="rifle"?(je.go("hit",{once:!0,fade:.04,rate:.8}),Q("roar2",{vol:.8}),Ue=Math.max(Ue,4)):Q("hit1",{vol:.35})},bossdead(){Gf("boss",1),je&&(je.go("die",{once:!0,rate:.7}),je.dead=1,Ff(je.o.position.x,je.o.position.z,1.3)),Q("roar",{rate:.7}),Q("boom",{delay:.5}),ne("bossbar").hidden=!0,zs=.001,It("SUNRISE","#ffe08a",4e3),Un("dawn"),Wc=0},leg(i,e){e&&Hc("f:"+e),ne("fade").classList.add("on"),Q("hiss"),No={n:i,f:e,t:.42}},go(){}},Bc=0,No=null;function _y(i,e){Tt.color.set("#ffcf86");let t=(_t.get(i.id)||un.get(i.id)||je)?.o.position||oe.o.position,n=Ht(p.kol);St=n,Tt.position.set(n+.1,1.6,-1.2),Tt.intensity=95*e,Yn.position.set(n+.3,1.5,-1),Yn.material.opacity=1,Yn.scale.setScalar(e>.8?2.1:1.2),e>.8&&Dt(n,1.5,-1.4,.9,.9,.4);let s=Math.max(.5,-1.1-t.z);$s.position.set(n,1.38,-1.1-s/2),$s.scale.set(1,1,s),$s.material.opacity=e>.8?.5:.95}var Do=0,yy=-9,Jy=0,kc=0,f0=0,il=[],A0=Array.from({length:5},()=>{let i=$s.clone();return i.material=$s.material.clone(),i.material.color.set("#ffd98a"),De.add(i),i}),vy=0;function Bw(i,e,t,n,s,r){let o=A0[vy=(vy+1)%A0.length];o.position.set((i+n)/2,(e+s)/2,(t+r)/2),o.lookAt(n,s,r),o.scale.set(1.5,1.5,Math.hypot(n-i,s-e,r-t)),o.material.opacity=1}var w0=Array.from({length:9},()=>{let i=new an(new Ii({map:vi,color:"#ffdf9a",transparent:!0,opacity:0,depthWrite:!1,blending:Ki,fog:!1}));return i.life=0,De.add(i),i}),My=0;function kw(i,e,t,n){let s=w0[My=(My+1)%w0.length];s.position.set(i,e,t),s.scale.set(n,n*v(.8,1.5),1),s.life=1}var jy=70,Vs=[],ko=new pi(new kl(1,7).rotateX(-Math.PI/2),new Vn({color:"#0d0c0c",roughness:1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),jy);ko.frustumCulled=!1;ko.count=0;ko.receiveShadow=!0;De.add(ko);var zw=(i,e)=>{Vs.push({x:i,z:e,s:v(.05,.1),r:v(6)}),Vs.length>jy&&Vs.shift()};function Gw(i,e){for(let n of w0)n.life=Math.max(0,n.life-i/.1),n.material.opacity=n.life,n.visible=n.life>0;for(let n of A0)n.material.opacity=ze(n.material.opacity,0,30,i);let t=oe.gun==="mini";Do=Math.max(0,Do-i),f0=ze(f0,t&&p?.mini>0?Do>0?34:14:0,5,i),Gs.b.rotation.y+=f0*i,kc=ze(kc,t&&Do>0?Jy:0,Do>0?22:6,i);for(let n=Vs.length-1;n>=0;n--)Vs[n].z+=e,Vs[n].z>9&&Vs.splice(n,1);Vs.forEach((n,s)=>{Fi.compose(dn.set(n.x,ri(n.x)+.02,n.z),qs.setFromAxisAngle(Go,n.r),Si.set(n.s,1,n.s*1.25)),ko.setMatrixAt(s,Fi)}),ko.count=Vs.length,ko.instanceMatrix.needsUpdate=!0;for(let n=il.length-1;n>=0;n--){let s=il[n];s.t+=i/.42;let r=Math.min(1,s.t);s.o.position.set(Ke(s.from[0],St,r),Ke(s.from[1],1.1,r)+Math.sin(Math.PI*r)*1.3,Ke(s.from[2],Mr,r)),s.o.rotation.y+=9*i,s.o.scale.setScalar(1-.55*r),r>=1&&(De.remove(s.o),il.splice(n,1))}}Nm((i,...e)=>rl[i]&&rl[i](...e));var Oo=.8,Di=0,Bf=0,Hw=(i,e)=>{let t=n=>Yr(n,e+.3,.36)||Yr(n,e-.5,.36)||Yr(n,e-1.3,.36)||Yr(n,e-2.4,.36)||Yr(n,e-3.5,.36);if(!t(i))return i;for(let n=1;n<14;n++)for(let s of i>0?[-1,1]:[1,-1]){let r=i+s*n*.3;if(Math.abs(r)<2.8&&!t(r))return r}return i};function Vw(i,e,t){let n=xr?xr.x:e&&!["menu","intro"].includes(he)?Ht(e.kol):0,s=St;he!=="intro"&&(St=xr?St+wt(n-St,-3.4*i,3.4*i):ze(St,n,26,i),Of=ze(Of,(St-s)/Math.max(i,.001),14,i),oe.o.position.x=St,oe.o.position.y=ze(oe.o.position.y,ri(St)-.008,22,i),oe.o.rotation.set(0,Math.PI-wt(Of*(xr?.4:.05),-1.3,1.3),wt(Of*.022,-.22,.22)*-1),xr&&Math.abs(St-n)<.05&&(oe.o.visible=!1));let r=e&&he==="play"?e.shot?"flare":_c()||"bat":oe.gun||"bat",o=Oo<.12&&he!=="menu"&&!xr;r!=="bat"&&!(oe.melee&&oe.busy>0)&&(oe.gun=r),oe.busy>0?oe.busy-=i:he!=="intro"&&(oe.gun=r,he!=="over"&&oe.go(r==="bat"?o?"idle":"walk":"gunwalk",{fade:.16,rate:xr?2:he==="menu"?.8:r!=="bat"&&o?.25:1.1})),O0.visible=oe.gun==="bat",Lc.visible=oe.gun==="shotgun",Pc.visible=oe.gun==="rifle",Nc.visible=oe.gun==="flare",Gs.visible=oe.gun==="mini",oe.mx.update(i);{let f=oe.gun!=="bat",u=oe.busy>0;Bf=ze(Bf,f?u?-.42:-.68:0,u?26:9,i),Math.abs(Bf)>.01&&oe.b.chest.rotateY(Bf),Math.abs(kc)>.01&&(oe.b.hips.rotateY(-kc*.35),oe.b.chest.rotateY(-kc*.65))}let a=e&&t&&e.z.some(f=>f.d>.82&&f.kol!==e.kol);if(he!=="intro")for(let f of lt){let u=Ze[f];if(u.state==="gone")continue;let d=u.o.position;if(u.state==="ok"){let m=he==="menu",y=m?u.slot*1.35:u.fetch?Ht(u.fetch.kol)-.2:Hw(u.slot+St*.22,d.z),g=m?1.35+(u.z0-2.6)*1.2:u.fetch?wt(Oi(u.fetch.d)+.75,1.5,u.z0):u.z0;if(u.fetch&&(d.x=ze(d.x,y,8,i),d.z=ze(d.z,g,7,i)),d.x=ze(d.x,y,Yr(d.x,d.z-.8,.36)?9:2.4,i),d.z=ze(d.z,g,2.2,i),u.shootT>0){u.shootT-=i;let x=u.mark?.o.position;if(x){let M=Math.atan2(x.x-d.x,x.z-d.z);M<0&&(M+=2*Math.PI),u.o.rotation.y=ze(u.o.rotation.y,u.shootT>.3?M:Math.PI,12,i)}u.shootT<=0&&(u.o.rotation.y=Math.PI)}else u.go(a&&u.name!=="cop"&&u.name!=="ronin"?"scared":o?"idle":"walk",{fade:.25,rate:d.z>g+.5?2:1})}else if(u.state==="stab")Uw(u,i,u.slot+St*.22,u.z0);else if(u.state==="board"){u.t+=i;let m=Ie.o.position.x+1.35,y=Ie.o.position.z+.3,g=m-d.x,x=y-d.z,M=Math.hypot(g,x);u.o.rotation.y=Math.atan2(g,x),u.go("walk",{rate:2.1}),M<.15||u.t>4?(u.state="gone",u.o.visible=!1,Q("pling",{vol:.6})):(d.x+=g/M*Math.min(M,2.6*i),d.z+=x/M*Math.min(M,2.6*i))}else u.t+=i;u.ex.knife&&(u.ex.knife.visible=u.state==="stab"),u.ex.hilt&&(u.ex.hilt.visible=u.state!=="stab"),u.ex.bottle&&u.state!=="ok"&&(u.ex.bottle.visible=!1),u.ex.pistol&&(u.ex.pistol.visible=u.state!=="stab"),d.y=ri(d.x)-.008,d.z>11&&(u.o.visible=!1),u.mx.update(i)}let l=e&&e.slow>0?.5:1;for(let f of _t.values()){let u=f.z,d=Oi(u.d),m=f.o.position;f.push>0?(f.push-=i,m.z=ze(m.z,d,14,i)):m.z=d,f.x=ze(f.x,Ht(u.kol)+f.off,7,i);let y=u.side?1-fn((u.d-f.d0)/.2):0;if(m.x=f.x+(u.side||0)*4.4*y,m.y=ri(m.x)-.008,y>0&&jt.name==="bridge"){let g=(Math.abs(m.x)-5.3)/.85;m.y+=g>0?1.42-g*1.5:1.42*Math.exp(-g*g*2.2),f.o.rotation.x=.55*Math.exp(-g*g*2)}else f.o.rotation.x&&(f.o.rotation.x=0);if(f.stun>0)f.stun-=i;else if(t){let g=Math.max(.15,(d-f.wz)/Math.max(i,.001)-Oo);f.v=ze(f.v??g,g,6,i),f.go(f.clip,{rate:f.clip==="ride"?1.2*l:wt(f.v/_0[f.name]*.92,.5*l,2.1)})}f.wz=d,f.o.rotation.y=y>.02?-u.side*1.2*y:wt((St-m.x)*.1,-.35,.35)*wt(u.d,0,1),f.ex.shield?.visible&&(f.ex.shield.position.y=1.16+.02*Math.sin(Qt.value*7)),(t||he==="leave")&&f.mx.update(i)}for(let[f,u]of un){if(u.back!==void 0){u.back+=i/.42;let m=Math.min(1,u.back),y=je?.o.position;if(!y||m>=1){ni("tyre",u.o.position.x,1.2,u.o.position.z,v(-4,4),v(3,6),v(-2,3),!0),Q("bounce",{vol:.8}),De.remove(u.o),un.delete(f);continue}u.o.position.set(Ke(u.from.x,y.x,m),.8+Math.sin(Math.PI*m)*1.6+m*.6,Ke(u.from.z,y.z,m)),u.o.rotation.x-=22*i;continue}u.t+=i;let d=u.o.position;u.gone?d.z+=9*i:d.z=Oi(u.z.d),d.x=Ke(u.x0,Ht(u.z.kol??2),fn(u.t/.35)),u.gone&&(d.x=u.lx??(u.lx=d.x)),d.y=.6+Math.abs(Math.sin(u.t*5.2))*.7*Math.exp(-u.t*1.3),u.o.rotation.x+=9*i*l,d.z>12&&(De.remove(u.o),un.delete(f))}for(let f=Bi.length-1;f>=0;f--){let u=Bi[f];u.dead+=i;let d=u.o.position;if(u.held&&u.held.state!=="stab"&&Zy(u,u.held),u.held){let m=u.held;d.x=ze(d.x,m.slot+St*.22+m.side*.5,11,i),d.z=ze(d.z,m.z0-.72,11,i),u.o.rotation.y=ze(u.o.rotation.y,-m.side*.72,12,i),d.y=ri(d.x)-.008}else if(u.grab!==void 0){let m=u.grab;m?(d.x=ze(d.x,m.o.position.x+.1,7,i),d.z=ze(d.z,m.o.position.z-.55,7,i),u.dead>.3&&u.dead<2.4&&Math.random()<i*26&&fi(m.o.position.x,.6,m.o.position.z,3,2.6,[0,.6,0]),Math.random()<i*2.5&&En(m.o.position.x+v(-.4,.4),m.o.position.z+v(-.4,.4),1.2,0,Math.random()<.6?dd:ky)):d.z+=2*i,u.o.rotation.y=ze(u.o.rotation.y,0,5,i),d.y=ri(d.x)-.008}else{let m=Math.exp(-u.dead*4.2);d.x+=u.vx*m*i,d.z+=u.vz*m*i,u.o.rotation.y+=u.spin*m*i,d.y=ri(d.x)-.008+(u.vy?Math.max(0,u.vy*u.dead-7*u.dead*u.dead):0),u.spray>0&&(u.spray-=i,Math.sin(u.dead*21)>-.35&&fi(d.x,wt(1.5-u.dead*2.2,.2,1.5),d.z-u.dead*.8,u.jet?3:2,u.jet||2.6,[0,1,0]))}u.mx.update(i),(d.z>11||u.dead>14)&&(Bi.splice(f,1),Ai(u))}for(let[f,u]of si){if(u.o.position.x=Ht(u.d.kol),u.o.position.z=u.gone?u.o.position.z+Di:Oi(u.d.d),u.o.position.y=ri(u.o.position.x),u.fly<1){u.fly=Math.min(1,u.fly+i/.6);let d=u.fly;u.o.position.x=Ke(u.from.x,u.o.position.x,d),u.o.position.z=Ke(u.from.z,u.o.position.z,d),u.o.position.y+=Math.sin(Math.PI*d)*1.9}{let d=wt(1-u.o.position.z*.075,1,2.6);u.tag.scale.set(1.5*d,.328*d,1),u.tag.position.y=1.05+.2*d,u.tag.material.opacity=u.gone?0:1}u.o.position.z>9&&(De.remove(u.o),si.delete(f))}if(je){let f=e&&e.boss;f&&(je.x=ze(je.x,Ht(f.kol)*(["aim","throw"].includes(f.state)?.55:1),f.state==="windup"?6:3,i),je.o.position.set(je.x,0,Math.min(1.2,Oi(f.d)-.5)),je.o.rotation.y=wt((St-je.x)*.08,-.3,.3),f.state==="charge"&&Math.random()<i*14&&(Ue=Math.max(Ue,1.8),Q("thud",{vol:.4}))),je.mx.update(i)}Wc-=i,qr.material.opacity=ze(qr.material.opacity,Wc>0?.55+.35*Math.sin(Qt.value*22):0,14,i),qr.visible=qr.material.opacity>.02,qr.position.set(Ht(Math.max(0,Yy)),.06,-6.5);let c=e&&e.bus,h=Vt.o;if(c&&t){let f=c.t,u=wt(f/Ji,0,1),d=f<Ji?Ke(17,1.5,u):_f(f);h.visible=!0;let m=f<Ji?2.35*(u<.62?1:1-fn((u-.62)/.38)):0;h.position.set(0,m,d-3.2),h.rotation.set(0,Math.PI+(f<Ji?0:1.32*fn((f-Ji)/330)),0),Vt.lights(!0,!0),f>Ji&&!Vt.hit&&(Vt.hit=!0,Ue=11),f>Ji&&(Ue=Math.max(Ue,4),Math.random()<.8&&Dt(v(-3,3),.4,d-2,v(1.4,2.4),.7,.6,"#8d96a0"),Math.random()<.7&&Dt(v(-4,4),.3,d-3,.5,.2,1,"#ffd070",0,0,!0))}else he!=="intro"&&(h.visible=!1,Vt.hit=!1)}function Ww(i){for(let e of ui)e.z+=i;for(let e=ui.length-1;e>=0;e--)ui[e].z>12&&ui.splice(e,1);for(let e of Bi)e.o.position.z+=i;for(let e of lt)Ze[e].state==="taken"&&(Ze[e].o.position.z+=i);for(let e of Bo)e.life>0&&(e.o.position.z+=i);for(let e of Fc)e.life>0&&(e.o.position.z+=i);if(he!=="intro")for(let e of ts)e.o.position.z+=i;je?.dead&&(je.o.position.z+=i),Ks.visible&&!(p&&he!=="intro"&&!p.done&&Ie.stop)&&(Ks.position.z+=i)}var ll="in",Fe=0,Ys=0,li=null,jr=[],nd={},dt=(i,e,t)=>{!nd[i]&&Fe>=e&&(nd[i]=1,t())},Zt=(i,e)=>{ne("cap").innerHTML=i||"",ne("cap").className=i?"on"+(e?" big":""):""},nn={hit:8.35,out:9.25,up:14.4,end:17.6},Ja=[["walker",1,-13,-.2],["walker",3,-15.5,-.25],["walker",4,-19,-.2],["brute",2,-21,-.1],["walker",0,-23,-.1],["runner",3,-26,.15]];function Xw(i){let e=i.length===Ja.length?i.map((t,n)=>[Ja[n][0],Ja[n][1],t.o.position.z,Ja[n][3],t.c.walk.time]):Ja.map((t,n)=>[...t,n*.17]);Om(e).forEach((t,n)=>{let s=_t.get(t.id);if(!s)return;let r=e[n][0];Kn[r]&&(s.mesh.material=Kn[r][n%Kn[r].length]),s.off=e[n][3],s.x=Ht(t.kol)+s.off,s.o.scale.setScalar(1),s.o.position.set(s.x,ri(s.x)-.008,Oi(t.d)),s.wz=s.o.position.z,r!=="runner"&&s.go(s.clip,{from:e[n][4]}),s.mx.update(0)})}function Qy(){al=!1,ll="in",he!=="menu"&&cd(),Ro(0),Ho("city"),Zc(),he="intro",Fe=0,Ys=11,nd={},jr.forEach(Ai),jr=[],["title2","scream","hurt"].forEach(i=>ne(i).classList.remove("on")),ne("bossbar").hidden=!0,Qc(),document.body.classList.remove("playing"),document.body.classList.add("film"),ms(),Un("quiet");for(let i of lt)Ze[i].o.visible=!1;oe.o.visible=!1,Vt.o.visible=!0,Vt.o.position.set(0,0,0),Vt.o.rotation.set(0,Math.PI,0),Vt.blind("13 CENTRUM"),Jr=!0,li&&Ai(li),li=sl("walker"),li.mesh.material=Kn.walker[2],li.o.position.set(.2,0,-92),li.go("idle"),ts.length=0,Ly(v(30))}function qw(){if(ll==="out")return Zw();let i=Pt.aspect<.8,e=Fe;if(e<5.4){let n=fn(e/5.4);return bn.set(Ke(3.9,2,n),Ke(3.4,1.15,n),Ke(-15,-9.6,n)),Rn.set(0,1.9,-2.5),i?52:38}if(e<nn.hit)return bn.set(-.45,1.95+.02*Math.sin(e*19),-5.15),Rn.set(.05,1.45,-16),i?62:48;if(e<nn.up){let n=fn((e-nn.out)/5);return bn.set(Ke(2.5,1.7,n)*(i?1:1.2),Ke(.5,.95,n),Ke(-6,i?-5.7:-5,n)),Rn.set(i?-.02:-.5,Ke(1.7,1.42,n),-.6),i?Ke(50,55,n):42}let t=fn((e-nn.up-.7)/(nn.end-nn.up-.7));return Kf(0),bn.lerp(dn.set(.95,1.75,2),1-t),Rn.lerp(dn.set(-.1,1.15,-9),1-t),Ke(i?56:44,Xc,t)}var ev=[[[-1.7,0,2.15],[-.36,0,-.62],9.5],[[-1.45,0,3],[1.34,0,.15],9.6],[[-2,0,2.95],[-1.2,0,-1],10.3]],Yw=["butcher","bouncer","cop","hunter","punk","ronin","prepper"];function Kw(i){Fe<nn.out||Fe>=nn.up||lt.forEach((e,t)=>{let n=Ze[e],s=n.o.position,[,r,o]=ev[t],a=t===0&&Pt.aspect>=.8?[2.25,0,.2]:r;if(Fe<o+(t===1&&Pt.aspect>=.8?.75:0))return;let l=a[0]-s.x,c=a[2]-s.z,h=Math.hypot(l,c),f=2.95;if(h>.06){let u=Math.min(h,1.75*i);s.x+=l/h*u,s.z+=c/h*u,h>.3&&(f=Math.atan2(l,c)),n.go("walk",{fade:.2,rate:1.5})}else n.go(Yw.includes(e)?"idle":"scared",{fade:.35});f<0&&(f+=2*Math.PI),n.o.rotation.y=ze(n.o.rotation.y,f,7,i)})}function $w(i){if(ll==="out")return Jw(i);Fe+=i,wf(Fe),Kw(i);let e=Vt.o;if(dt("c1",.7,()=>Zt("<i>23:47</i>Line 13. Last departure.")),dt("c2",5,()=>Zt()),dt("c3",5.7,()=>Zt("Someone is standing in the road.")),dt("br",7.15,()=>{Zt(),Q("brake"),Q("horn",{vol:.7})}),Fe>7.15&&Fe<nn.hit&&(Ys=ze(Ys,6.5,1.6,i)),dt("hit",nn.hit,()=>{Q("crash"),Q("hit0"),ne("black").classList.add("cut"),Lt([60,40,200]),Ys=0,Ai(li),li=null,e.position.set(-4,0,3.5),e.rotation.set(0,Math.PI-.2,0),ts.push({o:e,dz:-3.6}),fd(),En(.4,-3.6,2.6),En(-.3,-5,1.8)}),dt("sc",nn.out,()=>{ne("black").classList.remove("cut"),oe.o.visible=!0,oe.o.position.set(.55,0,-1.7),oe.o.rotation.y=-.05+Math.PI,oe.o.rotation.y=.25+Math.PI,oe.o.rotation.y=Math.PI*0+.18+Math.PI,oe.o.rotation.y=2.85,oe.go("ready",{once:!0,rate:1e-4}),Q("hiss",{vol:.8}),lt.forEach((t,n)=>{let s=Ze[t];s.o.visible=!0,s.o.position.set(...ev[n][0]),s.go("idle",{from:n*.3})})}),dt("bl",10.3,()=>{Vt.blind("LAST BUS"),Q("pling")}),dt("c4",10.9,()=>Zt("Everybody off.",1)),dt("bat",11.5,()=>{oe.go("ready",{once:!0,rate:.75}),Q("swing",{vol:.4,delay:.9,rate:.8})}),dt("c5",12.7,()=>Zt("Stay behind me.",1)),dt("c7",nn.up+.7,()=>Zt("Hold the line!",1)),dt("c6",nn.up,()=>{Zt(),oe.go("idle",{fade:.4}),oe.o.position.set(.1,0,Mr-.5),oe.o.rotation.y=Math.PI,lt.forEach(t=>Ze[t].o.position.set(Ze[t].slot*1.5,0,Ze[t].z0+.8)),jr=Ja.map(([t,n,s,r],o)=>{let a=sl(t),l=Ht(n)+r;return a.o.position.set(l,ri(l),s),Kn[t]&&(a.mesh.material=Kn[t][o%Kn[t].length]),a.go(t==="runner"?"idle":"walk",{from:o*.17}),a}),Q("moan1",{vol:.5}),Q("moan2",{vol:.4,delay:.7})}),Fe<nn.hit)Di=Ys*i,e.position.y=.012*Math.sin(Fe*23),e.rotation.x=Fe>7.15?.018:0,li&&(li.o.position.z+=Di,Fe>5.4&&Fe<5.5&&(li.o.position.z=-34),li.mx.update(i)),_s.position.set(0,1.1,-4.8),_s.target.position.set(0,.7,-20),_s.intensity=150;else{Di=0,_s.intensity=0,oe.c.ready.timeScale<.01&&(oe.c.ready.time=0);let t=fn((Fe-nn.up)/2.4);Fe>nn.up&&(oe.o.position.x=ze(oe.o.position.x,0,3,i),oe.o.position.z=ze(oe.o.position.z,Mr,3,i),lt.forEach(n=>{let s=Ze[n];s.o.position.x=ze(s.o.position.x,s.slot,3,i),s.o.position.z=ze(s.o.position.z,s.z0,3,i),s.o.rotation.y=ze(s.o.rotation.y,Math.PI,5,i),s.go("walk",{fade:.3})}),oe.o.rotation.y=ze(oe.o.rotation.y,Math.PI,5,i));for(let n of jr)n.mx.update(i),n.o.position.z+=.5*i;lt.forEach(n=>Ze[n].mx.update(i));for(let n of lt)Ze[n].o.position.y=0}Vt.lights(Fe<nn.hit||Math.sin(Fe*13)>-.2,Fe>nn.hit),Fe>=nn.end&&z0()}var Le={road:5.2,gate:10.4,yard:15.4,shut:19,face:21.6,all:25.4,end:28.6},qn=[],E0=null;function tv(i){if(!Ay)return i();ll="out",E0=i,al=!1;let e=p?{...p.folk}:{};Ro(0),Ho("base"),Zc(),he="intro",Fe=0,Ys=12.4,nd={},jr.forEach(Ai),jr=[],Ie.o.visible=!1,Ks.visible=!1,ts.length=0,fd(),["title2","scream","hurt","slam","got"].forEach(t=>ne(t).classList.remove("on")),ne("bossbar").hidden=!0,Qc(),document.body.classList.remove("playing","feasting","slow"),document.body.classList.add("film"),ms(),Af("out"),Un("quiet");for(let t of lt)Ze[t].o.visible=!1,Ze[t].here=e[t]!=="lost";oe.o.visible=!1,oe.gun="bat",O0.visible=!0,Lc.visible=Pc.visible=Nc.visible=Gs.visible=!1,Vt.o.visible=!0,Vt.o.position.set(0,0,0),Vt.o.rotation.set(0,Math.PI,0),Vt.blind("SAFE ZONE"),jt.root.position.z=-62,jt.leaf[0].position.x=-3.3,jt.leaf[1].position.x=3.3,Jr=!0,ne("black").classList.remove("cut"),qn=[[-1.75,-4.7,2],[2,-4.5,-2],[-2.15,-6.6,1.85],[2.45,-6.4,-1.85],[-4.6,-3.2,1.3],[4.9,-13.5,-.9],[-4.4,-14.5,.7]].map(([t,n,s],r)=>{let o=sl("soldier");return o.mesh.material=Kn.soldier[0],o.o.position.set(t,0,n),o.o.rotation.y=s,o.o.visible=!1,o.home=[t,n,s],o.wear("rifle",a=>{let l=new kt,c=Sn("rifle");return l.add(c),c.rotation.z=2.25,l.position.set(.02,.02,.235),l.scale.setScalar(1.25),a.b.chest.add(l),l}),o.eyes=o.wear("eyes",a=>{let l=new kt;for(let c of[-1,1]){let h=new an(Bs(vi,"#ffd24a",1));h.scale.set(.046,.046,1),h.position.set(c*.0345,.106,.09),l.add(h)}return a.b.head.add(l),l}),o.eyes.visible=!1,o.go("idle",{from:r*.41}),o})}function Zw(){let i=Pt.aspect<.8,e=Fe,t=jt.root.position.z;if(e<Le.road){let s=fn(e/Le.road);return bn.set(Ke(4.4,2.7,s),Ke(.9,1.9,s),Ke(-17,-11.5,s)),Rn.set(-.2,1.7,-2),i?54:40}if(e<Le.gate){let s=fn((e-Le.road)/(Le.gate-Le.road));return bn.set(Ke(i?1.2:3.4,.5,s),Ke(3.6,5.4,s),Ke(12.5,9.5,s)),Rn.set(0,Ke(3.4,3,s),-16),i?60:44}if(e<Le.yard){let s=fn((e-Le.gate)/(Le.yard-Le.gate));return bn.set(Ke(1.1,.35,s),Ke(2.3,1.75,s),Ke(-13.2,-10.9,s)),Rn.set(.2,1.3,-2),i?54:40}if(e<Le.shut){let s=fn((e-Le.yard)/(Le.shut-Le.yard));return bn.set(Ke(1.9,1.6,s),Ke(2.1,1.95,s),Ke(-7.4,-6.6,s)),Rn.set(i?.5:.9,2.3,16),i?58:44}if(e<Le.face){let s=qn[1].o.position,r=fn((e-Le.shut)/(Le.face-Le.shut));return bn.set(s.x-.55,1.58,s.z-Ke(1.55,.92,r)),Rn.set(s.x+.02,1.69,s.z),i?40:30}let n=fn((e-Le.face)/(Le.all-Le.face));return bn.set(Ke(-.6,.2,n),Ke(3.3,2.6,n),Ke(-15.5,-12.2,n)),Rn.set(.3,1,-3),i?62:46}function Jw(i){Cn.toneMappingExposure=ze(Cn.toneMappingExposure,Fe<Le.gate?1.16:Fe<Le.yard+1.5?1.75:Fe<Le.shut?1.15:1.05,Fe<Le.gate+.1?40:1.6,i),Fe>Le.gate&&Fe<Le.gate+.1&&(Cn.toneMappingExposure=1.75),Fe+=i,wf(Fe,"out");let e=Vt.o,t=jt,n=Fe>=Le.gate,s=lt.filter(o=>Ze[o].here),r=(o,a,l,c)=>{let h=Math.atan2(a-o.position.x,l-o.position.z)-o.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),o.rotation.y+=h*(1-Math.exp(-c*i))};if(Di=0,_s.intensity=0,t.wave(Qt.value),dt("o1",.8,()=>Zt("<i>06:12</i>One bus made it out of Oslo.")),dt("o2",4.7,()=>Zt()),dt("o3",Le.road+.5,()=>Zt("The army base. They say it is safe.")),dt("o4",Le.gate-.3,()=>Zt()),!n){let o=Fe<5.6?12.4:Math.max(0,12.4-(Fe-5.6)*7.8);Ys=Fe>9?ze(Ys,4.2,2.2,i):o,t.root.position.z+=Ys*i,e.position.y=Ys>1?.012*Math.sin(Fe*23):0,e.rotation.x=Fe>5.6&&Fe<7.3?.012:0;let a=fn((Fe-7.2)/2)*3.15;t.leaf[0].position.x=-3.3-a,t.leaf[1].position.x=3.3+a}if(dt("o5",6,()=>Q("brake",{vol:.35,rate:.8})),dt("o6",7.2,()=>Q("metalgate",{vol:.8})),dt("gu",Le.road,()=>qn.slice(0,2).forEach((o,a)=>{o.o.visible=!0,o.o.position.set(a?4.6:-4.6,0,-13.6),o.o.rotation.y=a?-.25:.25})),dt("yard",Le.gate,()=>{t.root.position.z=47,t.leaf[0].position.x=-6.45,t.leaf[1].position.x=6.45,e.position.set(-3.1,0,5.6),e.rotation.set(0,Math.PI-.05,0),Q("hiss"),oe.o.visible=!0,oe.o.position.set(.55,0,-2.2),oe.o.rotation.y=Math.PI,oe.go("idle"),s.forEach((o,a)=>{let l=Ze[o];l.o.visible=!0,l.o.position.set([1.75,-.55,1.25][a],0,[-1.4,-1.1,.2][a]),l.o.rotation.y=Math.PI,l.go("idle",{from:a*.7})}),qn.forEach(o=>{o.o.visible=!0,o.o.position.set(o.home[0],0,o.home[1]),o.o.rotation.y=o.home[2]})}),dt("sa",Le.gate+.9,()=>qn.slice(0,4).forEach((o,a)=>o.go("salute",{once:!0,rate:.92+.05*a}))),dt("o7",Le.gate+1.3,()=>Zt(s.length===3?"Everyone made it.":s.length===2?"Two of them made it.":"One of them made it.")),dt("id",Le.gate+4,()=>qn.slice(0,4).forEach(o=>o.go("idle",{fade:.3}))),dt("o8",Le.gate+3.4,()=>Zt("You are safe now.",1)),dt("o9",Le.yard,()=>{Zt(),qn.forEach((o,a)=>{o.o.visible=a>4})}),Fe>Le.yard&&Fe<Le.shut){let o=(1-fn((Fe-Le.yard-.3)/2.5))*3.15;t.leaf[0].position.x=-3.3-o,t.leaf[1].position.x=3.3+o,oe.o.position.set(.55,0,-4.1);for(let a of[oe.o,...s.map(l=>Ze[l].o)])Fe>Le.yard+.5&&r(a,0,24,3.2)}if(dt("g2",Le.yard+.25,()=>Q("metalgate",{vol:1})),dt("g3",Le.yard+2.75,()=>{Q("clang",{vol:.9,rate:.6}),Q("thud",{vol:1,rate:.6}),Ue=2.5,Lt(60)}),dt("o10",Le.yard+1.4,()=>Zt("Who shut the gate?")),dt("o11",Le.shut-.15,()=>Zt()),dt("turn",Le.shut,()=>{qn.forEach((o,a)=>{o.o.visible=!0,o.mesh.material=Kn.soldier[1],o.eyes.visible=!0,a%3!==1&&(o.ex.rifle.visible=!1)}),qn[1].o.rotation.y=-.35}),Fe>Le.shut&&Fe<Le.face){let o=qn[1],a=fn((Fe-Le.shut-.35)/1.25);o.o.rotation.y=Ke(-.35,-2.75,a)}if(dt("mo",Le.shut+.9,()=>Q("moan1",{vol:.8,rate:.75})),dt("all",Le.face,()=>{Q("roar",{vol:.5}),oe.o.position.set(.45,0,-3.6),oe.o.rotation.y=Math.PI,oe.go("ready",{once:!0,rate:.9}),s.forEach((o,a)=>{let l=Ze[o];l.o.position.set([1.55,-.55,.75][a],0,[-2.2,-2,-1.3][a]),l.o.rotation.y=Math.PI+[.4,-.4,0][a],l.go("scared",{from:a*.3})}),qn.forEach((o,a)=>{let[l,c]=[[-3.9,-6.9],[3.7,-6.6],[-2.2,-9.2],[2.6,-9],[-5.2,-3.4],[5.4,-3.8],[.3,-10.2]][a];o.o.position.set(l,0,c),o.o.rotation.y=Math.atan2(.4-o.o.position.x,-2.6-o.o.position.z),o.ex.rifle.visible=!1,o.go("walk",{from:a*.23,rate:.9})}),Q("moan2",{vol:.6})}),Fe>Le.face)for(let o of qn){let a=o.o.position,l=Math.hypot(.4-a.x,-2.6-a.z);l>1.7&&(a.x+=(.4-a.x)/l*.62*i,a.z+=(-2.6-a.z)/l*.62*i)}dt("o12",Le.face+.9,()=>Zt("Everybody back on the bus.",1)),dt("ho",Le.all-.5,()=>{Q("horn",{vol:.8})}),dt("bl",Le.all,()=>{Zt(),ne("black").classList.add("cut"),Q("engine",{vol:.7,rate:1.1}),Q("slam1",{vol:.8})}),dt("o13",Le.all+.5,()=>Zt("<i>Now running</i>NIGHT BUS",1)),oe.mx.update(i),s.forEach(o=>Ze[o].mx.update(i)),qn.forEach(o=>{o.o.visible&&o.mx.update(i)}),Vt.lights(Fe<Le.gate||Fe>Le.face,Fe>Le.gate),Fe>=Le.end&&z0()}function jw(){Mc(.4),ne("black").classList.remove("cut"),Zt(),qn.forEach(Ai),qn=[],Vt.o.visible=!1;for(let e of lt)Ze[e].o.visible=!0;document.body.classList.remove("film"),ll="in";let i=E0;E0=null,he="leave",i()}function z0(){if(he!=="intro")return;if(ll==="out")return jw();Mc(Fe<nn.end?.3:.9),ne("black").classList.remove("cut"),Zt(),li&&(Ai(li),li=null);let i=jr.map(n=>n),e=ui.map(n=>({...n}));jr=[],document.body.classList.remove("film");try{localStorage.setItem(G0+"intro","1")}catch{}let t=Fe<nn.end;qc(0,null,0,!t,i),i.forEach(Ai),t||ui.push(...e),Yc(lt,"On board tonight")}var G0="nis-",zo=(i,e)=>{try{let t=localStorage.getItem(G0+i);return t===null?e:JSON.parse(t)}catch{return e}},vr=(i,e)=>{try{localStorage.setItem(G0+i,JSON.stringify(e))}catch{}},Jt={run:zo("run",{})||{},done:!!zo("done",!1),diff:wt(zo("diff",1)|0,0,2)};zo("pace",0)!==3&&(Jt.run={},vr("run",{}),vr("pace",3));var kf=zo("lvl",{})||{},zc=0,Qw=null,H0=!1,zf=null,eE=["Hold the line. Every zombie that gets past eats a passenger.","The replacement bus made it four hundred metres.","The next one ran out of road.","This driver took the scenic route. Once.","End of the line. Something is still on shift."];function qc(i,e,t,n,s=[]){ms(),Qw=e,zc=t,Ro(i,e?{...e}:null,t,Jt.diff),al=!1,Ho(p.theme),Zc(),document.body.classList.remove("film"),ts.length=0,Ie.stop=!1,Ie.come=0,ed(),Hs.length=0,ne("bossbar").hidden=!0,ne("fade").classList.remove("on"),["scream","hurt"].forEach(r=>ne(r).classList.remove("on")),$f="",Ic=0,Ue=0,No=null,Wc=0,Qc(),Un("game",p.L.song),Ef(0),ol=0,he="play",Vt.o.visible=!1,i!=="night"?(Ie.o.visible=!0,Ie.o.position.set(n?-4:-3.5,0,n?3.5:8.5),Ie.o.rotation.set(0,Math.PI-.2,0),Ie.blind("LAST BUS"),Ie.lights(!1,!0),Ie.wreck=!0,ts.push({o:Ie.o,dz:-3.6}),n?(Jr=!1,Mi("scream","<b>HOLD THE LINE!</b><i>Every zombie that gets past eats a passenger.</i>")):(he="play",C0=0,ne("title2").innerHTML=`<canvas id="t2" width="300" height="60"></canvas><i>${eE[i]||"Nothing gets past."}</i>`,R0(`${i+1} ${p.L.name}`),Mi("title2"),Jr=!0)):(C0=0,ne("title2").innerHTML='<canvas id="t2" width="300" height="60"></canvas><i>It never stops. Neither do you.</i>',R0("NIGHT BUS"),Mi("title2"),Jr=!0),Tf(p.L.song),i===0&&Xw(s)}var R0=i=>bc(ne("t2"),Math.max(70,Lo(i)+6),11,e=>yi(e,i,3,2)),C0=9;function tE(){let i=p;if(!i||i.lv==="night")return;let e=-(i.L.len-i.road)-.4;if(i.L.boss){jt.gate&&(jt.gate.position.z=Math.min(-26,e-26)),i.phase==="dawn"&&!Ie.stop&&(Ie.stop=!0,Ie.wreck=!1,ts.length=0,Ie.o.visible=!0,Ie.o.position.set(-2.8,0,34),Ie.o.rotation.set(0,Math.PI,0),Ie.blind("13 HOME"),Ie.come=1,Q("horn",{delay:1.2})),Ie.come&&(Ie.o.position.z=ze(Ie.o.position.z,-.6,1.25,.016),Ie.lights(!0,!1));return}!Ie.stop&&e>-52&&(!Ie.wreck||Ie.o.position.z>11)&&(Ie.stop=!0,Ie.wreck=!1,ts.length=0,Ie.o.visible=!0,Ie.o.rotation.set(0,Math.PI,0),Ie.come=0,Ie.blind(i.lv+2+" "+Hr[i.lv+1].name),Ks.visible=Uy(),Ks.rotation.y=Math.PI/2),Ie.stop&&(Ie.o.position.set(jt.name==="bridge"?-4.15:-4.3,0,e),Ks.position.set(-6.4,.13,e+5.8),Ie.lights(!0,!0))}function nE(){he="leave",al=!0,document.body.classList.remove("feasting","rage"),Pf(),hi=0,oe.busy=0,oe.gun="bat",xr={x:Ie.o.position.x+1.5},document.body.classList.remove("playing");let i=p;i.rec=!1,Q("hiss",{delay:1.2}),Q("engine",{delay:1.3,rate:1.1}),i.L.boss?Un("dawn"):Un("stop")}function iE(i){if(hi+=i,hi>1.5){let e=Ie.o,t=Math.min(17,(hi-1.5)*7.5);e.position.z-=t*i,e.position.x=ze(e.position.x,-.9,1.1,i),e.rotation.y=Math.PI-(e.position.x<-1.2?.1:0),Ie.lights(!0,!1);let n=e.position.z-5;for(let[s,r]of[..._t])r.o.position.z>n&&Math.abs(r.o.position.x-e.position.x)<1.9&&(rl.kill(r.z,"bus",!1),Q("hit1",{vol:.6}),Ue=Math.max(Ue,2.5))}if(hi>(p.L.boss?5.4:4.3)){if(!p.L.boss)return I0(!0);let e=p;Jt.done=!0,vr("done",!0),tv(()=>{Pm(e),I0(!0)})}}function sE(){he="over",document.body.classList.remove("feasting","rage"),hi=0,oe.busy=9,oe.go("kneel",{once:!0,fade:.25}),document.body.classList.remove("playing"),Un("over")}function I0(i){let e=p,t=e.lv,n=t==="night",s=(n?"night":"trip")+e.diff,r=Jt.run[s]?.p||0;i&&((t===2||t===3)&&(wy(),Af("out")),t<4?Tf(Hr[t+1].song):(Jt.done=!0,vr("done",!0))),zc+=e.score;let o=n?e.score:zc;e.rec=o>r,e.rec&&(Jt.run[s]={p:o,s:n?e.leg:Math.min(5,t+1+(i?1:0)),w:i&&t===4},vr("run",Jt.run));let a=lt.filter(x=>e.folk[x]!=="lost").length,l=Math.floor(e.elapsed/6e4)+":"+String(Math.floor(e.elapsed/1e3)%60).padStart(2,"0"),c=e.diff+"-"+t,h=kf[c],f=i||n;f&&(kf[c]={b:Math.max(h?.b||0,e.score),n:(h?.n||0)+1,t:(h?.t||0)+e.score},vr("lvl",kf));let u=kf[c],d=f&&h&&e.score>h.b,m=n?"NIGHT":"LEVEL",y=e.rec&&r>0,g=[n?["PLACES",e.leg]:["PASSENGERS",a+"/3"+(e.saved?" +"+e.saved:"")],["BEST COMBO",e.bestCombo],["PERFECT HITS",e.perfects],...n?[["TIME",l]]:[],...u?[d?[`NEW ${m} BEST`,u.b,"new","gap"]:[`BEST ${m} RUN`,u.b,"","gap"],[`AVG ${m} RUN`,Math.round(u.t/u.n)]]:[],...n?[]:[["TRIP TOTAL",zc,"","gap"],[y?"NEW BEST TRIP":"BEST TRIP",Math.max(r,o),y?"new":""]]];An={at:0,shown:0,place:n?"NIGHT BUS":`${t+1} ${e.L.name}`,word:i?t===4?"SHIFT OVER":"ALL ABOARD":n?"END OF SHIFT":"LINE LOST",won:i,score:e.score,rows:g,rec:g.some(x=>x[2]==="new")},ne("board").setAttribute("aria-label",[An.place,An.word,"Score "+An.score,...An.rows.map(x=>x.slice(0,2).join(" "))].join(". ")),matchMedia("(prefers-reduced-motion:reduce)").matches&&(An.shown=An.rows.length),he=i?"ticket":"overmenu",hi=0,Uo=i,xs=t,jc("ticket"),L0(),requestAnimationFrame(L0)}var An=null;function L0(){let i=ne("board"),e=An;if(!e||!i.clientWidth)return;let t=121,n=e.rows.filter(a=>a[3]).length,s=56+e.rows.length*9+n*5+1,r=a=>(l,c,h)=>{for(let f=0;f<9;f++)a(l*3+f%3,c*3+(f/3|0),h)},o=47;bc(i,t,s,a=>{yi(a,e.place,3,3,"#ffb52e"),yi(a,e.word,3,13,e.won?"#8ff0dc":"#ff6a5a"),yi(r(a),e.score,1,9,"#ffe2a0"),e.rows.forEach(([l,c,h,f],u)=>{if(o+=f?14:9,u>=e.shown)return;let d=h==="new";yi(a,l,3,o,d?"#8ff0dc":"#b9812a"),yi(a,c,t-3-Lo(String(c)),o,d?"#8ff0dc":"#ffe2a0")})})}function rE(i){!An||An.shown>=An.rows.length||(An.at+=i,An.at>.3+An.shown*.13&&(An.shown++,Q("click",{vol:.35}),L0(),An.shown===An.rows.length&&An.rec&&Q("pling",{vol:.7})))}var Uo=!1,xs=0,oE={oldman:"Puts a ! over the fast ones while they are still far away.",raincoat:"Throws you a shotgun when you are out of ammo.",nurse:"While she lives, a crate can bring back someone you lost.",butcher:"The knife is ready at every stop. Whoever gets grabbed uses it.",bouncer:"One time in five he hits back instead of getting eaten.",cop:"Shoots a zombie every few seconds, in any lane.",punk:"BACKUP fills one and a half times as fast.",hunter:"20 rounds in the rifle, 3 shells, 3 flares.",ronin:"Six times in ten she cuts down whoever tries to eat her.",prepper:"Every 8 seconds he throws a molotov where it is worst.",collector:"Picks up the crates you walk past and throws them to you.",tourist:"When they get close, his flash makes them all stand still."},nv=0,id=null;function Yc(i,e){he==="play"&&(i.forEach(t=>Hc("f:"+t)),ld(16),he="cards",p.paused=!0,nv=performance.now(),Un("pause"),id=["title2","scream"].filter(t=>ne(t).classList.contains("on")),id.forEach(t=>ne(t).classList.remove("on")),ne("deck").className="n"+i.length,ne("deck").innerHTML=i.map((t,n)=>`<li class="${Pi[t]==="LEGENDARY"?"leg":""}" style="--c:${Pi[t]==="LEGENDARY"?N0.LEGENDARY:Jc[t]};--k:${N0[Pi[t]]};--i:${n};--r:${i.length>1?(n-1)*13:9}deg"><img src="assets/card_${t}.webp" alt=""><div><em>${Pi[t]}</em><b>${Vo[t].replace("THE GIRL IN THE RAINCOAT","THE RAINCOAT GIRL")}</b><p>${oE[t]}</p></div></li>`).join(""),ne("dealt").textContent=e,ne("cards").className="on",document.body.classList.add("dealing"),i.some(t=>Pi[t]==="LEGENDARY")&&(Q("legend",{vol:.9,delay:.3}),setTimeout(()=>Lt([30,40,30,40,120]),420)),i.forEach((t,n)=>{Q("swing",{vol:.8,rate:.8+.1*n,delay:.08+.13*n}),Q("thud",{vol:.3,rate:1.7,delay:.42+.13*n})}),Lt([12,120,12,120,12]))}function V0(){if(!(he!=="cards"||performance.now()-nv<650)){ms(),Q("swing",{vol:.6,rate:1.2}),ne("cards").className="off",setTimeout(()=>{he!=="cards"&&(ne("cards").className="")},320),document.body.classList.remove("dealing"),he="play",p.paused=!1,ol=0,Qc(),Un("game",p.L.song);for(let i of id||[])Mi(i);id?.includes("title2")&&R0(p.lv==="night"?"NIGHT BUS":`${p.lv+1} ${p.L.name}`)}}function aE(){let i=p;if(Uo&&xs!=="night"){if(xs>=4)return ad();let e={};for(let s of lt)e[s]=i.folk[s]==="lost"?"lost":"ok";zf=gf(e);let{charge:t,combo:n}=i;qc(xs+1,e,zc,!1),zf&&Yc([zf],"New on board"),zf=null,p.charge=t,p.combo=p.bestCombo=n,n>=5&&It(n+" IN A ROW","#8ff0dc",2200)}else cd(),qc(xs==="night"?"night":0,null,0,!1),Yc(lt,"On board tonight")}var sd="",d0=0;function lE(i,e){for(let g of Hs)g.l-=e*1e3;for(;Hs.length&&Hs[0].l<=0;)Hs.shift();if(!ne("sign").clientWidth)return;let t=ne("sign"),n=wt(Math.round(t.clientWidth/2.3),110,210),s=String(i.score).padStart(4,"0"),r=i.combo>1?"X"+i.combo:"",o=Hs[Hs.length-1],a=i.goreUntil>i.elapsed,l=a?"GOREFEAST "+Zf:i.lv==="night"?Hr.find(g=>g.theme===i.theme).name:i.phase==="hold"?"HOLD THE DOORS":i.phase==="boss"?"THE DISPATCHER":i.phase==="dawn"?"SUNRISE":i.lv===4?"END OF THE LINE":"NEXT: "+Hr[i.lv+1].name,c=o?o.t:l,h=o?o.c:a?Math.sin(Qt.value*22)>0?"#ff3a2c":"#a3120c":"#b9812a",f=29,u=n-f-(r?Lo(r)+5:1),d=Lo(c),m=Math.max(0,Math.floor((u-d)/2));d>u?(d0+=e*34,m=-Math.floor(d0%(d+18))):d0=0;let y=[n,s,r,c,h,m,Math.floor(t.clientWidth)].join("|");y!==sd&&(sd=y,bc(t,n,11,g=>{yi((x,M,E)=>x>=f&&x<f+u&&g(x,M,E),c,f+m,2,h),d>u&&yi((x,M,E)=>x>=f&&x<f+u&&g(x,M,E),c,f+m+d+18,2,h),yi(g,s,2,2,"#ffe2a0"),r&&yi(g,r,n-Lo(r)-2,2,i.combo>=10?"#8ff0dc":"#ffb52e")}))}var rd={},p0=(i,e)=>{rd[i]!==e&&(rd[i]=e,ne(i).innerHTML=e)},$f="",Zf=0;i0(ne("feast"),i=>{i<0?(Q("gore1",{vol:.9}),Ue=Math.max(Ue,4),Lt(40),M0(2)):(Ue=Math.max(Ue,2.2),i%2===0&&Q("splat"+(i/2%3|0),{vol:.55,rate:.8+i*.04,pan:(i-4)*.12}))});function cE(i,e){i.killTimes.length>1&&If(),i.combo>=88&&i.combo%50>=38&&If(zy((Math.floor(i.combo/50)+1)*50),"gold"),lE(i,e),ne("prog").style.transform=`scaleX(${wt(i.phase==="walk"?i.road/i.L.len:1,0,1)})`,ne("dot").style.left=100*wt(i.phase==="walk"?i.road/i.L.len:1,0,1)+"%",p0("folk",lt.map(s=>`<svg viewBox="0 0 20 30" class="${i.folk[s]}" style="--c:${Jc[s]}"><circle cx="10" cy="6.5" r="5"/><path d="M2 29V19a7 7 0 0 1 7-6h2a7 7 0 0 1 7 6v10z"/></svg>`).join("")),p0("ammo",xc().slice(1).map(s=>`<em class="kniv"><img src="assets/w_${s}.webp" alt="Next: ${s}"><b>${s==="mini"?i.mini:s==="rifle"?i.rifleAmmo:s==="flare"?i.flares:i.shells}</b></em>`).join("")+(i.pass?'<em class="kniv"><img src="assets/w_knife.webp" alt="Knife"></em>':"")+(i.slow>0?`<em class="kaffe">${Math.ceil(i.slow/1e3)}s</em>`:""));let t=_c()||"bat",n=t==="flare"?i.flares:t==="mini"?i.mini:t==="rifle"?i.rifleAmmo:t==="shotgun"?i.shells:0;t!==$f&&(t==="bat"&&$f&&!i.over&&he==="play"&&(It("OUT OF AMMO","#ff6a5a",1100),Q("click",{vol:.8,rate:.7})),$f=t,Mi("gun")),ne("gun").className=ne("gun").className.replace(/\b(rifle|shotgun|flare|bat|mini|last)\b/g,"").trim()+" "+t+(n&&t!=="flare"&&n<=(t==="mini"?30:t==="rifle"?4:1)?" last":""),p0("gunIn",`<img src="assets/w_${t}.webp" alt="${{flare:"Flare gun",rifle:"Auto rifle",shotgun:"Shotgun",bat:"Bat",mini:"Minigun"}[t]}">`+(n?`<div><strong>${n}</strong><span>${Array.from({length:t==="mini"?20:t==="rifle"?xi().rifle:t==="flare"?xi().flare:xi().max},(s,r)=>`<i class="${r<(t==="mini"?Math.ceil(n/9):n)?"on":""}"></i>`).join("")}</span></div>`:"")),ne("fill").style.transform=`scaleY(${i.charge/18})`,ne("busBtn").classList.toggle("full",i.charge>=18),i.boss&&(ne("bosshp").style.transform=`scaleX(${i.boss.hp/i.boss.max})`),document.body.classList.toggle("slow",i.slow>0),document.body.classList.toggle("feasting",i.goreUntil>i.elapsed)}function P0(){let i=ne("logo");i&&i.clientWidth&&bc(i,65,28,e=>{yi((t,n,s)=>{for(let r=0;r<4;r++)e(t*2+r%2,n*2+(r>>1),s)},"FLOCK",2,1,"#ffc04a"),yi(e,"REMASTERED",3,19,"#ffc04a")},"rgba(255,190,90,.10)")}var Gc=!1,N0={COMMON:"#c9c0ae",UNCOMMON:"#6fc97c",RARE:"#5b9bea",LEGENDARY:"#ffb52e"},W0=[["walker","WALKER","COMMON","Every stop",2,1,2,"Walks straight at you. There is always one more."],["runner","RUNNER","COMMON","Every stop",4,1,3,"Twice as fast as a walker."],["crawler","CRAWLER","UNCOMMON","Stops 1, 2 and 4",1,1,2,"The slowest of them all. Lost his legs, kept his appetite. Easy to miss behind the others."],["brute","BRUTE","UNCOMMON","Every stop",2,2,5,"Slow and huge. The first hit only pushes him back."],["inspector","INSPECTOR","UNCOMMON","Stops 1, 2, 3 and 5",2,1,4,"Changes lane halfway. Wait until he has made up his mind."],["gasser","PETROL MAN","RARE","Stops 2, 4 and 5",2,1,4,"Blows up when he dies and takes everyone near him along."],["guard","GUARD","RARE","Stops 3 and 5",2,2,5,"Break the shield first. A perfect hit goes straight through it."],["courier","COURIER","RARE","Stops 3, 4 and 5",5,1,5,"The fastest thing on the road. Listen for the bell."],["couple","NEWLYWEDS","RARE","Stop 4",2,1,6,"Side by side, till death. Kill one and the other comes running."],["boss","THE DISPATCHER","LEGENDARY","The Depot",3,8,100,"Throws tyres and charges. Hit the tyres back at him."]],es=zo("met",{})||{},hE=i=>i==="bride"||i==="groom"?"couple":i,od=!1,Gf=(i,e=0)=>{i=hE(i),!(!W0.some(t=>t[0]===i)||e===0&&es[i]!==void 0)&&(es[i]=(es[i]||0)+e,od=!0)},uE=()=>{od&&(od=!1,vr("met",es))},fE=[["oldman","inspector","Puts a ! over the fast ones while they are still far away."],["raincoat","brute","Throws you a shotgun when you are out of ammo."],["nurse","walker","While she lives, a crate can bring back someone you lost."],["collector","gasser","Picks up the crates you walk past and throws them to you."],["tourist","courier","When they get close, his flash makes them all stand still. Four times a minute at most."],["butcher","runner","The knife is ready at every stop. Whoever gets grabbed uses it."],["bouncer","walker","One time in five he hits back instead of getting eaten."],["cop","courier","Shoots a zombie every few seconds, in any lane."],["punk","crawler","BACKUP fills one and a half times as fast."],["hunter","couple","More rounds in every gun: 20 for the rifle, 3 shells, 3 flares."],["ronin","guard","Six times in ten she cuts down whoever tries to eat her."],["prepper","boss","Every 8 seconds he throws a molotov where it is worst."]],dE={COMMON:"On board one trip in three",RARE:"On board one trip in five",LEGENDARY:"On board one trip in nine"},pE=[["hagle","COMMON","Every stop","walker","2 shells","Blasts the closest one in your lane. Big ones need two."],["flare","UNCOMMON","Every stop","crawler","2 shots","Waits for a crowd. Takes everyone around the one it hits."],["kaffe","UNCOMMON","Stops 1 to 4","courier","6.5 sec","Coffee. They walk at half speed, you do not."],["spray","UNCOMMON","Every stop","gasser","One go","Shoves all of them back, then takes off and blows up among them."],["liv","UNCOMMON","If you lose someone and the nurse lives","brute","1 person","Someone who got eaten is back on their feet."],["rifle","RARE","Every stop, one at most","guard","14 rounds","Shoots the whole length of the street."],["kniv","RARE","Every stop","inspector","One stab","The next one who gets grabbed stabs back and survives."],["mini","LEGENDARY","Stops 2 to 5, very rarely","boss","180 rounds","Finds them by itself, in every lane. Just hold on."],["stopp","LEGENDARY","Stops 4 and 5","boss","Full bar","BACKUP is ready at once. The bus clears the street."]],ja=i=>es[i]!==void 0,Hc=(i,e=1)=>{es[i]=(es[i]||0)+e,od=!0},by=i=>{ja(i)||Hc(i,0)},mE=({ok:i,rar:e,img:t,bg:n,tint:s,name:r,un:o,rows:a,what:l,where:c})=>`<li class="${i?"":"un"}${e==="LEGENDARY"?" leg":""}" style="--c:${N0[e]}"><div class="ph" style="background-image:${s?`radial-gradient(circle at 50% 42%,color-mix(in srgb,${s} 55%,transparent),transparent 72%),`:""}url(assets/bg_${n}.webp)"><img src="assets/${t}.webp" alt="" loading="lazy">${i?"":"<u>?</u>"}</div><div class="tx"><em>${e}</em><b>${i?r:o}</b>${i?`<dl>${a.map(([h,f])=>`<dt>${h}</dt><dd>${f}</dd>`).join("")}</dl><p>${l}</p>`:""}<i>${c}</i></div></li>`,Kc={mon:()=>W0.map(([i,e,t,n,s,r,o,a])=>({ok:ja(i),rar:t,img:"mon_"+i,bg:i,name:e,un:"NOT MET YET",rows:[["Speed",`<s style="--n:${s}"></s>`],["Hits to kill",r],["Points",o],["Killed",es[i]]],what:a,where:n})),folk:()=>fE.map(([i,e,t])=>({ok:ja("f:"+i),rar:Pi[i],img:"card_"+i,bg:e,tint:ja("f:"+i)?Jc[i]:"",name:Vo[i].replace("THE GIRL IN THE RAINCOAT","THE RAINCOAT GIRL"),un:"NOT MET YET",rows:[["On board",es["f:"+i]],["Eaten",es["x:"+i]||0]],what:t,where:dE[Pi[i]]})),boost:()=>pE.map(([i,e,t,n,s,r])=>({ok:ja("p:"+i),rar:e,img:"pick_"+i,bg:n,tint:ja("p:"+i)?Kr[i][2]:"",name:Kr[i][0],un:"NOT SEEN YET",rows:[["Gives",s],["Picked up",es["p:"+i]]],what:r,where:t}))},m0="mon",iv=i=>Kc[i]().filter(e=>e.ok).length,gE=()=>{let i=Object.keys(Kc);return`${i.reduce((e,t)=>e+iv(t),0)} of ${i.reduce((e,t)=>e+Kc[t]().length,0)} found`};function X0(i){typeof i=="string"&&(m0=i),ne("lib").hidden=!1,ne("lib").scrollTop=0;for(let e of ne("tabs").children){let t=e.dataset.tab;e.setAttribute("aria-pressed",t===m0),e.querySelector("span").textContent=`${iv(t)}/${Kc[t]().length}`}ne("shelf").innerHTML=Kc[m0]().map(mE).join("")}var q0=()=>{ne("lib").hidden=!0},xE=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function jc(i){uE(),Y0.forEach(s=>s()),H0=!0,i==="ticket"&&["slam","got"].forEach(s=>ne(s).classList.remove("on"));let e=i==="ticket",t=i==="pause",n=i==="menu";ne("board").hidden=!e,ne("head").hidden=e,ne("best").hidden=!n,ne("nightB").hidden=!n||!Jt.done,ne("libB").hidden=!n,ne("libB").querySelector("span").textContent=gE(),ne("hint").hidden=!t&&!(n&&Gc),ne("crew").hidden=ne("hint").hidden,document.body.classList.toggle("helping",n&&Gc),ne("crew").innerHTML=(t?"<em>On board</em>":"<em>Three of these get on. If you lose someone, one new face joins at the next stop.</em>")+Lw(t?lt.filter(s=>p.folk[s]!=="lost"):mr),ne("help").hidden=!n,ne("mute").hidden=!n||!xE,ne("help").textContent=Gc?"Close":"How to play",ne("resume").hidden=!t,ne("toMenu").hidden=n,ne("go").hidden=t,ne("go").querySelector("b").textContent=n?"NEW GAME":Uo?xs===4?"BACK TO MENU":"NEXT STOP":xs==="night"?"TRY AGAIN":"NEW GAME",ne("go").querySelector("span").textContent=n?"From stop 1":Uo&&xs<4?Hr[xs+1].name:!Uo&&xs!=="night"?"From stop 1":"",e&&Uo&&xs===4&&(ne("toMenu").hidden=!0),ne("toMenu").querySelector("span").textContent=t||e&&Uo?"Ends this trip":"";{let s=Jt.run["trip"+Jt.diff];ne("best").textContent=s?`Best trip on ${mc[Jt.diff].name}: ${s.p} points, ${s.w?"all the way home":"reached stop "+s.s}`:`No trips on ${mc[Jt.diff].name} yet`}ne("diff").hidden=!n;for(let s of ne("diff").children)s.setAttribute("aria-pressed",+s.dataset.diff===Jt.diff);ne("nightB").disabled=!Jt.done,ne("nightB").querySelector("span").textContent=Jt.done?Jt.run["night"+Jt.diff]?"Best "+Jt.run["night"+Jt.diff].p:"Endless":"Finish the line first",ne("menu").className="on"+(n?" start":" dimmed")+(e?" res":""),document.body.classList.remove("playing"),P0(),requestAnimationFrame(P0)}function Qc(){ne("menu").className="",document.body.classList.add("playing"),H0=!1,document.activeElement&&document.activeElement.blur();for(let i in rd)delete rd[i];sd=""}function ad(){al=!1,cd(),Ro(0),Ho("city"),Zc(),he="menu",hi=0,Jr=!0,ts.length=0,Ie.stop=Ie.wreck=!1,Vt.o.visible=!1,Ie.o.visible=!0,Ie.o.position.set(-1.6,0,9.5),Ie.o.rotation.set(0,Math.PI,0),Ie.blind("LAST BUS"),document.body.classList.remove("film","slow","feasting","rage"),ne("bossbar").hidden=!0,ne("title2").classList.remove("on"),jc("menu"),Un("menu")}function pd(){he!=="intro"&&(he!=="play"||p.over||(he="pause",p.paused=!0,jc("pause"),Un("pause")))}function $c(){he==="pause"&&(he="play",p.paused=!1,Qc(),Un("game",p.L.song),ol=0)}var ol=0,g0=0,x0=0,Ic=0;function sv(i){if(requestAnimationFrame(sv),document.hidden)return;let e=Math.min(250,Math.max(0,i-(ol||i)));ol=i,ld(e),Cn.render(De,Pt),x0++,x0>40&&e>0&&(g0=g0*.96+e*.04,x0%90===0&&g0>27&&qf>.55&&(qf*=.84,k0(),qf<.75&&(Ti.shadow.mapSize.set(512,512),Ti.shadow.map?.dispose(),Ti.shadow.map=null)))}function ld(i){if(he==="pause"||he==="load"||he==="cards")return;$r>0&&he==="play"&&($r-=i,i*=.42);let e=p,t=he==="play"&&!e.over,n=Math.min(i,100)/1e3;Di=0,Qt.value+=n;let s=n;if(he!=="leave"&&(hi+=n),C0+=n,No&&(No.t-=n)<=0){let l=No;No=null;for(let c of _t.values())Ai(c);_t.clear();for(let c of si.values())De.remove(c.o);si.clear();for(let c of e.drop)rl.drop(c);Ho(l.n),fd(),l.f&&(hd(),rl.back(l.f),It("ONE MORE ABOARD","#9ff0c0"),Mi("scream",`<b style="color:${Jc[l.f]}">${Vo[l.f]}</b><i>got on. ${Ky[l.f]}</i>`)),ne("fade").classList.remove("on")}if(he==="intro"?$w(n):t?(No||Hm(i,l=>{Di+=l}),e.hitStop>0&&(n*=.12),Oo=ze(Oo,Di/Math.max(i/1e3,.001),6,n),tE()):he==="menu"?(Di=.62*n,Oo=.62):he==="leave"?(Oo=0,iE(n)):he==="over"&&(Oo=0,hi>2.6&&I0(!1)),he==="pause")return;Ly(Di),he!=="intro"&&(Ie.wreck&&(Ie.o.position.z+=Di,Ie.lights(!1,!0),Ie.o.position.z>16&&(Ie.o.visible=!1,ts.length=0)),he==="menu"&&Ie.lights(!0,!0)),o0(s),Ww(Di),vw(n,Di),Mw(n),Vw(n,e,t),Sw(n),zs>0&&(zs=Math.min(1,zs+s*.2)),Bc=ze(Bc,0,7,n);let r=Bc*(.6+.4*Math.sin(Qt.value*70)),o=e&&e.slow>0&&t?.8:1;Jf.intensity=ii.hemi[2]*(1+zs*.9)+r*5,Ti.intensity=ii.moon[1]*o+r*5,Qi=ze(Qi,0,2.6,s),Uc=Math.max(0,Uc-s),jf.intensity=ii.back[1]*(1+zs*1.6)+Qi*5;for(let l of D0)l.intensity*=1+Qi*2.2;Xs.material.color.setScalar(1+r*1.6+zs*.5),zs&&De.fog.color.set(ii.fog).lerp(_E.set("#d09a72"),zs*.7),he!=="intro"&&(_s.intensity=ii.torch*(["play","over","title"].includes(he)?1:0),_s.position.set(St+.2,1.75,.3),_s.target.position.set(St*.8,.5,-9)),Tw.visible=ii.rain>0,Aw.visible=!!ii.leaves,qy.forEach((l,c)=>{l.position.x+=n*(.18+.05*c+ii.wind*2)*(c%2&&!ii.wind?1:-1),Math.abs(l.position.x)>9&&(l.position.x*=-.98)});let a=e&&e.folk.oldman==="ok";if(Ew.forEach((l,c)=>{let h=t&&e.z.find(d=>d.kol===c&&!d.d\u00F8d&&(a&&(d.type==="runner"||d.type==="courier"||d.type==="tyre")&&d.d>-.1&&d.d<.86||d.d>.96)),f=h&&(h.d>.85||h.type==="courier"),u=h&&(_t.get(h.id)||un.get(h.id))?.o.position;if(u){let d=f?1.15:.95;l.position.set(u.x,u.y+(Rw[h.type]||1.95)+d*.55+.05*Math.sin(Qt.value*11),u.z),l.scale.set(d*.5,d,1),l.material.color.set(f?"#ff4a3a":"#ffb640")}l.material.opacity=u?1:ze(l.material.opacity,0,22,n),l.visible=l.material.opacity>.02}),(he==="ticket"||he==="overmenu")&&rE(s),Cw(s),(t||he==="over"||he==="leave")&&cE(e,s),t){let l=wt((e.elapsed>12e3?.22:0)+e.pressure*.7+Math.min(e.combo,20)/45+(e.goreUntil>e.elapsed?.3:0)+(e.phase==="hold"?.5:0)+(e.phase==="boss"?1:0)+(e.bus?.6:0)-(e.slow>0?.7:0)+(Uc>0?.5:0),0,1);Ic=ze(Ic,l,1,s),Ef(Ic<.05?0:Ic)}}var _E=new Ce,Y0=[],Hf={},K0=()=>{he==="play"&&!xf()&&p.charge<18&&Q("click",{vol:.5})};function rv(i,e){let t=ne(i),n,s,r=()=>{t.classList.remove("ned"),Hf[i]=!1,clearTimeout(n),clearInterval(s)};Y0.push(r),t.addEventListener("pointerdown",o=>{o.preventDefault(),r();try{t.setPointerCapture(o.pointerId)}catch{}if(t.classList.add("ned"),Hf[i]=!0,ms(),he==="play"){if(Hf.left&&Hf.rightBtn&&p.charge>=18){K0();return}Va(e),n=setTimeout(()=>s=setInterval(()=>Va(e),110),260)}});for(let o of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(o,r)}rv("left",-1);rv("rightBtn",1);ne("busBtn").addEventListener("pointerdown",i=>{i.preventDefault(),ms(),K0()});Sy.addEventListener("pointerdown",i=>{i.preventDefault(),he==="play"&&Va(i.clientX<innerWidth/2?-1:1)});var $0=()=>{he==="intro"&&Fe>.5&&z0()};ne("skip").addEventListener("click",$0);function br(i,e){let t=-1e9;i.addEventListener("click",n=>{let s=performance.now();i.disabled||s-t<400||he==="load"||(t=s,n.preventDefault(),ms(),Q("click",{vol:.6}),e())})}var ov=()=>{he==="menu"?Qy():aE()};br(ne("go"),ov);br(ne("libB"),()=>X0());for(let i of ne("tabs").children)i.addEventListener("click",()=>{Q("click",{vol:.4}),X0(i.dataset.tab)});br(ne("libX"),q0);ne("cards").addEventListener("click",i=>{i.preventDefault(),V0()});for(let i of ne("diff").children)br(i,()=>{Jt.diff=+i.dataset.diff,vr("diff",Jt.diff),jc("menu")});br(ne("resume"),$c);br(ne("toMenu"),ad);br(ne("help"),()=>{Gc=!Gc,jc("menu")});br(ne("nightB"),()=>{qc("night",null,0,!1),Yc(lt,"On board tonight")});br(ne("btnMeny"),()=>he==="play"?pd():he==="pause"?$c():$0());ne("btnHjem").addEventListener("click",()=>{location.href="../../index.html"});addEventListener("pointerdown",()=>{ms(),he==="menu"&&Un("menu")},{capture:!0});addEventListener("keydown",i=>{ms(),he==="menu"&&Un("menu");let e=i.key;if(!ne("lib").hidden){(e==="Escape"||e==="Backspace")&&(i.preventDefault(),q0());return}if(he==="intro"&&["Enter"," ","Escape"].includes(e))return i.preventDefault(),$0();if(he==="cards"&&["Enter"," "].includes(e)){i.preventDefault(),i.repeat||V0();return}if(e==="Enter"&&!i.repeat&&H0&&!(document.activeElement instanceof HTMLButtonElement))return i.preventDefault(),he==="pause"?$c():ov();if(e==="Escape"&&!i.repeat)return i.preventDefault(),he==="play"?pd():$c();he==="play"&&(["ArrowLeft","ArrowRight","a","A","d","D"].includes(e)?(i.preventDefault(),Va(["ArrowLeft","a","A"].includes(e)?-1:1)):[" ","Enter","ArrowUp","w","W"].includes(e)&&(i.preventDefault(),i.repeat||K0()))});var av=()=>{Y0.forEach(i=>i()),pd()};addEventListener("blur",av);document.addEventListener("visibilitychange",()=>{document.hidden&&av(),ol=0});(async()=>{try{$m(),await aw(),Iy=ry(Fo,De),uw(),Ro(0),Ho("city"),k0(),Zc();let i=["walker","walker","walker","runner","runner","brute","crawler","inspector","guard","bride"].map(sl);for(let e of["g_head","g_arm","g_leg","g_chest"])ni(e,0,-9,30,0,0,0);ad(),ld(16),Cn.compile(De,Pt),Cn.render(De,Pt),i.forEach(Ai);for(let e of Bo)e.life=0;ne("loading").remove(),setTimeout(ay,1200),requestAnimationFrame(sv),window.NIS={met:es,openLib:X0,closeLib:q0,MON:W0,deal:Yc,startNow:V0,newCrew:cd,seats:hd,theOthers:ay,LOST:Vo,dying:Bi,decs:ui,bl:Ui,splash:Cc,SPLASH:B0,dyingNear:e=>Bi.filter(t=>Math.hypot(t.o.position.x-e.x,t.o.position.z-e.z)<1.1).length,rage:Gy,loadBase:wy,playOutro:tv,EN:Le,get men(){return qn},on:rl,FEAST:a0,hitAny:Yr,get world(){return jt},tyres:un,drops:si,L:Vm,begin:qc,pause:pd,resume:$c,toMenu:ad,playIntro:Qy,get mode(){return he},get it(){return Fe},step:ld,render:()=>Cn.render(De,Pt),R:Cn,scene:De,cam:Pt,hero:oe,flock:Ze,zs:_t,A:Jm,save:Jt,setPlace:Ho,get boss(){return je}}}catch(i){console.error(i),ne("loading").innerHTML='<b>Could not start the game.</b><small></small><a href="../flock/index.html">Play Flock 2.0 instead</a>',ne("loading").querySelector("small").textContent=String(i&&i.message||i)}})();})();
