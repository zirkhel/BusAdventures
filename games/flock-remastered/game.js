(()=>{var yy=Object.defineProperty;var Xd=(n,e)=>{for(var t in e)yy(n,t,{get:e[t],enumerable:!0})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Bb=0,Cp=1,zb=2;var Ca=1,Gb=2,zo=3,$i=0,hi=1,At=2,La=0,Xr=1,Qi=2,Lp=3,Pp=4,Pu=5;var Pa=100,Hb=101,Vb=102,Wb=103,qb=104,Xb=200,Iu=201,Kb=202,jb=203,Ip=204,lc=205,Yb=206,Jb=207,Zb=208,$b=209,Qb=210,ex=211,tx=212,nx=213,ix=214,ru=0,au=1,ou=2,_o=3,lu=4,cu=5,hu=6,uu=7,Np=0,sx=1,rx=2,Is=0,Dp=1,Fp=2,Op=3,cc=4,Up=5,kp=6,Bp=7,_p="attached",ax="detached",zp=300,br=301,Kr=302,hc=303,uc=304,Ur=1e3,Yi=1001,yo=1002,It=1003,Go=1004;var fc=1005;var Qt=1006,Nu=1007;var Ns=1008;var yi=1009,Gp=1010,Hp=1011,Ho=1012,Du=1013,bs=1014,ui=1015,Mi=1016,Fu=1017,Ou=1018,Ia=1020,Vp=35902,Wp=35899,qp=1021,Xp=1022,es=1023,Cs=1026,Ds=1027,Uu=1028,ku=1029,jr=1030,Bu=1031;var zu=1033,dc=33776,pc=33777,mc=33778,gc=33779,Gu=35840,Hu=35841,Vu=35842,Wu=35843,qu=36196,Xu=37492,Ku=37496,ju=37488,Yu=37489,bc=37490,Ju=37491,Zu=37808,$u=37809,Qu=37810,ef=37811,tf=37812,nf=37813,sf=37814,rf=37815,af=37816,of=37817,lf=37818,cf=37819,hf=37820,uf=37821,ff=36492,df=36494,pf=36495,mf=36283,gf=36284,xc=36285,bf=36286,xf=2200,vf=2201,ox=2202,va=2300,_a=2301,iu=2302,yp=2303,ba=2400,xa=2401,kl=2402,_f=2500,lx=2501,Kp=0,vc=1,Vo=2,cx=3200;var yf=0,hx=1,xr="",Pt="srgb",ai="srgb-linear",Bl="linear",Mt="srgb";var su=7680;var ux=519,fx=512,dx=513,px=514,jp=515,mx=516,gx=517,Yp=518,Jp=519,Zp=35044;var $p="300 es",Ji=2e3,Mo=2001;function My(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Sy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sy.Float16Array=Float16Array);function wy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function So(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bx(){let n=So("canvas");return n.style.display="block",n}var j0={},wo=null;function zl(...n){let e="THREE."+n.shift();wo?wo("log",e,...n):console.log(e,...n)}function xx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Fe(...n){n=xx(n);let e="THREE."+n.shift();if(wo)wo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ve(...n){n=xx(n);let e="THREE."+n.shift();if(wo)wo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Zi(...n){let e=n.join(" ");e in j0||(j0[e]=!0,Fe(...n))}function vx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var _x={[ru]:ru,[ou]:hu,[lu]:lu,[_o]:cu,[au]:au,[hu]:ou,[uu]:uu,[cu]:_o},gs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Y0=1234567,Ol=Math.PI/180,ya=180/Math.PI;function Fs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]+"-"+qn[e&255]+qn[e>>8&255]+"-"+qn[e>>16&15|64]+qn[e>>24&255]+"-"+qn[t&63|128]+qn[t>>8&255]+"-"+qn[t>>16&255]+qn[t>>24&255]+qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function Qp(n,e){return(n%e+e)%e}function Ty(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ay(n,e,t){return n!==e?(t-n)/(e-n):0}function Ul(n,e,t){return(1-t)*n+t*e}function Ey(n,e,t,i){return Ul(n,e,1-Math.exp(-t*i))}function Ry(n,e=1){return e-Math.abs(Qp(n,e*2)-e)}function Cy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ly(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Py(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Iy(n,e){return n+Math.random()*(e-n)}function Ny(n){return n*(.5-Math.random())}function Dy(n){n!==void 0&&(Y0=n);let e=Y0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fy(n){return n*Ol}function Oy(n){return n*ya}function Uy(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function ky(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function _c(n){return Math.pow(2,Math.floor(Math.log2(n)))}function By(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),f=r((e-i)/2),u=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*f,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*f,o*c);break;case"ZXZ":n.set(l*f,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*d,o*h,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function em(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Mf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function tm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Mf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Sf={DEG2RAD:Ol,RAD2DEG:ya,generateUUID:Fs,clamp:ct,euclideanModulo:Qp,mapLinear:Ty,inverseLerp:Ay,lerp:Ul,damp:Ey,pingpong:Ry,smoothstep:Cy,smootherstep:Ly,randInt:Py,randFloat:Iy,randFloatSpread:Ny,seededRandom:Dy,degToRad:Fy,radToDeg:Oy,isPowerOfTwo:Uy,ceilPowerOfTwo:ky,floorPowerOfTwo:_c,setQuaternionFromProperEuler:By,normalize:tm,denormalize:em},am=class am{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};am.prototype.isVector2=!0;var Oe=am,it=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==d||h!==p){let b=l*u+c*d+h*p+f*_;b<0&&(u=-u,d=-d,p=-p,_=-_,b=-b);let m=1-o;if(b<.9995){let v=Math.acos(b),S=Math.sin(v);m=Math.sin(m*v)/S,o=Math.sin(o*v)/S,l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+_*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},om=class om{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(J0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(J0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Kd.copy(this).projectOnVector(e),this.sub(Kd)}reflect(e){return this.sub(Kd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};om.prototype.isVector3=!0;var N=om,Kd=new N,J0=new it,lm=class lm{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],_=s[0],b=s[3],m=s[6],v=s[1],S=s[4],w=s[7],R=s[2],M=s[5],x=s[8];return r[0]=a*_+o*v+l*R,r[3]=a*b+o*S+l*M,r[6]=a*m+o*w+l*x,r[1]=c*_+h*v+f*R,r[4]=c*b+h*S+f*M,r[7]=c*m+h*w+f*x,r[2]=u*_+d*v+p*R,r[5]=u*b+d*S+p*M,r[8]=u*m+d*w+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=t*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jd.makeScale(e,t)),this}rotate(e){return Zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jd.makeRotation(-e)),this}translate(e,t){return Zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};lm.prototype.isMatrix3=!0;var Je=lm,jd=new Je,Z0=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$0=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zy(){let n={enabled:!0,workingColorSpace:ai,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=vo(s.r),s.g=vo(s.g),s.b=vo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xr?Bl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ai]:{primaries:e,whitePoint:i,transfer:Bl,toXYZ:Z0,fromXYZ:$0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:Z0,fromXYZ:$0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),n}var rt=zy();function lr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var eo,fu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{eo===void 0&&(eo=So("canvas")),eo.width=e.width,eo.height=e.height;let s=eo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=eo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=So("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=lr(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(lr(t[i]/255)*255):t[i]=lr(t[i]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gy=0,To=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=Fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yd(s[a].image)):r.push(Yd(s[a]))}else r=Yd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Yd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var Hy=0,Jd=new N,Mn=class n extends gs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Yi,s=Yi,r=Qt,a=Ns,o=es,l=yi,c=n.DEFAULT_ANISOTROPY,h=xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hy++}),this.uuid=Fs(),this.name="",this.source=new To(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jd).x}get height(){return this.source.getSize(Jd).y}get depth(){return this.source.getSize(Jd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ur:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ur:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=zp;Mn.DEFAULT_ANISOTROPY=1;var cm=class cm{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],_=l[2],b=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-b)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+b)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,w=(d+1)/2,R=(m+1)/2,M=(h+u)/4,x=(f+_)/4,E=(p+b)/4;return S>w&&S>R?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=M/i,r=x/i):w>R?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=M/s,r=E/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=x/r,s=E/r),this.set(i,s,r,t),this}let v=Math.sqrt((b-p)*(b-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(b-p)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cm.prototype.isVector4=!0;var bt=cm,du=class extends gs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new To(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends du{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Gl=class extends Mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pu=class extends Mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Lu=class Lu{constructor(e,t,i,s,r,a,o,l,c,h,f,u,d,p,_,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,f,u,d,p,_,b)}set(e,t,i,s,r,a,o,l,c,h,f,u,d,p,_,b){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=_,m[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/to.setFromMatrixColumn(e,0).length(),r=1/to.setFromMatrixColumn(e,1).length(),a=1/to.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,_=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,_=c*f;t[0]=u+_*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,_=c*f;t[0]=u-_*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,_=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+_,t[1]=l*f,t[5]=_*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-_*f}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+_,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vy,e,Wy)}lookAt(e,t,i){let s=this.elements;return Di.subVectors(e,t),Di.lengthSq()===0&&(Di.z=1),Di.normalize(),Ir.crossVectors(i,Di),Ir.lengthSq()===0&&(Math.abs(i.z)===1?Di.x+=1e-4:Di.z+=1e-4,Di.normalize(),Ir.crossVectors(i,Di)),Ir.normalize(),wh.crossVectors(Di,Ir),s[0]=Ir.x,s[4]=wh.x,s[8]=Di.x,s[1]=Ir.y,s[5]=wh.y,s[9]=Di.y,s[2]=Ir.z,s[6]=wh.z,s[10]=Di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],_=i[6],b=i[10],m=i[14],v=i[3],S=i[7],w=i[11],R=i[15],M=s[0],x=s[4],E=s[8],P=s[12],L=s[1],O=s[5],k=s[9],F=s[13],G=s[2],q=s[6],$=s[10],W=s[14],ee=s[3],X=s[7],te=s[11],Se=s[15];return r[0]=a*M+o*L+l*G+c*ee,r[4]=a*x+o*O+l*q+c*X,r[8]=a*E+o*k+l*$+c*te,r[12]=a*P+o*F+l*W+c*Se,r[1]=h*M+f*L+u*G+d*ee,r[5]=h*x+f*O+u*q+d*X,r[9]=h*E+f*k+u*$+d*te,r[13]=h*P+f*F+u*W+d*Se,r[2]=p*M+_*L+b*G+m*ee,r[6]=p*x+_*O+b*q+m*X,r[10]=p*E+_*k+b*$+m*te,r[14]=p*P+_*F+b*W+m*Se,r[3]=v*M+S*L+w*G+R*ee,r[7]=v*x+S*O+w*q+R*X,r[11]=v*E+S*k+w*$+R*te,r[15]=v*P+S*F+w*W+R*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],_=e[7],b=e[11],m=e[15],v=l*d-c*u,S=o*d-c*f,w=o*u-l*f,R=a*d-c*h,M=a*u-l*h,x=a*f-o*h;return t*(_*v-b*S+m*w)-i*(p*v-b*R+m*M)+s*(p*S-_*R+m*x)-r*(p*w-_*M+b*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],_=e[13],b=e[14],m=e[15],v=t*o-i*a,S=t*l-s*a,w=t*c-r*a,R=i*l-s*o,M=i*c-r*o,x=s*c-r*l,E=h*_-f*p,P=h*b-u*p,L=h*m-d*p,O=f*b-u*_,k=f*m-d*_,F=u*m-d*b,G=v*F-S*k+w*O+R*L-M*P+x*E;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/G;return e[0]=(o*F-l*k+c*O)*q,e[1]=(s*k-i*F-r*O)*q,e[2]=(_*x-b*M+m*R)*q,e[3]=(u*M-f*x-d*R)*q,e[4]=(l*L-a*F-c*P)*q,e[5]=(t*F-s*L+r*P)*q,e[6]=(b*w-p*x-m*S)*q,e[7]=(h*x-u*w+d*S)*q,e[8]=(a*k-o*L+c*E)*q,e[9]=(i*L-t*k-r*E)*q,e[10]=(p*M-_*w+m*v)*q,e[11]=(f*w-h*M-d*v)*q,e[12]=(o*P-a*O-l*E)*q,e[13]=(t*O-i*P+s*E)*q,e[14]=(_*S-p*R-b*v)*q,e[15]=(h*R-f*S+u*v)*q,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,_=a*h,b=a*f,m=o*f,v=l*c,S=l*h,w=l*f,R=i.x,M=i.y,x=i.z;return s[0]=(1-(_+m))*R,s[1]=(d+w)*R,s[2]=(p-S)*R,s[3]=0,s[4]=(d-w)*M,s[5]=(1-(u+m))*M,s[6]=(b+v)*M,s[7]=0,s[8]=(p+S)*x,s[9]=(b-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=to.set(s[0],s[1],s[2]).length(),o=to.set(s[4],s[5],s[6]).length(),l=to.set(s[8],s[9],s[10]).length();r<0&&(a=-a),us.copy(this);let c=1/a,h=1/o,f=1/l;return us.elements[0]*=c,us.elements[1]*=c,us.elements[2]*=c,us.elements[4]*=h,us.elements[5]*=h,us.elements[6]*=h,us.elements[8]*=f,us.elements[9]*=f,us.elements[10]*=f,t.setFromRotationMatrix(us),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Ji,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Ji)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Mo)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ji,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Ji)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Mo)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Lu.prototype.isMatrix4=!0;var ke=Lu,to=new N,us=new ke,Vy=new N(0,0,0),Wy=new N(1,1,1),Ir=new N,wh=new N,Di=new N,Q0=new ke,eb=new it,cr=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Q0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Q0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eb.setFromEuler(this),this.setFromQuaternion(eb,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cr.DEFAULT_ORDER="XYZ";var Hl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qy=0,tb=new N,no=new it,nr=new ke,Th=new N,Sl=new N,Xy=new N,Ky=new it,nb=new N(1,0,0),ib=new N(0,1,0),sb=new N(0,0,1),rb={type:"added"},jy={type:"removed"},io={type:"childadded",child:null},Zd={type:"childremoved",child:null},$d=!0,Qd=!0,jt=class n extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new cr,i=new it,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Je}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=$d,this.matrixWorldAutoUpdate=Qd,this.matrixWorldNeedsUpdate=!1,this.layers=new Hl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.multiply(no),this}rotateOnWorldAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.premultiply(no),this}rotateX(e){return this.rotateOnAxis(nb,e)}rotateY(e){return this.rotateOnAxis(ib,e)}rotateZ(e){return this.rotateOnAxis(sb,e)}translateOnAxis(e,t){return tb.copy(e).applyQuaternion(this.quaternion),this.position.add(tb.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nb,e)}translateY(e){return this.translateOnAxis(ib,e)}translateZ(e){return this.translateOnAxis(sb,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Th.copy(e):Th.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(Sl,Th,this.up):nr.lookAt(Th,Sl,this.up),this.quaternion.setFromRotationMatrix(nr),s&&(nr.extractRotation(s.matrixWorld),no.setFromRotationMatrix(nr),this.quaternion.premultiply(no.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rb),io.child=e,this.dispatchEvent(io),io.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jy),Zd.child=e,this.dispatchEvent(Zd),Zd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rb),io.child=e,this.dispatchEvent(io),io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,e,Xy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,Ky,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$d}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$d=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qd=e}};jt.DEFAULT_UP=new N(0,1,0);var Vt=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yy={type:"move"},Ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let b=t.getJointPose(_,i),m=this._getHandJoint(c,_);b!==null&&(m.matrix.fromArray(b.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=b.radius),m.visible=b!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},yx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},fa={h:0,s:0,l:0};function ep(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var we=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=rt.workingColorSpace){if(e=Qp(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ep(a,r,e+1/3),this.g=ep(a,r,e),this.b=ep(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function i(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let i=yx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}copyLinearToSRGB(e){return this.r=vo(e.r),this.g=vo(e.g),this.b=vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return rt.workingToColorSpace(Xn.copy(this),e),Math.round(ct(Xn.r*255,0,255))*65536+Math.round(ct(Xn.g*255,0,255))*256+Math.round(ct(Xn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Xn.copy(this),t);let i=Xn.r,s=Xn.g,r=Xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=Pt){rt.workingToColorSpace(Xn.copy(this),e);let t=Xn.r,i=Xn.g,s=Xn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+t,fs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(fs),e.getHSL(fa),fs.s===0&&(fs.h=fa.h),fa.s===0&&(fa.h=fs.h);let i=Ul(fs.h,fa.h,t),s=Ul(fs.s,fa.s,t),r=Ul(fs.l,fa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new we;we.NAMES=yx;var Vl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new we(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kr=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cr,this.environmentIntensity=1,this.environmentRotation=new cr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ds=new N,ir=new N,tp=new N,sr=new N,so=new N,ro=new N,ab=new N,np=new N,ip=new N,sp=new N,rp=new bt,ap=new bt,op=new bt,Eo=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ds.subVectors(e,t),s.cross(ds);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ds.subVectors(s,t),ir.subVectors(i,t),tp.subVectors(e,t);let a=ds.dot(ds),o=ds.dot(ir),l=ds.dot(tp),c=ir.dot(ir),h=ir.dot(tp),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,sr)===null?!1:sr.x>=0&&sr.y>=0&&sr.x+sr.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,sr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,sr.x),l.addScaledVector(a,sr.y),l.addScaledVector(o,sr.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return rp.setScalar(0),ap.setScalar(0),op.setScalar(0),rp.fromBufferAttribute(e,t),ap.fromBufferAttribute(e,i),op.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(rp,r.x),a.addScaledVector(ap,r.y),a.addScaledVector(op,r.z),a}static isFrontFacing(e,t,i,s){return ds.subVectors(i,t),ir.subVectors(e,t),ds.cross(ir).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ds.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),ds.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;so.subVectors(s,i),ro.subVectors(r,i),np.subVectors(e,i);let l=so.dot(np),c=ro.dot(np);if(l<=0&&c<=0)return t.copy(i);ip.subVectors(e,s);let h=so.dot(ip),f=ro.dot(ip);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(so,a);sp.subVectors(e,r);let d=so.dot(sp),p=ro.dot(sp);if(p>=0&&d<=p)return t.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(ro,o);let b=h*p-d*f;if(b<=0&&f-h>=0&&d-p>=0)return ab.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(ab,o);let m=1/(b+_+u);return a=_*m,o=u*m,t.copy(i).addScaledVector(so,a).addScaledVector(ro,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ps.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ps.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ps.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ps):ps.fromBufferAttribute(r,a),ps.applyMatrix4(e.matrixWorld),this.expandByPoint(ps);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ah.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ah.copy(i.boundingBox)),Ah.applyMatrix4(e.matrixWorld),this.union(Ah)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ps),ps.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wl),Eh.subVectors(this.max,wl),ao.subVectors(e.a,wl),oo.subVectors(e.b,wl),lo.subVectors(e.c,wl),!lp(Jy,ao,oo,lo,Eh)))return!1;Nr.subVectors(oo,ao),Dr.subVectors(lo,oo),da.subVectors(ao,lo);let t=[0,-Nr.z,Nr.y,0,-Dr.z,Dr.y,0,-da.z,da.y,Nr.z,0,-Nr.x,Dr.z,0,-Dr.x,da.z,0,-da.x,-Nr.y,Nr.x,0,-Dr.y,Dr.x,0,-da.y,da.x,0];return lp(t,ao,oo,lo,Eh)?(Rh.crossVectors(Nr,Dr),t=[Rh.x,Rh.y,Rh.z],lp(t,ao,oo,lo,Eh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ps).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ps).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rr=[new N,new N,new N,new N,new N,new N,new N,new N],ps=new N,Ah=new zn,ao=new N,oo=new N,lo=new N,Nr=new N,Dr=new N,da=new N,wl=new N,Eh=new N,Rh=new N,pa=new N,Jy=[1,0,0,0,1,0,0,0,1];function lp(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){pa.fromArray(n,r);let o=s.x*Math.abs(pa.x)+s.y*Math.abs(pa.y)+s.z*Math.abs(pa.z),l=e.dot(pa),c=t.dot(pa),h=i.dot(pa);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var un=new N,Ch=new Oe,Zy=0,fn=class extends gs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zp,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=e!==void 0?Mf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ch.fromBufferAttribute(this,t),Ch.applyMatrix3(e),this.setXY(t,Ch.x,Ch.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):em(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tm(e,this.array)}};var Ro=class extends fn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Co=class extends fn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Wt=class extends fn{constructor(e,t,i){super(new Float32Array(e),t,i)}},$y=new zn,Tl=new N,cp=new N,vi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$y.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tl.subVectors(e,this.center);let t=Tl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Tl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tl.copy(e.center).add(cp)),this.expandByPoint(Tl.copy(e.center).sub(cp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qy=0,ji=new ke,hp=new jt,co=new N,Fi=new zn,Al=new zn,As=new N,Lh=new N,Ph=new N,an=class n extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(My(e)?Co:Ro)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ji.makeRotationFromQuaternion(e),this.applyMatrix4(ji),this}rotateX(e){return ji.makeRotationX(e),this.applyMatrix4(ji),this}rotateY(e){return ji.makeRotationY(e),this.applyMatrix4(ji),this}rotateZ(e){return ji.makeRotationZ(e),this.applyMatrix4(ji),this}translate(e,t,i){return ji.makeTranslation(e,t,i),this.applyMatrix4(ji),this}scale(e,t,i){return ji.makeScale(e,t,i),this.applyMatrix4(ji),this}lookAt(e){return hp.lookAt(e),hp.updateMatrix(),this.applyMatrix4(hp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Lh.addVectors(this.boundingBox.min,Fi.min),Ph.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(Lh),this.boundingBox.expandByPoint(Ph)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Fi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Al.setFromBufferAttribute(o),this.morphTargetsRelative?(Lh.addVectors(Fi.min,Al.min),Ph.addVectors(Fi.max,Al.max),Fi.expandByPoint(Lh),Fi.expandByPoint(Ph)):(Fi.expandByPoint(Al.min),Fi.expandByPoint(Al.max))}Fi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)As.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(As));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)As.fromBufferAttribute(o,c),l&&(co.fromBufferAttribute(e,c),As.add(co)),s=Math.max(s,i.distanceToSquared(As))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new fn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new N,l[P]=new N;let h=new N,f=new N,u=new N,d=new Oe,p=new Oe,_=new Oe,b=new N,m=new N;function v(P,L,O){c[P]=c[L]=c[O]=1,h.fromBufferAttribute(i,P),f.fromBufferAttribute(i,L),u.fromBufferAttribute(i,O),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,L),_.fromBufferAttribute(r,O),f.sub(h),u.sub(h),p.sub(d),_.sub(d);let k=1/(p.x*_.y-_.x*p.y);isFinite(k)&&(b.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(k),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(k),o[P].add(b),o[L].add(b),o[O].add(b),l[P].add(m),l[L].add(m),l[O].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,L=S.length;P<L;++P){let O=S[P],k=O.start,F=O.count;for(let G=k,q=Math.min(e.count,k+F);G<q;G+=3)v(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let w=new N,R=new N,M=new N,x=new N;function E(P){M.fromBufferAttribute(s,P),x.copy(M);let L=o[P];w.copy(L),w.sub(M.multiplyScalar(M.dot(L))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),R.crossVectors(x,L);let k=R.dot(l[P])<0?-1:1;a.setXYZW(P,w.x,w.y,w.z,k)}for(let P=0,L=i.count;P<L;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,f=new N;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),_=e.getX(u+1),b=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,b),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,b),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(b,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)As.fromBufferAttribute(e,t),As.normalize(),e.setXYZ(t,As.x,As.y,As.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let _=0,b=l.length;_<b;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new fn(u,h,f)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ma=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zp,this.updateRanges=[],this.version=0,this.uuid=Fs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ob(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ob(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function ob(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Fs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ri=new N,Br=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Mf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){zl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){zl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):em(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tm(e,this.data.array)}},up=new N,e1=new N,t1=new Je,ms=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=up.subVectors(i,t).cross(e1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(up),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||t1.getNormalMatrix(e),s=this.coplanarPoint(up).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},n1=0,oi=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=Xr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ip,this.blendDst=lc,this.blendEquation=Pa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ux,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=su,this.stencilZFail=su,this.stencilZPass=su,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new we().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ms().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Oi=class extends oi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ho,El=new N,uo=new N,fo=new N,po=new Oe,Rl=new Oe,Mx=new ke,Ih=new N,Cl=new N,Nh=new N,lb=new Oe,fp=new Oe,cb=new Oe,dn=class extends jt{constructor(e=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",ho===void 0){ho=new an;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ma(t,5);ho.setIndex([0,1,2,0,2,3]),ho.setAttribute("position",new Br(i,3,0,!1)),ho.setAttribute("uv",new Br(i,2,3,!1))}this.geometry=ho,this.material=e,this.center=new Oe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),uo.setFromMatrixScale(this.matrixWorld),Mx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&uo.multiplyScalar(-fo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Dh(Ih.set(-.5,-.5,0),fo,a,uo,s,r),Dh(Cl.set(.5,-.5,0),fo,a,uo,s,r),Dh(Nh.set(.5,.5,0),fo,a,uo,s,r),lb.set(0,0),fp.set(1,0),cb.set(1,1);let o=e.ray.intersectTriangle(Ih,Cl,Nh,!1,El);if(o===null&&(Dh(Cl.set(-.5,.5,0),fo,a,uo,s,r),fp.set(0,1),o=e.ray.intersectTriangle(Ih,Nh,Cl,!1,El),o===null))return;let l=e.ray.origin.distanceTo(El);l<e.near||l>e.far||t.push({distance:l,point:El.clone(),uv:Eo.getInterpolation(El,Ih,Cl,Nh,lb,fp,cb,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Dh(n,e,t,i,s,r){po.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Rl.x=r*po.x-s*po.y,Rl.y=s*po.x+r*po.y):Rl.copy(po),n.copy(e),n.x+=Rl.x,n.y+=Rl.y,n.applyMatrix4(Mx)}var ar=new N,dp=new N,Fh=new N,Oh=new N,Sa=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ar)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ar.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ar.copy(this.origin).addScaledVector(this.direction,t),ar.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){dp.copy(e).add(t).multiplyScalar(.5),Fh.copy(t).sub(e).normalize(),Oh.copy(this.origin).sub(dp);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fh),o=Oh.dot(this.direction),l=-Oh.dot(Fh),c=Oh.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(dp).addScaledVector(Fh,u),d}intersectSphere(e,t){if(e.radius<0)return null;ar.subVectors(e.center,this.origin);let i=ar.dot(this.direction),s=ar.dot(ar)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ar)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,_=t.y-a.y,b=t.z-a.z,m=i.x-a.x,v=i.y-a.y,S=i.z-a.z,w=Math.abs(l),R=Math.abs(c),M=Math.abs(h),x,E,P,L,O,k,F,G,q,$,W,ee;if(w>=R&&w>=M?(P=l,k=f,q=p,ee=m,l>=0?(x=c,E=h,L=u,O=d,F=_,G=b,$=v,W=S):(x=h,E=c,L=d,O=u,F=b,G=_,$=S,W=v)):R>=M?(P=c,k=u,q=_,ee=v,c>=0?(x=h,E=l,L=d,O=f,F=b,G=p,$=S,W=m):(x=l,E=h,L=f,O=d,F=p,G=b,$=m,W=S)):(P=h,k=d,q=b,ee=S,h>=0?(x=l,E=c,L=f,O=u,F=p,G=_,$=m,W=v):(x=c,E=l,L=u,O=f,F=_,G=p,$=v,W=m)),P===0)return null;let X=x/P,te=E/P,Se=1/P,Ae=L-X*k,ut=O-te*k,Z=F-X*q,ve=G-te*q,Ce=$-X*ee,He=W-te*ee,_e=Ce*ve-He*Z,et=Ae*He-ut*Ce,cn=Z*ut-ve*Ae;if(s){if(_e<0||et<0||cn<0)return null}else if((_e<0||et<0||cn<0)&&(_e>0||et>0||cn>0))return null;let We=_e+et+cn;if(We===0)return null;let wt=Se*(_e*k+et*q+cn*ee);return(We>0?wt<0:wt>0)?null:this.at(wt/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cr,this.combine=Np,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hb=new ke,ma=new Sa,Uh=new vi,ub=new N,kh=new N,Bh=new N,zh=new N,fb=new N,db=new N,pb=new N,Gh=new Oe,Hh=new Oe,Vh=new Oe,pp=new bt,Wh=new bt,mb=new N,qh=new N,ht=class extends jt{constructor(e=new an,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Wh.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(pp.fromBufferAttribute(a[c],t),o?Wh.addScaledVector(pp,f):Wh.addScaledVector(pp.sub(i),f))}i.add(Wh)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Uh.copy(i.boundingSphere),Uh.applyMatrix4(r),ma.copy(e.ray).recast(e.near),!(Uh.containsPoint(ma.origin)===!1&&(ma.intersectSphere(Uh,ub)===null||ma.origin.distanceToSquared(ub)>(e.far-e.near)**2))&&(hb.copy(r).invert(),ma.copy(e.ray).applyMatrix4(hb),!(i.boundingBox!==null&&ma.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ma)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let b=u[p],m=a[b.materialIndex],v=Math.max(b.start,d.start),S=Math.min(o.count,Math.min(b.start+b.count,d.start+d.count));for(let w=v,R=S;w<R;w+=3){let M=o.getX(w),x=o.getX(w+1),E=o.getX(w+2);s=Xh(this,m,e,i,c,h,f,M,x,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=b.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let b=p,m=_;b<m;b+=3){let v=o.getX(b),S=o.getX(b+1),w=o.getX(b+2);s=Xh(this,a,e,i,c,h,f,v,S,w),s&&(s.faceIndex=Math.floor(b/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let b=u[p],m=a[b.materialIndex],v=Math.max(b.start,d.start),S=Math.min(l.count,Math.min(b.start+b.count,d.start+d.count));for(let w=v,R=S;w<R;w+=3){let M=w,x=w+1,E=w+2;s=Xh(this,m,e,i,c,h,f,M,x,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=b.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let b=p,m=_;b<m;b+=3){let v=b,S=b+1,w=b+2;s=Xh(this,a,e,i,c,h,f,v,S,w),s&&(s.faceIndex=Math.floor(b/3),t.push(s))}}}};function i1(n,e,t,i,s,r,a,o){let l;if(e.side===hi?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===$i,o),l===null)return null;qh.copy(o),qh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(qh);return c<t.near||c>t.far?null:{distance:c,point:qh.clone(),object:n}}function Xh(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,kh),n.getVertexAttribute("position",l,Bh),n.getVertexAttribute("position",c,zh);let h=i1(n,e,t,i,kh,Bh,zh,mb);if(h){let f=new N;Eo.getBarycoord(mb,kh,Bh,zh,f),s&&(n.getVertexAttribute("uv",o,Gh),n.getVertexAttribute("uv",l,Hh),n.getVertexAttribute("uv",c,Vh),h.uv=new Oe().addScaledVector(Gh,f.x).addScaledVector(Hh,f.y).addScaledVector(Vh,f.z)),r&&(n.getVertexAttribute("uv1",o,Gh),n.getVertexAttribute("uv1",l,Hh),n.getVertexAttribute("uv1",c,Vh),h.uv1=new Oe().addScaledVector(Gh,f.x).addScaledVector(Hh,f.y).addScaledVector(Vh,f.z)),a&&(n.getVertexAttribute("normal",o,fb),n.getVertexAttribute("normal",l,db),n.getVertexAttribute("normal",c,pb),h.normal=new N().addScaledVector(fb,f.x).addScaledVector(db,f.y).addScaledVector(pb,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Eo.getNormal(kh,Bh,zh,u.normal),h.face=u,h.barycoord=f}return h}var Ll=new bt,gb=new bt,bb=new bt,xb=new bt,Pl=new bt,Kh=new N,mp=new vi,vb=new ke,gp=new Sa,Wl=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_p,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Kh),this.boundingBox.expandByPoint(Kh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Kh),this.boundingSphere.expandByPoint(Kh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mp.copy(this.boundingSphere),mp.applyMatrix4(s),e.ray.intersectsSphere(mp)!==!1&&(vb.copy(s).invert(),gp.copy(e.ray).applyMatrix4(vb),!(this.boundingBox!==null&&gp.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gp)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Pl.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Pl),i.x=Pl.x,i.y=Pl.y,i.z=Pl.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_p?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ax?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;gb.fromBufferAttribute(s.attributes.skinIndex,e),bb.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ll.copy(t),t.set(0,0,0,0)):(Ll.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ll.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=bb.getComponent(r);if(a!==0){let o=gb.getComponent(r);xb.copy(Ll).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(xb,a)}}return t.isVector4&&(t.w=Ll.w),t.applyMatrix4(this.bindMatrixInverse)}},Lo=class extends jt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Po=class extends Mn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=It,h=It,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_b=new ke,s1=new ke,ql=class n{constructor(e=[],t=[]){this.uuid=Fs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:s1;_b.multiplyMatrices(o,t[r]),_b.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Po(t,e,e,es,ui);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Fe("Skeleton: No bone found with UUID:",r),a=new Lo),this.bones.push(a),this.boneInverses.push(new ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},li=class extends fn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mo=new ke,yb=new ke,jh=[],Mb=new zn,r1=new ke,Il=new ht,Nl=new vi,Kn=class extends ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,r1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),Mb.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(Mb)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),Nl.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(Nl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Il.geometry=this.geometry,Il.material=this.material,Il.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nl.copy(this.boundingSphere),Nl.applyMatrix4(i),e.ray.intersectsSphere(Nl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mo),yb.multiplyMatrices(i,mo),Il.matrixWorld=yb,Il.raycast(e,jh);for(let a=0,o=jh.length;a<o;a++){let l=jh[a];l.instanceId=r,l.object=this,t.push(l)}jh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Po(new Float32Array(s*this.count),s,this.count,Uu,ui));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ga=new vi,a1=new Oe(.5,.5),Yh=new N,zr=class{constructor(e=new ms,t=new ms,i=new ms,s=new ms,r=new ms,a=new ms){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ji,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],b=r[10],m=r[11],v=r[12],S=r[13],w=r[14],R=r[15];if(s[0].setComponents(c-a,d-h,m-p,R-v).normalize(),s[1].setComponents(c+a,d+h,m+p,R+v).normalize(),s[2].setComponents(c+o,d+f,m+_,R+S).normalize(),s[3].setComponents(c-o,d-f,m-_,R-S).normalize(),i)s[4].setComponents(l,u,b,w).normalize(),s[5].setComponents(c-l,d-u,m-b,R-w).normalize();else if(s[4].setComponents(c-l,d-u,m-b,R-w).normalize(),t===Ji)s[5].setComponents(c+l,d+u,m+b,R+w).normalize();else if(t===Mo)s[5].setComponents(l,u,b,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ga.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ga.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ga)}intersectsSprite(e){ga.center.set(0,0,0);let t=a1.distanceTo(e.center);return ga.radius=.7071067811865476+t,ga.applyMatrix4(e.matrixWorld),this.intersectsSphere(ga)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Yh.x=s.normal.x>0?e.max.x:e.min.x,Yh.y=s.normal.y>0?e.max.y:e.min.y,Yh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sb=new ke,mu=class n{constructor(){this.coordinateSystem=Ji,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Sb.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new zr),i[s].setFromProjectionMatrix(Sb,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Io=class extends oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gu=new N,bu=new N,wb=new ke,Dl=new Sa,Jh=new vi,bp=new N,Tb=new N,wa=class extends jt{constructor(e=new an,t=new Io){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)gu.fromBufferAttribute(t,s-1),bu.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=gu.distanceTo(bu);e.setAttribute("lineDistance",new Wt(i,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jh.copy(i.boundingSphere),Jh.applyMatrix4(s),Jh.radius+=r,e.ray.intersectsSphere(Jh)===!1)return;wb.copy(s).invert(),Dl.copy(e.ray).applyMatrix4(wb);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=d,b=p-1;_<b;_+=c){let m=h.getX(_),v=h.getX(_+1),S=Zh(this,e,Dl,l,m,v,_);S&&t.push(S)}if(this.isLineLoop){let _=h.getX(p-1),b=h.getX(d),m=Zh(this,e,Dl,l,_,b,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=d,b=p-1;_<b;_+=c){let m=Zh(this,e,Dl,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Zh(this,e,Dl,l,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zh(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(gu.fromBufferAttribute(o,s),bu.fromBufferAttribute(o,r),t.distanceSqToSegment(gu,bu,bp,Tb)>i)return;bp.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(bp);if(!(c<e.near||c>e.far))return{distance:c,point:Tb.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Ab=new N,Eb=new N,Xl=class extends wa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Ab.fromBufferAttribute(t,s),Eb.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ab.distanceTo(Eb);e.setAttribute("lineDistance",new Wt(i,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Kl=class extends wa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},No=class extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rb=new ke,Mp=new Sa,$h=new vi,Qh=new N,jl=class extends jt{constructor(e=new an,t=new No){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$h.copy(i.boundingSphere),$h.applyMatrix4(s),$h.radius+=r,e.ray.intersectsSphere($h)===!1)return;Rb.copy(s).invert(),Mp.copy(e.ray).applyMatrix4(Rb);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,_=d;p<_;p++){let b=c.getX(p);Qh.fromBufferAttribute(f,b),Cb(Qh,b,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,_=d;p<_;p++)Qh.fromBufferAttribute(f,p),Cb(Qh,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cb(n,e,t,i,s,r,a){let o=Mp.distanceSqToPoint(n);if(o<t){let l=new N;Mp.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Yl=class extends Mn{constructor(e=[],t=br,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gr=class extends Mn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hr=class extends Mn{constructor(e,t,i=bs,s,r,a,o=It,l=It,c,h=Cs,f=1){if(h!==Cs&&h!==Ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new To(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Jl=class extends hr{constructor(e,t=bs,i=br,s,r,a=It,o=It,l,c=Cs){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zl=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Do=class n extends an{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(f,2));function p(_,b,m,v,S,w,R,M,x,E,P){let L=w/x,O=R/E,k=w/2,F=R/2,G=M/2,q=x+1,$=E+1,W=0,ee=0,X=new N;for(let te=0;te<$;te++){let Se=te*O-F;for(let Ae=0;Ae<q;Ae++){let ut=Ae*L-k;X[_]=ut*v,X[b]=Se*S,X[m]=G,c.push(X.x,X.y,X.z),X[_]=0,X[b]=0,X[m]=M>0?1:-1,h.push(X.x,X.y,X.z),f.push(Ae/x),f.push(1-te/E),W+=1}}for(let te=0;te<E;te++)for(let Se=0;Se<x;Se++){let Ae=u+Se+q*te,ut=u+Se+q*(te+1),Z=u+(Se+1)+q*(te+1),ve=u+(Se+1)+q*te;l.push(Ae,ut,ve),l.push(ut,Z,ve),ee+=6}o.addGroup(d,ee,P),d+=ee,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var $l=class n extends an{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,h=new Oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fo=class n extends an{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,_=[],b=i/2,m=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(d,2));function v(){let w=new N,R=new N,M=0,x=(t-e)/i;for(let E=0;E<=r;E++){let P=[],L=E/r,O=L*(t-e)+e;for(let k=0;k<=s;k++){let F=k/s,G=F*l+o,q=Math.sin(G),$=Math.cos(G);R.x=O*q,R.y=-L*i+b,R.z=O*$,f.push(R.x,R.y,R.z),w.set(q,x,$).normalize(),u.push(w.x,w.y,w.z),d.push(F,1-L),P.push(p++)}_.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let L=_[P][E],O=_[P+1][E],k=_[P+1][E+1],F=_[P][E+1];(e>0||P!==0)&&(h.push(L,O,F),M+=3),(t>0||P!==r-1)&&(h.push(O,k,F),M+=3)}c.addGroup(m,M,0),m+=M}function S(w){let R=p,M=new Oe,x=new N,E=0,P=w===!0?e:t,L=w===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,b*L,0),u.push(0,L,0),d.push(.5,.5),p++;let O=p;for(let k=0;k<=s;k++){let G=k/s*l+o,q=Math.cos(G),$=Math.sin(G);x.x=P*$,x.y=b*L,x.z=P*q,f.push(x.x,x.y,x.z),u.push(0,L,0),M.x=q*.5+.5,M.y=$*.5*L+.5,d.push(M.x,M.y),p++}for(let k=0;k<s;k++){let F=R+k,G=O+k;w===!0?h.push(G,G+1,F):h.push(G+1,G,F),E+=3}c.addGroup(m,E,w===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oo=class n extends Fo{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ql=class n extends an{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new N,w=new N,R=new N;for(let M=0;M<t.length;M+=3)d(t[M+0],S),d(t[M+1],w),d(t[M+2],R),l(S,w,R,v)}function l(v,S,w,R){let M=R+1,x=[];for(let E=0;E<=M;E++){x[E]=[];let P=v.clone().lerp(w,E/M),L=S.clone().lerp(w,E/M),O=M-E;for(let k=0;k<=O;k++)k===0&&E===M?x[E][k]=P:x[E][k]=P.clone().lerp(L,k/O)}for(let E=0;E<M;E++)for(let P=0;P<2*(M-E)-1;P++){let L=Math.floor(P/2);P%2===0?(u(x[E][L+1]),u(x[E+1][L]),u(x[E][L])):(u(x[E][L+1]),u(x[E+1][L+1]),u(x[E+1][L]))}}function c(v){let S=new N;for(let w=0;w<r.length;w+=3)S.x=r[w+0],S.y=r[w+1],S.z=r[w+2],S.normalize().multiplyScalar(v),r[w+0]=S.x,r[w+1]=S.y,r[w+2]=S.z}function h(){let v=new N;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let w=b(v)/2/Math.PI+.5,R=m(v)/Math.PI+.5;a.push(w,1-R)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let S=a[v+0],w=a[v+2],R=a[v+4],M=Math.max(S,w,R),x=Math.min(S,w,R);M>.9&&x<.1&&(S<.2&&(a[v+0]+=1),w<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,S){let w=v*3;S.x=e[w+0],S.y=e[w+1],S.z=e[w+2]}function p(){let v=new N,S=new N,w=new N,R=new N,M=new Oe,x=new Oe,E=new Oe;for(let P=0,L=0;P<r.length;P+=9,L+=6){v.set(r[P+0],r[P+1],r[P+2]),S.set(r[P+3],r[P+4],r[P+5]),w.set(r[P+6],r[P+7],r[P+8]),M.set(a[L+0],a[L+1]),x.set(a[L+2],a[L+3]),E.set(a[L+4],a[L+5]),R.copy(v).add(S).add(w).divideScalar(3);let O=b(R);_(M,L+0,v,O),_(x,L+2,S,O),_(E,L+4,w,O)}}function _(v,S,w,R){R<0&&v.x===1&&(a[S]=v.x-1),w.x===0&&w.z===0&&(a[S]=R/2/Math.PI+.5)}function b(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},ec=class n extends Ql{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ta=class n extends Ql{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var In=class n extends an{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],_=[],b=[];for(let m=0;m<h;m++){let v=m*u-a;for(let S=0;S<c;S++){let w=S*f-r;p.push(w,-v,0),_.push(0,0,1),b.push(S/o),b.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let S=v+c*m,w=v+c*(m+1),R=v+1+c*(m+1),M=v+1+c*m;d.push(S,w,M),d.push(w,R,M)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Na(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Lb(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Lb(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function jn(n){let e={};for(let t=0;t<n.length;t++){let i=Na(n[t]);for(let s in i)e[s]=i[s]}return e}function Lb(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function o1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function nm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Sx={clone:Na,merge:jn},l1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l1,this.fragmentShader=c1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Na(e.uniforms),this.uniformsGroups=o1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new we().setHex(s.value);break;case"v2":this.uniforms[i].value=new Oe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xu=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nn=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yf,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ci=class extends Nn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Zi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Zi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var vu=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_u=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Or(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function h1(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Pb(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=n[o+l]}return s}function u1(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var Ls=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yu=class extends Ls{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ba,endingEnd:ba}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xa:r=e,o=2*t-i;break;case kl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case xa:a=e,l=2*i-t;break;case kl:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),_=p*p,b=_*p,m=-u*b+2*u*_-u*p,v=(1+u)*b+(-1.5-2*u)*_+(-.5+u)*p+1,S=(-1-d)*b+(1.5+d)*_+.5*p,w=d*b-d*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+v*a[c+R]+S*a[l+R]+w*a[f+R];return r}},tc=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Mu=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Su=class extends Ls{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-t)/(s-t),_=1-p;for(let b=0;b!==o;++b)r[b]=a[c+b]*_+a[l+b]*p;return r}let u=o*2,d=e-1;for(let p=0;p!==o;++p){let _=a[c+p],b=a[l+p],m=d*u+p*2,v=f[m],S=f[m+1],w=e*u+p*2,R=h[w],M=h[w+1],x=d1(i,t,v,R,s);r[p]=wx(x,_,S,M,b)}return r}};function wx(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function f1(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function d1(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=wx(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=f1(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _i=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Or(t,this.TimeBufferType),this.values=Or(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Or(e.times,Array),values:Or(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Fl(e.settings)&&(i.settings={inTangents:Or(e.settings.inTangents,Array),outTangents:Or(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Su(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case va:t=this.InterpolantFactoryMethodDiscrete;break;case _a:t=this.InterpolantFactoryMethodLinear;break;case iu:t=this.InterpolantFactoryMethodSmooth;break;case yp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Fe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return iu;case this.InterpolantFactoryMethodBezier:return yp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Fl(this.settings)&&(Ib(this.settings.inTangents,e),Ib(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Fl(this.settings)&&(Nb(this.settings.inTangents,e),Nb(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&wy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===iu,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let _=t[f+p];if(_!==t[u+p]||_!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ib(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Nb(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=_a;var ur=class extends _i{constructor(e,t,i){super(e,t,i)}};ur.prototype.ValueTypeName="bool";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=va;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}};nc.prototype.ValueTypeName="color";var fr=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}};fr.prototype.ValueTypeName="number";var wu=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)it.slerpFlat(r,0,a,c-o,a,c,l);return r}},dr=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new wu(this.times,this.values,this.getValueSize(),e)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var pr=class extends _i{constructor(e,t,i){super(e,t,i)}};pr.prototype.ValueTypeName="string";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=va;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hr=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}};Hr.prototype.ValueTypeName="vector";var Aa=class{constructor(e="",t=-1,i=[],s=_f){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Fs(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(m1(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(_i.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=h1(l);l=Pb(l,1,h),c=Pb(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new fr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function p1(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fr;case"vector":case"vector2":case"vector3":case"vector4":return Hr;case"color":return nc;case"quaternion":return dr;case"bool":case"boolean":return ur;case"string":return pr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function m1(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=p1(n.type);if(n.times===void 0){let i=[],s=[];u1(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Fl(n.settings)&&(t.settings={inTangents:Or(n.settings.inTangents,Float32Array),outTangents:Or(n.settings.outTangents,Float32Array)}),t}var Rs={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Db(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Db(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Db(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Tu=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tx=new Tu,Ps=class{constructor(e){this.manager=e!==void 0?e:Tx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var or={},Sp=class extends Error{constructor(e,t){super(e),this.response=t}},Uo=class extends Ps{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Rs.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(or[e]!==void 0){or[e].push({onLoad:t,onProgress:i,onError:s});return}or[e]=[],or[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=or[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,_=0,b=new ReadableStream({start(m){v();function v(){f.read().then(({done:S,value:w})=>{if(S)m.close();else{_+=w.byteLength;let R=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let M=0,x=h.length;M<x;M++){let E=h[M];E.onProgress&&E.onProgress(R)}m.enqueue(w),v()}},S=>{m.error(S)})}}});return new Response(b)}else throw new Sp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Rs.add(`file:${e}`,c);let h=or[e];delete or[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=or[e];if(h===void 0)throw this.manager.itemError(e),c;delete or[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var go=new WeakMap,Au=class extends Ps{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Rs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=go.get(a);f===void 0&&(f=[],go.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=So("img");function l(){h(),t&&t(this);let f=go.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}go.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Rs.remove(`image:${e}`);let u=go.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}go.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Rs.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Vr=class extends Ps{constructor(e){super(e)}load(e,t,i,s){let r=new Mn,a=new Au(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ea=class extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ic=class extends Ea{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xp=new ke,Fb=new N,Ob=new N,ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fb.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fb),Ob.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ob),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){xp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(xp,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Mo||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eu=new N,tu=new it,Es=new N,sc=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(eu,tu,Es),Es.x===1&&Es.y===1&&Es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eu,tu,Es.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(eu,tu,Es),Es.x===1&&Es.y===1&&Es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eu,tu,Es.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fr=new N,Ub=new Oe,kb=new Oe,yn=class extends sc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ya*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ol*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ya*2*Math.atan(Math.tan(Ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z),Fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z)}getViewSize(e,t){return this.getViewBounds(e,Ub,kb),t.subVectors(kb,Ub)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ol*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wp=class extends ko{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=ya*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ra=class extends Ea{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new wp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Tp=class extends ko{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},Wr=class extends Ea{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Tp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},mr=class extends sc{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ap=class extends ko{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends Ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Ap}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},rc=class extends an{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var vp=new WeakMap,ac=class extends Ps{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Rs.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{vp.has(a)===!0?(s&&s(vp.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Rs.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),vp.set(l,c),Rs.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Rs.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var bo=-90,xo=1,Bo=class extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(bo,xo,e,t);s.layers=this.layers,this.add(s);let r=new yn(bo,xo,e,t);r.layers=this.layers,this.add(r);let a=new yn(bo,xo,e,t);a.layers=this.layers,this.add(a);let o=new yn(bo,xo,e,t);o.layers=this.layers,this.add(o);let l=new yn(bo,xo,e,t);l.layers=this.layers,this.add(l);let c=new yn(bo,xo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ji)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let b=!1;e.isWebGLRenderer===!0?b=e.state.buffers.depth.getReversed():b=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Eu=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ru=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){it.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let a=this._workIndex*r;it.multiplyQuaternionsFlat(e,a,e,t,e,i),it.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[i+o]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[i+a]*s}}},im="\\[\\]\\.:\\/",g1=new RegExp("["+im+"]","g"),sm="[^"+im+"]",b1="[^"+im.replace("\\.","")+"]",x1=/((?:WC+[\/:])*)/.source.replace("WC",sm),v1=/(WCOD+)?/.source.replace("WCOD",b1),_1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sm),y1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sm),M1=new RegExp("^"+x1+v1+_1+y1+"$"),S1=["material","materials","bones","map"],nu=["__proto__","constructor","prototype"],Ep=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g1,"")}static parseTrackName(e){let t=M1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);S1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(nu.includes(i)||nu.includes(t.objectIndex)||nu.includes(s)||nu.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Ep;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cu=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:ba,endingEnd:ba};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=vf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case lx:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case _f:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,a=i===ox;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===xf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(i?(s.endingStart=xa,s.endingEnd=xa):(e?s.endingStart=this.zeroSlopeAtStart?xa:ba:s.endingStart=kl,t?s.endingEnd=this.zeroSlopeAtEnd?xa:ba:s.endingEnd=kl),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=i,this}},w1=new Float32Array(1),oc=class extends gs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let f=0;f!==r;++f){let u=s[f],d=u.name,p=h.get(d);if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let _=t&&t._propertyBindings[f].binding.parsedPath;p=new Ru(Tt.create(i,d,_),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(i,e)}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,u=(e._localRoot||this._root).uuid;f.delete(u),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(i,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new tc(new Float32Array(2),new Float32Array(2),1,w1),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Aa.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=_f),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===i)return f;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Cu(this,a,t,i);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Aa.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s.get(i);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(i)}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a of i.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var hm=class hm{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};hm.prototype.isMatrix2=!0;var Rp=hm;function rm(n,e,t,i){let s=T1(i);switch(t){case qp:return n*e;case Uu:return n*e/s.components*s.byteLength;case ku:return n*e/s.components*s.byteLength;case jr:return n*e*2/s.components*s.byteLength;case Bu:return n*e*2/s.components*s.byteLength;case Xp:return n*e*3/s.components*s.byteLength;case es:return n*e*4/s.components*s.byteLength;case zu:return n*e*4/s.components*s.byteLength;case dc:case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mc:case gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hu:case Wu:return Math.max(n,16)*Math.max(e,8)/4;case Gu:case Vu:return Math.max(n,8)*Math.max(e,8)/2;case qu:case Xu:case ju:case Yu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ku:case bc:case Ju:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $u:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Qu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ef:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case tf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case nf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case sf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case rf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case af:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case of:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case lf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case cf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case hf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case uf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ff:case df:case pf:return Math.ceil(n/4)*Math.ceil(e/4)*16;case mf:case gf:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xc:case bf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T1(n){switch(n){case yi:case Gp:return{byteLength:1,components:1};case Ho:case Hp:case Mi:return{byteLength:2,components:1};case Fu:case Ou:return{byteLength:2,components:4};case bs:case Du:case ui:return{byteLength:4,components:1};case Vp:case Wp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kx(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function E1(n){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let _=u[d],b=u[p];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++d,u[d]=b)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let b=u[p];n.bufferSubData(h,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var R1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C1=`#ifdef USE_ALPHAHASH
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
#endif`,L1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D1=`#ifdef USE_AOMAP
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
#endif`,F1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O1=`#ifdef USE_BATCHING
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
#endif`,U1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G1=`#ifdef USE_IRIDESCENCE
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
#endif`,H1=`#ifdef USE_BUMPMAP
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
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Z1=`#define PI 3.141592653589793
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
} // validated`,$1=`vec3 transformedNormal = objectNormal;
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
#endif`,Q1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iM="gl_FragColor = linearToOutputTexel( gl_FragColor );",sM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rM=`#ifdef USE_ENVMAP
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
#endif`,aM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,oM=`#ifdef USE_ENVMAP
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
#endif`,lM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cM=`#ifdef USE_ENVMAP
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
#endif`,hM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pM=`#ifdef USE_GRADIENTMAP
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
}`,mM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vM=`#ifdef USE_ANISOTROPY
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
#endif`,_M=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,MM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,SM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wM=`PhysicalMaterial material;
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
#endif`,TM=`uniform sampler2D dfgLUT;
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
}`,AM=`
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
#endif`,EM=`#if defined( RE_IndirectDiffuse )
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
#endif`,RM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,CM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,LM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,PM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,FM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,OM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,UM=`#if defined( USE_POINTS_UV )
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
#endif`,kM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,BM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,GM=`#if defined( USE_MORPHCOLORS )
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
#endif`,HM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VM=`#ifdef USE_MORPHTARGETS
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
#endif`,WM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,XM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,KM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,JM=`#ifdef USE_NORMALMAP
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
#endif`,ZM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$M=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,QM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fS=`float getShadowMask() {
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
}`,dS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pS=`#ifdef USE_SKINNING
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
#endif`,mS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gS=`#ifdef USE_SKINNING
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
#endif`,bS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_S=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yS=`#ifdef USE_TRANSMISSION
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
#endif`,MS=`#ifdef USE_TRANSMISSION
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
#endif`,SS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ES=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RS=`uniform sampler2D t2D;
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
}`,CS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LS=`uniform float backgroundBlurriness;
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
}`,PS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NS=`#include <common>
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
}`,DS=`#if DEPTH_PACKING == 3200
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
}`,FS=`#define DISTANCE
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
}`,OS=`#define DISTANCE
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
}`,US=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BS=`uniform float scale;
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
}`,zS=`uniform vec3 diffuse;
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
}`,GS=`#include <common>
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
}`,HS=`uniform vec3 diffuse;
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
}`,VS=`#define LAMBERT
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
}`,WS=`#define LAMBERT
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
}`,qS=`#define MATCAP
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
}`,XS=`#define MATCAP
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
}`,KS=`#define NORMAL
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
}`,jS=`#define NORMAL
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
}`,YS=`#define PHONG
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
}`,JS=`#define PHONG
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
}`,ZS=`#define STANDARD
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
}`,$S=`#define STANDARD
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
}`,QS=`#define TOON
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
}`,ew=`#define TOON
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
}`,tw=`uniform float size;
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
}`,nw=`uniform vec3 diffuse;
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
}`,iw=`#include <common>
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
}`,sw=`uniform vec3 color;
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
}`,rw=`uniform float rotation;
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
}`,aw=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:R1,alphahash_pars_fragment:C1,alphamap_fragment:L1,alphamap_pars_fragment:P1,alphatest_fragment:I1,alphatest_pars_fragment:N1,aomap_fragment:D1,aomap_pars_fragment:F1,batching_pars_vertex:O1,batching_vertex:U1,begin_vertex:k1,beginnormal_vertex:B1,bsdfs:z1,iridescence_fragment:G1,bumpmap_pars_fragment:H1,clipping_planes_fragment:V1,clipping_planes_pars_fragment:W1,clipping_planes_pars_vertex:q1,clipping_planes_vertex:X1,color_fragment:K1,color_pars_fragment:j1,color_pars_vertex:Y1,color_vertex:J1,common:Z1,defaultnormal_vertex:$1,displacementmap_pars_vertex:Q1,displacementmap_vertex:eM,emissivemap_fragment:tM,emissivemap_pars_fragment:nM,colorspace_fragment:iM,colorspace_pars_fragment:sM,envmap_fragment:rM,envmap_common_pars_fragment:aM,envmap_pars_fragment:oM,envmap_pars_vertex:lM,envmap_physical_pars_fragment:vM,envmap_vertex:cM,fog_vertex:hM,fog_pars_vertex:uM,fog_fragment:fM,fog_pars_fragment:dM,gradientmap_pars_fragment:pM,lightmap_pars_fragment:mM,lights_lambert_fragment:gM,lights_lambert_pars_fragment:bM,lights_pars_begin:xM,lights_toon_fragment:_M,lights_toon_pars_fragment:yM,lights_phong_fragment:MM,lights_phong_pars_fragment:SM,lights_physical_fragment:wM,lights_physical_pars_fragment:TM,lights_fragment_begin:AM,lights_fragment_maps:EM,lights_fragment_end:RM,lightprobes_pars_fragment:CM,logdepthbuf_fragment:LM,logdepthbuf_pars_fragment:PM,logdepthbuf_pars_vertex:IM,logdepthbuf_vertex:NM,map_fragment:DM,map_pars_fragment:FM,map_particle_fragment:OM,map_particle_pars_fragment:UM,metalnessmap_fragment:kM,metalnessmap_pars_fragment:BM,morphinstance_vertex:zM,morphcolor_vertex:GM,morphnormal_vertex:HM,morphtarget_pars_vertex:VM,morphtarget_vertex:WM,normal_fragment_begin:qM,normal_fragment_maps:XM,normal_pars_fragment:KM,normal_pars_vertex:jM,normal_vertex:YM,normalmap_pars_fragment:JM,clearcoat_normal_fragment_begin:ZM,clearcoat_normal_fragment_maps:$M,clearcoat_pars_fragment:QM,iridescence_pars_fragment:eS,opaque_fragment:tS,packing:nS,premultiplied_alpha_fragment:iS,project_vertex:sS,dithering_fragment:rS,dithering_pars_fragment:aS,roughnessmap_fragment:oS,roughnessmap_pars_fragment:lS,shadowmap_pars_fragment:cS,shadowmap_pars_vertex:hS,shadowmap_vertex:uS,shadowmask_pars_fragment:fS,skinbase_vertex:dS,skinning_pars_vertex:pS,skinning_vertex:mS,skinnormal_vertex:gS,specularmap_fragment:bS,specularmap_pars_fragment:xS,tonemapping_fragment:vS,tonemapping_pars_fragment:_S,transmission_fragment:yS,transmission_pars_fragment:MS,uv_pars_fragment:SS,uv_pars_vertex:wS,uv_vertex:TS,worldpos_vertex:AS,background_vert:ES,background_frag:RS,backgroundCube_vert:CS,backgroundCube_frag:LS,cube_vert:PS,cube_frag:IS,depth_vert:NS,depth_frag:DS,distance_vert:FS,distance_frag:OS,equirect_vert:US,equirect_frag:kS,linedashed_vert:BS,linedashed_frag:zS,meshbasic_vert:GS,meshbasic_frag:HS,meshlambert_vert:VS,meshlambert_frag:WS,meshmatcap_vert:qS,meshmatcap_frag:XS,meshnormal_vert:KS,meshnormal_frag:jS,meshphong_vert:YS,meshphong_frag:JS,meshphysical_vert:ZS,meshphysical_frag:$S,meshtoon_vert:QS,meshtoon_frag:ew,points_vert:tw,points_frag:nw,shadow_vert:iw,shadow_frag:sw,sprite_vert:rw,sprite_frag:aw},Sc=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Yl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Do(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Na(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hi,blending:La});r.uniforms.tEquirect.value=t;let a=new ht(s,r),o=t.minFilter;return t.minFilter===Ns&&(t.minFilter=Qt),new Bo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Af=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Bo(1,10,null),this._boxMesh=new ht(new Do(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===br||e.mapping===Kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ex(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ax(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ex(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ax(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ef(n,e,t){return new Sc(n,{minFilter:Ns,generateMipmaps:e,type:Mi,colorSpace:ai,depthBuffer:t})}function Xo(n,e,t){return new tn({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:hi,blending:La,depthTest:!1,depthWrite:!1})}function Ax(n){return Xo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ex(n){return Xo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ow=256,Rx=256,lw=512,dm=class{constructor(e){this._cubeMapGenerator=new Af(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(_c(6/r),16),ow),o=Math.min(2*a,Rx),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ef(a,!1,!1),i.texture.minFilter=Qt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=cw());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===br||e.mapping===Kr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_c(s),Rx),lw);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ef(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function cw(){return Xo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xe={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Us={basic:{uniforms:jn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:jn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:jn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:jn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:jn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new we(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:jn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:jn([xe.points,xe.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:jn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:jn([xe.common,xe.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:jn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:jn([xe.sprite,xe.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:jn([xe.common,xe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:jn([xe.lights,xe.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Us.physical={uniforms:jn([Us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var wf={r:0,b:0,g:0},hw=new ke,jx=new Je;jx.set(-1,0,0,0,1,0,0,0,1);function uw(n,e,t,i,s,r){let a=new we(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function _(R){let M=R.isScene===!0?R.background:null;if(M&&M.isTexture){let x=M.mapping;(x===br||x===Kr||x===hc||x===uc)&&R.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=b(R):M=e.get(M)}return M}function b(R){let M=R.background,x=d.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(R,x));let E=R.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==E){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new dm(n)),x.renderTarget=p.fromTexture(M,E,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function m(R){let M=!1,x=_(R);x===null?S(a,o):x&&x.isColor&&(S(x,1),M=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(R,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new ht(new Do(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Na(Us.backgroundCube.uniforms),vertexShader:Us.backgroundCube.vertexShader,fragmentShader:Us.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hw.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jx),c.material.toneMapped=rt.getTransfer(x.colorSpace)!==Mt,(h!==x||f!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ht(new In(2,2),new tn({name:"BackgroundMaterial",uniforms:Na(Us.background.uniforms),vertexShader:Us.background.vertexShader,fragmentShader:Us.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=rt.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function S(R,M){R.getRGB(wf,nm(n)),t.buffers.color.setClear(wf.r,wf.g,wf.b,M,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,M=1){a.set(R),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:m,addToRenderList:v,dispose:w}}function fw(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(O,k,F,G,q){let $=!1,W=f(O,G,F,k);r!==W&&(r=W,c(r.object)),$=d(O,G,F,q),$&&p(O,G,F,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,w(O,k,F,G),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function f(O,k,F,G){let q=G.wireframe===!0,$=i[k.id];$===void 0&&($={},i[k.id]=$);let W=O.isInstancedMesh===!0?O.id:0,ee=$[W];ee===void 0&&(ee={},$[W]=ee);let X=ee[F.id];X===void 0&&(X={},ee[F.id]=X);let te=X[q];return te===void 0&&(te=u(l()),X[q]=te),te}function u(O){let k=[],F=[],G=[];for(let q=0;q<t;q++)k[q]=0,F[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:G,object:O,attributes:{},index:null}}function d(O,k,F,G){let q=r.attributes,$=k.attributes,W=0,ee=F.getAttributes();for(let X in ee)if(ee[X].location>=0){let Se=q[X],Ae=$[X];if(Ae===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(Ae=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(Ae=O.instanceColor)),Se===void 0||Se.attribute!==Ae||Ae&&Se.data!==Ae.data)return!0;W++}return r.attributesNum!==W||r.index!==G}function p(O,k,F,G){let q={},$=k.attributes,W=0,ee=F.getAttributes();for(let X in ee)if(ee[X].location>=0){let Se=$[X];Se===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(Se=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(Se=O.instanceColor));let Ae={};Ae.attribute=Se,Se&&Se.data&&(Ae.data=Se.data),q[X]=Ae,W++}r.attributes=q,r.attributesNum=W,r.index=G}function _(){let O=r.newAttributes;for(let k=0,F=O.length;k<F;k++)O[k]=0}function b(O){m(O,0)}function m(O,k){let F=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;F[O]=1,G[O]===0&&(n.enableVertexAttribArray(O),G[O]=1),q[O]!==k&&(n.vertexAttribDivisor(O,k),q[O]=k)}function v(){let O=r.newAttributes,k=r.enabledAttributes;for(let F=0,G=k.length;F<G;F++)k[F]!==O[F]&&(n.disableVertexAttribArray(F),k[F]=0)}function S(O,k,F,G,q,$,W){W===!0?n.vertexAttribIPointer(O,k,F,q,$):n.vertexAttribPointer(O,k,F,G,q,$)}function w(O,k,F,G){_();let q=G.attributes,$=F.getAttributes(),W=k.defaultAttributeValues;for(let ee in $){let X=$[ee];if(X.location>=0){let te=q[ee];if(te===void 0&&(ee==="instanceMatrix"&&O.instanceMatrix&&(te=O.instanceMatrix),ee==="instanceColor"&&O.instanceColor&&(te=O.instanceColor)),te!==void 0){let Se=te.normalized,Ae=te.itemSize,ut=e.get(te);if(ut===void 0)continue;let Z=ut.buffer,ve=ut.type,Ce=ut.bytesPerElement,He=ve===n.INT||ve===n.UNSIGNED_INT||te.gpuType===Du;if(te.isInterleavedBufferAttribute){let _e=te.data,et=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,cn=te.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let We=0;We<X.locationSize;We++)m(X.location+We,_e.meshPerAttribute);O.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let We=0;We<X.locationSize;We++)b(X.location+We);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let We=0;We<X.locationSize;We++)S(X.location+We,Ae/X.locationSize,ve,Se,et*Ce,(cn+Ae/X.locationSize*We)*Ce,He)}else{if(te.isInstancedBufferAttribute){for(let _e=0;_e<X.locationSize;_e++)m(X.location+_e,te.meshPerAttribute);O.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let _e=0;_e<X.locationSize;_e++)b(X.location+_e);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let _e=0;_e<X.locationSize;_e++)S(X.location+_e,Ae/X.locationSize,ve,Se,Ae*Ce,Ae/X.locationSize*_e*Ce,He)}}else if(W!==void 0){let Se=W[ee];if(Se!==void 0)switch(Se.length){case 2:n.vertexAttrib2fv(X.location,Se);break;case 3:n.vertexAttrib3fv(X.location,Se);break;case 4:n.vertexAttrib4fv(X.location,Se);break;default:n.vertexAttrib1fv(X.location,Se)}}}}v()}function R(){P();for(let O in i){let k=i[O];for(let F in k){let G=k[F];for(let q in G){let $=G[q];for(let W in $)h($[W].object),delete $[W];delete G[q]}}delete i[O]}}function M(O){if(i[O.id]===void 0)return;let k=i[O.id];for(let F in k){let G=k[F];for(let q in G){let $=G[q];for(let W in $)h($[W].object),delete $[W];delete G[q]}}delete i[O.id]}function x(O){for(let k in i){let F=i[k];for(let G in F){let q=F[G];if(q[O.id]===void 0)continue;let $=q[O.id];for(let W in $)h($[W].object),delete $[W];delete q[O.id]}}}function E(O){for(let k in i){let F=i[k],G=O.isInstancedMesh===!0?O.id:0,q=F[G];if(q!==void 0){for(let $ in q){let W=q[$];for(let ee in W)h(W[ee].object),delete W[ee];delete q[$]}delete F[G],Object.keys(F).length===0&&delete i[k]}}}function P(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:b,disableUnusedAttributes:v}}function dw(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function pw(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==es&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==yi&&x!==ui&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Fe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),b=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:b,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:w,maxSamples:R,samples:M}}function mw(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ms,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,_=f.clipIntersection,b=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!b)r?h(null):c();else{let v=r?0:i,S=v*4,w=m.clippingState||null;l.value=w,w=h(p,u,S,d);for(let R=0;R!==S;++R)w[R]=t[R];m.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,p){let _=f!==null?f.length:0,b=null;if(_!==0){if(b=l.value,p!==!0||b===null){let m=d+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(b===null||b.length<m)&&(b=new Float32Array(m));for(let S=0,w=d;S!==_;++S,w+=4)a.copy(f[S]).applyMatrix4(v,o),a.normal.toArray(b,w),b[w+3]=a.constant}l.value=b,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,b}}var Cx=256,gw=3,bw=20,Yx=256,Jx=16,xw=3,vw=new N,_w=new we,qo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Af(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=vw}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(_w));let b=new Bo(i,s,h);return b.position.copy(o),b.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cx,_c(e))}_fromTexture(e,t){e.mapping===br||e.mapping===Kr?this._setSize(e.image.length===0?Cx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Ef(e,!1,!1),i=Math.log2(e)-gw;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ef(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yw(),this._integrationMaterial=Mw());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jx);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-xw)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Yx*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sw());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function yw(){return Xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yx}u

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
	`)}function Mw(){return Xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jx}},`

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
	`)}function Sw(){return Xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bw}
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
	`)}function ww(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===hc||d===uc)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new Sc(p.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===hc||d===uc,_=d===br||d===Kr;if(p||_){let b=t.get(u),m=b!==void 0?b.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new qo(n)),b=p?i.fromEquirectangular(u,b):i.fromCubemap(u,b),b.texture.pmremVersion=u.pmremVersion,t.set(u,b),b.texture;if(b!==void 0)return b.texture;{let v=u.image;return p&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new qo(n)),b=p?i.fromEquirectangular(u):i.fromCubemap(u),b.texture.pmremVersion=u.pmremVersion,t.set(u,b),u.addEventListener("dispose",h),b.texture):null}}}return u}function o(u,d){return d===hc?u.mapping=br:d===uc&&(u.mapping=Kr),u}function l(u){let d=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Tw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Zi("WebGLRenderer: "+i+" extension not supported."),s}}}function Aw(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let b in p.attributes)e.remove(p.attributes[b]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let b in _)e.update(_[b],n.ARRAY_BUFFER)}function f(p){let _=p.index,b=p.attributes.position,m=0;if(b===void 0)return;let v=_!==null?_.count:b.count-1,S=b.count>=65535?Co:Ro,w=new S(Math.ceil(v/3)*6,1),R=w.array;if(_!==null){let x=_.array;m=_.version;for(let E=0,P=0;E<v;E+=3){let L=x[E+0],O=x[E+1],k=x[E+2];R[P++]=L,R[P++]=O,R[P++]=O,R[P++]=k,R[P++]=k,R[P++]=L}}else{m=b.version;for(let x=0,E=0;x<v;x+=3){let P=x+0,L=x+1,O=x+2;R[E++]=P,R[E++]=L,R[E++]=L,R[E++]=O,R[E++]=O,R[E++]=P}}w.version=m;let M=r.get(p);M&&e.remove(M),r.set(p,w)}function u(p){let _=r.get(p);if(_){let b=p.index;b!==null&&_.version<b.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Ew(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),t.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let _=0;for(let b=0;b<d;b++)_+=u[b];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Rw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Cw(n,e,t){let i=new WeakMap,s=new bt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,b=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let w=o.attributes.position.count*S,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let M=new Float32Array(w*R*4*f),x=new Gl(M,w,R,f);x.type=ui,x.needsUpdate=!0;let E=S*4;for(let L=0;L<f;L++){let O=b[L],k=m[L],F=v[L],G=w*R*4*L;for(let q=0;q<O.count;q++){let $=q*E;d===!0&&(s.fromBufferAttribute(O,q),M[G+$+0]=s.x,M[G+$+1]=s.y,M[G+$+2]=s.z,M[G+$+3]=0),p===!0&&(s.fromBufferAttribute(k,q),M[G+$+4]=s.x,M[G+$+5]=s.y,M[G+$+6]=s.z,M[G+$+7]=0),_===!0&&(s.fromBufferAttribute(F,q),M[G+$+8]=s.x,M[G+$+9]=s.y,M[G+$+10]=s.z,M[G+$+11]=F.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Oe(w,R)},i.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Lw(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Pw={[Dp]:"LINEAR_TONE_MAPPING",[Fp]:"REINHARD_TONE_MAPPING",[Op]:"CINEON_TONE_MAPPING",[cc]:"ACES_FILMIC_TONE_MAPPING",[kp]:"AGX_TONE_MAPPING",[Bp]:"NEUTRAL_TONE_MAPPING",[Up]:"CUSTOM_TONE_MAPPING"};function Iw(n,e,t,i,s,r){let a=new Bn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new an;h.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let f=new xu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ht(h,f),d=new mr(-1,1,1,-1,0,1),p=null,_=null,b=!1,m,v=null,S=[],w=!1,R=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let E=0;E<S.length;E++){let P=S[E];P.setSize&&P.setSize(M,x)}},this.setEffects=function(M){S=M,w=S.length>0&&S[0].isRenderPass===!0;let x=a.width,E=a.height;S.length>0&&o===null&&(o=new Bn(x,E,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new Bn(x,E,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&S.some(L=>L.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new hr(x,E),r===!0&&(c.format=Ds,c.type=Ia)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let L=0;L<S.length;L++){let O=S[L];O.setSize&&O.setSize(x,E),P&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(M,x){if(b||M.toneMapping===Is&&S.length===0)return!1;if(v=x,x!==null){let E=x.width,P=x.height;(a.width!==E||a.height!==P)&&this.setSize(E,P)}return w===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Is,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=m,b=!0;let x=performance.now(),E=(x-R)/1e3;R=x;let P=a,L=o;for(let O=0;O<S.length;O++){let k=S[O];k.enabled!==!1&&(k.render(M,L,P,E),k.needsSwap!==!1&&(P=L,L=L===o?l:o))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,f.defines={},rt.getTransfer(p)===Mt&&(f.defines.SRGB_TRANSFER="");let O=Pw[_];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(v),M.render(u,d),v=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Zx=new Mn,$x=new hr(1,1),Qx=new Jl(1),ev=new Gl,tv=new pu,nv=new Yl,Lx=[],Px=[],Ix=new Float32Array(16),Nx=new Float32Array(9),Dx=new Float32Array(4);function Ko(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Lx[s];if(r===void 0&&(r=new Float32Array(s),Lx[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Cf(n,e){let t=Px[e];t===void 0&&(t=new Int32Array(e),Px[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Nw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Dw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2fv(this.addr,e),wn(t,e)}}function Fw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;n.uniform3fv(this.addr,e),wn(t,e)}}function Ow(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4fv(this.addr,e),wn(t,e)}}function Uw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;Dx.set(i),n.uniformMatrix2fv(this.addr,!1,Dx),wn(t,i)}}function kw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;Nx.set(i),n.uniformMatrix3fv(this.addr,!1,Nx),wn(t,i)}}function Bw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;Ix.set(i),n.uniformMatrix4fv(this.addr,!1,Ix),wn(t,i)}}function zw(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Gw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2iv(this.addr,e),wn(t,e)}}function Hw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3iv(this.addr,e),wn(t,e)}}function Vw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4iv(this.addr,e),wn(t,e)}}function Ww(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2uiv(this.addr,e),wn(t,e)}}function Xw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3uiv(this.addr,e),wn(t,e)}}function Kw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4uiv(this.addr,e),wn(t,e)}}function Lf(n){return n.version===0&&(n.compareFunction=Jp,n.needsUpdate=!0),n}function jw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Lf($x):r=Zx,t.setTexture2D(e||r,s)}function Yw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||tv,s)}function Jw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Lf(Qx):r=nv,t.setTextureCube(e||r,s)}function Zw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ev,s)}function $w(n){switch(n){case 5126:return Nw;case 35664:return Dw;case 35665:return Fw;case 35666:return Ow;case 35674:return Uw;case 35675:return kw;case 35676:return Bw;case 5124:case 35670:return zw;case 35667:case 35671:return Gw;case 35668:case 35672:return Hw;case 35669:case 35673:return Vw;case 5125:return Ww;case 36294:return qw;case 36295:return Xw;case 36296:return Kw;case 35678:case 36198:case 36298:case 36306:case 35682:return jw;case 35679:case 36299:case 36307:return Yw;case 35680:case 36300:case 36308:case 36293:return Jw;case 36289:case 36303:case 36311:case 36292:return Zw}}function Qw(n,e){n.uniform1fv(this.addr,e)}function eT(n,e){let t=Ko(e,this.size,2);n.uniform2fv(this.addr,t)}function tT(n,e){let t=Ko(e,this.size,3);n.uniform3fv(this.addr,t)}function nT(n,e){let t=Ko(e,this.size,4);n.uniform4fv(this.addr,t)}function iT(n,e){let t=Ko(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function sT(n,e){let t=Ko(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rT(n,e){let t=Ko(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function aT(n,e){n.uniform1iv(this.addr,e)}function oT(n,e){n.uniform2iv(this.addr,e)}function lT(n,e){n.uniform3iv(this.addr,e)}function cT(n,e){n.uniform4iv(this.addr,e)}function hT(n,e){n.uniform1uiv(this.addr,e)}function uT(n,e){n.uniform2uiv(this.addr,e)}function fT(n,e){n.uniform3uiv(this.addr,e)}function dT(n,e){n.uniform4uiv(this.addr,e)}function pT(n,e,t){let i=this.cache,s=e.length,r=Cf(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Lf($x):a=Zx;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function mT(n,e,t){let i=this.cache,s=e.length,r=Cf(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||tv,r[a])}function gT(n,e,t){let i=this.cache,s=e.length,r=Cf(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Lf(Qx):a=nv;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function bT(n,e,t){let i=this.cache,s=e.length,r=Cf(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ev,r[a])}function xT(n){switch(n){case 5126:return Qw;case 35664:return eT;case 35665:return tT;case 35666:return nT;case 35674:return iT;case 35675:return sT;case 35676:return rT;case 5124:case 35670:return aT;case 35667:case 35671:return oT;case 35668:case 35672:return lT;case 35669:case 35673:return cT;case 5125:return hT;case 36294:return uT;case 36295:return fT;case 36296:return dT;case 35678:case 36198:case 36298:case 36306:case 35682:return pT;case 35679:case 36299:case 36307:return mT;case 35680:case 36300:case 36308:case 36293:return gT;case 36289:case 36303:case 36311:case 36292:return bT}}var pm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$w(t.type)}},mm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xT(t.type)}},gm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},um=/(\w+)(\])?(\[|\.)?/g;function Fx(n,e){n.seq.push(e),n.map[e.id]=e}function vT(n,e,t){let i=n.name,s=i.length;for(um.lastIndex=0;;){let r=um.exec(i),a=um.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Fx(t,c===void 0?new pm(o,n,e):new mm(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new gm(o),Fx(t,f)),t=f}}}var Wo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);vT(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Ox(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var _T=37297,yT=0;function MT(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Ux=new Je;function ST(n){rt._getMatrix(Ux,rt.workingColorSpace,n);let e=`mat3( ${Ux.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case Bl:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function kx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+MT(n.getShaderSource(e),o)}else return r}function wT(n,e){let t=ST(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var TT={[Dp]:"Linear",[Fp]:"Reinhard",[Op]:"Cineon",[cc]:"ACESFilmic",[kp]:"AgX",[Bp]:"Neutral",[Up]:"Custom"};function AT(n,e){let t=TT[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tf=new N;function ET(){rt.getLuminanceCoefficients(Tf);let n=Tf.x.toFixed(4),e=Tf.y.toFixed(4),t=Tf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mc).join(`
`)}function CT(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function LT(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Mc(n){return n!==""}function Bx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var PT=/^[ \t]*#include +<([\w\d./]+)>/gm;function bm(n){return n.replace(PT,IT)}function IT(n,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bm(t)}var NT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gx(n){return n.replace(NT,DT)}function DT(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var FT={[Ca]:"SHADOWMAP_TYPE_PCF",[zo]:"SHADOWMAP_TYPE_VSM"};function OT(n){return FT[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var UT={[Kr]:"ENVMAP_MODE_REFRACTION"};function kT(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":UT[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var BT={[Np]:"ENVMAP_BLENDING_MULTIPLY",[sx]:"ENVMAP_BLENDING_MIX",[rx]:"ENVMAP_BLENDING_ADD"};function zT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":BT[n.combine]||"ENVMAP_BLENDING_NONE"}function GT(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=OT(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=kT(t),f=zT(t),u=RT(t),d=CT(r),p=s.createProgram(),_,b,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Mc).join(`
`),_.length>0&&(_+=`
`),b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Mc).join(`
`),b.length>0&&(b+=`
`)):(_=[Hx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mc).join(`
`),b=[Hx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Is?"#define TONE_MAPPING":"",t.toneMapping!==Is?st.tonemapping_pars_fragment:"",t.toneMapping!==Is?AT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,wT("linearToOutputTexel",t.outputColorSpace),ET(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mc).join(`
`)),a=bm(a),a=Bx(a,t),a=zx(a,t),o=bm(o),o=Bx(o,t),o=zx(o,t),a=Gx(a),o=Gx(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,b=["#define varying in",t.glslVersion===$p?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$p?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let v=m+_+a,S=m+b+o,w=Ox(s,s.VERTEX_SHADER,v),R=Ox(s,s.FRAGMENT_SHADER,S);s.attachShader(p,w),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(L){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(w)||"",F=s.getShaderInfoLog(R)||"",G=O.trim(),q=k.trim(),$=F.trim(),W=!0,ee=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,w,R);else{let X=kx(s,w,"vertex"),te=kx(s,R,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+X+`
`+te)}else G!==""?Fe("WebGLProgram: Program Info Log:",G):(q===""||$==="")&&(ee=!1);ee&&(L.diagnostics={runnable:W,programLog:G,vertexShader:{log:q,prefix:_},fragmentShader:{log:$,prefix:b}})}s.deleteShader(w),s.deleteShader(R),x=new Wo(s,p),E=LT(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,_T)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yT++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=R,this}var HT=0,xm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new vm(e),t.set(e,i)),i}},vm=class{constructor(e){this.id=HT++,this.code=e,this.usedTimes=0}};function VT(n){return n===jr||n===bc||n===xc}function WT(n,e,t,i,s,r){let a=new Hl,o=new xm,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,E,P,L,O,k){let F=L.fog,G=O.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||q,$),ee=u[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&Fe("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let te=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Se=te!==void 0?te.length:0,Ae=0;G.morphAttributes.position!==void 0&&(Ae=1),G.morphAttributes.normal!==void 0&&(Ae=2),G.morphAttributes.color!==void 0&&(Ae=3);let ut,Z,ve,Ce;if(ee){let be=Us[ee];ut=be.vertexShader,Z=be.fragmentShader}else{ut=x.vertexShader,Z=x.fragmentShader;let be=o.getVertexShaderStage(x),nt=o.getFragmentShaderStage(x);o.update(x,be,nt),ve=be.id,Ce=nt.id}let He=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),et=O.isInstancedMesh===!0,cn=O.isBatchedMesh===!0,We=!!x.map,wt=!!x.matcap,Bt=!!W,ft=Bt&&W.isPMREMTexture===!0,Un=!!x.aoMap,Zt=!!x.lightMap,Wi=!!x.bumpMap&&x.wireframe===!1,zt=!!x.normalMap,ls=!!x.displacementMap,kn=!!x.emissiveMap,Ni=!!x.metalnessMap,qi=!!x.roughnessMap,Xi=x.anisotropy>0,U=x.clearcoat>0,Ki=x.diffuseRoughness>0,Gt=x.dispersion>0,Ht=x.retroreflectivity>0,ue=x.iridescence>0,vn=x.sheen>0,qe=x.transmission>0,$e=Xi&&!!x.anisotropyMap,C=U&&!!x.clearcoatMap,T=U&&!!x.clearcoatNormalMap,B=U&&!!x.clearcoatRoughnessMap,se=Ki&&!!x.diffuseRoughnessMap,Q=ue&&!!x.iridescenceMap,ce=ue&&!!x.iridescenceThicknessMap,fe=vn&&!!x.sheenColorMap,j=vn&&!!x.sheenRoughnessMap,Y=!!x.specularMap,he=!!x.specularColorMap,Ee=!!x.specularIntensityMap,I=qe&&!!x.transmissionMap,K=qe&&!!x.thicknessMap,re=!!x.gradientMap,oe=!!x.alphaMap,me=x.alphaTest>0,ge=!!x.alphaHash,Xe=!!x.extensions,ae=Is;x.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(ae=n.toneMapping);let tt=ft?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,De={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:ut,fragmentShader:Z,defines:x.defines,customVertexShaderID:ve,customFragmentShaderID:Ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:cn,batchingColor:cn&&O._colorsTexture!==null,instancing:et,instancingColor:et&&O.instanceColor!==null,instancingMorph:et&&O.morphTexture!==null,outputColorSpace:He===null?n.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:We,matcap:wt,envMap:Bt,envMapMode:Bt&&W.mapping,envMapPMREM:ft,envMapMaxLod:ft?tt.length-1:null,envMapSize:ft?tt[0].width:null,aoMap:Un,lightMap:Zt,bumpMap:Wi,normalMap:zt,displacementMap:ls,emissiveMap:kn,normalMapObjectSpace:zt&&x.normalMapType===hx,normalMapTangentSpace:zt&&x.normalMapType===yf,packedNormalMap:zt&&x.normalMapType===yf&&VT(x.normalMap.format),metalnessMap:Ni,roughnessMap:qi,anisotropy:Xi,anisotropyMap:$e,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:B,diffuseRoughness:Ki,diffuseRoughnessMap:se,dispersion:Gt,retroreflection:Ht,iridescence:ue,iridescenceMap:Q,iridescenceThicknessMap:ce,sheen:vn,sheenColorMap:fe,sheenRoughnessMap:j,specularMap:Y,specularColorMap:he,specularIntensityMap:Ee,transmission:qe,transmissionMap:I,thicknessMap:K,gradientMap:re,opaque:x.transparent===!1&&x.blending===Xr&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:me,alphaHash:ge,combine:x.combine,mapUv:We&&d(x.map.channel),aoMapUv:Un&&d(x.aoMap.channel),lightMapUv:Zt&&d(x.lightMap.channel),bumpMapUv:Wi&&d(x.bumpMap.channel),normalMapUv:zt&&d(x.normalMap.channel),displacementMapUv:ls&&d(x.displacementMap.channel),emissiveMapUv:kn&&d(x.emissiveMap.channel),metalnessMapUv:Ni&&d(x.metalnessMap.channel),roughnessMapUv:qi&&d(x.roughnessMap.channel),anisotropyMapUv:$e&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(x.sheenRoughnessMap.channel),specularMapUv:Y&&d(x.specularMap.channel),specularColorMapUv:he&&d(x.specularColorMap.channel),specularIntensityMapUv:Ee&&d(x.specularIntensityMap.channel),transmissionMapUv:I&&d(x.transmissionMap.channel),thicknessMapUv:K&&d(x.thicknessMap.channel),alphaMapUv:oe&&d(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(zt||Xi),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(We||oe),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&zt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ae,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:We&&x.map.isVideoTexture===!0&&rt.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:kn&&x.emissiveMap.isVideoTexture===!0&&rt.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===At,flipSided:x.side===hi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&x.extensions.multiDraw===!0||cn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function _(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)E.push(P),E.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(b(E,x),m(E,x)),E.push(x.customProgramCacheKey),E.join()}function b(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function m(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let E=u[x.type],P;if(E){let L=Us[E];P=Sx.clone(L.uniforms)}else P=x.uniforms;return P}function S(x,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new GT(n,E,x,s),c.push(P),h.set(E,P)),P}function w(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:M}}function qT(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function XT(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Vx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Wx(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,_,b,m){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:b,group:m},n[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=b,v.group=m),e++,v}function l(u,d,p,_,b,m,v){v.reversedDepth===!0&&(b=-b);let S=o(u,d,p,_,b,m);p.transmission>0?i.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(u,d,p,_,b,m){let v=o(u,d,p,_,b,m);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||XT),i.length>1&&i.sort(d||Vx),s.length>1&&s.sort(d||Vx)}function f(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function KT(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Wx,n.set(i,[a])):s>=r.length?(a=new Wx,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function jT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new we};break;case"SpotLight":t={position:new N,direction:new N,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function YT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var JT=0;function ZT(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $T(n){let e=new jT,t=YT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new ke,a=new ke;function o(c){let h=0,f=0,u=0,d=0,p=0,_=0,b=0,m=0,v=0,S=0,w=0,R=0,M=0,x=0,E=0,P=0;c.sort(ZT);for(let O=0,k=c.length;O<k;O++){let F=c[O],G=F.color,q=F.intensity,$=F.distance,W=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===jr?W=F.shadow.map.texture:W=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=G.r*q,f+=G.g*q,u+=G.b*q;else if(F.isSunLight){let ee=e.get(F);if(ee.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let X=F.shadow,te=t.get(F);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=te,i.sunShadowMap[p]=W;let Se=X.getViewportCount();for(let Ae=0;Ae<Se;Ae++)i.sunShadowMatrix[_+Ae]=X.getMatrix(Ae),i.sunShadowCascade[_+Ae]=X._cascadeData[Ae];_+=Se,p++}i.sun[d]=ee,d++}else if(F.isDirectionalLight){let ee=e.get(F);if(ee.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let X=F.shadow,te=t.get(F);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,i.directionalShadow[b]=te,i.directionalShadowMap[b]=W,i.directionalShadowMatrix[b]=F.shadow.matrix,R++}i.directional[b]=ee,b++}else if(F.isSpotLight){let ee=e.get(F);ee.position.setFromMatrixPosition(F.matrixWorld),ee.color.copy(G).multiplyScalar(q),ee.distance=$,ee.coneCos=Math.cos(F.angle),ee.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ee.decay=F.decay,i.spot[v]=ee;let X=F.shadow;if(F.map&&(i.spotLightMap[E]=F.map,E++,X.updateMatrices(F),F.castShadow&&P++),i.spotLightMatrix[v]=X.matrix,F.castShadow){let te=t.get(F);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,i.spotShadow[v]=te,i.spotShadowMap[v]=W,x++}v++}else if(F.isRectAreaLight){let ee=e.get(F);ee.color.copy(G).multiplyScalar(q),ee.halfWidth.set(F.width*.5,0,0),ee.halfHeight.set(0,F.height*.5,0),i.rectArea[S]=ee,S++}else if(F.isPointLight){let ee=e.get(F);if(ee.color.copy(F.color).multiplyScalar(F.intensity),ee.distance=F.distance,ee.decay=F.decay,F.castShadow){let X=F.shadow,te=t.get(F);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,te.shadowCameraNear=X.camera.near,te.shadowCameraFar=X.camera.far,i.pointShadow[m]=te,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=F.shadow.matrix,M++}i.point[m]=ee,m++}else if(F.isHemisphereLight){let ee=e.get(F);ee.skyColor.copy(F.color).multiplyScalar(q),ee.groundColor.copy(F.groundColor).multiplyScalar(q),i.hemi[w]=ee,w++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let L=i.hash;(L.sunLength!==d||L.directionalLength!==b||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==S||L.hemiLength!==w||L.numSunShadows!==p||L.numDirectionalShadows!==R||L.numPointShadows!==M||L.numSpotShadows!==x||L.numSpotMaps!==E)&&(i.sun.length=d,i.directional.length=b,i.spot.length=v,i.rectArea.length=S,i.point.length=m,i.hemi.length=w,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-P,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=P,L.sunLength=d,L.directionalLength=b,L.pointLength=m,L.spotLength=v,L.rectAreaLength=S,L.hemiLength=w,L.numSunShadows=p,L.numDirectionalShadows=R,L.numPointShadows=M,L.numSpotShadows=x,L.numSpotMaps=E,i.version=JT++)}function l(c,h){let f=0,u=0,d=0,p=0,_=0,b=0,m=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let w=c[v];if(w.isSunLight){let R=i.sun[f];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(m),f++}else if(w.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(w.isSpotLight){let R=i.spot[p];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let R=i.rectArea[_];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let R=i.point[d];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let R=i.hemi[b];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(m),b++}}}return{setup:o,setupView:l,state:i}}function qx(n){let e=new $T(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function QT(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new qx(n),e.set(s,[o])):r>=a.length?(o=new qx(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var eA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tA=`uniform sampler2D shadow_pass;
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
}`,nA=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],iA=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Xx=new ke,yc=new N,fm=new N;function sA(n,e,t){let i=new zr,s=new Oe,r=new Oe,a=new bt,o=new vu,l=new _u,c={},h=t.maxTextureSize,f={[$i]:hi,[hi]:$i,[At]:At},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:eA,fragmentShader:tA}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new an;p.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ht(p,u),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ca;let m=this.type;this.render=function(M,x,E){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||M.length===0)return;this.type===Gb&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ca);let P=n.getRenderTarget(),L=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),k=n.state;k.setBlending(La),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=m!==this.type;F&&x.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(q=>q.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,q=M.length;G<q;G++){let $=M[G],W=$.shadow;if(W===void 0){Fe("WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ee=W.getFrameExtents();s.multiply(ee),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,W.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=X,W.map===null||F===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===zo){if($.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Bn(s.x,s.y,{format:jr,type:Mi,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),W.map.texture.name=$.name+".shadowMap",W.map.depthTexture=new hr(s.x,s.y,ui),W.map.depthTexture.name=$.name+".shadowMapDepth",W.map.depthTexture.format=Cs,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=It,W.map.depthTexture.magFilter=It}else $.isPointLight?(W.map=new Sc(s.x),W.map.depthTexture=new Jl(s.x,bs)):(W.map=new Bn(s.x,s.y),W.map.depthTexture=new hr(s.x,s.y,bs)),W.map.depthTexture.name=$.name+".shadowMap",W.map.depthTexture.format=Cs,this.type===Ca?(W.map.depthTexture.compareFunction=X?Yp:jp,W.map.depthTexture.minFilter=Qt,W.map.depthTexture.magFilter=Qt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=It,W.map.depthTexture.magFilter=It);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let te=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();$.isPointLight!==!0&&W.updateMatrices($,E);let Se=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:E.layers;for(let Ae=0;Ae<te;Ae++){let ut=W.getCamera(Ae);if($.isPointLight){let Z=W.camera,ve=W.matrix,Ce=$.distance||Z.far;Ce!==Z.far&&(Z.far=Ce,Z.updateProjectionMatrix()),yc.setFromMatrixPosition($.matrixWorld),Z.position.copy(yc),fm.copy(Z.position),fm.add(nA[Ae]),Z.up.copy(iA[Ae]),Z.lookAt(fm),Z.updateMatrixWorld(),ve.makeTranslation(-yc.x,-yc.y,-yc.z),Xx.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Xx,Z.coordinateSystem,Z.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,Ae),n.clear();else{Ae===0&&(n.setRenderTarget(W.map),n.clear());let Z=W.getViewport(Ae);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),k.viewport(a)}i=W.getFrustum(Ae),w(x,E,ut,$,Se,this.type)}W.isPointLightShadow!==!0&&this.type===zo&&v(W,E),W.needsUpdate=!1}m=this.type,b.needsUpdate=!1,n.setRenderTarget(P,L,O)};function v(M,x){let E=e.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Bn(s.x,s.y,{format:jr,type:Mi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,E,u,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,E,d,_,null)}function S(M,x,E,P){let L=null,O=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)L=O;else if(L=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=L.uuid,F=x.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let q=G[F];q===void 0&&(q=L.clone(),G[F]=q,x.addEventListener("dispose",R)),L=q}if(L.visible=x.visible,L.wireframe=x.wireframe,P===zo?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:f[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,E.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let k=n.properties.get(L);k.light=E}return L}function w(M,x,E,P,L,O){if(M.visible===!1)return;if(M.layers.test(L)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&O===zo)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let G=e.update(M),q=M.material;if(Array.isArray(q)){let $=G.groups;for(let W=0,ee=$.length;W<ee;W++){let X=$[W],te=q[X.materialIndex];if(te&&te.visible){let Se=S(M,te,P,O);M.onBeforeShadow(n,M,x,E,G,Se,X),n.renderBufferDirect(E,null,G,Se,M,X),M.onAfterShadow(n,M,x,E,G,Se,X)}}}else if(q.visible){let $=S(M,q,P,O);M.onBeforeShadow(n,M,x,E,G,$,null),n.renderBufferDirect(E,null,G,$,M,null),M.onAfterShadow(n,M,x,E,G,$,null)}}let F=M.children;for(let G=0,q=F.length;G<q;G++)w(F[G],x,E,P,L,O)}function R(M){M.target.removeEventListener("dispose",R);for(let E in c){let P=c[E],L=M.target.uuid;L in P&&(P[L].dispose(),delete P[L])}}}function rA(n,e){function t(){let I=!1,K=new bt,re=null,oe=new bt(0,0,0,0);return{setMask:function(me){re!==me&&!I&&(n.colorMask(me,me,me,me),re=me)},setLocked:function(me){I=me},setClear:function(me,ge,Xe,ae,tt){tt===!0&&(me*=ae,ge*=ae,Xe*=ae),K.set(me,ge,Xe,ae),oe.equals(K)===!1&&(n.clearColor(me,ge,Xe,ae),oe.copy(K))},reset:function(){I=!1,re=null,oe.set(-1,0,0,0)}}}function i(){let I=!1,K=!1,re=null,oe=null,me=null;return{setReversed:function(ge){if(K!==ge){let Xe=e.get("EXT_clip_control");ge?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),K=ge;let ae=me;me=null,this.setClear(ae)}},getReversed:function(){return K},setTest:function(ge){ge?_e(n.DEPTH_TEST):et(n.DEPTH_TEST)},setMask:function(ge){re!==ge&&!I&&(n.depthMask(ge),re=ge)},setFunc:function(ge){if(K&&(ge=_x[ge]),oe!==ge){switch(ge){case ru:n.depthFunc(n.NEVER);break;case au:n.depthFunc(n.ALWAYS);break;case ou:n.depthFunc(n.LESS);break;case _o:n.depthFunc(n.LEQUAL);break;case lu:n.depthFunc(n.EQUAL);break;case cu:n.depthFunc(n.GEQUAL);break;case hu:n.depthFunc(n.GREATER);break;case uu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}oe=ge}},setLocked:function(ge){I=ge},setClear:function(ge){me!==ge&&(me=ge,K&&(ge=1-ge),n.clearDepth(ge))},reset:function(){I=!1,re=null,oe=null,me=null,K=!1}}}function s(){let I=!1,K=null,re=null,oe=null,me=null,ge=null,Xe=null,ae=null,tt=null;return{setTest:function(De){I||(De?_e(n.STENCIL_TEST):et(n.STENCIL_TEST))},setMask:function(De){K!==De&&!I&&(n.stencilMask(De),K=De)},setFunc:function(De,be,nt){(re!==De||oe!==be||me!==nt)&&(n.stencilFunc(De,be,nt),re=De,oe=be,me=nt)},setOp:function(De,be,nt){(ge!==De||Xe!==be||ae!==nt)&&(n.stencilOp(De,be,nt),ge=De,Xe=be,ae=nt)},setLocked:function(De){I=De},setClear:function(De){tt!==De&&(n.clearStencil(De),tt=De)},reset:function(){I=!1,K=null,re=null,oe=null,me=null,ge=null,Xe=null,ae=null,tt=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],_=null,b=!1,m=null,v=null,S=null,w=null,R=null,M=null,x=null,E=new we(0,0,0),P=0,L=!1,O=null,k=null,F=null,G=null,q=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ee=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=ee>=1):X.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=ee>=2);let te=null,Se={},Ae=n.getParameter(n.SCISSOR_BOX),ut=n.getParameter(n.VIEWPORT),Z=new bt().fromArray(Ae),ve=new bt().fromArray(ut);function Ce(I,K,re,oe){let me=new Uint8Array(4),ge=n.createTexture();n.bindTexture(I,ge),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<re;Xe++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,oe,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(K+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return ge}let He={};He[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),He[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),He[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(n.DEPTH_TEST),a.setFunc(_o),zt(!1),ls(Cp),_e(n.CULL_FACE),Zt(La);function _e(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function et(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function cn(I,K){return I===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===K&&u[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),u[n.DRAW_FRAMEBUFFER]=K,u[n.READ_FRAMEBUFFER]=K,!0):u[I]===K?!1:(n.bindFramebuffer(I,K),u[I]=K,!0)}function We(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),u[I]||null}function wt(I,K){let re=p,oe=!1;if(I){re=d.get(K),re===void 0&&(re=[],d.set(K,re));let me=I.textures;if(re.length!==me.length||re[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Xe=me.length;ge<Xe;ge++)re[ge]=n.COLOR_ATTACHMENT0+ge;re.length=me.length,oe=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,oe=!0);oe&&n.drawBuffers(re)}function Bt(I){return _!==I?(n.useProgram(I),_=I,!0):!1}let ft={[Pa]:n.FUNC_ADD,[Hb]:n.FUNC_SUBTRACT,[Vb]:n.FUNC_REVERSE_SUBTRACT};ft[Wb]=n.MIN,ft[qb]=n.MAX;let Un={[Xb]:n.ZERO,[Iu]:n.ONE,[Kb]:n.SRC_COLOR,[Ip]:n.SRC_ALPHA,[Qb]:n.SRC_ALPHA_SATURATE,[Zb]:n.DST_COLOR,[Yb]:n.DST_ALPHA,[jb]:n.ONE_MINUS_SRC_COLOR,[lc]:n.ONE_MINUS_SRC_ALPHA,[$b]:n.ONE_MINUS_DST_COLOR,[Jb]:n.ONE_MINUS_DST_ALPHA,[ex]:n.CONSTANT_COLOR,[tx]:n.ONE_MINUS_CONSTANT_COLOR,[nx]:n.CONSTANT_ALPHA,[ix]:n.ONE_MINUS_CONSTANT_ALPHA};function Zt(I,K,re,oe,me,ge,Xe,ae,tt,De){if(I===La){b===!0&&(et(n.BLEND),b=!1);return}if(b===!1&&(_e(n.BLEND),b=!0),I!==Pu){if(I!==m||De!==L){if((v!==Pa||R!==Pa)&&(n.blendEquation(n.FUNC_ADD),v=Pa,R=Pa),De)switch(I){case Xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qi:n.blendFunc(n.ONE,n.ONE);break;case Lp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ve("WebGLState: Invalid blending: ",I);break}else switch(I){case Xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Lp:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pp:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",I);break}S=null,w=null,M=null,x=null,E.set(0,0,0),P=0,m=I,L=De}return}me=me||K,ge=ge||re,Xe=Xe||oe,(K!==v||me!==R)&&(n.blendEquationSeparate(ft[K],ft[me]),v=K,R=me),(re!==S||oe!==w||ge!==M||Xe!==x)&&(n.blendFuncSeparate(Un[re],Un[oe],Un[ge],Un[Xe]),S=re,w=oe,M=ge,x=Xe),(ae.equals(E)===!1||tt!==P)&&(n.blendColor(ae.r,ae.g,ae.b,tt),E.copy(ae),P=tt),m=I,L=!1}function Wi(I,K){I.side===At?et(n.CULL_FACE):_e(n.CULL_FACE);let re=I.side===hi;K&&(re=!re),zt(re),I.blending===Xr&&I.transparent===!1?Zt(La):Zt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let oe=I.stencilWrite;o.setTest(oe),oe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ni(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):et(n.SAMPLE_ALPHA_TO_COVERAGE)}function zt(I){O!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),O=I)}function ls(I){I!==Bb?(_e(n.CULL_FACE),I!==k&&(I===Cp?n.cullFace(n.BACK):I===zb?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):et(n.CULL_FACE),k=I}function kn(I){I!==F&&(W&&n.lineWidth(I),F=I)}function Ni(I,K,re){I?(_e(n.POLYGON_OFFSET_FILL),(G!==K||q!==re)&&(G=K,q=re,a.getReversed()&&(K=-K,re=-re),n.polygonOffset(K,re))):et(n.POLYGON_OFFSET_FILL)}function qi(I){I?_e(n.SCISSOR_TEST):et(n.SCISSOR_TEST)}function Xi(I){I===void 0&&(I=n.TEXTURE0+$-1),te!==I&&(n.activeTexture(I),te=I)}function U(I,K,re){re===void 0&&(te===null?re=n.TEXTURE0+$-1:re=te);let oe=Se[re];oe===void 0&&(oe={type:void 0,texture:void 0},Se[re]=oe),(oe.type!==I||oe.texture!==K)&&(te!==re&&(n.activeTexture(re),te=re),n.bindTexture(I,K||He[I]),oe.type=I,oe.texture=K)}function Ki(){let I=Se[te];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Gt(){try{n.compressedTexImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function Ht(){try{n.compressedTexImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function ue(){try{n.texSubImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function vn(){try{n.texSubImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function qe(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function $e(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function C(){try{n.texStorage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function T(){try{n.texStorage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function B(){try{n.texImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function se(){try{n.texImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function Q(I){return f[I]!==void 0?f[I]:n.getParameter(I)}function ce(I,K){f[I]!==K&&(n.pixelStorei(I,K),f[I]=K)}function fe(I){Z.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function j(I){ve.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),ve.copy(I))}function Y(I,K){let re=c.get(K);re===void 0&&(re=new WeakMap,c.set(K,re));let oe=re.get(I);oe===void 0&&(oe=n.getUniformBlockIndex(K,I.name),n.uniformBlockBinding(K,oe,oe),re.set(I,oe))}function he(I,K,re){let me=c.get(K).get(I);l[me]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,me,re),l[me]=re)}function Ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},te=null,Se={},u={},l={},d=new WeakMap,p=[],_=null,b=!1,m=null,v=null,S=null,w=null,R=null,M=null,x=null,E=new we(0,0,0),P=0,L=!1,O=null,k=null,F=null,G=null,q=null,Z.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:et,bindFramebuffer:cn,getBoundFramebuffer:We,drawBuffers:wt,useProgram:Bt,setBlending:Zt,setMaterial:Wi,setFlipSided:zt,setCullFace:ls,setLineWidth:kn,setPolygonOffset:Ni,setScissorTest:qi,activeTexture:Xi,bindTexture:U,unbindTexture:Ki,compressedTexImage2D:Gt,compressedTexImage3D:Ht,texImage2D:B,texImage3D:se,pixelStorei:ce,getParameter:Q,updateUBOMapping:Y,uniformBlockBinding:he,texStorage2D:C,texStorage3D:T,texSubImage2D:ue,texSubImage3D:vn,compressedTexSubImage2D:qe,compressedTexSubImage3D:$e,scissor:fe,viewport:j,reset:Ee}}function aA(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return b?new OffscreenCanvas(C,T):So("canvas")}function v(C,T,B){let se=1,Q=$e(C);if((Q.width>B||Q.height>B)&&(se=B/Math.max(Q.width,Q.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ce=Math.floor(se*Q.width),fe=Math.floor(se*Q.height);u===void 0&&(u=m(ce,fe));let j=T?m(ce,fe):u;return j.width=ce,j.height=fe,j.getContext("2d").drawImage(C,0,0,ce,fe),Fe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ce+"x"+fe+")."),j}else return"data"in C&&Fe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function S(C){return C.type===ui&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function w(C){n.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,T,B,se,Q,ce=!1){if(C!==null){if(n[C]!==void 0)return n[C];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let fe;se&&(fe=e.get("EXT_texture_norm16"),fe||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===n.RED&&(B===n.FLOAT&&(j=n.R32F),B===n.HALF_FLOAT&&(j=n.R16F),B===n.UNSIGNED_BYTE&&(j=n.R8),B===n.UNSIGNED_SHORT&&fe&&(j=fe.R16_EXT),B===n.SHORT&&fe&&(j=fe.R16_SNORM_EXT)),T===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.R8UI),B===n.UNSIGNED_SHORT&&(j=n.R16UI),B===n.UNSIGNED_INT&&(j=n.R32UI),B===n.BYTE&&(j=n.R8I),B===n.SHORT&&(j=n.R16I),B===n.INT&&(j=n.R32I)),T===n.RG&&(B===n.FLOAT&&(j=n.RG32F),B===n.HALF_FLOAT&&(j=n.RG16F),B===n.UNSIGNED_BYTE&&(j=n.RG8),B===n.UNSIGNED_SHORT&&fe&&(j=fe.RG16_EXT),B===n.SHORT&&fe&&(j=fe.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RG8UI),B===n.UNSIGNED_SHORT&&(j=n.RG16UI),B===n.UNSIGNED_INT&&(j=n.RG32UI),B===n.BYTE&&(j=n.RG8I),B===n.SHORT&&(j=n.RG16I),B===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGB8UI),B===n.UNSIGNED_SHORT&&(j=n.RGB16UI),B===n.UNSIGNED_INT&&(j=n.RGB32UI),B===n.BYTE&&(j=n.RGB8I),B===n.SHORT&&(j=n.RGB16I),B===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),B===n.UNSIGNED_INT&&(j=n.RGBA32UI),B===n.BYTE&&(j=n.RGBA8I),B===n.SHORT&&(j=n.RGBA16I),B===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(B===n.UNSIGNED_SHORT&&fe&&(j=fe.RGB16_EXT),B===n.SHORT&&fe&&(j=fe.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){let Y=ce?Bl:rt.getTransfer(Q);B===n.FLOAT&&(j=n.RGBA32F),B===n.HALF_FLOAT&&(j=n.RGBA16F),B===n.UNSIGNED_BYTE&&(j=Y===Mt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&fe&&(j=fe.RGBA16_EXT),B===n.SHORT&&fe&&(j=fe.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(C,T){let B;return C?T===null||T===bs||T===Ia?B=n.DEPTH24_STENCIL8:T===ui?B=n.DEPTH32F_STENCIL8:T===Ho&&(B=n.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===bs||T===Ia?B=n.DEPTH_COMPONENT24:T===ui?B=n.DEPTH_COMPONENT32F:T===Ho&&(B=n.DEPTH_COMPONENT16),B}function E(C,T){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==It&&C.minFilter!==Qt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function P(C){let T=new WeakRef(C);i.get(C).__ref=T,p.add(T),_.register(C,T,T)}function L(C){let T=i.get(C).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function O(C){F(C.target)}function k(C){G(C.target)}function F(C){C.removeEventListener("dispose",O),L(C),$(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function G(C){C.removeEventListener("dispose",k),L(C),ee(C)}function q(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?G(T):F(T))}p.clear(),f.clear()}function $(C){let T=i.get(C);if(T.__webglInit===void 0)return;let B=C.source,se=d.get(B);if(se){let Q=se[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&W(C),Object.keys(se).length===0&&d.delete(B)}i.remove(C)}function W(C){let T=i.get(C);n.deleteTexture(T.__webglTexture);let B=C.source,se=d.get(B);delete se[T.__cacheKey],a.memory.textures--}function ee(C){let T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let B=C.depthTexture;if(B&&B.renderTarget===C&&F(B),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ce=0;ce<T.__webglFramebuffer[Q].length;ce++)n.deleteFramebuffer(T.__webglFramebuffer[Q][ce]);else n.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)n.deleteFramebuffer(T.__webglFramebuffer[Q]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let se=C.textures;for(let Q=0,ce=se.length;Q<ce;Q++){let fe=i.get(se[Q]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(se[Q])}i.remove(C)}let X=0;function te(){X=0}function Se(){return X}function Ae(C){X=C}function ut(){let C=X;return C>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function Z(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ve(C,T){let B=i.get(C);if(C.isVideoTexture&&vn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let se=C.image;if(se===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(B,C,T);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+T)}function Ce(C,T){let B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Zt(B,C,T);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+T)}function He(C,T){let B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Zt(B,C,T);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+T)}function _e(C,T){let B=i.get(C);if(C.version>0&&B.__version!==C.version){Wi(B,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+T)}let et={[Ur]:n.REPEAT,[Yi]:n.CLAMP_TO_EDGE,[yo]:n.MIRRORED_REPEAT},cn={[It]:n.NEAREST,[Go]:n.NEAREST_MIPMAP_NEAREST,[fc]:n.NEAREST_MIPMAP_LINEAR,[Qt]:n.LINEAR,[Nu]:n.LINEAR_MIPMAP_NEAREST,[Ns]:n.LINEAR_MIPMAP_LINEAR},We={[fx]:n.NEVER,[Jp]:n.ALWAYS,[dx]:n.LESS,[jp]:n.LEQUAL,[px]:n.EQUAL,[Yp]:n.GEQUAL,[mx]:n.GREATER,[gx]:n.NOTEQUAL};function wt(C,T){let B=T.magFilter,se=T.minFilter;if(T.type===ui&&T.format!==Cs&&T.format!==Ds&&e.has("OES_texture_float_linear")===!1&&((B!==It||se!==It&&se!==Go)&&Zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=It,se=se!==It&&se!==Qt&&T.mipmaps.length>0?Go:It),n.texParameteri(C,n.TEXTURE_WRAP_S,et[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,et[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,et[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,cn[B]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,cn[se]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,We[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===It||T.minFilter!==fc&&T.minFilter!==Ns||T.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Bt(C,T){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",O),P(T));let se=T.source,Q=d.get(se);Q===void 0&&(Q={},d.set(se,Q));let ce=Z(T);if(ce!==C.__cacheKey){Q[ce]===void 0&&(Q[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[ce].usedTimes++;let fe=Q[C.__cacheKey];fe!==void 0&&(Q[C.__cacheKey].usedTimes--,fe.usedTimes===0&&W(T)),C.__cacheKey=ce,C.__webglTexture=Q[ce].texture}return B}function ft(C,T,B){return Math.floor(Math.floor(C/B)/T)}function Un(C,T,B,se){let ce=C.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,B,se,T.data);else{ce.sort((Ee,I)=>Ee.start-I.start);let fe=0;for(let Ee=1;Ee<ce.length;Ee++){let I=ce[fe],K=ce[Ee],re=I.start+I.count,oe=ft(K.start,T.width,4),me=ft(I.start,T.width,4);K.start<=re+1&&oe===me&&ft(K.start+K.count-1,T.width,4)===oe?I.count=Math.max(I.count,K.start+K.count-I.start):(++fe,ce[fe]=K)}ce.length=fe+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),he=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ee=0,I=ce.length;Ee<I;Ee++){let K=ce[Ee],re=Math.floor(K.start/4),oe=Math.ceil(K.count/4),me=re%T.width,ge=Math.floor(re/T.width),Xe=oe,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(n.TEXTURE_2D,0,me,ge,Xe,ae,B,se,T.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,he)}}function Zt(C,T,B){let se=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=n.TEXTURE_3D);let Q=Bt(C,T),ce=T.source;t.bindTexture(se,C.__webglTexture,n.TEXTURE0+B);let fe=i.get(ce);if(ce.version!==fe.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ae=rt.getPrimaries(rt.workingColorSpace),tt=T.colorSpace===xr?null:rt.getPrimaries(T.colorSpace),De=T.colorSpace===xr||ae===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let Y=v(T.image,!1,s.maxTextureSize);Y=qe(T,Y);let he=r.convert(T.format,T.colorSpace),Ee=r.convert(T.type),I=M(T.internalFormat,he,Ee,T.normalized,T.colorSpace,T.isVideoTexture);wt(se,T);let K,re=T.mipmaps,oe=T.isVideoTexture!==!0,me=fe.__version===void 0||Q===!0,ge=ce.dataReady,Xe=E(T,Y);if(T.isDepthTexture)I=x(T.format===Ds,T.type),me&&(oe?t.texStorage2D(n.TEXTURE_2D,1,I,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,I,Y.width,Y.height,0,he,Ee,null));else if(T.isDataTexture)if(re.length>0){oe&&me&&t.texStorage2D(n.TEXTURE_2D,Xe,I,re[0].width,re[0].height);for(let ae=0,tt=re.length;ae<tt;ae++)K=re[ae],oe?ge&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,K.width,K.height,he,Ee,K.data):t.texImage2D(n.TEXTURE_2D,ae,I,K.width,K.height,0,he,Ee,K.data);T.generateMipmaps=!1}else oe?(me&&t.texStorage2D(n.TEXTURE_2D,Xe,I,Y.width,Y.height),ge&&Un(T,Y,he,Ee)):t.texImage2D(n.TEXTURE_2D,0,I,Y.width,Y.height,0,he,Ee,Y.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){oe&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,I,re[0].width,re[0].height,Y.depth);for(let ae=0,tt=re.length;ae<tt;ae++)if(K=re[ae],T.format!==es)if(he!==null)if(oe){if(ge)if(T.layerUpdates.size>0){let De=rm(K.width,K.height,T.format,T.type);for(let be of T.layerUpdates){let nt=K.data.subarray(be*De/K.data.BYTES_PER_ELEMENT,(be+1)*De/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,be,K.width,K.height,1,he,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,K.width,K.height,Y.depth,he,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,I,K.width,K.height,Y.depth,0,K.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,K.width,K.height,Y.depth,he,Ee,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,I,K.width,K.height,Y.depth,0,he,Ee,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{oe&&me&&t.texStorage2D(n.TEXTURE_2D,Xe,I,re[0].width,re[0].height);for(let ae=0,tt=re.length;ae<tt;ae++)K=re[ae],T.format!==es?he!==null?oe?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,K.width,K.height,he,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,I,K.width,K.height,0,K.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ge&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,K.width,K.height,he,Ee,K.data):t.texImage2D(n.TEXTURE_2D,ae,I,K.width,K.height,0,he,Ee,K.data)}else if(T.isDataArrayTexture)if(oe){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,I,Y.width,Y.height,Y.depth),ge)if(T.layerUpdates.size>0){let ae=rm(Y.width,Y.height,T.format,T.type);for(let tt of T.layerUpdates){let De=Y.data.subarray(tt*ae/Y.data.BYTES_PER_ELEMENT,(tt+1)*ae/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,Y.width,Y.height,1,he,Ee,De)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,he,Ee,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,I,Y.width,Y.height,Y.depth,0,he,Ee,Y.data);else if(T.isData3DTexture)oe?(me&&t.texStorage3D(n.TEXTURE_3D,Xe,I,Y.width,Y.height,Y.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,he,Ee,Y.data)):t.texImage3D(n.TEXTURE_3D,0,I,Y.width,Y.height,Y.depth,0,he,Ee,Y.data);else if(T.isFramebufferTexture){if(me)if(oe)t.texStorage2D(n.TEXTURE_2D,Xe,I,Y.width,Y.height);else{let ae=Y.width,tt=Y.height;for(let De=0;De<Xe;De++)t.texImage2D(n.TEXTURE_2D,De,I,ae,tt,0,he,Ee,null),ae>>=1,tt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ae=n.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==ae){ae.appendChild(Y),f.add(T),ae.onpaint=nt=>{let hn=nt.changedElements;for(let cs of f)hn.includes(cs.image)&&(cs.needsUpdate=!0)},ae.requestPaint();return}let tt;try{tt=ae.getElementImageDefaultSize(Y)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;ae.requestPaint();return}let De=Math.ceil(tt.width),be=Math.ceil(tt.height);if(De===0||be===0)return;(me||C.__width!==De||C.__height!==be)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,De,be,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=De,C.__height=be),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Y,{width:De,height:be}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(re.length>0){if(oe&&me){let ae=$e(re[0]);t.texStorage2D(n.TEXTURE_2D,Xe,I,ae.width,ae.height)}for(let ae=0,tt=re.length;ae<tt;ae++)K=re[ae],oe?ge&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,he,Ee,K):t.texImage2D(n.TEXTURE_2D,ae,I,he,Ee,K);T.generateMipmaps=!1}else if(oe){if(me){let ae=$e(Y);t.texStorage2D(n.TEXTURE_2D,Xe,I,ae.width,ae.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,Ee,Y)}else t.texImage2D(n.TEXTURE_2D,0,I,he,Ee,Y);S(T)&&T.mipmapsAutoUpdate===!0&&w(se),fe.__version=ce.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Wi(C,T,B){if(T.image.length!==6)return;let se=Bt(C,T),Q=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+B);let ce=i.get(Q);if(Q.version!==ce.__version||se===!0){t.activeTexture(n.TEXTURE0+B);let fe=rt.getPrimaries(rt.workingColorSpace),j=T.colorSpace===xr?null:rt.getPrimaries(T.colorSpace),Y=T.colorSpace===xr||fe===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let he=T.isCompressedTexture||T.image[0].isCompressedTexture,Ee=T.image[0]&&T.image[0].isDataTexture,I=[];for(let be=0;be<6;be++)!he&&!Ee?I[be]=v(T.image[be],!0,s.maxCubemapSize):I[be]=Ee?T.image[be].image:T.image[be],I[be]=qe(T,I[be]);let K=I[0],re=r.convert(T.format,T.colorSpace),oe=r.convert(T.type),me=M(T.internalFormat,re,oe,T.normalized,T.colorSpace),ge=T.isVideoTexture!==!0,Xe=ce.__version===void 0||se===!0,ae=Q.dataReady,tt=E(T,K);wt(n.TEXTURE_CUBE_MAP,T);let De;if(T.isDepthTexture){if(me=x(T.format===Ds,T.type),Xe)if(ge)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,me,K.width,K.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,K.width,K.height,0,re,oe,null)}else if(he){ge&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,me,K.width,K.height);for(let be=0;be<6;be++){De=I[be].mipmaps;for(let nt=0;nt<De.length;nt++){let hn=De[nt];T.format!==es?re!==null?ge?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,0,0,hn.width,hn.height,re,hn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,me,hn.width,hn.height,0,hn.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,0,0,hn.width,hn.height,re,oe,hn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,me,hn.width,hn.height,0,re,oe,hn.data)}}}else{if(De=T.mipmaps,ge&&Xe){De.length>0&&tt++;let be=$e(I[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,me,be.width,be.height)}for(let be=0;be<6;be++)if(Ee){ge?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,I[be].width,I[be].height,re,oe,I[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,I[be].width,I[be].height,0,re,oe,I[be].data);for(let nt=0;nt<De.length;nt++){let cs=De[nt].image[be].image;ge?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,0,0,cs.width,cs.height,re,oe,cs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,me,cs.width,cs.height,0,re,oe,cs.data)}}else{ge?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,re,oe,I[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,re,oe,I[be]);for(let nt=0;nt<De.length;nt++){let hn=De[nt];ge?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,0,0,re,oe,hn.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,me,re,oe,hn.image[be])}}}S(T)&&T.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ce.__version=Q.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function zt(C,T,B,se,Q,ce){let fe=r.convert(B.format,B.colorSpace),j=r.convert(B.type),Y=M(B.internalFormat,fe,j,B.normalized,B.colorSpace),he=i.get(T),Ee=i.get(B);if(Ee.__renderTarget=T,!he.__hasExternalTextures){let I=Math.max(1,T.width>>ce),K=Math.max(1,T.height>>ce);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,ce,Y,I,K,T.depth,0,fe,j,null):t.texImage2D(Q,ce,Y,I,K,0,fe,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ue(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,Q,Ee.__webglTexture,0,Ht(T)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,Q,Ee.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ls(C,T,B){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){let se=T.depthTexture,Q=se&&se.isDepthTexture?se.type:null,ce=x(T.stencilBuffer,Q),fe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ue(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht(T),ce,T.width,T.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht(T),ce,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ce,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,C)}else{let se=T.textures;for(let Q=0;Q<se.length;Q++){let ce=se[Q],fe=r.convert(ce.format,ce.colorSpace),j=r.convert(ce.type),Y=M(ce.internalFormat,fe,j,ce.normalized,ce.colorSpace);ue(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht(T),Y,T.width,T.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht(T),Y,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Y,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kn(C,T,B){let se=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(T.depthTexture);Q.__renderTarget=T;let ce=se?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||ce.width!==T.width||ce.height!==T.height)&&(ce.width=T.width,ce.height=T.height,T.depthTexture.needsUpdate=!0),se?_e(T.depthTexture,0):ve(T.depthTexture,0);let fe=Q.__webglTexture,j=Ht(T),Y=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,he=T.depthTexture.format===Ds?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Cs)ue(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,Y,fe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,he,Y,fe,0);else if(T.depthTexture.format===Ds)ue(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,Y,fe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,he,Y,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ni(C){let T=i.get(C),B=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let se=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",Q)};se.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=se}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(B)for(let se=0;se<6;se++)kn(T.__webglFramebuffer[se],C,se);else C.texture.mipmaps.length>0?kn(T.__webglFramebuffer[0],C,0):kn(T.__webglFramebuffer,C,0);else if(B){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=n.createRenderbuffer(),ls(T.__webglDepthbuffer[se],C,!1);else{let Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ce)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ls(T.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qi(C,T,B){let se=i.get(C);T!==void 0&&zt(se.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Ni(C)}function Xi(C){let T=C.texture,B=i.get(C),se=i.get(T);C.addEventListener("dispose",k),P(C);let Q=C.textures,ce=C.isWebGLCubeRenderTarget===!0,fe=Q.length>1;if(fe||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=T.version,a.memory.textures++),ce){B.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){B.__webglFramebuffer[j]=[];for(let Y=0;Y<T.mipmaps.length;Y++)B.__webglFramebuffer[j][Y]=n.createFramebuffer()}else B.__webglFramebuffer[j]=n.createFramebuffer()}else{if(T.mipmaps.length>0){B.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)B.__webglFramebuffer[j]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(fe)for(let j=0,Y=Q.length;j<Y;j++){let he=i.get(Q[j]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ue(C)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let j=0;j<Q.length;j++){let Y=Q[j];B.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[j]);let he=r.convert(Y.format,Y.colorSpace),Ee=r.convert(Y.type),I=M(Y.internalFormat,he,Ee,Y.normalized,Y.colorSpace,C.isXRRenderTarget===!0),K=Ht(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,I,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,B.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ls(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),wt(n.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)zt(B.__webglFramebuffer[j][Y],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Y);else zt(B.__webglFramebuffer[j],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(T)?w(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let j=0,Y=Q.length;j<Y;j++){let he=Q[j],Ee=i.get(he),I=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,Ee.__webglTexture),wt(I,he),zt(B.__webglFramebuffer,C,he,n.COLOR_ATTACHMENT0+j,I,0),S(he)&&w(I)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,se.__webglTexture),wt(j,T),T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)zt(B.__webglFramebuffer[Y],C,T,n.COLOR_ATTACHMENT0,j,Y);else zt(B.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,j,0);S(T)?w(j):T.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Ni(C)}function U(C){let T=C.textures;for(let B=0,se=T.length;B<se;B++){let Q=T[B];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let ce=R(C),fe=i.get(Q).__webglTexture;t.bindTexture(ce,fe),w(ce),t.unbindTexture()}}}let Ki=[];function Gt(C){if(C.samples>0){if(ue(C)===!1){let T=C.textures,B=C.width,se=C.height,Q=n.COLOR_BUFFER_BIT,ce=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(C),j=T.length>1;if(j)for(let he=0;he<T.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let he=0;he<T.length;he++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let Ee=i.get(T[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ee,0)}n.blitFramebuffer(0,0,B,se,0,0,B,se,Q,n.NEAREST),l===!0&&(Ki.length=0,Ki.push(n.COLOR_ATTACHMENT0+he),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ki.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ki))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let he=0;he<T.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let Ee=i.get(T[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,Ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ht(C){return Math.min(s.maxSamples,C.samples)}function ue(C){let T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function vn(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function qe(C,T){let B=C.colorSpace,se=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==ai&&B!==xr&&(rt.getTransfer(B)===Mt?(se!==es||Q!==yi)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",B)),T}function $e(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ut,this.resetTextureUnits=te,this.getTextureUnits=Se,this.setTextureUnits=Ae,this.setTexture2D=ve,this.setTexture2DArray=Ce,this.setTexture3D=He,this.setTextureCube=_e,this.rebindTextures=qi,this.setupRenderTarget=Xi,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=Ni,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=ue,this.dispose=q}function oA(n,e){function t(i,s=xr){let r,a=rt.getTransfer(s);if(i===yi)return n.UNSIGNED_BYTE;if(i===Fu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ou)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gp)return n.BYTE;if(i===Hp)return n.SHORT;if(i===Ho)return n.UNSIGNED_SHORT;if(i===Du)return n.INT;if(i===bs)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===Mi)return n.HALF_FLOAT;if(i===qp)return n.ALPHA;if(i===Xp)return n.RGB;if(i===es)return n.RGBA;if(i===Cs)return n.DEPTH_COMPONENT;if(i===Ds)return n.DEPTH_STENCIL;if(i===Uu)return n.RED;if(i===ku)return n.RED_INTEGER;if(i===jr)return n.RG;if(i===Bu)return n.RG_INTEGER;if(i===zu)return n.RGBA_INTEGER;if(i===dc||i===pc||i===mc||i===gc)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===dc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===dc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gu||i===Hu||i===Vu||i===Wu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qu||i===Xu||i===Ku||i===ju||i===Yu||i===bc||i===Ju)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qu||i===Xu)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ku)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ju)return r.COMPRESSED_R11_EAC;if(i===Yu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===bc)return r.COMPRESSED_RG11_EAC;if(i===Ju)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zu||i===$u||i===Qu||i===ef||i===tf||i===nf||i===sf||i===rf||i===af||i===of||i===lf||i===cf||i===hf||i===uf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$u)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ef)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tf)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nf)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sf)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rf)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===af)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===of)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lf)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cf)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hf)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uf)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ff||i===df||i===pf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ff)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===df)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mf||i===gf||i===xc||i===bf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===mf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ia?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var lA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cA=`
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

}`,_m=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Zl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new tn({vertexShader:lA,fragmentShader:cA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new In(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ym=class extends gs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,_=typeof XRWebGLBinding<"u",b=new _m,m={},v=t.getContextAttributes(),S=null,w=null,R=[],M=[],x=new Oe,E=null,P=null,L=new yn;L.viewport=new bt;let O=new yn;O.viewport=new bt;let k=[L,O],F=new Eu,G=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ve=R[Z];return ve===void 0&&(ve=new Ao,R[Z]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(Z){let ve=R[Z];return ve===void 0&&(ve=new Ao,R[Z]=ve),ve.getGripSpace()},this.getHand=function(Z){let ve=R[Z];return ve===void 0&&(ve=new Ao,R[Z]=ve),ve.getHandSpace()};function $(Z){let ve=M.indexOf(Z.inputSource);if(ve===-1)return;let Ce=R[ve];Ce!==void 0&&(Ce.update(Z.inputSource,Z.frame,c||a),Ce.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ee);for(let Z=0;Z<R.length;Z++){let ve=M[Z];ve!==null&&(M[Z]=null,R[Z].disconnect(ve))}G=null,q=null,b.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(S),d=null,u=null,f=null,s=null,w=null,ut.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,He=null,_e=null;v.depth&&(_e=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=v.stencil?Ds:Cs,He=v.stencil?Ia:bs);let et={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(et),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Bn(u.textureWidth,u.textureHeight,{format:es,type:yi,depthTexture:new hr(u.textureWidth,u.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ce={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Bn(d.framebufferWidth,d.framebufferHeight,{format:es,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ut.setContext(s),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function ee(Z){for(let ve=0;ve<Z.removed.length;ve++){let Ce=Z.removed[ve],He=M.indexOf(Ce);He>=0&&(M[He]=null,R[He].disconnect(Ce))}for(let ve=0;ve<Z.added.length;ve++){let Ce=Z.added[ve],He=M.indexOf(Ce);if(He===-1){for(let et=0;et<R.length;et++)if(et>=M.length){M.push(Ce),He=et;break}else if(M[et]===null){M[et]=Ce,He=et;break}if(He===-1)break}let _e=R[He];_e&&_e.connect(Ce)}}function X(Z,ve){ve===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ve.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ve=Z.near,Ce=Z.far;b.texture!==null&&(b.depthNear>0&&(ve=b.depthNear),b.depthFar>0&&(Ce=b.depthFar)),F.near=O.near=L.near=ve,F.far=O.far=L.far=Ce,(G!==F.near||q!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),G=F.near,q=F.far),F.layers.mask=Z.layers.mask|6,L.layers.mask=F.layers.mask&-5,O.layers.mask=F.layers.mask&-3;let He=Z.parent,_e=F.cameras;X(F,He);for(let et=0;et<_e.length;et++)X(_e[et],He);F.projectionMatrix.copy(L.projectionMatrix),F.projectionMatrixInverse.copy(L.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),te(Z,F,He)};function te(Z,ve,Ce){Ce===null?Z.matrix.copy(ve.matrixWorld):(Z.matrix.copy(Ce.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ve.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ve.projectionMatrix),Z.projectionMatrixInverse.copy(ve.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ya*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(F)},this.getCameraTexture=function(Z){return m[Z]};let Se=null;function Ae(Z,ve){if(h=ve.getViewerPose(c||a),p=ve,h!==null){let Ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let He=!1;Ce.length!==F.cameras.length&&(F.cameras.length=0,He=!0);for(let We=0;We<Ce.length;We++){let wt=Ce[We],Bt=null;if(d!==null)Bt=d.getViewport(wt);else{let Un=f.getViewSubImage(u,wt);Bt=Un.viewport,We===0&&(e.setRenderTargetTextures(w,Un.colorTexture,Un.depthStencilTexture),e.setRenderTarget(w))}let ft=k[We];ft===void 0&&(ft=new yn,ft.layers.enable(We),ft.viewport=new bt,k[We]=ft),ft.matrix.fromArray(wt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(wt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),We===0&&(F.matrix.copy(ft.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),He===!0&&F.cameras.push(ft)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let We=f.getDepthInformation(Ce[0]);We&&We.isValid&&We.texture&&b.init(We,s.renderState)}if(_e&&_e.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let We=0;We<Ce.length;We++){let wt=Ce[We].camera;if(wt){let Bt=m[wt];Bt||(Bt=new Zl,m[wt]=Bt);let ft=f.getCameraImage(wt);Bt.sourceTexture=ft}}}}for(let Ce=0;Ce<R.length;Ce++){let He=M[Ce],_e=R[Ce];He!==null&&_e!==void 0&&_e.update(He,ve,c||a)}Se&&Se(Z,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),p=null}let ut=new Kx;ut.setAnimationLoop(Ae),this.setAnimationLoop=function(Z){Se=Z},this.dispose=function(){}}},hA=new ke,iv=new Je;iv.set(-1,0,0,0,1,0,0,0,1);function uA(n,e){function t(b,m){b.matrixAutoUpdate===!0&&b.updateMatrix(),m.value.copy(b.matrix)}function i(b,m){m.color.getRGB(b.fogColor.value,nm(n)),m.isFog?(b.fogNear.value=m.near,b.fogFar.value=m.far):m.isFogExp2&&(b.fogDensity.value=m.density)}function s(b,m,v,S,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(b,m):m.isMeshLambertMaterial?(r(b,m),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(b,m),f(b,m)):m.isMeshPhongMaterial?(r(b,m),h(b,m),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(b,m),u(b,m),m.isMeshPhysicalMaterial&&d(b,m,w)):m.isMeshMatcapMaterial?(r(b,m),p(b,m)):m.isMeshDepthMaterial?r(b,m):m.isMeshDistanceMaterial?(r(b,m),_(b,m)):m.isMeshNormalMaterial?r(b,m):m.isLineBasicMaterial?(a(b,m),m.isLineDashedMaterial&&o(b,m)):m.isPointsMaterial?l(b,m,v,S):m.isSpriteMaterial?c(b,m):m.isShadowMaterial?(b.color.value.copy(m.color),b.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(b,m){b.opacity.value=m.opacity,m.color&&b.diffuse.value.copy(m.color),m.emissive&&b.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(b.map.value=m.map,t(m.map,b.mapTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,t(m.alphaMap,b.alphaMapTransform)),m.bumpMap&&(b.bumpMap.value=m.bumpMap,t(m.bumpMap,b.bumpMapTransform),b.bumpScale.value=m.bumpScale,m.side===hi&&(b.bumpScale.value*=-1)),m.normalMap&&(b.normalMap.value=m.normalMap,t(m.normalMap,b.normalMapTransform),b.normalScale.value.copy(m.normalScale),m.side===hi&&b.normalScale.value.negate()),m.displacementMap&&(b.displacementMap.value=m.displacementMap,t(m.displacementMap,b.displacementMapTransform),b.displacementScale.value=m.displacementScale,b.displacementBias.value=m.displacementBias),m.emissiveMap&&(b.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,b.emissiveMapTransform)),m.specularMap&&(b.specularMap.value=m.specularMap,t(m.specularMap,b.specularMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest);let v=e.get(m),S=v.envMap,w=v.envMapRotation;S&&(b.envMap.value=S,b.envMapRotation.value.setFromMatrix4(hA.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(iv),b.reflectivity.value=m.reflectivity,b.ior.value=m.ior,b.refractionRatio.value=m.refractionRatio),m.lightMap&&(b.lightMap.value=m.lightMap,b.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,b.lightMapTransform)),m.aoMap&&(b.aoMap.value=m.aoMap,b.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,b.aoMapTransform))}function a(b,m){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,m.map&&(b.map.value=m.map,t(m.map,b.mapTransform))}function o(b,m){b.dashSize.value=m.dashSize,b.totalSize.value=m.dashSize+m.gapSize,b.scale.value=m.scale}function l(b,m,v,S){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,b.size.value=m.size*v,b.scale.value=S*.5,m.map&&(b.map.value=m.map,t(m.map,b.uvTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,t(m.alphaMap,b.alphaMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest)}function c(b,m){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,b.rotation.value=m.rotation,m.map&&(b.map.value=m.map,t(m.map,b.mapTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,t(m.alphaMap,b.alphaMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest)}function h(b,m){b.specular.value.copy(m.specular),b.shininess.value=Math.max(m.shininess,1e-4)}function f(b,m){m.gradientMap&&(b.gradientMap.value=m.gradientMap)}function u(b,m){b.metalness.value=m.metalness,m.metalnessMap&&(b.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,b.metalnessMapTransform)),b.roughness.value=m.roughness,m.roughnessMap&&(b.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,b.roughnessMapTransform)),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)}function d(b,m,v){b.ior.value=m.ior,m.diffuseRoughness>0&&(b.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),m.sheen>0&&(b.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),b.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(b.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,b.sheenColorMapTransform)),m.sheenRoughnessMap&&(b.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,b.sheenRoughnessMapTransform))),m.clearcoat>0&&(b.clearcoat.value=m.clearcoat,b.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(b.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,b.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(b.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hi&&b.clearcoatNormalScale.value.negate())),m.dispersion>0&&(b.dispersion.value=m.dispersion),m.retroreflectivity>0&&(b.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(b.iridescence.value=m.iridescence,b.iridescenceIOR.value=m.iridescenceIOR,b.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(b.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,b.iridescenceMapTransform)),m.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),m.transmission>0&&(b.transmission.value=m.transmission,b.transmissionSamplerMap.value=v.texture,b.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(b.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,b.transmissionMapTransform)),b.thickness.value=m.thickness,m.thicknessMap&&(b.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=m.attenuationDistance,b.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(b.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(b.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=m.specularIntensity,b.specularColor.value.copy(m.specularColor),m.specularColorMap&&(b.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,b.specularColorMapTransform)),m.specularIntensityMap&&(b.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,b.specularIntensityMapTransform))}function p(b,m){m.matcap&&(b.matcap.value=m.matcap)}function _(b,m){let v=e.get(m).light;b.referencePosition.value.setFromMatrixPosition(v.matrixWorld),b.nearDistance.value=v.shadow.camera.near,b.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function fA(n,e,t,i){let s={},r={};function a(v,S){let w=S.program;i.uniformBlockBinding(v,w,s[v.id])}function o(v,S){let w=s[v.id];w===void 0&&(p(v),w=l(v),s[v.id]=w,v.addEventListener("dispose",b));let R=S.program;i.updateUBOMapping(v,R);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let S=n.createBuffer(),w=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,w,R),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],w=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,x=w.length;M<x;M++){let E=w[M];if(Array.isArray(E))for(let P=0,L=E.length;P<L;P++)h(E[P],M,P,R);else h(E,M,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,S,w,R){if(u(v,S,w,R)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let E=0;for(let P=0;P<x.length;P++){let L=x[P],O=_(L,!0);f(L,v.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function f(v,S,w){typeof v=="number"||typeof v=="boolean"?S[w]=v:v.isMatrix3?(S[w]=v.elements[0],S[w+1]=v.elements[1],S[w+2]=v.elements[2],S[w+3]=0,S[w+4]=v.elements[3],S[w+5]=v.elements[4],S[w+6]=v.elements[5],S[w+7]=0,S[w+8]=v.elements[6],S[w+9]=v.elements[7],S[w+10]=v.elements[8],S[w+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-w),w):v.toArray(S,w)}function u(v,S,w,R){let M=v.value,x=S+"_"+w;if(Array.isArray(M)){R[x]===void 0&&(R[x]=[]);let E=R[x],P=!1;for(let L=0;L<M.length;L++)d(M[L],E,L)===!0&&(P=!0);return P}return d(M,R,x)}function d(v,S,w){if(S[w]===void 0)return typeof v=="number"||typeof v=="boolean"?S[w]=v:ArrayBuffer.isView(v)?S[w]=v.slice():S[w]=v.clone(),!0;{let R=S[w];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return S[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function p(v){let S=v.uniforms,w=0,R=16;for(let x=0,E=S.length;x<E;x++){let P=Array.isArray(S[x])?S[x]:[S[x]];for(let L=0,O=P.length;L<O;L++){let k=P[L],F=Array.isArray(k.value)?k.value:[k.value],G=Array.isArray(S[x])||Array.isArray(k.value),q=w;for(let W=0,ee=F.length;W<ee;W++){let X=F[W],te=_(X,G),Se=w%R,Ae=Se%te.boundary,ut=Se+Ae;w+=Ae,ut!==0&&R-ut<te.storage&&(w+=R-ut),W===0&&(q=w),w+=te.storage}let $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((w-q)/Float32Array.BYTES_PER_ELEMENT),k.__offset=q}}let M=w%R;return M>0&&(w+=R-M),v.__size=w,v.__cache={},this}function _(v,S){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function b(v){let S=v.target;S.removeEventListener("dispose",b),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var dA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Os=null;function pA(){return Os===null&&(Os=new Po(dA,16,16,jr,Mi),Os.name="DFG_LUT",Os.minFilter=Qt,Os.magFilter=Qt,Os.wrapS=Yi,Os.wrapT=Yi,Os.generateMipmaps=!1,Os.needsUpdate=!0),Os}var Rf=class{constructor(e={}){let{canvas:t=bx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=yi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=d,b=new Set([zu,Bu,ku]),m=new Set([yi,bs,Ho,Ia,Fu,Ou]),v=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,M=null,x=[],E=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,O=!1,k=null,F=null,G=null,q=null;this._outputColorSpace=Pt;let $=0,W=0,ee=null,X=-1,te=null,Se=new bt,Ae=new bt,ut=null,Z=new we(0),ve=0,Ce=t.width,He=t.height,_e=1,et=null,cn=null,We=new bt(0,0,Ce,He),wt=new bt(0,0,Ce,He),Bt=!1,ft=new zr,Un=new mu,Zt=!1,Wi=!1,zt=new ke,ls=new N,kn=new bt,Ni={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qi=!1;function Xi(){return ee===null?_e:1}let U=i;function Ki(A,D){return t.getContext(A,D)}let Gt,Ht,ue,vn,qe,$e,C,T,B,se,Q,ce,fe,j,Y,he,Ee,I,K,re,oe,me,ge;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",be,!1),U===null){let D="webgl2";if(U=Ki(D,A),U===null)throw Ki(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(A){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ve("WebGLRenderer: "+A.message),A}function Xe(){Gt=new Tw(U),Gt.init(),oe=new oA(U,Gt),Ht=new pw(U,Gt,e,oe),ue=new rA(U,Gt),Ht.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),F=U.createFramebuffer(),G=U.createFramebuffer(),q=U.createFramebuffer(),vn=new Rw(U),qe=new qT,$e=new aA(U,Gt,ue,qe,Ht,oe,vn),C=new ww(L),T=new E1(U),me=new fw(U,T),B=new Aw(U,T,vn,me),se=new Lw(U,B,T,me,vn),I=new Cw(U,Ht,$e),Y=new mw(qe),Q=new WT(L,C,Gt,Ht,me,Y),ce=new uA(L,qe),fe=new KT,j=new QT(Gt),Ee=new uw(L,C,ue,se,p,l),he=new sA(L,se,Ht),ge=new fA(U,vn,Ht,ue),K=new dw(U,Gt,vn),re=new Ew(U,Gt,vn),vn.programs=Q.programs,L.capabilities=Ht,L.extensions=Gt,L.properties=qe,L.renderLists=fe,L.shadowMap=he,L.state=ue,L.info=vn}_!==yi&&(P=new Iw(_,t.width,t.height,o,s,r));let ae=new ym(L,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=Gt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Gt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(A){A===void 0||A===_e||(_e=A,this.setSize(Ce,He,!1))},this.getSize=function(A){return A.set(Ce,He)},this.setSize=function(A,D,V=!0){if(ae.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=A,He=D,t.width=Math.floor(A*_e),t.height=Math.floor(D*_e),V===!0&&(t.style.width=A+"px",t.style.height=D+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,D)},this.getDrawingBufferSize=function(A){return A.set(Ce*_e,He*_e).floor()},this.setDrawingBufferSize=function(A,D,V){Ce=A,He=D,_e=V,t.width=Math.floor(A*V),t.height=Math.floor(D*V),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,D)},this.setEffects=function(A){if(_===yi){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let D=0;D<A.length;D++)if(A[D].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Se)},this.getViewport=function(A){return A.copy(We)},this.setViewport=function(A,D,V,z){A.isVector4?We.set(A.x,A.y,A.z,A.w):We.set(A,D,V,z),ue.viewport(Se.copy(We).multiplyScalar(Xi()).round())},this.getScissor=function(A){return A.copy(wt)},this.setScissor=function(A,D,V,z){A.isVector4?wt.set(A.x,A.y,A.z,A.w):wt.set(A,D,V,z),ue.scissor(Ae.copy(wt).multiplyScalar(Xi()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(A){ue.setScissorTest(Bt=A)},this.setOpaqueSort=function(A){et=A},this.setTransparentSort=function(A){cn=A},this.getClearColor=function(A){return A.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(A=!0,D=!0,V=!0){let z=0;if(A){let H=!1;if(ee!==null){let de=ee.texture.format;H=b.has(de)}if(H){let de=ee.texture.type,Le=m.has(de),pe=Ee.getClearColor(),Me=Ee.getClearAlpha(),ze=pe.r,je=pe.g,dt=pe.b;Le?(v[0]=ze,v[1]=je,v[2]=dt,v[3]=Me,U.clearBufferuiv(U.COLOR,0,v)):(S[0]=ze,S[1]=je,S[2]=dt,S[3]=Me,U.clearBufferiv(U.COLOR,0,S))}else z|=U.COLOR_BUFFER_BIT}D&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",be,!1),P!==null&&P.dispose(),Ee.dispose(),fe.dispose(),j.dispose(),$e.dispose(),qe.dispose(),C.dispose(),se.dispose(),B.dispose(),me.dispose(),ge.dispose(),Q.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",k0),ae.removeEventListener("sessionend",B0),ca.stop()};function tt(A){A.preventDefault(),zl("WebGLRenderer: Context Lost."),O=!0}function De(){zl("WebGLRenderer: Context Restored."),O=!1;let A=vn.autoReset,D=he.enabled,V=he.autoUpdate,z=he.needsUpdate,H=he.type;Xe(),vn.autoReset=A,he.enabled=D,he.autoUpdate=V,he.needsUpdate=z,he.type=H}function be(A){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function nt(A){let D=A.target;D.removeEventListener("dispose",nt),hn(D)}function hn(A){cs(A),qe.remove(A)}function cs(A){let D=qe.get(A).programs;D!==void 0&&(D.forEach(function(V){Q.releaseProgram(V)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,D,V,z,H,de){D===null&&(D=Ni);let Le=H.isMesh&&H.matrixWorld.determinantAffine()<0,pe=xy(A,D,V,z,H);ue.setMaterial(z,Le);let Me=V.index,ze=1;if(z.wireframe===!0){if(Me=B.getWireframeAttribute(V),Me===void 0)return;ze=2}let je=V.drawRange,dt=V.attributes.position,Ne=je.start*ze,lt=(je.start+je.count)*ze;de!==null&&(Ne=Math.max(Ne,de.start*ze),lt=Math.min(lt,(de.start+de.count)*ze)),Me!==null?(Ne=Math.max(Ne,0),lt=Math.min(lt,Me.count)):dt!=null&&(Ne=Math.max(Ne,0),lt=Math.min(lt,dt.count));let $t=lt-Ne;if($t<0||$t===1/0)return;me.setup(H,z,pe,V,Me);let Lt,Rt=K;if(Me!==null&&(Lt=T.get(Me),Rt=re,Rt.setIndex(Lt)),H.isMesh)z.wireframe===!0?(ue.setLineWidth(z.wireframeLinewidth*Xi()),Rt.setMode(U.LINES)):Rt.setMode(U.TRIANGLES);else if(H.isLine){let Vn=z.linewidth;Vn===void 0&&(Vn=1),ue.setLineWidth(Vn*Xi()),H.isLineSegments?Rt.setMode(U.LINES):H.isLineLoop?Rt.setMode(U.LINE_LOOP):Rt.setMode(U.LINE_STRIP)}else H.isPoints?Rt.setMode(U.POINTS):H.isSprite&&Rt.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Vn=H._multiDrawStarts,Pe=H._multiDrawCounts,si=H._multiDrawCount,yt=Me?T.get(Me).bytesPerElement:1,ha=qe.get(z).currentProgram.getUniforms();for(let Wn=0;Wn<si;Wn++)ha.setValue(U,"_gl_DrawID",Wn),Rt.render(Vn[Wn]/yt,Pe[Wn])}else if(H.isInstancedMesh)Rt.renderInstances(Ne,$t,H.count);else if(V.isInstancedBufferGeometry){let Vn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Pe=Math.min(V.instanceCount,Vn);Rt.renderInstances(Ne,$t,Pe)}else Rt.render(Ne,$t)};function U0(A,D,V,z){k!==null&&A.isNodeMaterial&&k.setObject(z,A),Zt===!0&&Y.setState(A,V,!1),A.transparent===!0&&A.side===At&&A.forceSinglePass===!1?(A.side=hi,A.needsUpdate=!0,Ml(A,D,z),A.side=$i,A.needsUpdate=!0,Ml(A,D,z),A.side=At):Ml(A,D,z)}this.compile=function(A,D,V=null){V===null&&(V=A),k!==null&&k.renderStart(A,D,V),M=j.get(V),M.init(D),E.push(M),V.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),A!==V&&A.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),k!==null&&k.updateLights(M.state.lightsArray),Wi=this.localClippingEnabled,Zt=Y.init(this.clippingPlanes,Wi),Zt===!0&&Y.setGlobalState(this.clippingPlanes,D),k!==null&&he.render(M.state.shadowsArray,V,D);let z=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let de=H.material;if(de)if(Array.isArray(de))for(let Le=0;Le<de.length;Le++){let pe=de[Le];U0(pe,V,D,H),z.add(pe)}else U0(de,V,D,H),z.add(de)}),M=E.pop(),k!==null&&k.renderEnd(),z},this.compileAsync=function(A,D,V=null){let z=this.compile(A,D,V);return new Promise(H=>{function de(){if(z.forEach(function(Le){let Me=qe.get(Le).currentProgram;(Me===void 0||Me.isReady())&&z.delete(Le)}),z.size===0){H(A);return}setTimeout(de,10)}Gt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Wd=null;function gy(A){Wd&&Wd(A)}function k0(){ca.stop()}function B0(){ca.start()}let ca=new Kx;ca.setAnimationLoop(gy),typeof self<"u"&&ca.setContext(self),this.setAnimationLoop=function(A){Wd=A,ae.setAnimationLoop(A),A===null?ca.stop():ca.start()},ae.addEventListener("sessionstart",k0),ae.addEventListener("sessionend",B0),this.render=function(A,D){if(D!==void 0&&D.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;k!==null&&k.renderStart(A,D);let V=ae.enabled===!0&&ae.isPresenting===!0,z=P!==null&&(ee===null||V)&&P.begin(L,ee);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(D),D=ae.getCamera()),A.isScene===!0&&A.onBeforeRender(L,A,D,ee),M=j.get(A,E.length),M.init(D),M.state.textureUnits=$e.getTextureUnits(),E.push(M),zt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Un.setFromArrayCamera(D):ft.setFromProjectionMatrix(zt,Ji,D.reversedDepth),Wi=this.localClippingEnabled,Zt=Y.init(this.clippingPlanes,Wi),R=fe.get(A,x.length),R.init(),x.push(R),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Le=L.xr.getDepthSensingMesh();Le!==null&&qd(Le,D,-1/0,L.sortObjects)}qd(A,D,0,L.sortObjects),R.finish(),k!==null&&k.updateLights(M.state.lightsArray),L.sortObjects===!0&&R.sort(et,cn),qi=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,qi&&Ee.addToRenderList(R,A),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&Y.beginShadows();let H=M.state.shadowsArray;if(he.render(H,A,D),Zt===!0&&Y.endShadows(),(z&&P.hasRenderPass())===!1){let Le=R.opaque,pe=R.transmissive;if(M.setupLights(),D.isArrayCamera){let Me=D.cameras;if(pe.length>0)for(let ze=0,je=Me.length;ze<je;ze++){let dt=Me[ze];G0(Le,pe,A,dt)}qi&&Ee.render(A);for(let ze=0,je=Me.length;ze<je;ze++){let dt=Me[ze];z0(R,A,dt,dt.viewport)}}else pe.length>0&&G0(Le,pe,A,D),qi&&Ee.render(A),z0(R,A,D)}ee!==null&&W===0&&($e.updateMultisampleRenderTarget(ee),$e.updateRenderTargetMipmap(ee)),z&&P.end(L),A.isScene===!0&&A.onAfterRender(L,A,D),me.resetDefaultState(),X=-1,te=null,E.pop(),E.length>0?(M=E[E.length-1],$e.setTextureUnits(M.state.textureUnits),Zt===!0&&Y.setGlobalState(L.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,k!==null&&k.renderEnd()};function qd(A,D,V,z){if(A.visible===!1)return;if(A.layers.test(D.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(D);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Le=D.isArrayCamera?Un:ft;if(!A.frustumCulled||A.intersectsFrustum(Le)){z&&kn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(zt);let pe=se.update(A),Me=A.material;Me.visible&&R.push(A,pe,Me,V,kn.z,null,D)}}else if(A.isMesh||A.isLine||A.isPoints){let Le=D.isArrayCamera?Un:ft;if(!A.frustumCulled||A.intersectsFrustum(Le)){let pe=se.update(A),Me=A.material;if(z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),kn.copy(A.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),kn.copy(pe.boundingSphere.center)),kn.applyMatrix4(A.matrixWorld).applyMatrix4(zt)),Array.isArray(Me)){let ze=pe.groups;for(let je=0,dt=ze.length;je<dt;je++){let Ne=ze[je],lt=Me[Ne.materialIndex];lt&&lt.visible&&R.push(A,pe,lt,V,kn.z,Ne,D)}}else Me.visible&&R.push(A,pe,Me,V,kn.z,null,D)}}}let de=A.children;for(let Le=0,pe=de.length;Le<pe;Le++)qd(de[Le],D,V,z)}function z0(A,D,V,z){let{opaque:H,transmissive:de,transparent:Le}=A;M.setupLightsView(V),Zt===!0&&Y.setGlobalState(L.clippingPlanes,V),z&&ue.viewport(Se.copy(z)),H.length>0&&Mh(H,D,V),de.length>0&&Mh(de,D,V),Le.length>0&&Mh(Le,D,V),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function G0(A,D,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let Ne=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new Bn(1,1,{generateMipmaps:!0,type:Ne?Mi:yi,minFilter:Ns,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let de=M.state.transmissionRenderTarget[z.id],Le=z.viewport||Se;de.setSize(Le.z*L.transmissionResolutionScale,Le.w*L.transmissionResolutionScale);let pe=L.getRenderTarget(),Me=L.getActiveCubeFace(),ze=L.getActiveMipmapLevel();L.setRenderTarget(de),L.getClearColor(Z),ve=L.getClearAlpha(),ve<1&&L.setClearColor(16777215,.5),L.clear(),qi&&Ee.render(V);let je=L.toneMapping;L.toneMapping=Is;let dt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),Zt===!0&&Y.setGlobalState(L.clippingPlanes,z),Mh(A,V,z),$e.updateMultisampleRenderTarget(de),$e.updateRenderTargetMipmap(de),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let lt=0,$t=D.length;lt<$t;lt++){let Lt=D[lt],{object:Rt,geometry:Vn,material:Pe,group:si}=Lt;if(Pe.side===At&&Rt.layers.test(z.layers)){let yt=Pe.side;Pe.side=hi,Pe.needsUpdate=!0,H0(Rt,V,z,Vn,Pe,si),Pe.side=yt,Pe.needsUpdate=!0,Ne=!0}}Ne===!0&&($e.updateMultisampleRenderTarget(de),$e.updateRenderTargetMipmap(de))}L.setRenderTarget(pe,Me,ze),L.setClearColor(Z,ve),dt!==void 0&&(z.viewport=dt),L.toneMapping=je}function Mh(A,D,V){let z=D.isScene===!0?D.overrideMaterial:null;for(let H=0,de=A.length;H<de;H++){let Le=A[H],{object:pe,geometry:Me,group:ze}=Le,je=Le.material;je.allowOverride===!0&&z!==null&&(je=z),pe.layers.test(V.layers)&&H0(pe,D,V,Me,je,ze)}}function H0(A,D,V,z,H,de){k!==null&&H.isNodeMaterial&&k.setObject(A,H),A.onBeforeRender(L,D,V,z,H,de),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(L,D,V,z,A,de),H.transparent===!0&&H.side===At&&H.forceSinglePass===!1?(H.side=hi,H.needsUpdate=!0,L.renderBufferDirect(V,D,z,H,A,de),H.side=$i,H.needsUpdate=!0,L.renderBufferDirect(V,D,z,H,A,de),H.side=At):L.renderBufferDirect(V,D,z,H,A,de),A.onAfterRender(L,D,V,z,H,de)}function V0(A){let D=0;for(let V of A)V.texture!==null&&D++;return D}function Ml(A,D,V){D.isScene!==!0&&(D=Ni);let z=qe.get(A),H=M.state.lights,de=M.state.shadowsArray,Le=H.state.version,pe=Q.getParameters(A,H.state,de,D,V,M.state.lightProbeGridArray),Me=Q.getProgramCacheKey(pe),ze=z.programs;z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;z.envMap=C.get(A.envMap||z.environment,je),z.envMapRotation=z.environment!==null&&A.envMap===null?D.environmentRotation:A.envMapRotation,ze===void 0&&(A.addEventListener("dispose",nt),ze=new Map,z.programs=ze,z.programVariants=new Map);let dt=ze.get(Me);if(dt!==void 0){if(z.currentProgram===dt&&z.lightsStateVersion===Le)return q0(A,pe),dt}else pe.uniforms=Q.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,V,pe),A.onBeforeCompile(pe,L),dt=Q.acquireProgram(pe,Me),ze.set(Me,dt),z.uniforms=pe.uniforms;let Ne=z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=Y.uniform),q0(A,pe),z.needsLights=_y(A),z.lightsStateVersion=Le,z.needsLights&&(Ne.ambientLightColor.value=H.state.ambient,Ne.sunLights.value=H.state.sun,Ne.sunLightShadows.value=H.state.sunShadow,Ne.directionalLights.value=H.state.directional,Ne.directionalLightShadows.value=H.state.directionalShadow,Ne.spotLights.value=H.state.spot,Ne.spotLightShadows.value=H.state.spotShadow,Ne.rectAreaLights.value=H.state.rectArea,Ne.ltc_1.value=H.state.rectAreaLTC1,Ne.ltc_2.value=H.state.rectAreaLTC2,Ne.pointLights.value=H.state.point,Ne.pointLightShadows.value=H.state.pointShadow,Ne.hemisphereLights.value=H.state.hemi,Ne.sunShadowMatrix.value=H.state.sunShadowMatrix,Ne.sunShadowCascade.value=H.state.sunShadowCascade,Ne.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ne.spotLightMatrix.value=H.state.spotLightMatrix,Ne.spotLightMap.value=H.state.spotLightMap,Ne.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=V0(M.state.lightProbeGridArray),z.currentProgram=dt,z.uniformsList=null,dt}function by(A,D,V,z,H){let de=qe.get(A),Le=de.currentProgram.id+","+z+","+H,pe=de.programVariants.get(Le);return pe===void 0?(pe=Ml(A,D,V),de.programVariants.set(Le,pe)):(de.currentProgram=pe,de.uniformsList=null,de.outputColorSpace=z,de.toneMapping=H),pe}function W0(A){if(A.uniformsList===null){let D=A.currentProgram.getUniforms();A.uniformsList=Wo.seqWithValue(D.seq,A.uniforms)}return A.uniformsList}function q0(A,D){let V=qe.get(A);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function xy(A,D,V,z,H){D.isScene!==!0&&(D=Ni),$e.resetTextureUnits();let de=D.fog,Le=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,pe=ee===null?L.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:rt.workingColorSpace,Me=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,ze=C.get(z.envMap||Le,Me),je=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,dt=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ne=!!V.morphAttributes.position,lt=!!V.morphAttributes.normal,$t=!!V.morphAttributes.color,Lt=Is;z.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Lt=L.toneMapping);let Rt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Vn=Rt!==void 0?Rt.length:0,Pe=qe.get(z),si=M.state.lights;if(Zt===!0&&(Wi===!0||A!==te)){let Ut=A===te&&z.id===X;Y.setState(z,A,Ut)}let yt=!1,ha=!1;z.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==si.state.version||H.isBatchedMesh&&Pe.batching===!1||!H.isBatchedMesh&&Pe.batching===!0||H.isBatchedMesh&&Pe.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Pe.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Pe.instancing===!1||!H.isInstancedMesh&&Pe.instancing===!0||H.isSkinnedMesh&&Pe.skinning===!1||!H.isSkinnedMesh&&Pe.skinning===!0||H.isInstancedMesh&&Pe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Pe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Pe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Pe.instancingMorph===!1&&H.morphTexture!==null||Pe.envMap!==ze||z.fog===!0&&Pe.fog!==de||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==Y.numPlanes||Pe.numIntersection!==Y.numIntersection)||Pe.vertexAlphas!==je||Pe.vertexTangents!==dt||Pe.morphTargets!==Ne||Pe.morphNormals!==lt||Pe.morphColors!==$t||Pe.morphTargetsCount!==Vn||Pe.numLightProbeGrids!==V0(M.state.lightProbeGridArray)?yt=!0:(Pe.outputColorSpace!==pe||Pe.toneMapping!==Lt)&&(ha=!0):(yt=!0,Pe.__version=z.version);let Wn=Pe.currentProgram;(yt===!0||ha===!0)&&(Wn=ha===!0?by(z,D,H,pe,Lt):Ml(z,D,H),k&&z.isNodeMaterial&&k.onUpdateProgram(z,Wn,Pe));let Sh=!1,Pr=!1,ua=!1,vt=Wn.getUniforms(),Pn=Pe.uniforms;if(ue.useProgram(Wn.program)&&(Sh=!0,Pr=!0,ua=!0),z.id!==X&&(X=z.id,Pr=!0),Sh||te!==A){ue.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),vt.setValue(U,"projectionMatrix",A.projectionMatrix),vt.setValue(U,"viewMatrix",A.matrixWorldInverse);let _n=vt.map.cameraPosition;_n!==void 0&&_n.setValue(U,ls.setFromMatrixPosition(A.matrixWorld)),Ht.logarithmicDepthBuffer&&vt.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&vt.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),te!==A&&(te=A,Pr=!0,ua=!0)}if(Pe.needsLights&&(si.state.sunShadowMap.length>0&&vt.setValue(U,"sunShadowMap",si.state.sunShadowMap,$e),si.state.directionalShadowMap.length>0&&vt.setValue(U,"directionalShadowMap",si.state.directionalShadowMap,$e),si.state.spotShadowMap.length>0&&vt.setValue(U,"spotShadowMap",si.state.spotShadowMap,$e),si.state.pointShadowMap.length>0&&vt.setValue(U,"pointShadowMap",si.state.pointShadowMap,$e)),H.isSkinnedMesh){vt.setOptional(U,H,"bindMatrix"),vt.setOptional(U,H,"bindMatrixInverse");let Ut=H.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),vt.setValue(U,"boneTexture",Ut.boneTexture,$e))}H.isBatchedMesh&&(vt.setOptional(U,H,"batchingTexture"),vt.setValue(U,"batchingTexture",H._matricesTexture,$e),vt.setOptional(U,H,"batchingIdTexture"),vt.setValue(U,"batchingIdTexture",H._indirectTexture,$e),vt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&vt.setValue(U,"batchingColorTexture",H._colorsTexture,$e));let hs=V.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0)&&I.update(H,V,Wn),(Pr||Pe.receiveShadow!==H.receiveShadow)&&(Pe.receiveShadow=H.receiveShadow,vt.setValue(U,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(Pn.envMapIntensity.value=D.environmentIntensity),Pn.dfgLUT!==void 0&&(Pn.dfgLUT.value=pA()),Pr){if(vt.setValue(U,"toneMappingExposure",L.toneMappingExposure),Pe.needsLights&&vy(Pn,ua),de&&z.fog===!0&&ce.refreshFogUniforms(Pn,de),ce.refreshMaterialUniforms(Pn,z,_e,He,M.state.transmissionRenderTarget[A.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Ut=w,_n=0;for(let Ts of M.state.lightProbeGridArray)Ts.texture!==null&&(Ut.textures[_n]=Ts.texture,Ut.min[_n]=Ts.boundingBox.min,Ut.max[_n]=Ts.boundingBox.max,Ut.resolution[_n]=Ts.resolution,Ut.intensity[_n]=Ts.intensity,_n++);for(let Ts in Ut)Ut[Ts].length=_n;Pn.probesSH.value=Ut.textures,Pn.probesMin.value=Ut.min,Pn.probesMax.value=Ut.max,Pn.probesResolution.value=Ut.resolution,Pn.probesIntensity.value=Ut.intensity}Wo.upload(U,W0(Pe),Pn,$e)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Wo.upload(U,W0(Pe),Pn,$e),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&vt.setValue(U,"center",H.center),vt.setValue(U,"modelViewMatrix",H.modelViewMatrix),vt.setValue(U,"normalMatrix",H.normalMatrix),vt.setValue(U,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let Ut=z.uniformsGroups;for(let _n=0,Ts=Ut.length;_n<Ts;_n++){let K0=Ut[_n];ge.update(K0,Wn),ge.bind(K0,Wn)}}return Wn}function vy(A,D){A.ambientLightColor.needsUpdate=D,A.sunLights.needsUpdate=D,A.sunLightShadows.needsUpdate=D,A.directionalLights.needsUpdate=D,A.directionalLightShadows.needsUpdate=D,A.pointLights.needsUpdate=D,A.pointLightShadows.needsUpdate=D,A.spotLights.needsUpdate=D,A.spotLightShadows.needsUpdate=D,A.rectAreaLights.needsUpdate=D,A.hemisphereLights.needsUpdate=D}function _y(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(A,D,V){let z=qe.get(A);z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),qe.get(A.texture).__webglTexture=D,qe.get(A.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,D){let V=qe.get(A);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(A,D=0,V=0){ee=A,$=D,W=V;let z=null,H=!1,de=!1;if(A){let pe=qe.get(A);if(pe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(U.FRAMEBUFFER,pe.__webglFramebuffer),Se.copy(A.viewport),Ae.copy(A.scissor),ut=A.scissorTest,ue.viewport(Se),ue.scissor(Ae),ue.setScissorTest(ut),X=-1;return}else if(pe.__webglFramebuffer===void 0)$e.setupRenderTarget(A);else if(pe.__hasExternalTextures)$e.rebindTextures(A,qe.get(A.texture).__webglTexture,qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let je=A.depthTexture;if(pe.__boundDepthTexture!==je){if(je!==null&&qe.has(je)&&(A.width!==je.image.width||A.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(A)}}let Me=A.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(de=!0);let ze=qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ze[D])?z=ze[D][V]:z=ze[D],H=!0):A.samples>0&&$e.useMultisampledRTT(A)===!1?z=qe.get(A).__webglMultisampledFramebuffer:Array.isArray(ze)?z=ze[V]:z=ze,Se.copy(A.viewport),Ae.copy(A.scissor),ut=A.scissorTest}else Se.copy(We).multiplyScalar(_e).round(),Ae.copy(wt).multiplyScalar(_e).round(),ut=Bt;if(V!==0&&(z=F),ue.bindFramebuffer(U.FRAMEBUFFER,z)&&ue.drawBuffers(A,z),ue.viewport(Se),ue.scissor(Ae),ue.setScissorTest(ut),H){let pe=qe.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,pe.__webglTexture,V)}else if(de){let pe=D;for(let Me=0;Me<A.textures.length;Me++){let ze=qe.get(A.textures[Me]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Me,ze.__webglTexture,V,pe)}}else if(A!==null&&V!==0){let pe=qe.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pe.__webglTexture,V)}X=-1};function X0(A){let D=qe.get(A);return(D.__readFormat!==A.format||D.__readType!==A.type)&&(D.__readFormat=A.format,D.__readType=A.type,D.__formatReadable=Ht.textureFormatReadable(A.format),D.__typeReadable=Ht.textureTypeReadable(A.type)),D}this.readRenderTargetPixels=function(A,D,V,z,H,de,Le,pe=0){if(!(A&&A.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Me=Me[Le]),Array.isArray(Me)&&(Me=Me[0]),Me){let ze=ue.getBoundFramebuffer(U.READ_FRAMEBUFFER);ue.bindFramebuffer(U.READ_FRAMEBUFFER,Me);try{let je=A.textures[pe],dt=je.format,Ne=je.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pe);let lt=X0(je);if(lt.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=A.width-z&&V>=0&&V<=A.height-H&&U.readPixels(D,V,z,H,oe.convert(dt),oe.convert(Ne),de)}finally{ue.bindFramebuffer(U.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(A,D,V,z,H,de,Le,pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Me=Me[Le]),Array.isArray(Me)&&(Me=Me[0]),Me)if(D>=0&&D<=A.width-z&&V>=0&&V<=A.height-H){let ze=ue.getBoundFramebuffer(U.READ_FRAMEBUFFER);ue.bindFramebuffer(U.READ_FRAMEBUFFER,Me);let je=A.textures[pe],dt=je.format,Ne=je.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pe);let lt=X0(je);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,$t),U.bufferData(U.PIXEL_PACK_BUFFER,de.byteLength,U.STREAM_READ),U.readPixels(D,V,z,H,oe.convert(dt),oe.convert(Ne),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(U.READ_FRAMEBUFFER,ze);let Lt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await vx(U,Lt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,$t),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,de),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer($t),U.deleteSync(Lt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,D=null,V=0){let z=Math.pow(2,-V),H=Math.floor(A.image.width*z),de=Math.floor(A.image.height*z),Le=D!==null?D.x:0,pe=D!==null?D.y:0;$e.setTexture2D(A,0),ue.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,Le,pe,H,de),ue.unbindTexture()},this.copyTextureToTexture=function(A,D,V=null,z=null,H=0,de=0){let Le,pe,Me,ze,je,dt,Ne,lt,$t,Lt=A.isCompressedTexture?A.mipmaps[de]:A.image;if(V!==null)Le=V.max.x-V.min.x,pe=V.max.y-V.min.y,Me=V.isBox3?V.max.z-V.min.z:1,ze=V.min.x,je=V.min.y,dt=V.isBox3?V.min.z:0;else{let vt=Math.pow(2,-H);Le=Math.floor(A.width*vt),pe=Math.floor(A.height*vt),A.isDataArrayTexture?Me=Lt.depth:A.isData3DTexture?Me=Math.floor(Lt.depth*vt):Me=1,ze=0,je=0,dt=0}z!==null?(Ne=z.x,lt=z.y,$t=z.z):(Ne=0,lt=0,$t=0);let Rt=oe.convert(D.format),Vn=oe.convert(D.type),Pe;D.isData3DTexture?($e.setTexture3D(D,0),Pe=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?($e.setTexture2DArray(D,0),Pe=U.TEXTURE_2D_ARRAY):($e.setTexture2D(D,0),Pe=U.TEXTURE_2D),ue.activeTexture(U.TEXTURE0),ue.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),ue.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ue.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let si=ue.getParameter(U.UNPACK_ROW_LENGTH),yt=ue.getParameter(U.UNPACK_IMAGE_HEIGHT),ha=ue.getParameter(U.UNPACK_SKIP_PIXELS),Wn=ue.getParameter(U.UNPACK_SKIP_ROWS),Sh=ue.getParameter(U.UNPACK_SKIP_IMAGES);ue.pixelStorei(U.UNPACK_ROW_LENGTH,Lt.width),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Lt.height),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,ze),ue.pixelStorei(U.UNPACK_SKIP_ROWS,je),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,dt);let Pr=A.isDataArrayTexture||A.isData3DTexture,ua=D.isDataArrayTexture||D.isData3DTexture;if(A.isDepthTexture){let vt=qe.get(A),Pn=qe.get(D),hs=qe.get(vt.__renderTarget),Ut=qe.get(Pn.__renderTarget);ue.bindFramebuffer(U.READ_FRAMEBUFFER,hs.__webglFramebuffer),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let _n=0;_n<Me;_n++)Pr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qe.get(A).__webglTexture,H,dt+_n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qe.get(D).__webglTexture,de,$t+_n)),U.blitFramebuffer(ze,je,ze+Le,je+pe,Ne,lt,Ne+Le,lt+pe,U.DEPTH_BUFFER_BIT,U.NEAREST);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||qe.has(A)){let vt=qe.get(A),Pn=qe.get(D);ue.bindFramebuffer(U.READ_FRAMEBUFFER,G),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,q);for(let hs=0;hs<Me;hs++)Pr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,vt.__webglTexture,H,dt+hs):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vt.__webglTexture,H),ua?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pn.__webglTexture,de,$t+hs):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pn.__webglTexture,de),H!==0?U.blitFramebuffer(ze,je,ze+Le,je+pe,Ne,lt,Ne+Le,lt+pe,U.COLOR_BUFFER_BIT,U.NEAREST):ua?U.copyTexSubImage3D(Pe,de,Ne,lt,$t+hs,ze,je,Le,pe):U.copyTexSubImage2D(Pe,de,Ne,lt,ze,je,Le,pe);ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ua?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Pe,de,Ne,lt,$t,Le,pe,Me,Rt,Vn,Lt.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Pe,de,Ne,lt,$t,Lt.width,Lt.height,Me,Rt,Lt.data):U.texSubImage3D(Pe,de,Ne,lt,$t,Le,pe,Me,Rt,Vn,Lt):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,de,Ne,lt,Le,pe,Rt,Vn,Lt.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,de,Ne,lt,Lt.width,Lt.height,Rt,Lt.data):U.texSubImage2D(U.TEXTURE_2D,de,Ne,lt,Le,pe,Rt,Vn,Lt);ue.pixelStorei(U.UNPACK_ROW_LENGTH,si),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,ha),ue.pixelStorei(U.UNPACK_SKIP_ROWS,Wn),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,Sh),de===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Pe),ue.unbindTexture()},this.initRenderTarget=function(A){qe.get(A).__webglFramebuffer===void 0&&$e.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$e.setTextureCube(A,0):A.isData3DTexture?$e.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$e.setTexture2DArray(A,0):$e.setTexture2D(A,0),ue.unbindTexture()},this.resetState=function(){$=0,W=0,ee=null,ue.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var mA=new Float64Array(1),kC=new Int32Array(mA.buffer);function Mm(n,e){if(e===Kp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Vo||e===vc){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Vo)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function If(n){let e=new Map,t=new Map,i=n.clone();return sv(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function sv(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)sv(n.children[i],e.children[i],t)}var Yo=class extends Ps{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Cm(t)}),this.register(function(t){return new Lm(t)}),this.register(function(t){return new Pm(t)}),this.register(function(t){return new zm(t)}),this.register(function(t){return new Gm(t)}),this.register(function(t){return new Hm(t)}),this.register(function(t){return new Nm(t)}),this.register(function(t){return new Dm(t)}),this.register(function(t){return new Fm(t)}),this.register(function(t){return new Om(t)}),this.register(function(t){return new Rm(t)}),this.register(function(t){return new Um(t)}),this.register(function(t){return new Im(t)}),this.register(function(t){return new Bm(t)}),this.register(function(t){return new km(t)}),this.register(function(t){return new Am(t)}),this.register(function(t){return new Nf(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Nf(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vm(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=gr.extractUrlBase(e);a=gr.resolveURL(c,this.path)}else a=gr.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Uo(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===cv){try{a[at.KHR_BINARY_GLTF]=new Wm(e)}catch(f){s&&s(f);return}r=JSON.parse(a[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Zm(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case at.KHR_MATERIALS_UNLIT:a[f]=new Em;break;case at.KHR_DRACO_MESH_COMPRESSION:a[f]=new qm(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:a[f]=new Xm;break;case at.KHR_MESH_QUANTIZATION:a[f]=new Km;break;default:u.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function gA(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Yt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Am=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new we(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ai);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new qr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Wr(h),c.distance=f;break;case"spot":c=new Ra(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ks(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},Em=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return en}extendParams(e,t,i){let s=[];e.color=new we(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ai),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(s)}},Rm=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Cm=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Oe(r,r)}return Promise.all(s)}},Lm=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},Pm=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Im=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},Nm=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ai)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Pt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Dm=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Fm=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(r[0],r[1],r[2],ai),Promise.all(s)}},Om=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Um=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(r[0],r[1],r[2],ai),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Pt)),Promise.all(s)}},km=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},Bm=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){let i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},zm=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Gm=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Hm=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Nf=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}},Vm=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==ts.TRIANGLES&&c.mode!==ts.TRIANGLE_STRIP&&c.mode!==ts.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,d=[];for(let p of f){let _=new ke,b=new N,m=new it,v=new N(1,1,1),S=new Kn(p.geometry,p.material,u);for(let R=0;R<u;R++)l.TRANSLATION&&b.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,R),l.SCALE&&v.fromBufferAttribute(l.SCALE,R),S.setMatrixAt(R,_.compose(b,m,v));let w=null;for(let R in l)if(R==="_COLOR_0"){let M=l[R];S.instanceColor=new li(M.array,M.itemSize,M.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(w===null){let x=S.geometry;w=new an,w.name=x.name;for(let E in x.attributes)w.setAttribute(E,x.attributes[E]);for(let E in x.morphAttributes)w.morphAttributes[E]=x.morphAttributes[E];x.index!==null&&w.setIndex(x.index),w.morphTargetsRelative=x.morphTargetsRelative;for(let E of x.groups)w.addGroup(E.start,E.count,E.materialIndex);x.boundingBox!==null&&(w.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(w.boundingSphere=x.boundingSphere.clone()),w.drawRange.start=x.drawRange.start,w.drawRange.count=x.drawRange.count,w.userData=Object.assign({},x.userData),S.geometry=w}let M=l[R];w.setAttribute(R,new li(M.array,M.itemSize,M.normalized))}jt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},cv="glTF",wc=12,rv={JSON:1313821514,BIN:5130562},Wm=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,wc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cv)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-wc,r=new DataView(e,wc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===rv.JSON){let c=new Uint8Array(e,wc+a,o);this.content=i.decode(c)}else if(l===rv.BIN){let c=wc+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},qm=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let f=Ym[h]||h.toLowerCase();o[f]=a[h]}for(let h in e.attributes){let f=Ym[h]||h.toLowerCase();if(a[h]!==void 0){let u=i.accessors[e.attributes[h]],d=jo[u.componentType];c[f]=d.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let _=d.attributes[p],b=l[p];b!==void 0&&(_.normalized=b)}f(d)},o,c,ai,u)})})}},Xm=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Km=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},Df=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,f=(i-t)/h,u=f*f,d=u*f,p=e*c,_=p-c,b=-2*d+3*u,m=d-u,v=1-b,S=m-u+f;for(let w=0;w!==o;w++){let R=a[_+w+o],M=a[_+w+l]*h,x=a[p+w+o],E=a[p+w]*h;r[w]=v*R+S*M+b*x+m*E}return r}},bA=new it,jm=class extends Df{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return bA.fromArray(r).normalize().toArray(r),r}},ts={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},jo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},av={9728:It,9729:Qt,9984:Go,9985:Nu,9986:fc,9987:Ns},ov={33071:Yi,33648:yo,10497:Ur},Sm={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ym={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},xA={CUBICSPLINE:void 0,LINEAR:_a,STEP:va},wm={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function vA(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Nn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$i})),n.DefaultMaterial}function Da(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ks(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _A(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(i=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(i){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):n.attributes.position;a.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):n.attributes.normal;o.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):n.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],u=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=f),r&&(n.morphAttributes.color=u),n.morphTargetsRelative=!0,n})}function yA(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function MA(n){let e,t=n.extensions&&n.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tm(t.attributes):e=n.indices+":"+Tm(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Tm(n.targets[i]);return e}function Tm(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Jm(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function SA(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var wA=new ke,Zm=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new gA,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new Vr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ac(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Uo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Da(r,o,s),ks(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(gr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Sm[s.type],o=jo[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new fn(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Sm[s.type],c=jo[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,b;if(d&&d!==f){let m=Math.floor(u/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,S=t.cache.get(v);S||(_=new c(o,m*d,s.count*d/h),S=new Ma(_,d/h),t.cache.add(v,S)),b=new Br(S,l,u%d/h,p)}else o===null?_=new c(s.count*l):_=new c(o,u,s.count*l),b=new fn(_,l,p);if(s.sparse!==void 0){let m=Sm.SCALAR,v=jo[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,R=new v(a[1],S,s.sparse.count*m),M=new c(a[2],w,s.sparse.count*l);o!==null&&(b=new fn(b.array.slice(),b.itemSize,b.normalized)),b.normalized=!1;for(let x=0,E=R.length;x<E;x++){let P=R[x];if(b.setX(P,M[x*l]),l>=2&&b.setY(P,M[x*l+1]),l>=3&&b.setZ(P,M[x*l+2]),l>=4&&b.setW(P,M[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}b.normalized=p}return b})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=av[u.magFilter]||Qt,h.minFilter=av[u.minFilter]||Ns,h.wrapS=ov[u.wrapS]||Ur,h.wrapT=ov[u.wrapT]||Ur,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==It&&h.minFilter!==Qt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(d,p){t.parse(u,d,p)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(b){let m=new Mn(b);m.needsUpdate=!0,d(m)}),t.load(gr.resolveURL(u,r.path),_,void 0,p)})})}let f=h.then(function(u){return c===!0&&o.revokeObjectURL(l),ks(u,a),u.userData.mimeType=a.mimeType||SA(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=f,f}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new No,oi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Io,oi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Nn}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},l=r.extensions||{},c=[];if(l[at.KHR_MATERIALS_UNLIT]){let f=s[at.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new we(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],ai),o.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,Pt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=At);let h=r.alphaMode||wm.OPAQUE;if(h===wm.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===wm.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==en&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Oe(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==en&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==en){let f=r.emissiveFactor;o.emissive=new we().setRGB(f[0],f[1],f[2],ai)}return r.emissiveTexture!==void 0&&a!==en&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(c).then(function(){let f=new a(o);return r.name&&(f.name=r.name),ks(f,r),t.associations.set(f,{materials:e}),r.extensions&&Da(s,f,r),f})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return lv(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=MA(c),f=s[h];if(f)a.push(f.promise);else{let u;c.extensions&&c.extensions[at.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=lv(new an,c,t),c.mode===ts.TRIANGLE_STRIP?u=u.then(d=>Mm(d,vc)):c.mode===ts.TRIANGLE_FAN&&(u=u.then(d=>Mm(d,Vo))),s[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?vA(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let d=0,p=h.length;d<p;d++){let _=h[d],b=a[d],m,v=c[d];if(b.mode===ts.TRIANGLES||b.mode===ts.TRIANGLE_STRIP||b.mode===ts.TRIANGLE_FAN||b.mode===void 0){let S=r.isSkinnedMesh===!0,w=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");S&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&w?new Wl(_,v):new ht(_,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(b.mode===ts.LINES)m=new Xl(_,v);else if(b.mode===ts.LINE_STRIP)m=new wa(_,v);else if(b.mode===ts.LINE_LOOP)m=new Kl(_,v);else if(b.mode===ts.POINTS)m=new jl(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+b.mode);Object.keys(m.geometry.morphAttributes).length>0&&yA(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ks(m,r),b.extensions&&Da(s,m,b),t.assignFinalMaterial(m),f.push(m)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Da(s,f[0],r),f[0];let u=new Vt;r.extensions&&Da(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);return u})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new yn(Sf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new mr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ks(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let f=a[c];if(f){o.push(f);let u=new ke;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ql(o,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let d=s.channels[f],p=s.samplers[d.sampler],_=d.target,b=_.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(a.push(this.getDependency("node",b)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],p=f[2],_=f[3],b=f[4],m=[];for(let S=0,w=u.length;S<w;S++){let R=u[S],M=d[S],x=p[S],E=_[S],P=b[S];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let L=i._createAnimationTracks(R,M,x,E,P);if(L)for(let O=0;O<L.length;O++)m.push(L[O])}let v=new Aa(r,void 0,m);return ks(v,s),v})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,wA)});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,p=f[0];h.pivot=new N().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Lo:c.length>1?h=new Vt:c.length===1?h=c[0]:h=new jt,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=a),ks(h,r),r.extensions&&Da(i,h,r),r.matrix!==void 0){let f=new ke;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Vt;i.name&&(r.name=s.createUniqueName(i.name)),ks(r,i),i.extensions&&Da(t,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,f=l.length;h<f;h++){let u=l[h];u.parent!==null?r.add(If(u)):r.add(u)}let c=h=>{let f=new Map;for(let[u,d]of s.associations)(u instanceof oi||u instanceof Mn)&&f.set(u,d);return h.traverse(u=>{let d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Yr[r.path]===Yr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Yr[r.path]){case Yr.weights:h=fr;break;case Yr.rotation:h=dr;break;case Yr.translation:case Yr.scale:h=Hr;break;default:i.itemSize===1?h=fr:h=Hr;break}let f=s.interpolation!==void 0?xA[s.interpolation]:_a,u=this._getArrayFromAccessor(i);for(let d=0,p=l.length;d<p;d++){let _=new h(l[d]+"."+Yr[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Jm(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof dr?jm:Df;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function TA(n,e,t){let i=e.attributes,s=new zn;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),o.normalized){let h=Jm(jo[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,p=u.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),u.normalized){let _=Jm(jo[u.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new vi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function lv(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(let a in i){let o=Ym[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return rt.workingColorSpace!==ai&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),ks(n,e),TA(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?_A(n,e.targets,t):n})}var xg={};Xd(xg,{ALL:()=>Mr,BUS_IN:()=>ns,BUS_RUN:()=>dg,DIFF:()=>Ec,FETCH:()=>Pv,FOLK:()=>ot,FULL:()=>Qo,HOME:()=>Rv,INTRO:()=>CA,KOL:()=>AA,LOOT:()=>gv,MINI:()=>Fa,MOL:()=>_r,NIGHT:()=>bv,ODDS:()=>Ff,RANK:()=>Ui,S:()=>g,SAVED:()=>Ev,SCALE:()=>EA,SNAP:()=>Of,STOPS:()=>Zr,STREET:()=>RA,ammo:()=>Si,busZ:()=>Gf,crew3:()=>rg,depthZ:()=>Gn,draw:()=>Uf,flytt:()=>el,gun:()=>Lc,guns:()=>Cc,liv:()=>Rc,mPerTick:()=>ig,onEvent:()=>lg,refill:()=>Bf,reset:()=>Oa,restore:()=>og,seed:()=>hg,setCrew:()=>kf,setSolid:()=>cg,setSpare:()=>ag,setWish:()=>fg,special:()=>zf,tick:()=>bg,zDepth:()=>sg});var AA=5,EA=20,RA=.35,Qo=18,CA=2100;var zs=.8181818181818181,ng=Math.log(1+.034*.55*.35),ig=20*ng,Gn=n=>20*Math.log(Math.max(.06,n+zs)/(1+zs)),sg=n=>(1+zs)*Math.exp(n/20)-zs,LA=(n,e,t)=>(n+zs)*Math.pow(1+.034*(t||1)*.55,e)-zs,Ac=.86,Jr=1.1,PA=.4,hv=650,$o=1.16,IA=.2,NA=.93,pv=1.04,mv={walker:[.58,.32,1,2],runner:[1.12,.38,1,3],brute:[.46,.18,2,5],crawler:[.4,.12,1,2],inspector:[.66,.2,1,4],guard:[.55,.14,1,5],bride:[.62,.06,1,3],groom:[.62,.06,1,3],courier:[1.75,.3,1,5],gasser:[.54,.18,1,4],tyre:[1.55,.15,1,1]},Zr=[{name:"CENTRUM",theme:"city",song:"s1",len:58,lanes:[0,1,2,3,4],iv:[168,138],next:[18,26],mix:{runner:.1,crawler:.1,brute:.05,inspector:.06}},{name:"TUNNEL",theme:"tunnel",song:"s2",len:68,lanes:[0,1,2,3,4],iv:[148,116],next:[14,20],mix:{runner:.12,crawler:.18,brute:.07,inspector:.08,gasser:.12}},{name:"THE BRIDGE",theme:"bridge",song:"s3",len:78,lanes:[0,1,2,3,4],side:.24,iv:[156,126],next:[20,28],mix:{runner:.14,brute:.08,inspector:.1,guard:.14,courier:.1}},{name:"SUBURBIA",theme:"suburb",song:"s4",len:76,lanes:[0,1,2,3,4],iv:[142,112],next:[15,21],side:.42,mix:{runner:.14,crawler:.08,brute:.08,couple:.16,gasser:.08,courier:.08}},{name:"THE DEPOT",theme:"depot",song:"s5",len:46,lanes:[0,1,2,3,4],iv:[146,122],next:[16,22],boss:!0,mix:{runner:.16,brute:.1,inspector:.08,guard:.12,gasser:.1,courier:.07}}],gv={CENTRUM:{hagle:35,flare:15,rifle:10,kaffe:20,spray:10,kniv:10},TUNNEL:{hagle:23,flare:17,rifle:15,kaffe:18,spray:15,kniv:10,mini:2},"THE BRIDGE":{hagle:22,flare:20,rifle:12,kaffe:8,spray:20,kniv:15,mini:3},SUBURBIA:{hagle:22,flare:18,rifle:12,kaffe:15,spray:12,kniv:10,stopp:8,mini:3},"THE DEPOT":{hagle:21,flare:25,rifle:10,spray:15,kniv:15,stopp:10,mini:4},"NIGHT BUS":{hagle:25,flare:18,rifle:10,kaffe:14,spray:14,kniv:10,stopp:6,mini:3}},bv={name:"NIGHT BUS",night:!0,song:"s6",len:56,lanes:[0,1,2,3,4],iv:[150,52],next:[15,20],side:0,mix:{runner:.15,crawler:.09,brute:.09,inspector:.08,guard:.08,couple:.08,courier:.08,gasser:.09}},xv=["city","tunnel","bridge","suburb","depot"],Mr=["oldman","raincoat","nurse","butcher","bouncer","cop","punk","hunter","ronin","prepper","collector","tourist"],ot=["oldman","raincoat","nurse"],Ui={oldman:"COMMON",raincoat:"COMMON",nurse:"COMMON",collector:"COMMON",tourist:"COMMON",butcher:"RARE",bouncer:"RARE",cop:"RARE",punk:"RARE",hunter:"RARE",ronin:"LEGENDARY",prepper:"LEGENDARY"},Ff={COMMON:55,RARE:37,LEGENDARY:8};function Uf(n,e=[]){let t=n.filter(o=>!e.includes(o)&&!(Ui[o]==="LEGENDARY"&&e.some(l=>Ui[l]==="LEGENDARY"))),i=Object.keys(Ff).filter(o=>t.some(l=>Ui[l]===o)),s=Math.random()*i.reduce((o,l)=>o+Ff[l],0),r=i[0];for(let o of i)if(r=o,(s-=Ff[o])<0)break;let a=t.filter(o=>Ui[o]===r);return a[Math.random()*a.length|0]||null}var rg=n=>{let e=[];for(let t=0;t<3;t++){let i=Uf(n,e);i&&e.push(i)}return e.sort(()=>Math.random()-.5)},kf=n=>ot.splice(0,3,...n),vv=()=>null,ag=n=>{vv=n},Gs=n=>g.folk[n]==="ok";function Bf(n){let e=ot.findIndex(i=>n[i]==="lost");if(e<0)return null;let t=vv()||ot[e];return delete n[ot[e]],ot[e]=t,n[t]="ok",t}var Ec=[{name:"EASY",sp:1.2,gap:.95},{name:"NORMAL",sp:1.5,gap:.87},{name:"HARD",sp:1.9,gap:.78}],g=null,og=n=>{g=n},ye=()=>{},_v=0,lg=n=>{ye=n},yv=()=>!1,cg=n=>{yv=n},Bs=(n,e,t)=>{for(let i=e;;i+=.2){if(yv(n,Math.min(i,t)))return!0;if(i>=t)return!1}},Jo=(n,e,t,i)=>g.lanes.filter(s=>s!==n&&!Bs(s,e,t)&&!(i&&i(s))).sort((s,r)=>Math.abs(s-n)-Math.abs(r-n)||Math.abs(s-2)-Math.abs(r-2))[0];function DA(){if(!(g.over||g.done)){if(Bs(g.kol,-1.1,.55)){let n=Jo(g.kol,-1.1,.55);n!==void 0&&(g.kol=n,ye("bump"),mg())}for(let n of g.z){let e=Gn(n.d);if(n.d\u00F8d||e>1.2||!Bs(n.kol,e-.3,e+3.2))continue;let t=Jo(n.kol,e-.3,e+3.2,i=>g.z.some(s=>s!==n&&!s.d\u00F8d&&s.kol===i&&Math.abs(s.d-n.d)<.1))??Jo(n.kol,e-.3,e+3.2)??Jo(n.kol,e-.3,e+2.2);t!==void 0&&Math.abs(t-n.kol)<=2&&(n.home??=n.kol,n.kol=t,n.moved=g.elapsed)}for(let n of g.z){if(n.d\u00F8d||n.home===void 0)continue;if(n.home===n.kol){n.home=void 0;continue}let e=Gn(n.d),t=n.kol+Math.sign(n.home-n.kol);e>-5||g.elapsed-n.moved<1300||!g.lanes.includes(t)||Bs(t,e-1.6,e+6.5)||g.z.some(i=>i!==n&&!i.d\u00F8d&&i.kol===t&&Math.abs(i.d-n.d)<.1)||(n.kol=t,n.moved=g.elapsed)}for(let n of g.z)if(n.type==="bride"&&!n.d\u00F8d){let e=g.z.find(t=>t.id===n.mate&&!t.d\u00F8d);e&&e.kol===n.kol&&Math.abs(e.d-n.d)<.13&&(n.d=Math.max(-.2,e.d-.13))}for(let n of g.drop){let e=Gn(n.d);if(e<-4&&Bs(n.kol,e-.7,e+.7)){let t=Jo(n.kol,e-.7,e+.7);t!==void 0&&(n.kol=t)}}}}var nn=Math.random,yr=n=>n[Math.floor(nn()*n.length)];function Oa(n,e,t=0,i=0){let s=Ec[i],r=n==="night"?bv:Zr[n],a={...r,len:r.len*s.sp**.8,iv:r.iv.map(o=>o/s.sp)};return g={lv:n,L:a,diff:i,sp:s.sp,gap:s.gap,perfRow:0,quick:[],theme:a.theme||xv[0],leg:0,kol:2,paused:!1,z:[],drop:[],elapsed:0,combo:0,bestCombo:0,kills:0,perfects:0,movedAt:-9999,moveSerial:0,usedMove:-1,hitStop:0,killTimes:[],goreUntil:0,score:0,total:t,tick:0,meter:0,nesteZ:4,nesteDrop:44,hugg:0,rifleAmmo:0,rifleCd:0,shells:0,shotCd:0,flares:0,flareCd:0,shot:null,guns:[],berserk:0,intro:4,pressure:0,interval:a.iv[0],over:!1,done:!1,acc:0,road:0,walk:1,phase:"walk",holdT:0,folk:e||Object.fromEntries(ot.map(o=>[o,"ok"])),copT:7e3,copShot:null,molT:5e3,mol:null,fire:null,fetch:null,flashT:9e3,flash:null,mini:0,miniCd:0,miniZ:null,held:null,charge:0,bus:null,slow:0,pass:!1,tossT:24e3,boss:null,nextLightning:2e4+nn()*2e4},g.lanes=a.lanes,Gs("butcher")&&(g.pass=!0),g}var Rc=()=>ot.filter(n=>g.folk[n]!=="lost").length,Mv=(n,e,t)=>{let i={id:++_v,type:n,kol:t,d:(1+zs)*Math.exp(-e*ng)-zs};g.drop.push(i),ye("drop",i)};function uv(){let n=g.L.mix,e=Math.min(1,g.elapsed/6e4)*.25,t=nn();for(let i in n){let s=n[i]*(1+e);if(t<s)return i;t-=s}return"walker"}function Zo(n,e,t,i){let s=Gn(t);home=e,n!=="tyre"&&Bs(e,s-.5,s+2.6)&&(e=Jo(e,s-.5,s+2.6)??e);let[r,a,o]=mv[n],l={id:++_v,type:n,kol:e,d:t,hp:o,maks:o,fart:(r+nn()*a)*(g.L.night?1+Math.min(.7,g.leg*.06):1),sl\u00E5tt:0,d\u00F8d:!1,home:home===e?void 0:home,...i};return n==="guard"&&(l.shield=!0),n==="inspector"&&(l.swap=.4+nn()*.18),g.z.push(l),ye("spawn",l),l}function hg(n){let e=n.map(([t,i,s])=>Zo(t,i,sg(s)));return g.nesteZ=46,e}function FA(){let n=new Set(g.z.filter(c=>c.d<.4).map(c=>c.kol)),e=g.lanes.filter(c=>!n.has(c));if(e.length<2)return;let t=yr(e);nn()<.38+g.pressure*.25&&e.includes(g.kol)&&(t=g.kol);let i=e.filter(c=>c!==t),s=i.filter(c=>Math.abs(c-t)>1),r=i.filter(c=>Math.abs(c-t)===1),a=uv();if(a==="couple"){let c=-.08-nn()*.06,h=Gn(c),f=p=>e.includes(p)&&!Bs(p,h-.5,h+2.6),u=[0,1,2,3].filter(p=>f(p)&&f(p+1)),d=u.includes(t)?t:u.includes(t-1)?t-1:yr(u);if(u.length){let p=nn()<.5?1:0,_=Zo("groom",d+p,c),b=Zo("bride",d+1-p,c);b.fart=_.fart,_.mate=b.id,b.mate=_.id;return}a="walker"}s.length&&nn()<.65&&(i=s);let o=uv();(o==="couple"||o===a&&a!=="walker")&&(o="walker");let l=(c,h,f)=>{let u=g.L.side||{suburb:.42,bridge:.24}[g.theme]||0;nn()<u&&c!=="courier"?Zo(c,h,.1+nn()*.16,{side:h<2?-1:h>2?1:nn()<.5?-1:1,d0:0}):Zo(c,h,f)};l(a,t,-.04-nn()*.06),g.phase!=="boss"&&l(o,yr(i),-.15-nn()*.1)}function ug(n){let e=g.charge;Gs("punk")&&(n*=1.5),g.charge=Math.min(18,g.charge+n),e<18&&g.charge>=18&&ye("charged")}function wi(n,e){if(n.d\u00F8d)return;n.d\u00F8d=!0,g.killTimes=g.killTimes.filter(s=>g.elapsed-s<=5e3);let t=g.boss&&g.boss.hp<=0;t||g.killTimes.push(g.elapsed);let i=!t&&g.killTimes.length>=4;if(i&&(g.goreUntil<=g.elapsed&&ye("gorefeast"),g.goreUntil=g.elapsed+3e3),g.score+=e==="shotgun"?5:e==="rifle"||e==="mini"?3:mv[n.type][3],e!=="bus"&&e!=="mini"&&n.type!=="tyre"&&ug(e==="perfect"?2:1),n.type==="tyre"&&g.boss&&(e==="bat"||e==="perfect")&&(g.back={t:420,n:e==="perfect"?3:2}),ye("kill",n,e,i),n.type!=="tyre"){if(g.kills++,g.combo++,g.bestCombo=Math.max(g.bestCombo,g.combo),g.combo>=100&&g.combo%50===0){g.berserk=g.combo===100?8e3:1e4;for(let s of g.z)!s.d\u00F8d&&s!==n&&s.type!=="tyre"&&vr(s,.34,11)}([5,10,20,30,50,75].includes(g.combo)||g.combo>=100&&g.combo%50===0)&&ye("combo",g.combo),g.quick=g.quick.filter(s=>g.elapsed-s<420),g.quick.push(g.elapsed),e!=="bus"&&g.quick.length===4&&ye("multi",4),e!=="bus"&&g.quick.length===5&&ye("multi",5),e==="bus"&&g.bus&&++g.bus.n===6&&ye("multi",6),e==="perfect"?(g.perfRow++,[3,5,8,12].includes(g.perfRow)&&ye("perfects",g.perfRow)):e==="bat"&&(g.perfRow=0)}if(n.mate){let s=g.z.find(r=>r.id===n.mate&&!r.d\u00F8d);s&&!s.mad&&(s.mad=!0,s.fart=1.45,ye("mad",s))}if(n.type==="gasser"&&e!=="knife"&&e!=="bus"){ye("boom",n);for(let s of g.z)!s.d\u00F8d&&Math.abs(s.kol-n.kol)<=1&&Math.abs(s.d-n.d)<.3&&wi(s,"blast");g.boss&&Math.abs(g.boss.kol-n.kol)<=1&&Math.abs(g.boss.d-n.d)<.3&&xs(4,"blast")}}var vr=(n,e=IA,t=7)=>{n.d=Math.max(-.06,n.d-e),n.sl\u00E5tt=t,ye("push",n)},fv=n=>ot.indexOf(n)+1,Sv=n=>ot.filter(e=>g.folk[e]==="ok").sort((e,t)=>Math.abs(fv(e)-n.kol)-Math.abs(fv(t)-n.kol))[0],OA=2600,wv=n=>g.knifeT>0&&Sv(n)===g.knifeF;function Tv(n){if(g.over||g.done)return;let e=Sv(n);if(e&&wv(n))return ye("slip",n);let t=nn()<(e==="bouncer"?.2:e==="ronin"?.6:0);if((g.pass||t)&&e){t||(g.pass=!1),g.knifeT=OA,g.knifeF=e,g.hitStop=110,ye("stab",n,e,t),n.type==="boss"?xs(4,"knife"):wi(n,"knife");return}if(g.combo=0,g.killTimes=[],g.goreUntil=0,!e)return ye("slip",n);g.folk[e]="lost",g.hitStop=90,Rc()||(g.over=!0),ye("lost",n,e)}var Si=()=>Gs("hunter")?{rifle:20,hagle:3,flare:3,max:6}:{rifle:14,hagle:2,flare:2,max:4},UA=[104,128,146];function kA(){if(eg&&!g.wished)return g.wished=!0,eg;let n=Object.entries(gv[g.L.name]).filter(([i])=>i!==g.lastLoot&&!(i==="rifle"&&g.rifled===g.leg+1)&&!(i==="kniv"&&g.pass)&&!(i==="stopp"&&g.charge>=18)),e=nn()*n.reduce((i,[,s])=>i+s,0),t=n[0][0];for(let[i,s]of n)if(t=i,(e-=s)<0)break;return g.lastLoot=t,t==="rifle"&&(g.rifled=g.leg+1),t}var BA=n=>n==="mini"?g.mini:n==="rifle"?g.rifleAmmo:n==="shotgun"?g.shells:g.flares,Cc=()=>g.guns.filter(n=>BA(n)>0),Lc=()=>Cc()[0]||null,$m={rifle:"rifle",hagle:"shotgun",flare:"flare",mini:"mini"},Fa={rounds:180,gap:50,per:7,spin:420},eg=null,fg=n=>{eg=n};function Av(n){let e=n.type;if($m[e]&&(g.guns=Cc(),g.guns.includes($m[e])||g.guns.push($m[e])),e==="rifle")g.rifleAmmo=Math.min(2*Si().rifle,g.rifleAmmo+Si().rifle),g.rifleCd=0;else if(e==="mini")g.mini=Math.min(2*Fa.rounds,g.mini+Fa.rounds);else if(e==="hagle")g.shells=Math.min(Si().max,g.shells+Si().hagle);else if(e==="flare")g.flares=Math.min(2*Si().flare,g.flares+Si().flare);else if(e==="liv"){let t=ot.find(i=>g.folk[i]==="lost");t&&(g.folk[t]="ok",ye("back",t))}else if(e==="kaffe")g.slow=6500;else if(e==="spray"){for(let t of g.z)t.type==="tyre"?wi(t,"spray"):vr(t,.34,11);g.boss&&g.boss.state==="charge"&&pg(),XA()}else e==="kniv"?g.pass=!0:e==="stopp"&&ug(18);g.score+=2,ye("pickup",n)}function zf(){return!g||g.charge<18||g.over||g.paused||g.done?!1:g.bus||g.intro>0?(g.want=!0,!0):(g.want=!1,g.charge=0,g.bus={t:0,boss:!1,n:0},ye("bus"),!0)}var ns=480,dg=950,Gf=n=>1.5-34*Math.min(1,Math.max(0,(n-ns)/dg));function zA(n){let e=g.bus;if(e){if(e.t+=n,e.t>ns){let t=sg(Gf(e.t));for(let i of g.z)!i.d\u00F8d&&i.d>=t&&i.d<$o&&wi(i,"bus");g.boss&&!e.boss&&g.boss.d>=t&&(e.boss=!0,xs(9,"bus"))}e.t>ns+dg+250&&(g.bus=null)}}function pg(){g.boss.state="stun",g.boss.t=0}function xs(n,e){let t=g.boss;if(!(!t||t.hp<=0)&&(t.hp-=n,ug(1),ye("bosshit",t,e),(e==="bat"||e==="perfect"||e==="bus"||e==="blast")&&pg(),t.hp<=0)){t.hp=0;for(let i of g.z)wi(i,"bus");g.boss=null,g.score+=100,g.phase="dawn",g.holdT=0,g.lanes=g.lanes.filter(i=>i>1),g.kol<2&&(g.kol=2),ye("bossdead",t)}}function GA(n){let e=g.boss;if(!e)return;e.t+=n;let t=e.hp<e.max/2,i=(r,a)=>{e.d+=(r-e.d)*(1-Math.exp(-n/a))},s=r=>{e.state=r,e.t=0,ye("boss",e,r)};if(e.state==="enter")i(.34,900),e.t>2600&&s("roar");else if(e.state==="roar")e.t>1700&&s("aim");else if(e.state==="aim")i(.32,500),e.pick||(e.pick=!0,e.kol=nn()<.5?g.kol:yr(g.lanes),ye("aim",e.kol)),e.t>(t?480:720)&&(e.pick=!1,e.thrown=!1,s("throw"));else if(e.state==="throw")!e.thrown&&e.t>560&&(e.thrown=!0,Zo("tyre",e.kol,e.d+.05)),e.t>(t?780:1e3)&&(e.n++,e.n>=(t?4:3)?(e.n=0,e.kol=nn()<.35?g.kol:yr(g.lanes),ye("aim",e.kol,!0),s("windup")):s("aim"));else if(e.state==="windup")e.t>(t?750:1e3)&&s("charge");else if(e.state==="charge")if(e.d+=n*(t?8e-4:66e-5),e.d>=Ac&&e.d<=Jr&&e.kol===g.kol&&g.hugg<=0){let r=g.elapsed-g.movedAt<=380&&g.usedMove!==g.moveSerial;r&&(g.usedMove=g.moveSerial,g.perfects++),g.hugg=7,g.hitStop=r?120:80,ye("swing",e,r),xs(r?6:4,r?"perfect":"bat")}else e.d>=$o&&(Tv({id:-1,type:"boss",kol:e.kol,d:e.d}),g.boss&&s("retreat"));else e.state==="stun"?(i(.36,380),e.t>1500&&s("aim")):e.state==="retreat"&&(i(.32,420),e.t>1500&&s("aim"))}function HA(){if(g.tick++,g.meter++,g.pressure=g.elapsed/(g.elapsed+(g.L.night?15e4:6e4)),g.interval=g.L.iv[0]-(g.L.iv[0]-g.L.iv[1])*g.pressure*(g.L.night?1:1.4),g.meter%6===0&&g.phase!=="dawn"&&g.score++,!(g.intro>0||g.phase==="dawn")){if(g.tick>=g.nesteDrop&&g.phase==="walk"&&g.L.len-g.road>16){let n=Rc()<3&&g.folk.nurse==="ok"&&!g.healed&&nn()<.5?(g.healed=g.lv!=="night","liv"):kA(),e=new Set([...g.z.filter(i=>i.d<.1),...g.drop.filter(i=>i.d<.15)].map(i=>i.kol)),t=g.lanes.filter(i=>!e.has(i));t.length&&Mv(n,123,yr(t)),g.nesteDrop=g.tick+UA[g.diff]+Math.floor(nn()*48)}if(g.tick>=g.nesteZ){FA();let[n,e]=g.L.next,t=Math.floor(g.pressure*(g.L.night?7:5)),i=g.phase==="boss"?2.1:g.phase==="hold"?.82:1;g.nesteZ=g.tick+Math.max(9,Math.round((n-t+Math.floor(nn()*(e-n)))*i*g.gap))}}}function VA(n){if(g.phase!=="walk")return g.walk=0,0;let e=g.L.len-g.road;g.walk=g.L.night?1:Math.min(1,.12+e/2.2);let t=ig*n*g.walk;if(g.road+=t,e<=.02||g.road>=g.L.len)if(g.L.night){g.road=0,g.leg++,g.theme=xv[g.leg%5];let i=Bf(g.folk);Gs("butcher")&&(g.pass=!0),g.score+=25,g.z=[],g.drop=[],g.nesteZ=g.tick+8,ye("leg",g.theme,i)}else g.L.boss?(g.phase="boss",g.boss={hp:32,max:32,kol:2,d:-.1,state:"enter",t:0,n:0},ye("boss",g.boss,"enter")):(g.phase="hold",g.holdT=0,ye("hold"));return t}var Ev=25,Rv=100;function WA(n){if(g.phase!=="hold"&&g.phase!=="dawn")return;g.holdT+=n;let[e,t]=g.phase==="dawn"?[4500,1100]:[3800,3800],i=ot.filter(Gs),s=ot.filter(r=>g.folk[r]==="aboard").length;if(i.length&&g.holdT>=e+t*s){let r=i.shift();g.folk[r]="aboard";let a=g.L.boss?Rv:Ev;g.score+=a,g.saved=(g.saved||0)+a,ye("board",r,a)}i.length!==g.waiting&&(g.waiting=i.length,g.lastT=g.holdT),!i.length&&g.holdT>=g.lastT+1500&&(g.done=!0,g.score+=20,ye("cleared"))}function mg(){g.drop=g.drop.filter(n=>n.d>=NA&&n.d<=pv&&n.kol===g.kol?(Av(n),!1):g.fetch&&g.fetch.d===n||n.d<$o&&!(n.life<=0)?!0:(ye("dropgone",n),!1))}var Tc=(n,e)=>g.z.filter(t=>!t.d\u00F8d&&t.type!=="tyre"&&t.kol===g.kol&&t.d>=n&&t.d<=e).sort((t,i)=>i.d-t.d)[0],Qm=n=>g.boss&&g.boss.kol===g.kol&&g.boss.d>=n&&g.boss.d<=Jr&&!["enter","roar","retreat"].includes(g.boss.state)?g.boss:null,Cv=.36,qA=240,Lv=.115,tg=[420,560];function XA(){let n=t=>g.z.filter(i=>!i.d\u00F8d&&Math.abs(i.kol-t.kol)<=1&&Math.abs(i.d-t.d)<Lv).length,e=g.z.filter(t=>!t.d\u00F8d&&t.type!=="tyre").sort((t,i)=>n(i)-n(t)||i.d-t.d)[0];g.can={can:!0,t:0,z:e||null,kol:g.kol,d:.3},ye("can",g.can,tg)}function dv(n){let e=n.z?n.z.kol:n.kol,t=n.z?n.z.d:g.boss?g.boss.d:n.d;g.hitStop=n.can?45:70,ye(n.can?"canboom":"flareboom",{kol:e,d:t});let i=n.can?Lv:Cv;for(let s of[...g.z])!s.d\u00F8d&&Math.abs(s.kol-e)<=1&&Math.abs(s.d-t)<i&&wi(s,"blast");g.boss&&Math.abs(g.boss.kol-e)<=1&&Math.abs(g.boss.d-t)<i&&xs(n.can?2:5,"blast"),g.z=g.z.filter(s=>!s.d\u00F8d)}function gg(){if(g.paused||g.over||g.intro>0||g.hitStop>0||g.done)return;let n=Lc();if(n!==g.held&&(g.held=n,n==="mini"&&(g.miniCd=Fa.spin,g.miniZ=null,ye("spinup"))),n==="mini"){if(g.miniCd>0)return;(o=>o&&!o.d\u00F8d&&g.z.includes(o)&&o.d<$o)(g.miniZ)||(g.miniZ=g.z.filter(o=>!o.d\u00F8d&&o.d>.24).sort((o,l)=>l.d-o.d)[0]||null);let s=g.miniZ,r=!s&&g.boss&&!["enter","roar","retreat"].includes(g.boss.state)&&g.boss.hp>0?g.boss:null;if(!s&&!r)return;g.mini--,g.miniCd+=Fa.gap;let a=s||r;a.lead=(a.lead||0)+1,ye("mini",a,g.mini),r?a.lead%9===0&&xs(1,"rifle"):a.lead>=Fa.per&&(a.lead=0,s.shield?(s.shield=!1,ye("unshield",s)):--s.hp<=0?wi(s,"mini"):ye("hurt",s),g.z=g.z.filter(o=>!o.d\u00F8d)),g.mini<=0&&ye("spindown");return}if(n==="flare"&&!g.shot&&g.flareCd<=0){let i=Tc(.3,Jr),s=i?g.z.filter(a=>!a.d\u00F8d&&Math.abs(a.kol-i.kol)<=1&&Math.abs(a.d-i.d)<Cv).length:0,r=Qm(.3);if(i&&(s>=2||i.d>.8||i.hp>1)||r){let a=i||r;g.flares--,g.flareCd=900,g.shot={ms:qA,z:i||null,kol:a.kol,d:a.d},ye("flare",a);return}}if(n==="rifle"){if(g.rifleCd===0){let i=Tc(0,Jr),s=!i&&Qm(0);if(i||s){g.rifleAmmo--,g.rifleCd=160,ye("rifle",i||s),s?xs(1,"rifle"):i.shield&&i.d>=.72?(i.shield=!1,ye("unshield",i),vr(i)):i.shield?ye("clang",i):--i.hp<=0?wi(i,"rifle"):(i.sl\u00E5tt=1,ye("hurt",i)),g.z=g.z.filter(r=>!r.d\u00F8d);return}}if(Tc(Ac,Jr))return}else if(n==="shotgun"){let i=Tc(Ac,Jr);if(g.shotCd>(i?hv-220:0)){if(i)return}else{let s=Tc(PA,Jr),r=!s&&Qm(.3);if(s||r){g.shells--,g.shotCd=hv,g.hitStop=45,ye("shotgun",s||r),r?xs(3,"shotgun"):(s.shield&&(s.shield=!1,ye("unshield",s)),--s.hp<=0?wi(s,"shotgun"):vr(s)),g.z=g.z.filter(a=>!a.d\u00F8d);return}}}if(g.hugg>0)return;let e=g.z.filter(i=>!i.d\u00F8d&&i.sl\u00E5tt<=0&&i.kol===g.kol&&i.d>=Ac&&i.d<=Jr).sort((i,s)=>s.d-i.d)[0];if(!e)return;let t=g.elapsed-g.movedAt<=320&&g.usedMove!==g.moveSerial&&e.d<=.99;if(t&&(g.usedMove=g.moveSerial,g.perfects++,g.score+=2),g.hugg=7,g.hitStop=t?60:32,ye("swing",e,t),e.shield&&!t?(e.shield=!1,ye("unshield",e),vr(e)):(e.shield&&(e.shield=!1,ye("unshield",e)),e.hp-=t?2:1,e.hp<=0?wi(e,t?"perfect":"bat"):vr(e)),g.berserk>0){g.hugg=4;for(let i of[...g.z])!i.d\u00F8d&&i.type!=="tyre"&&Math.abs(i.kol-g.kol)===1&&i.d>=Ac-.16&&i.d<=$o&&(i.shield=!1,i.hp-=2,i.hp<=0?wi(i,"bat"):vr(i))}g.z=g.z.filter(i=>!i.d\u00F8d)}function KA(n,e){if(g.hitStop>0)return;let t=Math.min(n,250);for(;t>0&&!g.over&&g.hitStop===0;){let i=Math.min(t,8.333333333333334),s=i/g.interval,r=s*(g.slow>0?.48:1);t-=i,e(VA(s));for(let a of g.drop)a.d=(a.d+zs)*Math.exp(ng*s*g.walk)-zs,a.life!==void 0&&(a.life-=i);mg();for(let a of g.z){if(a.daze>0){a.daze-=i;continue}if(a.sl\u00E5tt>0){a.sl\u00E5tt=Math.max(0,a.sl\u00E5tt-r);continue}if(a.d=LA(a.d,r,a.fart),a.swap&&a.d>a.swap){a.swap=0;let o=Gn(a.d),l=[a.kol-1,a.kol+1].filter(f=>g.lanes.includes(f)&&!Bs(f,o-.3,o+2.2)&&!g.z.some(u=>u!==a&&u.kol===f&&Math.abs(u.d-a.d)<.14)),c=l.filter(f=>f!==g.kol),h=yr(c.length?c:l);h!==void 0&&(a.kol=h,a.home=void 0,ye("swap",a))}}gg(),g.z=g.z.filter(a=>a.d\u00F8d?!1:a.d>=$o?a.type!=="tyre"&&wv(a)?(vr(a,.3,11),!0):(Tv(a),!1):!0)}}function el(n){if(!g||g.over||g.paused||g.done)return;let e=g.lanes.indexOf(g.kol),t=g.lanes[Math.max(0,Math.min(g.lanes.length-1,e+n))];if(t!==g.kol&&Bs(t,-.5,.5))return ye("bump");t!==g.kol&&(g.kol=t,g.movedAt=g.elapsed,g.moveSerial++,ye("move",n),mg(),gg())}var Pv=760;function jA(n){if(g.fetch){if(!Gs("collector")||!g.drop.includes(g.fetch.d)){g.drop=g.drop.filter(t=>t!==g.fetch.d),ye("dropgone",g.fetch.d),g.fetch=null;return}if((g.fetch.ms+=n)>=Pv){let t=g.fetch.d;g.drop=g.drop.filter(i=>i!==t),g.fetch=null,ye("fetched",t),Av(t)}return}if(!Gs("collector")||g.phase==="dawn"||g.knifeT>0&&g.knifeF==="collector")return;let e=g.drop.find(t=>t.d>pv&&t.life===void 0);e&&(g.fetch={d:e,ms:0},ye("fetch",e))}var Of={every:15e3,wait:470,daze:1900};function YA(n){if(g.flash){if(!g.hitStop&&(g.flash.ms+=n)>=Of.wait){g.flash=null;let e=g.z.filter(t=>!t.d\u00F8d&&t.type!=="tyre"&&t.d>.3);for(let t of e)t.daze=Of.daze;ye("flashed",e),g.boss&&g.boss.state==="charge"&&pg()}return}!Gs("tourist")||g.intro>0||g.phase==="dawn"||(g.flashT-=n)>0||(g.z.some(e=>!e.d\u00F8d&&e.type!=="tyre"&&e.d>.66&&e.d<1.02&&e.kol!==g.kol)||g.boss&&g.boss.state==="charge"?(g.flashT=Of.every,g.flash={ms:0},ye("snap")):g.flashT=200)}var _r={every:8e3,wind:740,fly:520,burn:5600,reach:1.7};function JA(n){if(g.fire){let r=g.fire;if(r.ms-=n,r.z+=Math.max(0,g.road-r.road),r.road=g.road,r.ms<=0||r.z>-.6||r.theme!==g.theme)g.fire=null,ye("fireout");else for(let a of[...g.z])if(!a.d\u00F8d&&a.type!=="tyre"&&a.kol===r.kol&&Math.abs(Gn(a.d)-r.z)<_r.reach&&!(a.burnt>g.elapsed)&&(a.burnt=g.elapsed+420,a.shield&&(a.shield=!1,ye("unshield",a)),--a.hp<=0?wi(a,"fire"):ye("hurt",a),g.over))return;g.z=g.z.filter(a=>!a.d\u00F8d)}if(g.mol){let r=g.mol;if(g.hitStop||(r.ms+=n)<_r.wind+_r.fly)return;g.mol=null;let a=r.t,o=a&&!a.d\u00F8d&&g.z.includes(a),l=o?a.kol:g.boss&&r.boss?g.boss.kol:r.kol,c=o?Gn(a.d):g.boss&&r.boss?Gn(g.boss.d):r.z;g.fire={kol:l,z:Math.min(c,-1.8),ms:_r.burn,road:g.road,theme:g.theme},ye("molhit",g.fire);for(let h of[...g.z])if(!h.d\u00F8d&&h.type!=="tyre"&&Math.abs(h.kol-l)<=1&&Math.abs(Gn(h.d)-c)<3&&(h.shield=!1,h.burnt=g.elapsed+420,--h.hp<=0?wi(h,"fire"):ye("hurt",h),g.over))return;g.z=g.z.filter(h=>!h.d\u00F8d),g.boss&&g.boss.kol===l&&Math.abs(Gn(g.boss.d)-c)<2.2&&xs(3,"blast");return}if(!Gs("prepper")||g.intro>0||g.phase==="dawn"||g.fire||g.hitStop||(g.molT-=n)>0)return;let e=g.z.filter(r=>!r.d\u00F8d&&r.type!=="tyre"&&r.d>.3&&r.d<.84),t=r=>e.filter(a=>Math.abs(a.kol-r.kol)<=1&&Math.abs(Gn(a.d)-Gn(r.d))<3).length*2+r.hp+3*r.d-(r.kol===g.kol?2:0),i=e.sort((r,a)=>t(a)-t(r)||a.d-r.d)[0],s=!i&&g.boss&&g.boss.state!=="enter";if(!i&&!s){g.molT=700;return}g.molT=_r.every,g.mol={ms:0,t:i,boss:!!s,kol:i?i.kol:g.boss.kol,z:Gn(i?i.d:g.boss.d)},ye("molotov",g.mol)}function bg(n,e){if(g.over||g.paused||g.done)return;g.elapsed+=n;let t=Math.min(n,g.hitStop);g.hitStop=Math.max(0,g.hitStop-n);let i=n-t;for(g.acc+=Math.min(1e3,i);g.acc>=g.interval&&!g.over&&g.hitStop===0;)g.acc-=g.interval,HA();if(KA(i,e),DA(),g.over)return;if(g.want&&!g.bus&&g.intro===0&&zf(),zA(n),g.back&&(g.back.t-=i)<=0){let r=g.back.n;if(g.back=null,xs(r,"tyre"),g.over)return}if(g.hitStop===0&&GA(Math.min(i,100)*(g.slow>0?.6:1)*g.sp**.6),g.over)return;if(WA(i),g.z=g.z.filter(r=>!r.d\u00F8d),g.can&&!g.hitStop&&(g.can.t+=Math.min(n,100))>=tg[0]+tg[1]){let r=g.can;if(g.can=null,dv(r),g.over)return}let s=Math.min(n,100);if(g.rifleCd=Math.max(0,g.rifleCd-s),g.miniCd=Math.max(-Fa.gap,g.miniCd-s),g.miniCd<0&&g.held!=="mini"&&(g.miniCd=0),g.shotCd=Math.max(0,g.shotCd-s),g.flareCd=Math.max(0,g.flareCd-s),g.knifeT>0&&(g.knifeT-=s),g.berserk>0&&(g.berserk-=s)<=0&&(g.berserk=0,ye("calm")),g.shot&&!g.hitStop&&(g.shot.ms-=s)<=0){let r=g.shot;if(g.shot=null,dv(r),g.over)return}if(g.hugg=Math.max(0,g.hugg-s/23),g.slow>0&&(g.slow=Math.max(0,g.slow-s),g.slow||ye("slowend")),g.intro>0&&g.elapsed>=2100&&(g.intro=0,ye("go")),g.folk.raincoat==="ok"&&g.intro===0&&g.phase!=="dawn"&&(g.tossT-=s)<=0&&(g.tossT=g.phase==="boss"?24e3:52e3,!g.rifleAmmo&&!g.shells&&!g.flares&&!g.drop.some(r=>r.type==="hagle"&&r.d>.3))){let r=g.phase==="walk",a=r?-6:0,o=g.lanes.filter(l=>l!==g.kol&&Math.abs(l-g.kol)<=2&&!Bs(l,a-.7,a+.7));o.length&&(Mv("hagle",r?6/ig:0,yr(o)),ye("toss",g.drop[g.drop.length-1]))}if(g.copShot){if(!g.hitStop&&(g.copShot.ms-=s)<=0){let r=g.copShot.z;if(g.copShot=null,r.type===void 0?g.boss&&xs(1,"rifle"):!r.d\u00F8d&&g.z.includes(r)&&(ye("copshot",r),r.shield?(r.shield=!1,ye("unshield",r)):--r.hp<=0?(wi(r,"cop"),g.z=g.z.filter(a=>!a.d\u00F8d)):(vr(r,.06,3),ye("hurt",r))),g.over)return}}else if(Gs("cop")&&g.intro===0&&g.phase!=="dawn"&&!g.hitStop&&(g.copT-=s)<=0){let r=g.z.filter(o=>!o.d\u00F8d&&o.type!=="tyre"&&o.d>.18&&o.d<1),a=!r.length&&g.boss&&g.boss.state!=="enter"?g.boss:null;r.length||a?(g.copT=6500,g.copShot={z:a||yr(r),ms:480},ye("cop",g.copShot.z)):g.copT=700}JA(s),!g.over&&(jA(s),YA(s),g.elapsed>g.nextLightning&&(g.nextLightning=g.elapsed+26e3+nn()*24e3,ye("lightning")),gg())}var Eg={};Xd(Eg,{ambience:()=>Ag,awake:()=>wg,cutFilm:()=>Nc,film:()=>Jf,load:()=>Sg,play:()=>J,prepare:()=>jf,readyReel:()=>Yf,scene:()=>Tn,setHeat:()=>Zf,unlock:()=>ss,wantsMusic:()=>Tg});var Dv="?v=15";var Iv={s1:99.3103448275862,s2:68.57142857142857,s3:55.65217391304348,s4:55.38461538461539,s5:63.1578947368421,s6:65.08474576271186,music_menu:58.18181818181818,rain:7.5,wind:7.5},Qe,Ic,nl,tl,Hf=null,Vf=null,vg=null,Wf=-1,Pc=null,Fv={},is={},Yn={},Xf=()=>window.BASound?BASound.mode():"all",vs=(n,e,t)=>n.gain.setTargetAtTime(e,Qe.currentTime,t),ZA=n=>Iv[n]||Iv[n.slice(0,2)],$r=n=>is[n]&&is[n]!=="loading",Kf=n=>Fv[n]||=fetch("assets/"+n+".mp3"+(n==="sfx"?Dv:"")).then(e=>{if(!e.ok)throw new Error(n);return e.arrayBuffer()}),yg=null;function Sg(){try{yg=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,44100,44100),["sfx","music_intro","intro_amb","music_menu"].forEach(ka)}catch{yg=null}["sfx","music_menu","music_intro","intro_amb","s1_base","s1_heat","rain"].forEach(Kf),fetch("assets/sfx.json"+Dv).then(n=>n.json()).then(n=>{Hf=n})}function jf(n){[n+"_base",n+"_heat"].forEach(e=>{Kf(e),Qe&&ka(e)})}function ka(n){is[n]||(is[n]="loading",Kf(n).then(e=>new Promise((t,i)=>(Qe||yg).decodeAudioData(e.slice(0),t,i))).then(e=>{is[n]=e,Vf&&Qe&&Tn(Vf.s,Vf.song,!0)}).catch(()=>{delete is[n],delete Fv[n]}))}function ss(){if(!Qe){Qe=new(window.AudioContext||window.webkitAudioContext);let n=Qe.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=5,n.release.value=.18,n.connect(Qe.destination),Ic=Qe.createGain(),Ic.connect(n),nl=Qe.createGain(),nl.connect(Ic),tl=Qe.createGain(),tl.gain.value=.85,tl.connect(Ic),Nv(),window.BASound&&BASound.onChange(Nv),["sfx","music_intro","intro_amb","music_menu","rain","s1_base","s1_heat","music_over","music_stop","wind"].forEach(ka)}if(Qe.state!=="running"&&!document.hidden)return Qe.resume()}var wg=()=>!!Qe&&Qe.state==="running",Tg=()=>Xf()==="all";function Nv(){Qe&&(vs(Ic,Xf()==="off"?0:1,.04),vs(nl,Xf()==="all"?.8:0,.06))}document.addEventListener("visibilitychange",()=>{Qe&&(document.hidden?Qe.suspend():Qe.resume())});function qf(n,e,t,i){let s=Qe.createBufferSource(),r=Qe.createGain();return s.buffer=is[n],s.loop=!0,s.loopStart=.15,s.loopEnd=.15+ZA(n),r.gain.value=0,s.connect(r).connect(i||nl),s.start(t||Qe.currentTime,.15),vs(r,e,.25),Yn[n]={s,g:r}}function Ov(n,e){let t=Yn[n];t&&(vs(t.g,0,e),t.s.stop(Qe.currentTime+e*6),delete Yn[n])}var _g=n=>{for(let e of Object.keys(Yn))/^s\d/.test(e)&&e.slice(0,2)!==n&&Ov(e,.25)};function Tn(n,e,t){if(Vf={s:n,song:e},!Qe)return;let i=n+(e||"");if(i===vg&&!t)return;let s=i!==vg;if(vg=i,s&&Pc&&n!=="quiet"&&(Pc(),Pc=null),n==="menu"?(_g(),$r("music_menu")&&!Yn.music_menu&&qf("music_menu",.9)):Ov("music_menu",.3),n==="game"){_g(e);let a=e+"_base",o=e+"_heat";for(let l of Object.keys(is))/^s\d_/.test(l)&&l.slice(0,2)!==e&&!Yn[l]&&delete is[l];if(ka(a),ka(o),$r(a)&&$r(o)&&!Yn[a]){let l=Qe.currentTime+.06;qf(a,.85,l),qf(o,0,l),Wf=-1}Yn[a]&&vs(Yn[a].g,.85,.15)}if(n==="pause")for(let a in Yn)/^s\d/.test(a)&&vs(Yn[a].g,a.endsWith("base")?.25:0,.15);(n==="quiet"||n==="over"||n==="stop"||n==="dawn")&&_g();let r={over:"music_over",stop:"music_stop",dawn:"music_dawn"}[n];r&&($r(r)?Pc||(Pc=$A(r,.9)):ka(r))}function $A(n,e){let t=Qe.createBufferSource(),i=Qe.createGain();return t.buffer=is[n],i.gain.value=e,t.connect(i).connect(nl),t.start(),()=>{try{vs(i,0,.2),t.stop(Qe.currentTime+1.4)}catch{}}}var Ua=null,Mg={in:["music_intro","intro_amb"],out:["music_outro","outro_amb"]},Yf=n=>{Mg[n].forEach(Kf),Qe&&Mg[n].forEach(e=>ka(e))};function Jf(n,e="in"){let[t,i]=Mg[e];if(!Qe||Qe.state!=="running"||!$r(t)||!$r(i)||Ua&&Math.abs(Qe.currentTime-Ua.t0-n)<.3)return;Ua&&Nc(.05);let s=[t,i].map((r,a)=>{let o=Qe.createBufferSource(),l=Qe.createGain();return o.buffer=is[r],l.gain.value=0,o.connect(l).connect(a?tl:nl),o.start(0,Math.min(n,o.buffer.duration-.05)),vs(l,a?.62:.72,.04),{s:o,g:l}});Ua={t0:Qe.currentTime-n,src:s}}function Nc(n=.5){if(Ua){for(let{s:e,g:t}of Ua.src){vs(t,0,n/3);try{e.stop(Qe.currentTime+n*2)}catch{}}Ua=null}}function Ag(n,e){if(Qe)for(let[t,i]of[["rain",n],["wind",e]])i>0&&!Yn[t]&&$r(t)?qf(t,i,0,tl):Yn[t]&&vs(Yn[t].g,i,.5)}function Zf(n){let e=Object.keys(Yn).find(t=>t.endsWith("_heat"));!Qe||!e||Math.abs(n-Wf)<.02||(vs(Yn[e].g,n*.85,n>Wf?.5:1.1),Wf=n)}function J(n,e={}){if(!Qe||!$r("sfx")||!Hf||!Hf[n]||Xf()==="off")return;let[t,i]=Hf[n],s=Qe.createBufferSource(),r=Qe.createGain();s.buffer=is.sfx,s.playbackRate.value=e.rate||.94+Math.random()*.12,r.gain.value=e.vol??1;let a=r;if(e.pan&&Qe.createStereoPanner){let o=Qe.createStereoPanner();o.pan.value=Math.max(-1,Math.min(1,e.pan)),r.connect(o),a=o}s.connect(r),a.connect(tl),s.start(Qe.currentTime+(e.delay||0),t,i+.05)}var QA={A:"7C1211127C",B:"7F49494936",C:"3E41414122",D:"7F4141413E",E:"7F49494941",F:"7F09090901",G:"3E41415173",H:"7F0808087F",I:"00417F4100",J:"2040413F01",K:"7F08142241",L:"7F40404040",M:"7F021C027F",N:"7F0408107F",O:"3E4141413E",P:"7F09090906",Q:"3E4151215E",R:"7F09192946",S:"2649494932",T:"03017F0103",U:"3F4040403F",V:"1F2040201F",W:"3F4038403F",X:"6314081463",Y:"0304780403",Z:"6159494D43",0:"3E5149453E",1:"00427F4000",2:"7249494946",3:"2141494D33",4:"1814127F10",5:"2745454539",6:"3C4A494931",7:"4121110907",8:"3649494936",9:"464949291E","!":"00005F0000",".":"0060600000",":":"0000140000","-":"0808080808","+":"08083E0808","/":"2010080402","'":"0008070300","?":"0201590906","&":"3649562050","%":"2313086462","\xB7":"0000080000",">":"0041221408",",":"0080703000"},Ba=n=>n.length*6-1;function Ti(n,e,t,i,s){e=String(e).toUpperCase();for(let r of e){let a=QA[r];if(a)for(let o=0;o<5;o++){let l=parseInt(a.substr(o*2,2),16);for(let c=0;c<8;c++)l>>c&1&&n(t+o,i+c,s)}t+=6}}function Dc(n,e,t,i,s="rgba(255,190,90,.07)"){let r=Math.min(3,window.devicePixelRatio||1),a=n.clientWidth;if(!a)return;let o=Math.max(1,Math.floor(a*r/e));(n.width!==o*e||n.height!==o*t)&&(n.width=o*e,n.height=o*t);let l=n.getContext("2d");l.clearRect(0,0,n.width,n.height);let c=Math.max(1,o*.8),h=(o-c)/2;l.fillStyle=s;for(let f=0;f<t;f++)for(let u=0;u<e;u++)l.fillRect(u*o+h,f*o+h,c,c);i((f,u,d)=>{f>=0&&f<e&&u>=0&&u<t&&(l.fillStyle=d||"#ffb52e",l.fillRect(f*o+h,u*o+h,c,c))})}var Ug={};Xd(Ug,{alive:()=>Qf,bump:()=>Fg,burst:()=>nd,clock:()=>tE,setup:()=>Ng,start:()=>td,tick:()=>Og,warm:()=>ed});var pt=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),$f=(n,e,t)=>Math.min(t,Math.max(e,n)),kv='Impact,"Haettenschweiler","Anton","Arial Black","Roboto Condensed",sans-serif',Pg={meat:{grad:["#ff5340","#d8141f","#8c0811","#5a040a"],edge:"#170103",dark:"60,0,6",lite:"255,150,120",wet:"255,232,220",drip:"#a90c15",drops:["#b80f19","#7a0910"]},gold:{grad:["#fff6c8","#ffc62a","#f2660c","#8e1c04"],edge:"#1c0500",dark:"120,30,0",lite:"255,246,190",wet:"255,255,240",drip:"#ff7a12",drops:["#ffb42a","#ff5a10"]}},Hs=1.15,za=2.05,Fc=Pg.meat,Oc={},mn,_t,_s=null,Rg=0,pn=9,il=0,Qr=[],Ig=[],Cg=0,Lg=()=>{};function Ng(n,e){mn=n,Lg=e}var Qf=()=>pn<za,tE=()=>pn;function nE(n,e,t){let i=document.createElement("canvas").getContext("2d");i.font=`900 ${e}px ${kv}`;let s=Math.ceil(i.measureText(n).width),r=Math.ceil(e*.2),a=s+r*2,o=Math.ceil(e*1.05)+r*2,l=()=>{let M=document.createElement("canvas");return M.width=a,M.height=o,M},c=l(),h=c.getContext("2d",{willReadFrequently:!0});h.font=i.font,h.textBaseline="alphabetic",h.fillStyle="#fff",h.fillText(n,r,r+e*.9);let f=h.getImageData(0,0,a,o).data,u=(M,x)=>M>=0&&x>=0&&M<a&&x<o&&f[(x*a+M)*4+3]>120,d=[],p=[];for(let M=1;M<o-1;M+=2)for(let x=1;x<a-1;x+=2)u(x,M)&&(!u(x-2,M)||!u(x+2,M)||!u(x,M-2)||!u(x,M+2))&&(d.push([x,M]),!u(x,M+3)&&M>r+e*.5&&p.push([x,M]));for(let M=0;M<54;M++){let[x,E]=d[Math.random()*d.length|0];h.globalCompositeOperation=Math.random()<.5?"source-over":"destination-out",h.beginPath(),h.ellipse(x,E,pt(e*.008,e*.026),pt(e*.008,e*.022),pt(3),0,7),h.fill()}h.globalCompositeOperation="source-atop";let _=h.createLinearGradient(0,r,0,r+e);_.addColorStop(0,t.grad[0]),_.addColorStop(.3,t.grad[1]),_.addColorStop(.75,t.grad[2]),_.addColorStop(1,t.grad[3]),h.fillStyle=_,h.fillRect(0,0,a,o);for(let M=0;M<46;M++){h.strokeStyle=M%3?`rgba(${t.dark},${pt(.18,.5)})`:`rgba(${t.lite},${pt(.12,.4)})`,h.lineWidth=pt(e*.006,e*.022);let x=pt(a),E=pt(o),P=pt(e*.12,e*.4);h.beginPath(),h.moveTo(x,E),h.quadraticCurveTo(x+pt(-P,P)*.4,E+P*.5,x+pt(-P,P)*.5,E+P),h.stroke()}for(let M=0;M<16;M++)h.fillStyle=`rgba(${t.wet},${pt(.35,.9)})`,h.beginPath(),h.ellipse(pt(a),r+pt(e*.75),pt(e*.01,e*.04),pt(e*.006,e*.016),pt(-.6,.1),0,7),h.fill();let b=l(),m=b.getContext("2d"),v=l(),S=v.getContext("2d");S.drawImage(c,0,0),S.globalCompositeOperation="source-in",S.fillStyle=t.edge,S.fillRect(0,0,a,o);let w=e*.034;for(let M=0;M<14;M++)m.drawImage(v,Math.cos(M*.449)*w,Math.sin(M*.449)*w+w*.35);m.drawImage(c,0,0);let R=[];for(let M=0;M<4&&p.length;M++){let[x,E]=p[Math.random()*p.length|0];R.push({x:x-a/2,y:E-o/2-e*.02,w:pt(e*.022,e*.05),l:pt(e*.25,e*.95),s:pt(.05,.4)})}return{c:b,w:s,W:a,H:o,drips:R}}function Bv(n,e){let t=mn.clientWidth,i=Math.min(2,window.devicePixelRatio||1);(Rg!==t||mn.height!==Math.round(mn.clientHeight*i))&&(Oc={},mn.width=Math.round(t*i),mn.height=Math.round(mn.clientHeight*i),Rg=t,_t=mn.getContext("2d"));let s=n+e;if(Oc[s])return Oc[s];let r=Math.min(mn.width*.94,620*i),a=document.createElement("canvas").getContext("2d"),o=[];a.font=`900 100px ${kv}`;let l=n.split("|"),c=mn.height*(l.length>1?.3:.4);return l.forEach((h,f)=>{let u=Math.min(mn.height*(f?.24:.42),r/([...h].reduce((b,m)=>b+a.measureText(m).width,0)*1.02)*100),d=[...h].map(b=>b===" "?{gap:u*.26}:nE(b,u,Pg[e])),p=d.reduce((b,m)=>b+(m.gap||m.w*1.02),0),_=(mn.width-p)/2;f&&(c+=o[0].h*.52+u*.62);for(let b of d){if(b.gap){_+=b.gap;continue}b.x=_+b.w*.51,b.y=c,b.h=u,_+=b.w*1.02,o.push(b)}}),Oc[s]=o}function ed(n="GOREFEAST",e="meat"){pn<za||!mn.clientWidth||(!Oc[n+e]||Rg!==mn.clientWidth)&&Bv(n,e)}function Dg(n,e,t,i){let s=_s[0].h;for(let r=0;r<t;r++){let a=pt(6.3),o=pt(.4,1)*i*s;Qr.push({x:n,y:e,vx:Math.cos(a)*o,vy:Math.sin(a)*o-s*1.2,r:pt(s*.012,s*.05),l:pt(.5,1.1)})}Qr.length>260&&Qr.splice(0,Qr.length-260)}function td(n="GOREFEAST",e="meat",t=1.15){if(mn.clientWidth){pn=za,_s=Bv(n,e),Fc=Pg[e],Hs=Math.max(t,_s.length*.055+.75),za=Hs+.9,pn=0,Cg=0,il=0,Qr=[],Ig=[];for(let i of _s)i.a=pt(-.1,.1),i.dy=pt(-.07,.07)*i.h,i.from=pt(-.9,.9),i.beat=pt(6.3);mn.style.visibility="visible"}}function Fg(){if(pn>Hs)return;il=1;let n=_s[Math.random()*_s.length|0];Dg(n.x,n.y,18,7)}function nd(){pn<Hs&&(pn=Hs)}function iE(){for(let n of _s){let i=n.W/3,s=n.H/4;for(let r=0;r<3;r++)for(let a=0;a<4;a++){let o=(r-1)*i,l=(a-1.5)*s,c=pt(3,9)*n.h;Ig.push({c:n.c,sx:r*i,sy:a*s,w:i,h:s,x:n.x+o,y:n.y+n.dy+l,vx:o*pt(3,9)+pt(-1,1)*c*.5,vy:l*pt(2,7)-pt(.2,1)*c*.7,a:n.a,va:pt(-14,14)})}Dg(n.x,n.y,12,10)}}function Og(n){if(pn>=za||!_s)return;let e=pn;pn+=n;let t=_s[0].h;if(_t.clearRect(0,0,mn.width,mn.height),pn>=za){mn.style.visibility="hidden";return}il=Math.max(0,il-n*5),_s.forEach((s,r)=>{Cg<=r&&pn>=r*.055+.1&&(Cg=r+1,Dg(s.x,s.y,16,8),Lg(r))}),e<Hs&&pn>=Hs&&(iE(),Lg(-1));let i=$f((pn-Hs)/(za-Hs),0,1);pn<Hs&&_s.forEach((s,r)=>{let a=(pn-r*.055)/.1;if(a<=0)return;let o=1-$f(a,0,1),l=Math.max(0,pn-r*.055-.1),c=Math.exp(-l*13)*Math.cos(l*46)*.32,h=Math.max(0,Math.sin(pn*15+r*.35))**6*.1,f=1+o*o*3.4+h+il*.14,u=(Math.exp(-l*9)+il)*t*.05;if(_t.save(),_t.globalAlpha=$f(a*1.5,0,1),_t.translate(s.x+s.from*t*2*o+pt(-1,1)*u,s.y+s.dy+pt(-1,1)*u-o*t*.8),_t.rotate(s.a+s.from*o*1.2+Math.sin(pn*9+s.beat)*.018),_t.scale(f*(1+c),f*(1-c)),l>0)for(let d of s.drips){let p=d.l*$f((l-d.s)*1.25,0,1)**1.4;p<=0||(_t.fillStyle=Fc.edge,Uv(d.x,d.y,d.w*1.5,p+d.w*.5),_t.fillStyle=Fc.drip,Uv(d.x,d.y,d.w,p),_t.fillStyle="rgba(255,170,150,.7)",_t.fillRect(d.x-d.w*.35,d.y+p*.35,d.w*.22,p*.45))}_t.drawImage(s.c,-s.W/2,-s.H/2),_t.restore()});for(let s of Ig)s.vy+=26*t*n,s.x+=s.vx*n,s.y+=s.vy*n,s.a+=s.va*n,_t.save(),_t.globalAlpha=1-i*i,_t.translate(s.x,s.y),_t.rotate(s.a),_t.drawImage(s.c,s.sx,s.sy,s.w,s.h,-s.w/2,-s.h/2,s.w,s.h),_t.restore();for(let s=Qr.length-1;s>=0;s--){let r=Qr[s];if(r.l-=n,r.vy+=24*t*n,r.x+=r.vx*n,r.y+=r.vy*n,r.l<=0||r.y>mn.height+20){Qr.splice(s,1);continue}let a=Math.hypot(r.vx,r.vy),o=Math.min(3.2,1+a/(t*9));_t.save(),_t.translate(r.x,r.y),_t.rotate(Math.atan2(r.vy,r.vx)),_t.fillStyle=s%3?Fc.drops[0]:Fc.drops[1],_t.beginPath(),_t.ellipse(0,0,r.r*o,r.r/Math.sqrt(o),0,0,7),_t.fill(),_t.restore()}}function Uv(n,e,t,i){_t.beginPath(),_t.moveTo(n-t,e-t),_t.quadraticCurveTo(n-t*.45,e+i*.5,n-t*.6,e+i),_t.arc(n,e+i,t*.72,Math.PI,0,!0),_t.quadraticCurveTo(n+t*.45,e+i*.5,n+t,e-t),_t.fill()}var zv={city:{lift:[-.012,0,.02],gain:[1.05,1,.95],sat:1.12,con:1.1,glow:.62},tunnel:{lift:[.006,-.004,-.008],gain:[1.04,.99,.92],sat:1.06,con:1.08,glow:.55},bridge:{lift:[-.012,.002,.016],gain:[.98,1.01,1.03],sat:1,con:1.08,glow:.45},suburb:{lift:[.006,-.006,.014],gain:[1.04,.98,1],sat:1.08,con:1.08,glow:.45},depot:{lift:[.004,-.002,.004],gain:[1.05,1,.93],sat:1.06,con:1.06,glow:.45},base:{lift:[.004,0,-.004],gain:[1.03,1,.95],sat:1.04,con:1.04,glow:.35}},sE="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",id=(n,e)=>new tn({vertexShader:sE,fragmentShader:"varying vec2 v; "+n,uniforms:e,depthTest:!1,depthWrite:!1});function Gv(n){let e=n.getContext();if(!!!(e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float")))return null;let i={type:Mi,depthBuffer:!1,magFilter:Qt,minFilter:Qt},s=new Bn(4,4,{type:Mi,samples:4}),r=5,a=Array.from({length:r},()=>new Bn(4,4,i)),o=Array.from({length:r-1},()=>new Bn(4,4,i)),l=()=>({value:null}),c=()=>({value:new Oe}),h=id("uniform sampler2D a; uniform vec2 p; vec3 s(vec2 o){ return min(texture2D(a, v+o*p).rgb, vec3(7.)); } void main(){ vec3 c = (s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.25; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c*smoothstep(.75, 1.9, l), 1.); }",{a:l(),p:c()}),f=id("uniform sampler2D a; uniform vec2 p; void main(){ vec3 c = texture2D(a, v).rgb*4.; c += texture2D(a, v+p).rgb+texture2D(a, v-p).rgb+texture2D(a, v+vec2(p.x,-p.y)).rgb+texture2D(a, v+vec2(-p.x,p.y)).rgb; gl_FragColor = vec4(c/8., 1.); }",{a:l(),p:c()}),u=id("uniform sampler2D a, b; uniform vec2 p; void main(){ vec3 c = texture2D(a, v+vec2(p.x*2.,0.)).rgb+texture2D(a, v-vec2(p.x*2.,0.)).rgb+texture2D(a, v+vec2(0.,p.y*2.)).rgb+texture2D(a, v-vec2(0.,p.y*2.)).rgb; c += 2.*(texture2D(a, v+p).rgb+texture2D(a, v-p).rgb+texture2D(a, v+vec2(p.x,-p.y)).rgb+texture2D(a, v+vec2(-p.x,p.y)).rgb); gl_FragColor = vec4(c/12.+texture2D(b, v).rgb, 1.); }",{a:l(),b:l(),p:c()}),d=id(`uniform sampler2D a, b; uniform vec3 lift, gain; uniform float sat, con, glow, t; float h(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
    void main(){ gl_FragColor = vec4(texture2D(a, v).rgb+texture2D(b, v).rgb*glow*.22, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
    vec3 c = gl_FragColor.rgb; float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat); c = c*mix(vec3(1.), gain, smoothstep(.15,.8,l))+lift*(1.-smoothstep(0.,.55,l)); c = mix(c, c*c*(3.-2.*c), con-1.); c += (h(v*913.+fract(t)*7.)-.5)*.022*(1.-l*.6); gl_FragColor = vec4(clamp(c, 0., 1.), 1.); }`,{a:l(),b:l(),lift:{value:new N},gain:{value:new N(1,1,1)},sat:{value:1},con:{value:1},glow:{value:.5},t:{value:0}}),p=new ht(new In(2,2),h),_=new kr,b=new mr(-1,1,1,-1,0,1);p.frustumCulled=!1,_.add(p);let m=(R,M)=>{p.material=R,n.setRenderTarget(M),n.render(_,b)},v=0,S=0,w=new Oe;return{place(R){let M=zv[R]||zv.city,x=d.uniforms;x.lift.value.set(...M.lift),x.gain.value.set(...M.gain),x.sat.value=M.sat,x.con.value=M.con,x.glow.value=M.glow},render(R,M,x){n.getDrawingBufferSize(w),(w.x!==v||w.y!==S)&&(v=w.x,S=w.y,s.setSize(v,S),a.forEach((L,O)=>L.setSize(Math.max(2,v>>O+1),Math.max(2,S>>O+1))),o.forEach((L,O)=>L.setSize(Math.max(2,v>>O+1),Math.max(2,S>>O+1)))),n.setRenderTarget(s),n.render(R,M);let E=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,h.uniforms.a.value=s.texture,h.uniforms.p.value.set(1/v,1/S),m(h,a[0]);for(let L=1;L<r;L++)f.uniforms.a.value=a[L-1].texture,f.uniforms.p.value.set(1/a[L-1].width,1/a[L-1].height),m(f,a[L]);let P=a[r-1];for(let L=r-2;L>=0;L--)u.uniforms.a.value=P.texture,u.uniforms.b.value=a[L].texture,u.uniforms.p.value.set(.5/P.width,.5/P.height),m(u,o[L]),P=o[L];d.uniforms.a.value=s.texture,d.uniforms.b.value=P.texture,d.uniforms.t.value=x,m(d,null),n.shadowMap.autoUpdate=E}}}var Jn={wet:{value:0},rain:{value:1},scroll:{value:0},time:{value:0},lp:{value:Array.from({length:10},()=>new bt(0,-99,0,1))},lc:{value:Array.from({length:10},()=>new we(0,0,0))}},rE="float rh(vec2 p){ p = fract(p*vec2(233.34, 851.73)); p += dot(p, p+23.45); return fract(p.x*p.y); } float rn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(rh(i), rh(i+vec2(1,0)), f.x), mix(rh(i+vec2(0,1)), rh(i+vec2(1,1)), f.x), f.y); }";function kg(n,e=1){n.onBeforeCompile=t=>{Object.assign(t.uniforms,{rWet:Jn.wet,rRain:Jn.rain,rScroll:Jn.scroll,rTime:Jn.time,rLP:Jn.lp,rLC:Jn.lc}),t.vertexShader=`varying vec3 rW;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vec4 rw_ = vec4(transformed, 1.);
 #ifdef USE_INSTANCING
 rw_ = instanceMatrix*rw_;
 #endif
 rW = (modelMatrix*rw_).xyz;`),t.fragmentShader=`varying vec3 rW; uniform float rWet, rRain, rScroll, rTime; uniform vec4 rLP[10]; uniform vec3 rLC[10]; float rP, rF;
`+rE+`
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        vec2 rq = vec2(rW.x, rW.z-rScroll); float rb = rn(rq*.30+3.)*.52+rn(rq*.85)*.30+rn(rq*2.6)*.18;
        diffuseColor.rgb *= .74+.52*rn(rq*.09+9.)+.16*(rn(rq*3.7)-.5);                       // no two stretches of road alike
        rF = rWet*${e.toFixed(2)}; rP = smoothstep(.55, .70, rb)*rF; diffuseColor.rgb *= mix(1.-.34*rF, .38, rP);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor*(1.-.16*rF), .06, rP);`).replace("#include <normal_fragment_maps>",`vec3 rm = texture2D(normalMap, vNormalMapUv).xyz*2.-1.; rm.xy *= normalScale*(1.-.60*rF)*(1.-.97*rP);
        { vec2 g = rq*2.6, c = floor(g); float rt = rTime*1.1+rh(c)*7.; vec2 o = g-c-.5-(vec2(rh(c+floor(rt)), rh(c.yx+floor(rt)+4.))-.5)*.5; float d = length(o), f = fract(rt), w = sin((d-f*.5)*42.)*smoothstep(.07, 0., abs(d-f*.5))*(1.-f); rm.xy += rRain*rP*w*.06*o/max(d, .01); }   // rain rings
        vec3 rNw = normalize(vec3(rm.x, max(rm.z, .2), -rm.y)); normal = normalize((viewMatrix*vec4(rNw, 0.)).xyz);`).replace("#include <opaque_fragment>",`if (rF > .01){ vec3 rV = normalize(rW-cameraPosition), rR = reflect(rV, normalize(mix(rNw, vec3(0.,1.,0.), .55))); rR.y = abs(rR.y); float rfr = .085+.90*pow(1.-clamp(-dot(rV, vec3(0.,1.,0.)), 0., 1.), 3.); vec3 rs = vec3(0.); float rr = mix(1.0, .30, rP);
          for (int i=0;i<10;i++){ vec3 d = rLP[i].xyz-rW; float t = dot(d, rR); if (t < 0.) continue; vec3 e = d-rR*t; float w = rLP[i].w*.5+t*.10*rr; float a = exp(-(e.x*e.x+e.z*e.z*.35)/(w*w)-e.y*e.y/(w*w*(3.+9.*rr))); rs += rLC[i]*a*(.45+.55*rP); }
          outgoingLight += rs*rfr*rF*mix(.55, 3.0, rP)+rP*vec3(.006,.008,.012)*(1.+5.*rfr); }
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"road"+e,n.needsUpdate=!0}function Hv(n){let e=n.filter(t=>t.z()<5&&t.z()>-34).sort((t,i)=>i.z()-t.z()).slice(0,10);for(let t=0;t<10;t++){let i=e[t];if(!i){Jn.lp.value[t].set(0,-99,0,1),Jn.lc.value[t].setRGB(0,0,0);continue}Jn.lp.value[t].set(i.x,i.y,i.z(),i.r),Jn.lc.value[t].copy(i.c).multiplyScalar(i.k())}}function Vv(n,e,t,i=110){let s=e.clone(),r=new li(new Float32Array(i),1);s.setAttribute("k",r);let a=new tn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,uniforms:{map:{value:t}},vertexShader:"attribute float k; varying vec2 v; varying float q; void main(){ v = uv; q = k; gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position, 1.); }",fragmentShader:"varying vec2 v; varying float q; void main(){ float d = length(v-.5)*2.; gl_FragColor = vec4(0., 0., .004, q*pow(max(0., 1.-d), 1.5)); }"}),o=new Kn(s,a,i);o.frustumCulled=!1,o.renderOrder=1,o.count=0,n.add(o);let l=new ke,c=0;return{start(){c=0},add(h,f,u,d,p,_){c>=i||(l.makeScale(d,1,p).setPosition(h,f+.012,u),o.setMatrixAt(c,l),r.array[c++]=_)},end(){o.count=c,o.instanceMatrix.needsUpdate=r.needsUpdate=!0}}}var aE=["thighL","thighR","uarmL","uarmR","neck","head","farmL","farmR","handL","handR","shinL","shinR","footL","footR"],oE=[.12,.12,.11,.11,.1,.11,.055,.055,.045,.045,.075,.075,.06,.06],sd=[.5,.5,.6,.6,.7,.9,1.3,1.3,1.6,1.6,1,1,1.3,1.3],lE=[[0,1],[2,3],[0,2],[1,3],[0,3],[1,2],[4,2],[4,3],[4,0],[4,1]],cE=[[2,6],[6,8],[3,7],[7,9],[0,10],[10,12],[1,11],[11,13],[4,5]],Hn=N,kc=new Hn,Gg=new Hn,Bg=new Hn,hE=new Hn,Hg=new it,uE=new it,fE=new ke,Gc=(n,e,t)=>(kc.copy(n).normalize(),Bg.crossVectors(kc,e).normalize(),Gg.crossVectors(Bg,kc),t.setFromRotationMatrix(fE.makeBasis(kc,Gg,Bg)));function Xv(n,e){let t=n.o,i=n.b;t.updateMatrixWorld(!0);let s=t.position,r=t.scale.y,a=aE.map(d=>new Hn().setFromMatrixPosition(i[d].matrixWorld).sub(s)),o=new Hn(0,.17*r,0).applyQuaternion(i.head.getWorldQuaternion(Hg));a[5].add(o);let l={P:a,S:r,t:0,still:0,acc:0,off:0,C:[],W0:{},d0:{},f:new Hn(Math.sin(t.rotation.y),0,Math.cos(t.rotation.y))},c=(d,p,_,b)=>l.C.push([d,p,a[d].distanceTo(a[p])*(b||1),_,!!b]);for(let[d,p]of lE)c(d,p,.95);for(let[d,p]of cE)c(d,p,1);c(5,2,.35,.86),c(5,3,.35,.86),c(0,12,.4,.42),c(1,13,.4,.42),c(2,8,.3,.35),c(3,9,.3,.35),c(10,11,.3,.5),l.bones=["hips","spine","chest","neck","head","uarmL","farmL","handL","uarmR","farmR","handR","thighL","shinL","footL","thighR","shinR","footR"].filter(d=>i[d]);for(let d of l.bones)l.W0[d]=i[d].getWorldQuaternion(new it);l.root=i.hips.parent,l.rq=l.root.getWorldQuaternion(new it).invert(),l.inv=new ke;let h=a[0].clone().add(a[1]).multiplyScalar(.5),f=a[2].clone().add(a[3]).multiplyScalar(.5);l.h0=new Hn().setFromMatrixPosition(i.hips.matrixWorld).sub(s).sub(h),l.H0=Gc(new Hn().subVectors(a[0],a[1]),new Hn().subVectors(f,h),new it).invert(),l.K0=Gc(new Hn().subVectors(a[2],a[3]),new Hn().subVectors(f,h),new it).invert(),l.fl=l.f.clone().applyQuaternion(Hg.copy(l.H0));let u=(d,p,_)=>{l.d0[d]=new Hn().subVectors(a[_],a[p]).normalize()};return u("uarmL",2,6),u("farmL",6,8),u("uarmR",3,7),u("farmR",7,9),u("thighL",0,10),u("shinL",10,12),u("thighR",1,11),u("shinR",11,13),u("neck",4,5),l.O=a.map((d,p)=>d.clone().addScaledVector(e(p,d),-1/90)),n.rag=l,l}var zc=1/90;function dE(n,e,t,i,s){let{P:r,O:a,C:o,S:l}=n;for(let h=0;h<14;h++){let f=r[h],u=a[h],d=.996,p=f.x+(f.x-u.x)*d,_=f.y+(f.y-u.y)*d-s*zc*zc,b=f.z+(f.z-u.z)*d;u.copy(f),f.set(p,_,b)}let c=hE.copy(n.fl).applyQuaternion(Gc(kc.clone().subVectors(r[0],r[1]),Gg.clone().addVectors(r[2],r[3]).sub(r[0]).sub(r[1]),Hg));for(let h=0;h<7;h++){for(let[f,u,d,p,_]of o){let b=r[f],m=r[u],v=m.x-b.x,S=m.y-b.y,w=m.z-b.z,R=Math.sqrt(v*v+S*S+w*w)||1e-5;if(_&&R>d)continue;let M=sd[f]+sd[u],x=(R-d)/R*p/M,E=x*sd[f],P=x*sd[u];b.x+=v*E,b.y+=S*E,b.z+=w*E,m.x-=v*P,m.y-=S*P,m.z-=w*P}for(let[f,u,d,p]of[[0,10,12,1],[1,11,13,1],[2,6,8,-1],[3,7,9,-1]]){let _=r[u],b=((_.x-(r[f].x+r[d].x)*.5)*c.x+(_.y-(r[f].y+r[d].y)*.5)*c.y+(_.z-(r[f].z+r[d].z)*.5)*c.z)*p;if(b<0){let m=-b*p*.35;_.x+=c.x*m,_.y+=c.y*m,_.z+=c.z*m}}for(let f=0;f<14;f++){let u=r[f],d=e(u.x+t)-i+oE[f]*l;if(u.y<d){u.y=d;let p=a[f];p.x+=(u.x-p.x)*.34,p.z+=(u.z-p.z)*.34,p.y>d&&(p.y=Math.min(p.y,d+(p.y-d)*.25))}}}}function Kv(n,e,t,i=13){let s=n.rag;if(s.off)return 0;s.t+=e,s.acc=Math.min(s.acc+e,.07);let r=0,a=s.P[4].y-s.O[4].y;for(;s.acc>=zc;)s.acc-=zc,dE(s,t,n.o.position.x,n.o.position.y,i);let o=s.P[4].y-s.O[4].y;a<-.018&&o>a*.4&&(r=-a/zc);let l=0;for(let c=0;c<14;c++)l=Math.max(l,s.P[c].distanceToSquared(s.O[c]));return s.still=l<4e-6?s.still+e:0,(s.still>.35||s.t>4.5)&&(s.off=1),pE(n),r}var Bc={},ys=n=>Bc[n]||=new it,Uc=new it,sl=new it,Wv=new it,Ms={uL:new it,uR:new it,tL:new it,tR:new it,l:new it},zg=new Hn,qv=new Hn,Ga=new Hn,rd=new Hn;function pE(n){let e=n.rag,t=n.b,i=e.P;zg.addVectors(i[0],i[1]).multiplyScalar(.5),qv.addVectors(i[2],i[3]).multiplyScalar(.5),Ga.subVectors(qv,zg),Gc(rd.subVectors(i[0],i[1]),Ga,Uc).multiply(e.H0),Gc(rd.subVectors(i[2],i[3]),Ga,sl).multiply(e.K0),Wv.slerpQuaternions(Uc,sl,.5),ys("hips").multiplyQuaternions(Uc,e.W0.hips),ys("spine").multiplyQuaternions(Wv,e.W0.spine),ys("chest").multiplyQuaternions(sl,e.W0.chest);let s=(r,a,o,l,c)=>{rd.copy(e.d0[r]).applyQuaternion(a),Ga.subVectors(i[l],i[o]).normalize(),c.setFromUnitVectors(rd,Ga).multiply(a)};s("neck",sl,4,5,Ms.l),ys("neck").multiplyQuaternions(uE.slerpQuaternions(sl,Ms.l,.5),e.W0.neck),ys("head").multiplyQuaternions(Ms.l,e.W0.head);for(let r of["L","R"]){let a=r==="L"?0:1,o=Ms["u"+r],l=Ms["t"+r];s("uarm"+r,sl,2+a,6+a,o),ys("uarm"+r).multiplyQuaternions(o,e.W0["uarm"+r]),s("farm"+r,o,6+a,8+a,Ms.l),ys("farm"+r).multiplyQuaternions(Ms.l,e.W0["farm"+r]),ys("hand"+r).multiplyQuaternions(Ms.l,e.W0["hand"+r]),s("thigh"+r,Uc,a,10+a,l),ys("thigh"+r).multiplyQuaternions(l,e.W0["thigh"+r]),s("shin"+r,l,10+a,12+a,Ms.l),ys("shin"+r).multiplyQuaternions(Ms.l,e.W0["shin"+r]),ys("foot"+r).multiplyQuaternions(Ms.l,e.W0["foot"+r])}for(let r of e.bones){let a=t[r],o=a.parent;r==="hips"?a.quaternion.multiplyQuaternions(e.rq,Bc.hips):a.quaternion.copy(Bc[o.name]||Bc.chest).invert().multiply(Bc[r])}n.o.updateMatrixWorld(),Ga.copy(e.h0).applyQuaternion(Uc).add(zg).add(n.o.position),t.hips.position.copy(e.root.worldToLocal(Ga))}var y=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),ki=30,mE=new N(0,1,0),jv=new ke,Yv=new it,gE=new N,bE=new N;function Bi(n,e,t,i=!0){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new Gr(s);return i&&(r.colorSpace=Pt),r}var Ai=Bi(128,128,(n,e)=>{let t=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"#fff"),t.addColorStop(.35,"rgba(255,255,255,.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,e,e)}),od=Bi(64,256,(n,e,t)=>{let i=n.createImageData(e,t);for(let s=0;s<t;s++)for(let r=0;r<e;r++){let a=Math.abs(r/e-.5)*2,o=s/t,l=Math.pow(1-a,1.7)*Math.sin(Math.PI*Math.pow(o,.6))*(.65+.35*Math.sin(s*.55+Math.sin(s*.13)*3));i.data.set([255,255,255,Math.min(1,Math.max(0,l))*255],(s*e+r)*4)}n.putImageData(i,0,0)}),e_=.42,al=(n,e,t=1)=>new en({map:n,color:new we(e).multiplyScalar(e_),transparent:!0,opacity:t,blending:Qi,depthWrite:!1}),Ws=(n,e,t=1)=>new Oi({map:n,color:new we(e).multiplyScalar(e_),transparent:!0,opacity:t,blending:Qi,depthWrite:!1}),Vs=new In(1,1);Vs.rotateX(-Math.PI/2);var Jv=(n,e)=>new tn({transparent:!0,depthWrite:!1,side:At,blending:Qi,uniforms:{c:{value:new we(n)},k:{value:e}},vertexShader:"varying float h; varying vec3 n; varying vec3 e; void main(){ h = uv.y; vec4 p = modelViewMatrix*vec4(position,1.); n = normalMatrix*normal; e = -p.xyz; gl_Position = projectionMatrix*p; }",fragmentShader:"uniform vec3 c; uniform float k; varying float h; varying vec3 n; varying vec3 e; void main(){ float f = pow(abs(dot(normalize(n),normalize(e))),2.2); float d = smoothstep(55.,14.,length(e)); gl_FragColor = vec4(c,k*f*h*h*d); }"}),Hc=(n,e,t,i,s,r,a)=>{for(let o=0;o<t;o++){let l=y(e),c=y(i,s),h=y(50,170),f=n.createRadialGradient(l,c,0,l,c,h);f.addColorStop(0,y()<.5?r:a),f.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=f,n.setTransform(1,0,0,.38,0,c*.62),n.fillRect(0,-200,e,1600)}n.setTransform(1,0,0,1,0,0)},rl=(n,e,t,i)=>{let s=n.createLinearGradient(0,0,0,t);i.forEach(([r,a])=>s.addColorStop(r,a)),n.fillStyle=s,n.fillRect(0,0,e,t)},Zv=(n,e,t,i,s,r=1)=>{let a=n.createRadialGradient(i,s,0,i,s,240);a.addColorStop(0,`rgba(214,226,240,${.95*r})`),a.addColorStop(.12,`rgba(200,216,236,${.85*r})`),a.addColorStop(.135,`rgba(150,176,210,${.28*r})`),a.addColorStop(1,"rgba(90,120,160,0)"),n.fillStyle=a,n.fillRect(0,0,e,t)},Vc=(n,e,t,i,s,r,a)=>{n.fillStyle=r,n.fillRect(t,s,i,e-s);for(let o=s+14;o<e;o+=17)for(let l=t+7;l<t+i-9;l+=13)Math.random()<a&&(n.fillStyle=Math.random()<.8?`rgba(255,${180+y(40)|0},110,${y(.25,.8)})`:"rgba(150,200,255,.5)",n.fillRect(l,o,6,8))},xE={city:(n,e,t)=>{rl(n,e,t,[[0,"#070a14"],[.55,"#141c2b"],[.86,"#2b3546"],[1,"#3a3b45"]]),Zv(n,e,t,715,250),Hc(n,e,150,60,620,"rgba(12,16,27,.22)","rgba(66,82,108,.09)");for(let i=0;i<20;i++)Vc(n,t,i*54-20,y(40,72),y(600,760),"#141b28",.07);for(let i=0;i<16;i++)Vc(n,t,i*68-20,y(48,80),y(690,820),"#0f1520",.11);Vc(n,t,405,214,452,"#111724",.3),n.fillStyle="#0d121d",n.fillRect(440,424,144,30),n.fillRect(508,330,6,96),n.fillStyle="#ff4a3a",n.beginPath(),n.arc(511,330,5,0,7),n.fill()},tunnel:(n,e,t)=>{rl(n,e,t,[[0,"#050505"],[1,"#0a0807"]])},bridge:(n,e,t)=>{rl(n,e,t,[[0,"#060b16"],[.5,"#13233a"],[.74,"#2c4a66"],[.8,"#54707f"],[.805,"#0d1a26"],[1,"#132433"]]),Zv(n,e,t,330,330,.9),Hc(n,e,190,40,700,"rgba(10,18,32,.26)","rgba(96,124,150,.10)");for(let i=0;i<30;i++)Vc(n,824,i*36-20,y(18,40),y(760,806),"#0c1622",.1);for(let i=0;i<240;i++)n.fillStyle=`rgba(150,190,215,${y(.03,.16)})`,n.fillRect(y(e),y(828,t),y(10,70),1.5)},suburb:(n,e,t)=>{rl(n,e,t,[[0,"#0b1430"],[.45,"#27325c"],[.72,"#59527e"],[.88,"#9a6a7c"],[1,"#c78f78"]]);for(let i=0;i<130;i++)n.fillStyle=`rgba(255,255,255,${y(.1,.7)})`,n.fillRect(y(e),y(480),2,2);Hc(n,e,80,240,760,"rgba(26,28,58,.26)","rgba(190,130,150,.10)");for(let i=0;i<3;i++){n.fillStyle=["#2c2c4a","#20223c","#15182c"][i],n.beginPath(),n.moveTo(0,t);for(let s=0;s<=e;s+=8)n.lineTo(s,780+i*48-34*Math.sin(s/140+i*2)-15*Math.sin(s/47+i)-(i?y(9):0));n.lineTo(e,t),n.fill()}},base:(n,e,t)=>{rl(n,e,t,[[0,"#3a5684"],[.36,"#7f8fae"],[.6,"#e0a98a"],[.74,"#ffcf86"],[.82,"#fff0c4"],[.9,"#ffdc9a"],[1,"#d99a68"]]);let i=n.createRadialGradient(560,830,0,560,830,420);i.addColorStop(0,"rgba(255,255,236,1)"),i.addColorStop(.1,"rgba(255,248,206,1)"),i.addColorStop(.13,"rgba(255,228,160,.65)"),i.addColorStop(1,"rgba(255,190,110,0)"),n.fillStyle=i,n.fillRect(0,0,e,t),Hc(n,e,60,300,720,"rgba(190,110,100,.13)","rgba(255,226,180,.16)");for(let s=0;s<3;s++){n.fillStyle=["#a98a86","#7d6c74","#4d4a55"][s],n.beginPath(),n.moveTo(0,t);for(let r=0;r<=e;r+=6)n.lineTo(r,856+s*30-40*Math.sin(r/170+s*2.3)-16*Math.sin(r/52+s)-(s>1?y(12):0));n.lineTo(e,t),n.fill()}},depot:(n,e,t)=>{rl(n,e,t,[[0,"#24355e"],[.4,"#6a5a86"],[.62,"#d17a5c"],[.76,"#ffb95e"],[.82,"#ffe6a6"],[.9,"#ffc873"],[1,"#c8794c"]]);let i=n.createRadialGradient(512,800,0,512,800,300);i.addColorStop(0,"rgba(255,252,226,1)"),i.addColorStop(.16,"rgba(255,240,180,1)"),i.addColorStop(.2,"rgba(255,214,130,.6)"),i.addColorStop(1,"rgba(255,170,90,0)"),n.fillStyle=i,n.fillRect(0,0,e,t),Hc(n,e,46,360,740,"rgba(150,70,80,.2)","rgba(255,210,150,.16)");for(let s=0;s<30;s++)Vc(n,t,s*36-20,y(20,44),y(850,930),"#3c2a3c",0)}},Vg={city:{fog:"#141d2a",near:12,far:58,hemi:["#8fb0d8","#2a2420",1.15],moon:["#a9c6f2",2.3,[-6,12,8]],back:["#ffb070",1,[3,5,-12]],env:.62,exp:1.42,rain:1,wind:0,wet:1,lamp:["#ffb866",12],torch:0},tunnel:{fog:"#0b0908",near:6,far:46,hemi:["#8a7360","#241a14",1],moon:["#ffc79a",.75,[-2,14,7]],back:["#ff5a30",.9,[0,4,-14]],env:.34,exp:1.5,rain:0,wind:.12,wet:.5,lamp:["#ff8a48",30],torch:90},bridge:{fog:"#22384c",near:13,far:66,hemi:["#9cc0de","#26323c",1.35],moon:["#c2dcf6",2.6,[-8,11,4]],back:["#7fa8c8",.9,[4,5,-12]],env:.7,exp:1.38,rain:1.5,wind:1,wet:1,lamp:["#ffd9a0",14],torch:14},suburb:{fog:"#4d4866",near:15,far:72,hemi:["#b0aee0","#3a3026",1.5],moon:["#d9c2ea",1.9,[7,10,6]],back:["#ff9a78",1.7,[-4,4,-14]],env:.75,exp:1.3,rain:0,wind:.25,wet:.12,lamp:["#ffc07a",15],torch:8,leaves:1},base:{fog:"#cfa98c",near:26,far:120,hemi:["#ffe3c4","#4a4438",1.5],moon:["#ffdcae",2.6,[7,9,-10]],back:["#ffc27a",2.2,[2,5,-16]],env:.8,exp:1.16,rain:0,wind:.12,wet:0,lamp:["#ffe6b8",0],torch:0},depot:{fog:"#4a3a3c",near:16,far:84,hemi:["#b9a8a8","#33302e",1.35],moon:["#e6d8d4",1.7,[-5,13,7]],back:["#ffa458",3.4,[1,5,-16]],env:.7,exp:1.28,rain:0,wind:0,wet:0,lamp:["#fff0d0",22],torch:0}},$v={h_hotel:["GRAV|HOTEL","THE GRIEF","HOTEL|PLAGA"],h_bar:["DEADDYS|SOFTBAR","LAST|BRAIN","HJERNEKOK","BL\xC5MERKE"],h_cafe:["D\xD8DT|BR\xD8D","KAFFE-|BEINERIET","TERROR-|CAFEEN"],h_apotek:["VIRUS-|APOTEK","APOTEK 0","SMERTE-|APOTEK"],h_kino:["KLINGEN-|BLOD","GRIMLE|KINO","KOLLAPSEUM"],h_flats:["LIKFUGLEN","LUMPA"]},vE={h_hotel:'900 $px "Arial Narrow","Roboto Condensed",Arial,sans-serif',h_bar:'italic 900 $px "Trebuchet MS","Segoe UI",Arial,sans-serif',h_cafe:'italic 700 $px Georgia,"Times New Roman",serif',h_apotek:"700 $px Arial,Helvetica,sans-serif",h_kino:'900 $px Impact,"Arial Black",sans-serif',h_flats:'italic 700 $px "Segoe Script","Snell Roundhand",Georgia,serif'};function _E(n,e,t){return Bi(512,224,(i,s,r)=>{i.fillStyle="#0b0a0d",i.fillRect(0,0,s,r),i.strokeStyle="#2b2830",i.lineWidth=10,i.strokeRect(5,5,s-10,r-10);let a=e.split("|"),o=s-70,c=a.length>1?94:118,h=u=>vE[n].replace("$",u);i.font=h(c);let f=Math.max(...a.map(u=>i.measureText(u).width));if(f>o&&(c=Math.floor(c*o/f)),i.font=h(c),i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",n==="h_kino")for(let u=0;u<22;u++)for(let d of[22,r-22])i.fillStyle=u%7===3?"#4a3a20":"#ffe2a0",i.beginPath(),i.arc(26+u*(s-52)/21,d,6,0,7),i.fill();else i.strokeStyle=t,i.lineWidth=4,i.shadowColor=t,i.shadowBlur=16,i.strokeRect(20,20,s-40,r-40);a.forEach((u,d)=>{let p=r/2+(d-(a.length-1)/2)*c*.98+c*.04;i.shadowColor=t,i.shadowBlur=22,i.strokeStyle=t,i.lineWidth=c*.1,i.strokeText(u,s/2,p),i.shadowBlur=12,i.fillStyle="#fff6ea",i.fillText(u,s/2,p)}),i.shadowBlur=0})}var ad={h_hotel:"#ff4a3a",h_bar:"#55e0c0",h_cafe:"#ffa040",h_apotek:"#50d870",h_kino:"#ff5aa0",h_flats:"#7ab8ff"},yE=/^(car_|bus_|barrier|drum|tyres|pump|bin$|postbox|trash)/,Qv=Bi(1024,654,(n,e,t)=>{let i=e/2,s=t/3,r=["#d8d2c2","#b3322a","#2f8f86","#d0a02c","#c9c6bd","#b3322a"];["THEY HEAR|YOU","HOLD|THE LINE","WAIT FOR|THE BUS","DEPOT|3 STOPS","DO NOT|OPEN","11 INSIDE"].forEach((o,l)=>{let c=o.split("|"),h=l%2*i,f=(l>>1)*s;n.save(),n.beginPath(),n.rect(h+3,f+3,i-6,s-6),n.clip(),n.translate(h+i/2,f+s*.44),n.rotate([-.04,.03,-.02,.05,-.05,.02][l]),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round";let u=c.length>1?74:92,d=_=>`900 ${_}px "Marker Felt","Segoe Print","Bradley Hand","Arial Narrow",Arial,sans-serif`;n.font=d(u);let p=Math.max(...c.map(_=>n.measureText(_).width));p>i-70&&(u=Math.floor(u*(i-70)/p)),n.font=d(u),c.forEach((_,b)=>{let m=(b-(c.length-1)/2)*u*.96;n.globalAlpha=.3,n.shadowColor=n.strokeStyle=n.fillStyle=r[l],n.shadowBlur=20,n.lineWidth=u*.12,n.strokeText(_,0,m),n.globalAlpha=.88,n.shadowBlur=5,n.lineWidth=u*.05,n.strokeText(_,0,m),n.fillText(_,0,m);let v=n.measureText(_).width;n.shadowBlur=0;for(let S=0;S<4;S++){let w=y(-.45,.45)*v,R=y(12,46);n.globalAlpha=.7,n.fillRect(w,m+u*.25,3,R),n.beginPath(),n.arc(w+1.5,m+u*.25+R,2.6,0,7),n.fill()}}),n.restore()}),n.globalCompositeOperation="destination-out";for(let o=0;o<900;o++)n.globalAlpha=y(.2,.8),n.fillRect(y(e),y(t),y(1,7),y(1,4));n.globalCompositeOperation="source-over",n.globalAlpha=1}),ME=Bi(512,346,(n,e,t)=>{n.fillStyle="#a5a296";for(let s=0;s<5;s++)n.fillRect(e*(.045+s*.2),6,e*.11,t-12);n.globalCompositeOperation="destination-out";for(let s=0;s<5200;s++)n.globalAlpha=y(.15,.75),n.beginPath(),n.ellipse(y(e),y(t),y(.4,1.7),y(.6,3.4),0,0,7),n.fill();for(let s=0;s<9;s++){n.globalAlpha=.8,n.lineWidth=y(1,3);let r=y(e),a=0;for(n.beginPath(),n.moveTo(r,a);a<t;)r+=y(-22,22),a+=y(8,30),n.lineTo(r,a);n.stroke()}let i=n.createLinearGradient(0,0,e,0);[[0,.1],[.25,.6],[.4,.2],[.62,.65],[.8,.15],[1,.4]].forEach(([s,r])=>i.addColorStop(s,`rgba(0,0,0,${r})`)),n.globalAlpha=1,n.fillStyle=i,n.fillRect(0,0,e,t)}),SE=Bi(64,64,(n,e)=>{let t=n.createImageData(e,e),i=s=>{let r=Math.min(1,(1-Math.abs(s/(e-1)*2-1))/.42);return r*r*(3-2*r)};for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.data[(s*e+r)*4+3]=215*i(r)*i(s);n.putImageData(t,0,0)}),t_=()=>new en({name:"under",side:At,map:SE,color:"#000",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n_=()=>new Nn({name:"crossing",side:At,map:ME,transparent:!0,depthWrite:!1,roughness:.55}),i_=()=>(Qv.flipY=!1,new Nn({name:"tags",side:At,map:Qv,transparent:!0,depthWrite:!1,roughness:.8}));function Wg(n,e,t,i,s,r,a){let o=s-e,l=r-t;if(o*o+l*l>90)return!1;let c=Math.cos(i),h=Math.sin(i),f=o*c-l*h,u=o*h+l*c;return f>n.min.x-a&&f<n.max.x+a&&u>n.min.z-a&&u<n.max.z+a}function s_(n,e){class t{constructor(f,u,d){this.items=[],this.meshes=[],this.box=new zn,n[f].updateMatrixWorld(!0);let p=new ke().copy(n[f].matrixWorld).invert();n[f].traverse(_=>{if(!_.isMesh)return;let b=_.geometry.clone();b.applyMatrix4(new ke().multiplyMatrices(p,_.matrixWorld));let m=new Kn(b,_.material,u);m.frustumCulled=!1,m.receiveShadow=!0,m.count=0,d.add(m),b.computeBoundingBox(),_.material.name!=="under"?this.box.union(b.boundingBox):m.renderOrder=1,this.meshes.push(m)})}flush(){let f=0;for(let u of this.items)if(!u.off){Yv.setFromAxisAngle(mE,u.ry),jv.compose(gE.set(u.x,u.y,u.z),Yv,bE.setScalar(u.s||1));for(let d of this.meshes)d.setMatrixAt(f,jv);f++}for(let u of this.meshes)u.count=f,u.instanceMatrix.needsUpdate=!0}}class i{constructor(f){this.name=f,this.root=new Vt,this.inst={},this.scroll=[],this.solids=[],this.lamps=[],e.add(this.root),this.sky=Bi(1024,1024,xE[f]),l[f](this),this.glows=[];for(let u of this.scroll)for(let[d,p,_,b]of u.parts||[])d.userData.glow&&this.glows.push({x:p,y:_,z:()=>u.it.z+b,c:d.userData.glow.c,r:d.userData.glow.r,k:()=>u.it.off?0:(d.userData.glow.r>1,1.5)});this.root.visible=!1}put(f,u,d,p={}){let _=this.inst[f]||=new t(f,40,this.root);for(let[b,m,v,S]of u){let w={x:b,z:m,y:p.y??(p.flat?.002:Math.abs(b)>1.9?.13:.002),ry:v||0,s:S||1,big:p.big};_.items.push(w),this.scroll.push({it:w,span:d,parts:p.parts?p.parts(b):null}),yE.test(f)&&this.solids.push({it:w,box:_.box})}}hit(f,u,d){return this.solids.some(p=>!p.it.off&&Wg(p.box,p.it.x,p.it.z,p.it.ry,f,u,d))}fx(f){return f.renderOrder=3,this.root.add(f),f}lamp(f,u,d,p=0){this.lamps.push({it:f,x:u,y:d,dz:p})}move(f,u,d){for(let p of this.scroll){let _=p.it;if(_.z+=f,_.z>ki&&p.span<1e8&&(_.z-=p.span),d||(_.off=_.big&&u!==null&&_.x<0&&Math.abs(_.z-u)<_.big),p.parts)for(let[b,m,v,S]of p.parts)b.position.set(m,v,_.z+S),b.visible=!_.off}for(let p in this.inst)this.inst[p].flush()}}let s=(h,f,u,d,p)=>{let _=new ht(Vs,al(Ai,f,p));return _.scale.set(u,1,d),h.fx(_)},r=(h,f,u,d,p)=>{let _=new ht(Vs,al(od,f,p));return _.scale.set(u,1,d),h.fx(_)},a=(h,f,u,d)=>{let p=new dn(Ws(Ai,f,d));return p.scale.set(u,u,1),p.userData.glow={c:new we(f),r:u>3?1.1:.5},h.fx(p)},o=(h,f,u,d,p,_=.13)=>{let b=Jv(p,.17);h.inst.lamp=new t("lamp",12,h.root);for(let m=0;m<d;m++){let v=m%2?1:-1,S={x:v*f,y:_,z:20-m*u,ry:v<0?Math.PI/2:-Math.PI/2,s:1},w=v*(f-1.15),R=h.fx(new ht(new Oo(1.9,4.1,20,1,!0),b));h.inst.lamp.items.push(S),h.lamp(S,w,3.9),h.scroll.push({it:S,span:u*d,parts:[[s(h,p,5.2,5.2,.3),w,.16,0],[r(h,p,1,7.5,.4),w*.8,.17,2.2],[a(h,p,2.3,.75),w,4.2,0],[R,w,2.15,0]]})}},l={city(h){h.put("street",Array.from({length:8},(_,b)=>[0,ki-6-12*b]),96,{y:0});let f=["h_hotel","h_bar","h_cafe","h_apotek","h_flats","h_kino"],u=[[0,2,4,1,3,5,0,2,1],[3,5,1,0,2,4,3,1,5]],d=9.35,p={};[-1,1].forEach((_,b)=>{for(let m=0;m<9;m++){let v=f[u[b][m]],S=ki-2-m*d-(b?3.5:0);h.put(v,[[_*5.2,S,_<0?Math.PI/2:-Math.PI/2]],d*9,{big:7.6,parts:()=>{if(!ad[v])return null;let w=_<0?-3.5:3.5,R=a(h,ad[v],4.6,.3),M=p[v]=(p[v]??-1)+1,x=h.fx(new ht(new In(2.5,1.09),new en({map:_E(v,$v[v][M%$v[v].length],ad[v]),side:At}))),E=(M+b)%3===0;x.renderOrder=0;let P=h.fx(new ht(x.geometry,x.material));return P.renderOrder=0,P.rotation.y=Math.PI,x.material.side=$i,x.onBeforeRender=P.onBeforeRender=()=>{let L=performance.now()/1e3+M*3.1;x.material.color.setScalar(E&&Math.sin(L*2.3)+Math.sin(L*5.1)>1.2&&Math.sin(L*61)>-.2?.25:2.6)},[[r(h,ad[v],1.5,8,.32),_*3,.15,w+1.4],[R,_*4,5.5,w],[x,_*4.02,5.4,w+.14],[P,_*4.02,5.4,w-.14]]}})}}),o(h,3.75,10.5,8,"#ffb45e"),h.put("car_red",[[4.05,-27,.12]],92),h.put("car_taxi",[[-4,-61,3.3]],92),h.put("car_blue",[[-4.05,-12,3.02]],92),h.put("car_van",[[4,-49,.2]],92),h.put("bags",[[4.35,-12.6,.4],[-3.85,-33,2],[4.2,-66,1.1],[-4.5,-3.6,4]],92),h.put("boxes",[[-4.35,-41,.5],[4.45,-33.6,2.4]],92),h.put("trolley",[[3.5,-43.6,.7],[-3.6,-18.6,2.3]],92),h.put("suitcase",[[-3.85,-51.2,.6],[3.8,-21.4,2.2]],92),h.put("rubble",[[-4.3,-56,.3],[4.4,-3,1.9]],92),h.put("cone",[[3,-41.6],[-2.9,-66.8,1]],92),h.put("litter1",[[.4,-18,.4],[-3.6,-8,1.2],[-.5,-51,2.6],[3.6,-57,.2]],92),h.put("litter2",[[-.5,-35,1],[3.7,-30.6,.3],[.5,-65,2.2],[-3.7,-27,.8]],92),h.put("grate",[[1.6,-14],[-1.6,-44]],92,{flat:1}),h.put("zebra",[[0,-26]],92,{flat:1}),h.put("wires",[[0,-9],[0,-32,Math.PI],[0,-55],[0,-78,Math.PI]],92,{y:0}),h.put("bin",[[4.3,-7,-1.57],[-4.35,-24,1.57],[4.3,-58,-1.57]],92),h.put("hydrant",[[-3.45,-3],[3.45,-36],[-3.45,-53,2]],92),h.put("bike",[[4.25,-17,.35],[-4.3,-47,2.8]],92),h.put("barrier",[[-4.2,-68,1.2],[4.1,-40,-1.1]],92),h.put("manhole",[[-.9,-6],[1.1,-31,1],[-1.2,-55,2]],92,{flat:1})},tunnel(h){let f=Array.from({length:8},(u,d)=>[0,ki-6-12*d]);h.put("tunnel",f,96,{y:0});for(let u of h.scroll)for(let d of[-1,1]){let p=d*-3,_=d*4.5;u.parts=[...u.parts||[],[s(h,"#ff7a38",4.6,5,.34),_*.82,.05,p],[r(h,"#ff8a48",.9,7,.34),_*.6,.06,p+1.6],[a(h,"#ff8a50",2,.8),d*4.55,3.7,p]],h.lamp(u.it,d*4,3.5,p)}h.put("car_blue",[[-3.95,-16,3]],92,{y:.002}),h.put("car_burnt",[[4,-55,.15]],92,{y:.002}),h.put("car_taxi",[[4,-33,-.2]],92,{y:.002}),h.put("trolley",[[-3.6,-29,.9]],92,{y:.002}),h.put("suitcase",[[3.85,-41.5,.5],[-3.85,-9.6,2]],92,{y:.002}),h.put("bags",[[3.8,-25,1]],92,{y:.002}),h.put("cone",[[3.1,-28.8],[2.9,-59,1],[-3.1,-46]],92,{y:.002}),h.put("rubble",[[-3.9,-54,.8],[4,-14,2]],92,{y:.002}),h.put("litter1",[[.5,-14,.6],[-2.6,-37,2],[2.4,-64,1]],92,{y:.002}),h.put("litter2",[[-1.4,-22,.2],[1.6,-46,1.7]],92,{y:.002}),h.put("barrier",[[-3.7,-44,.5],[3.8,-8,-.6]],92,{y:.002}),h.put("drum",[[3.7,-20],[4.1,-20.6],[-3.9,-62],[3.9,-68]],92,{y:.002}),h.put("manhole",[[.9,-24],[-1.1,-50]],92,{flat:1})},bridge(h){h.put("bridge",Array.from({length:8},(v,S)=>[0,ki-6-12*S]),96,{y:0}),h.put("tower",[[0,-8],[0,-56]],96,{y:0}),h.put("cable",[[0,16],[0,-32]],96,{y:0});let f=[];for(let v=0;v<13;v++)for(let S of[-1,1])f.push([S*(4.28+y(-.05,.05)),ki-3-v*7.1-(S>0?3:0),(S<0?Math.PI:0)+y(-.05,.05)]);let u=[[-3.1,-15.5,.07],[3.1,-50,-.07]],d=["car_taxi","car_blue","car_van","car_red","car_burnt","car_blue","car_taxi","car_red"],p=f.filter((v,S)=>S%3!==2),_={};p.forEach((v,S)=>(_[d[S%d.length]]||=[]).push(v));for(let v in _)h.put(v,_[v],92.3,{y:.002,big:6.6});let b=f.filter((v,S)=>S%3===2&&S%9!==5),m=(v,S,w)=>h.put(v,b.filter((R,M)=>M%3===S).map(([R,M])=>[R-Math.sign(R)*w,M+.6,y(6)]),92.3,{y:.002,big:6.6});m("suitcase",0,.3),m("trolley",1,.2),m("boxes",2,.1),m("bags",1,-.2),h.put("litter1",[[-1,-12,1],[1.2,-36,.3],[.2,-62,2]],92.3,{y:.002}),h.put("litter2",[[1,-24,2],[-1.2,-48,.6]],92.3,{y:.002}),h.put("barrier",f.filter((v,S)=>S%9===5).map(([v,S])=>[v,S,1.4]),92.3,{y:.002,big:6.6});for(let v of h.scroll)if(v.it.big&&y()<.45){let S=v.it.ry>1?-1:1;v.parts=[[a(h,"#ff3a24",1.1,.8),v.it.x,.85,S>0?-2.2:2.2],[r(h,"#ff4a30",1.2,4,.28),v.it.x*.8,.03,3]]}o(h,5,12,8,"#ffd9a0",.4),h.sea=new ht(new In(260,260).rotateX(-Math.PI/2),new Nn({color:"#0d2030",roughness:.28,metalness:.1})),h.sea.position.y=-14,h.root.add(h.sea)},suburb(h){h.put("lawn",Array.from({length:8},(b,m)=>[0,ki-6-12*m]),96,{y:0});let f=["v_red","v_white","v_yellow"];[-1,1].forEach((b,m)=>{for(let v=0;v<7;v++)h.put(f[(v*2+m)%3],[[b*8.2,ki-6-v*13.7-(m?6:0),b<0?Math.PI/2:-Math.PI/2]],95.9,{y:.12,big:9})});let u=[],d=[],p=[],_=[];for(let b=0;b<24;b++)for(let m of[-1,1]){let v=ki-2-b*4;(b+(m>0?1:0))%7!==3&&(((b>>2)+(m>0?1:0))%3===2?d.push([m*3.75,v,Math.PI/2]):u.push([m*3.7,v,Math.PI/2]))}h.put("fence",u,96,{y:.12,big:6}),h.put("hedge",d,96,{y:.1,big:6});for(let b=0;b<7;b++)p.push([(b%2?1:-1)*y(5.2,6.2),ki-9-b*13.7,y(6),y(.8,1.1)]),_.push([(b%2?-1:1)*y(5.4,6.4),ki-3-b*13.7,y(6),y(.8,1.15)]);h.put("tree",p,95.9,{big:5}),h.put("tree2",_,95.9,{big:5}),h.put("postbox",[[-3.42,-4],[3.42,-19],[-3.42,-33],[3.42,-52]],96),h.put("trash",[[3.42,-9],[-3.42,-22],[-3.42,-46],[3.42,-60]],96),h.put("car_blue",[[-1.95,-46,.12]],96,{y:.002}),h.put("suitcase",[[4.5,-43,.7],[-4.6,-14,2]],96),h.put("boxes",[[-4.7,-57,.4],[4.7,-26,2]],96),h.put("bags",[[4.4,-8,.5],[-4.5,-47.6,2]],96),h.put("litter1",[[.4,-24,.5],[-.4,-61,2]],96),h.put("litter2",[[-.5,-38,1]],96),h.put("grate",[[1.6,-33],[-1.6,-6]],96,{flat:1}),h.put("zebra",[[0,-52]],96,{flat:1}),h.put("bike",[[3.1,-28,1.3],[-3.2,-64,1.8]],96),o(h,3.2,16,6,"#ffc07a")},base(h){let f=(m,v,S=0)=>h.put(m,v,1e9,{y:S});f("b_field",Array.from({length:14},(m,v)=>[0,-18+12*v])),f("b_yard",[0,1,2,3,4].flatMap(m=>[-18,0,18].map(v=>[v,-30-12*m])),-.01);let u=[];for(let m=0;m<7;m++)for(let v of[-1,1])u.push([v*(6.2+4*m),-24]);f("b_wall",u),f("b_posts",[[0,-24]]),f("b_tower",[[-7.4,-28.2,0],[7.4,-28.2,0]]),f("b_tent",[[-9.6,-40,Math.PI/2],[9.8,-42,-Math.PI/2],[-10.4,-50,Math.PI/2],[10.4,-52,-Math.PI/2],[-9.8,-60,Math.PI/2]]),f("b_truck",[[5.6,-34,.35],[-6.2,-66,2.9],[2.2,-70,3.3]]),f("b_sand",[[-5.6,-20.6,.1],[5.8,-20.4,-.12],[-4.6,-33,1.4],[7,-47.6,1.5]]),f("b_crate",[[-5.4,-36.2,.4],[-5.9,-37.8,1.3],[6,-49,.2]]),f("b_mast",[[-6.6,-45],[7.4,-56]]),f("b_pole",[[3.6,-61]]),f("tree",[[-9,2,1,1.2],[10,-8,2,1.1],[-12,26,.4,1.3],[8.5,20,4,1],[-8,48,3,1.1],[11,44,5,1.2]]),f("tree2",[[8,34,1,1.1],[-10,-10,2,1],[-9.5,62,2,1.2],[9.5,64,3,1]]),f("car_red",[[6.2,9,1.2]]),f("car_blue",[[-5.9,31,.5]]),h.leaf=[["b_leafL",-3.3],["b_leafR",3.3]].map(([m,v])=>{let S=n[m].clone();return S.position.set(v,0,-24),h.root.add(S),S});let d=new ht(new In(6,1.3),new Nn({roughness:.7,map:Bi(1024,222,(m,v,S)=>{m.fillStyle="#e9e4d2",m.fillRect(0,0,v,S),m.strokeStyle="#2c3322",m.lineWidth=12,m.strokeRect(12,12,v-24,S-24),m.fillStyle="#2c3322",m.font='900 118px "Arial Narrow","Roboto Condensed",Arial,sans-serif',m.textAlign="center",m.textBaseline="middle",m.fillText("SAFE ZONE",v/2,92),m.font='700 42px "Arial Narrow",Arial,sans-serif',m.fillText("SURVIVORS THIS WAY",v/2,176);for(let w=0;w<60;w++)m.fillStyle=`rgba(90,60,34,${y(.04,.2)})`,m.fillRect(y(v),y(S),y(2,8),y(8,60))})}));d.position.set(0,7.55,-23.66),h.root.add(d);let p=new ht(new In(2.4,1.5,14,4),new Nn({side:At,roughness:.9,map:Bi(352,256,(m,v,S)=>{m.fillStyle="#ba1f2e",m.fillRect(0,0,v,S),m.fillStyle="#f4f1ea",m.fillRect(96,0,64,S),m.fillRect(0,96,v,64),m.fillStyle="#1c2d5a",m.fillRect(112,0,32,S),m.fillRect(0,112,v,32)})}));p.position.set(4.85,7.4,-61),h.root.add(p);let _=p.geometry.attributes.position,b=_.array.slice();h.wave=m=>{for(let v=0;v<_.count;v++){let S=b[v*3]+1.2;_.setZ(v,Math.sin(S*3.1-m*5.5)*.12*S),_.setY(v,b[v*3+1]-.05*S*S+.03*Math.sin(S*2-m*4))}_.needsUpdate=!0},h.halos=[-1,1].map(m=>{let v=a(h,"#ffe9c0",2,.8);return v.position.set(m*7.4,8.75,-26.1),v})},depot(h){h.put("hall",Array.from({length:8},(d,p)=>[0,ki-6-12*p]),96,{y:0});for(let d of h.scroll)for(let p of[-1,1]){let _=h.fx(new ht(new Oo(3.2,8.4,20,1,!0),h.cm||=Jv("#ffe6c0",.1)));d.parts=[...d.parts||[],[s(h,"#ffe6c0",7,7,.16),p*4.5,.02,0],[_,p*4.5,4.3,0]],h.lamp(d.it,p*4,6.5)}let f=[],u=[];for(let d=0;d<8;d++)for(let p of[-1,1])((d+(p>0))%2?f:u).push([p*6,ki-6-d*11.6-(p>0?4:0),p<0?.12:Math.PI-.12]);h.put("bus_blue",f,92.8,{y:0,big:8}),h.put("bus_green",u,92.8,{y:0,big:8}),h.put("pump",[[-3.75,-16],[3.8,-46]],92,{y:0}),h.put("tyres",[[4,-9,.4],[-4,-31,2],[3.9,-34],[-4.2,-60,1]],92,{y:0}),h.put("drum",[[-3.7,-10],[-3.9,-10.8],[3.8,-23],[3.7,-61]],92,{y:0}),h.put("pallet",[[3.8,-15,.2],[-3.8,-24,1.7],[3.8,-53,.1],[-3.8,-49,1.4]],92,{y:0}),h.put("cone",[[3.3,-28],[-3.3,-38]],92,{y:0}),h.put("litter1",[[-.4,-20,1],[.6,-48,2]],92,{y:0}),h.gate=n.gate.clone(),h.gate.position.set(0,0,-60),h.root.add(h.gate)}},c={};return h=>c[h]||=new i(h)}var r_=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),S=0;S<m.length;++S){var w=m.charCodeAt(S);v[S]=w>96?w-97:w>64?w-39:w+4}for(var R=0,S=0;S<m.length;++S)v[R++]=v[S]<60?i[v[S]]:(v[S]-60)*64+v[++S];return v.buffer.slice(0,R)}function l(m,v,S,w,R,M,x){var E=m.exports.sbrk,P=w+3&-4,L=E(P*R),O=E(M.length),k=new Uint8Array(m.exports.memory.buffer);k.set(M,O);var F=v(L,w,R,O,M.length);if(F==0&&x&&x(L,P,R),S.set(k.subarray(L,L+w*R)),E(L-E(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function d(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(S){var w=S.data;v.pending-=w.count,v.requests[w.id][w.action](w.value),delete v.requests[w.id]},v}function p(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+b.name+";"+l.toString()+b.toString(),S=new Blob([v],{type:"text/javascript"}),w=URL.createObjectURL(S),R=f.length;R<m;++R)f[R]=d(w);for(var R=m;R<f.length;++R)f[R].object.postMessage({});f.length=m,URL.revokeObjectURL(w)}function _(m,v,S,w,R){for(var M=f[0],x=1;x<f.length;++x)f[x].pending<M.pending&&(M=f[x]);return new Promise(function(E,P){var L=new Uint8Array(S),O=++u;M.pending+=m,M.requests[O]={resolve:E,reject:P},M.object.postMessage({id:O,count:m,size:v,source:L,mode:w,filter:R},[L.buffer])})}function b(m){var v=m.data;self.ready.then(function(S){if(!v.id)return self.close();try{var w=new Uint8Array(v.count*v.size);l(S,S.exports[v.mode],w,v.count,v.size,v.source,S.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:w},[w.buffer])}catch(R){self.postMessage({id:v.id,count:v.count,action:"reject",value:R})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,v,S,w,R){l(r,r.exports.meshopt_decodeVertexBuffer,m,v,S,w,r.exports[c[R]])},decodeIndexBuffer:function(m,v,S,w){l(r,r.exports.meshopt_decodeIndexBuffer,m,v,S,w)},decodeIndexSequence:function(m,v,S,w){l(r,r.exports.meshopt_decodeIndexSequence,m,v,S,w)},decodeGltfBuffer:function(m,v,S,w,R,M){l(r,r.exports[h[R]],m,v,S,w,r.exports[c[M]])},decodeGltfBufferAsync:function(m,v,S,w,R){return f.length>0?_(m,v,S,h[w],c[R]):a.then(function(){var M=new Uint8Array(m*v);return l(r,r.exports[h[w]],M,m,v,S,r.exports[c[R]]),M})}}})();var ie=n=>document.getElementById(n),gt=(n,e,t)=>Math.min(t,Math.max(e,n)),Ge=(n,e,t,i)=>e+(n-e)*Math.exp(-t*i),Ye=(n,e,t)=>n+(e-n)*t,bn=n=>(n=gt(n,0,1),n*n*(3-2*n)),wE=1.25,Xt=n=>(n-2)*wE,Gi=Gn,Ln=matchMedia("(pointer: coarse)").matches,Rr=.1,T_=ie("view"),On=new Rf({canvas:T_,antialias:!0,powerPreference:"high-performance"});On.toneMapping=cc;On.shadowMap.enabled=!0;On.shadowMap.type=Ca;var Qg=Gv(On),Re=new kr,Dt=new yn(50,1,.3,190);Re.fog=new Vl("#141d2a",12,58);Re.background=new we("#141d2a");var Sd=new ic("#fff","#222",1),Pi=new qr("#fff",2);Pi.target.position.set(0,0,-4);Pi.castShadow=!0;Pi.shadow.mapSize.set(Ln?1024:2048,Ln?1024:2048);Object.assign(Pi.shadow.camera,{left:-8,right:8,top:13,bottom:-12,near:1,far:34});Pi.shadow.bias=-.0012;Pi.shadow.normalBias=.03;var wd=new qr("#fff",1),St=new Wr("#ffcf86",0,14,1.6),ws=new Ra("#ffe9c4",0,34,.42,.6,1.3),x0=[0,1].map(()=>{let n=new Wr("#ffb866",16,12,1.7);return Re.add(n),n});ws.position.set(0,1.7,0);Re.add(Sd,Pi,Pi.target,wd,St,ws,ws.target);var A_=Bi(256,256,(n,e)=>{for(let t=0;t<46;t++){let i=y(6.3),s=y(70),r=y(22,54),a=e/2+Math.cos(i)*s,o=e/2+Math.sin(i)*s,l=n.createRadialGradient(a,o,0,a,o,r);l.addColorStop(0,"rgba(255,255,255,.12)"),l.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=l,n.fillRect(0,0,e,e)}}),TE=Bi(1024,512,n=>{n.fillStyle="#fff";let e=(s,r,a,o=y(.75,1.2),l=y(3))=>{n.beginPath(),n.ellipse(s,r,Math.max(.4,a),Math.max(.4,a*o),l,0,7),n.fill()},t=(s,r)=>{n.save(),n.beginPath(),n.rect(s%4*256+2,(s>>2)*256+2,252,252),n.clip(),n.translate(s%4*256+128,(s>>2)*256+128),r(),n.restore()},i=(s,r,a,o)=>{for(let l=0;l<s;l++){let c=y(6.3),h=y(34);e(Math.cos(c)*h,Math.sin(c)*h,y(12,34))}for(let l=0;l<r;l++){let c=y(6.3),h=y(45,a);e(Math.cos(c)*h,Math.sin(c)*h,y(1.5,o)*(1.25-h/150))}};t(0,()=>i(13,46,118,8)),t(1,()=>{i(9,20,110,6);for(let s=0;s<11;s++){let r=s*.571+y(.3),a=y(58,112);n.lineWidth=y(3,8),n.strokeStyle="#fff",n.lineCap="round",n.beginPath(),n.moveTo(Math.cos(r)*22,Math.sin(r)*22),n.lineTo(Math.cos(r)*a,Math.sin(r)*a),n.stroke(),e(Math.cos(r)*a,Math.sin(r)*a,y(4,9))}}),t(2,()=>{for(let s=0;s<4;s++){let r=y(-62,62),a=y(-62,62);for(let o=0;o<5;o++)e(r+y(-15,15),a+y(-15,15),y(8,22))}for(let s=0;s<34;s++)e(y(-112,112),y(-112,112),y(1.5,6))}),t(3,()=>{for(let s=0;s<6;s++)e(y(-12,12),104+y(-10,8),y(8,16));for(let s=0;s<120;s++){let r=Math.random()**.8*216,a=y(-.42,.42),o=y(1.4,8.5)*(1.1-r/300);e(Math.sin(a)*r,104-Math.cos(a)*r,o*y(1.2,2.6),y(.3,.6),a-Math.PI/2)}}),t(4,()=>{let s=0;for(let r=112;r>-112;r-=5)s+=y(-2.2,2.2),e(s,r,Math.max(1.6,15*((r+118)/230)**.8*y(.6,1.2))),Math.random()<.5&&e(s+y(-26,26),r+y(-8,8),y(1.2,4.5))}),t(5,()=>{for(let s=0;s<30;s++){let r=s*.21,a=52+13*Math.sin(r*3+1)+8*Math.sin(r*7);e(Math.cos(r)*a,Math.sin(r)*a*.86,y(24,38))}e(0,0,62,.9)}),t(6,()=>{for(let s=0;s<230;s++){let r=y(6.3),a=Math.random()**.7*120;e(Math.cos(r)*a,Math.sin(r)*a,y(.8,3.6))}}),t(7,()=>{for(let s=0;s<7;s++){let r=-34+s*11+y(-4,4),a=y(70,112),o=y(-112,-40);n.strokeStyle=`rgba(255,255,255,${y(.45,1)})`,n.lineWidth=y(4,13),n.lineCap="round",n.beginPath(),n.moveTo(r,a);for(let l=a;l>o;l-=16)r+=y(-4,4),n.lineTo(r,l);n.stroke()}for(let s=0;s<7;s++)e(y(-34,34),88+y(-18,18),y(12,24))})},!1),Zs=new ht(new In(170,124),new en({fog:!1,depthWrite:!1}));Zs.position.set(0,30,-112);Zs.renderOrder=-10;Re.add(Zs);var Js=new ht(Zs.geometry,new en({fog:!1,depthWrite:!1,color:"#5a6473"}));Js.position.set(0,30,96);Js.rotation.y=Math.PI;Js.renderOrder=-10;Re.add(Js);{let n=new kr;n.background=new we("#0c1220");let e=(t,i,s,r,a,o,l)=>{let c=new ht(new In(o,l),new en({color:new we(t).multiplyScalar(i),side:At}));c.position.set(s,r,a),c.lookAt(0,0,0),n.add(c)};e("#a8c4f0",7,-4,14,6,9,5),e("#ffb060",9,-9,4,-6,2,3),e("#ffb060",9,9,3,-9,2,3),e("#ff5a4a",5,8,5,-3,2.5,1.4),e("#6fe0c8",4,-8,6,-12,2.5,1.4),e("#34445e",2.2,0,3,-16,26,9),e("#ffc98a",2,0,5,16,14,3),e("#1a1512",1,0,-8,0,40,40),Re.environment=new qo(On).fromScene(n,.03).texture}var gd=["hero","walker","runner","brute","crawler","inspector","guard","bride","boss"],ei={},Xa={},ni={},e0={walker:.6,runner:3.3,brute:.7,crawler:1,inspector:.78,guard:.72,bride:.52,boss:1},a_=null,E_=!1;function R_(){return a_||=(async()=>{let n=new Yo,[e,t,i]=await Promise.all([n.loadAsync("assets/base.glb"),n.loadAsync("assets/soldier.glb"),new Vr().loadAsync("assets/soldier_1.webp")]);ei.base=e,ei.soldier=t;for(let o of[...e.scene.children])Xa[o.name]=o;let s=Math.min(8,On.capabilities.getMaxAnisotropy());e.scene.traverse(o=>{if(!o.isMesh)return;o.receiveShadow=!0;let l=o.material;for(let c of["map","normalMap","roughnessMap"])l[c]&&(l[c].anisotropy=s);["canvas","army","grass"].includes(l.name)&&(l.side=At)});for(let o of Object.keys(Xa))o.startsWith("b_")&&Xa[o].traverse(l=>{l.isMesh&&["canvas","army"].includes(l.material.name)&&(l.material.side=At)});i.flipY=!1,i.colorSpace=Pt,i.anisotropy=s;let r;t.scene.traverse(o=>{o.isMesh&&(r=o.material,r.color.setScalar(.86),o.castShadow=o.receiveShadow=!0)}),r.envMapIntensity=1.15;let a=r.clone();a.map=i,ni.soldier=[r,a],E_=!0})().catch(n=>{a_=null,console.warn(n)})}var AE=["oldman","raincoat","nurse"],EE=(new URLSearchParams(location.search).get("crew")||"").split(",").filter(n=>Mr.includes(n)).slice(0,3);fg(["mini","rifle","hagle","flare","kaffe","spray","kniv","stopp"].find(n=>n===new URLSearchParams(location.search).get("boost"))||null);var C_=n=>{let e=EE.filter(t=>n.includes(t));return[...e,...rg(n.filter(t=>!e.includes(t)))].slice(0,3)},L_=async n=>{let e=new Yo;[ei[n],v0[n]]=await Promise.all([e.loadAsync(`assets/${n}.glb`),AE.includes(n)?e.loadAsync(`assets/stab_${n}.glb`).then(t=>t.animations):[]])},P_=n=>ei[n].scene.traverse(e=>{e.isMesh&&e.material.color.setScalar(n==="boss"?1.15:gd.includes(n)&&n!=="hero"?1.02:.86)});async function o_(){for(let n of Mr)if(!ei[n])try{await L_(n),ei[n].scene.traverse(e=>{if(e.isMesh){e.frustumCulled=!1,e.castShadow=e.receiveShadow=!0,e.material.envMapIntensity=1.15;for(let t of["map","normalMap","roughnessMap"])e.material[t]&&(e.material[t].anisotropy=Math.min(8,On.capabilities.getMaxAnisotropy()))}}),P_(n),F_(n)}catch(e){delete ei[n],console.warn(e)}}var kd=()=>{let n=C_(Mr.filter(e=>Ke[e]));n.length===3&&kf(n)};async function RE(){let n=new Yo().setMeshoptDecoder(r_),e=new Vr,t={walker:3,runner:3,brute:1,crawler:1},i=0,s=gd.length+2+8+3,r=C_(Mr);kf(r);let a=()=>{ie("bar").style.width=100*++i/s+"%"};await Promise.all([...["world","extra",...gd].map(async h=>{ei[h]=await n.loadAsync(`assets/${h}.glb`),a()}),...Object.entries(t).flatMap(([h,f])=>Array.from({length:f},async(u,d)=>{let p=await e.loadAsync(`assets/${h}_${d+1}.webp`);p.flipY=!1,p.colorSpace=Pt,(ni[h]||=[])[d]=p,a()})),...r.map(async h=>{await L_(h),a()}),n.loadAsync("assets/hero_moves.glb").then(h=>{v0.hero=h.animations})]);for(let h of Mr)new Image().src=`assets/card_${h}.webp`;for(let h of[...ei.world.scene.children,...ei.extra.scene.children])Xa[h.name]=h;let o={tags:i_(),crossing:n_(),under:t_()};ei.world.scene.traverse(h=>{h.isMesh&&o[h.material.name]&&(h.material=o[h.material.name])});let l=Math.min(8,On.capabilities.getMaxAnisotropy()),c=new Set;for(let h in ei)ei[h].scene.traverse(f=>{if(!f.isMesh)return;let u=f.material;if(f.frustumCulled=!1,f.castShadow=h!=="world",f.receiveShadow=!0,c.has(u))return;c.add(u);for(let p of["map","normalMap","roughnessMap","emissiveMap"])u[p]&&(u[p].anisotropy=l);h!=="world"&&(u.envMapIntensity=e0[h]?1.7:1.15,e0[h]&&u.color.setScalar(h==="boss"?1.9:1.35),u.emissiveMap&&(u.emissiveIntensity=h==="hero"?.8:h==="boss"?3.2:2.6));let d={windows:.85,signs:2.1}[u.name];d&&(u.emissiveIntensity=d),u.name==="asphalt"&&(u.normalScale.set(.8,.8),u.color.set("#c8d2de"),kg(u,1)),u.name==="paving"&&(u.color.set("#b9c2cc"),kg(u,.62)),u.name==="glassd"&&(u.envMapIntensity=1.6),(u.name==="leaf"||u.name==="roof")&&(u.side=At)});for(let h of[...gd,...r])P_(h);for(let h in ni){let f;ei[h].scene.traverse(u=>{u.isMesh&&(f=u.material)}),ni[h]=ni[h].map(u=>{let d=f.clone();return d.map=u,u.anisotropy=l,d}),ni[h].unshift(f)}}var Cn=(n,e=!0)=>{let t=Xa[n].clone();return t.position.set(0,0,0),t.traverse(i=>{i.isMesh&&(i.castShadow=e,i.frustumCulled=!1)}),t},kt=null,I_,pi=Vg.city;var Vi=new ke,$s=new it,Ja=new N(0,1,0),xn=new N,Ci=new N;function Za(n){let e=I_(n);kt&&kt!==e&&(kt.root.visible=!1),kt=e,e.root.visible=!0,pi=Vg[n];let t=pi;Qg?.place(n),Jn.wet.value={city:1,bridge:1,tunnel:.5}[n]||0,Jn.rain.value=n==="tunnel"?0:1,Re.fog.color.set(t.fog),Re.background.set(t.fog),Re.fog.near=t.near,Re.fog.far=t.far,Sd.color.set(t.hemi[0]),Sd.groundColor.set(t.hemi[1]),Pi.color.set(t.moon[0]),Pi.position.set(...t.moon[2]),wd.color.set(t.back[0]),wd.position.set(...t.back[2]),Re.environmentIntensity=t.env,On.toneMappingExposure=t.exp,Zs.material.map=Js.material.map=e.sky,Zs.material.needsUpdate=Js.material.needsUpdate=!0,Js.scale.set(n==="base"?3.4:1,n==="base"?1.25:1,1),Js.material.color.set(n==="base"?"#b4aab2":"#5a6473"),Zs.visible=n!=="tunnel",Js.visible=n!=="tunnel",Zs.position.y=n==="bridge"?24:30,x0.forEach(i=>i.color.set(t.lamp[0])),a0.uniforms.o.value=t.rain,o0.uniforms.o.value=t.rain?.75:0,o0.uniforms.k.value=n==="city"?1:0,KE.visible=t.rain>0,a0.uniforms.w.value=t.wind,W_.uniforms.o.value=t.leaves?1:0,q_.forEach(i=>{i.material.color.set(t.fog).lerp(new we("#c8d4e4"),.42),i.material.opacity=n==="tunnel"?.1:n==="depot"?.08:.19}),qs=0,Ag(t.rain?.3:0,t.wind*.6)}var qs=0,_l=!1;function N_(n){Jn.scroll.value+=n,Jn.time.value=Ot.value,Jn.wet.value&&Hv(kt.glows),kt.move(n,Te.o.visible&&Te.o.position.x<-1&&!(kt.name==="depot"&&!Te.wreck)?Te.o.position.z:null,_l);let e=kt.lamps.slice().sort((t,i)=>Math.abs(t.it.z+t.dz+4)-Math.abs(i.it.z+i.dz+4));x0.forEach((t,i)=>{let s=e[i];if(!s)return t.intensity=0;let r=s.it.z+s.dz;t.position.set(s.x,s.y,r),t.intensity=pi.lamp[1]*gt(1.5-Math.abs(r+4)/14,0,1)*(kt.name==="tunnel"?.82+.18*Math.sin(Ot.value*31+i*2)*Math.sin(Ot.value*7):1)})}function l_(){let n=new Vt,e=Cn("bus"),t=document.createElement("canvas");t.width=384,t.height=72;let i=new Gr(t);i.flipY=!1,i.colorSpace=Pt;let s=new en({map:i,side:At}),r=new en({color:"#ff9a2a"});e.traverse(h=>{h.isMesh&&h.material.name==="blind"&&(h.material=s),h.isMesh&&h.material.name==="blinkl"&&(h.material=r)}),n.add(e);let a=[-.86,.86].map(h=>{let f=new dn(Ws(Ai,"#ffe9c0",.9));return f.scale.set(1.5,1.5,1),f.position.set(h,.72,4.95),n.add(f),f}),o=new ht(Vs,al(od,"#ffe6b8",.5));o.scale.set(4.6,1,15),o.position.set(0,.05,12),o.renderOrder=3,n.add(o);let l=[-1.04,1.04].map(h=>{let f=new dn(Ws(Ai,"#ff3a24",.7));return f.scale.set(.9,.9,1),f.position.set(h,1,-4.85),n.add(f),f});Re.add(n),n.visible=!1;let c="";return{o:n,blind(h){if(h===c)return;c=h;let f=t.getContext("2d"),u=96,d=4;f.fillStyle="#0a0806",f.fillRect(0,0,384,72);let p=Math.round((u-Ba(h))/2);f.fillStyle="rgba(255,180,60,.09)";for(let _=0;_<18;_++)for(let b=0;b<u;b++)f.fillRect(b*d,_*d,3,3);Ti((_,b,m)=>{f.fillStyle="#ffc04a",f.fillRect(_*d,b*d,3.4,3.4)},h,p,5),i.needsUpdate=!0},lights(h,f){a.forEach(u=>u.visible=h),o.visible=h,r.color.set(f&&Math.sin(Ot.value*8)>0?"#ffb040":"#5a3410")}}}var Te,Kt,er,lh=class{constructor(e){this.name=e,this.o=If(ei[e].scene),this.b={},this.o.traverse(t=>{t.isMesh&&(t.frustumCulled=!1,t.castShadow=!0,this.mesh=t),t.isBone&&(this.b[t.name]=t)}),this.mx=new oc(this.o),this.c={};for(let t of[...ei[e].animations,...v0[e]||[]])this.c[t.name]=this.mx.clipAction(t);this.ex={},Re.add(this.o)}go(e,{fade:t=.12,once:i=!1,rate:s=1,from:r=0}={}){let a=this.c[e];if(a)return this.cur===a&&!i?(a.timeScale=s,a):(a.reset(),a.time=r,a.timeScale=s,a.setLoop(i?xf:vf),a.clampWhenFinished=i,this.cur&&this.cur!==a&&a.crossFadeFrom(this.cur,t,!1),a.play(),this.cur=a,a)}reset(){this.mx.stopAllAction(),this.cur=null,this.o.visible=!0,this.o.scale.setScalar(1),this.o.rotation.set(0,0,0);for(let e in this.b)this.b[e].scale.setScalar(1);for(let e in this.ex)this.ex[e].visible=!1;for(let e of["shootT","grab","held","jet","push","stun","v","spray","clip","warnT","fell","rag","kick","lean","near","bent","sv","yaw"])delete this[e]}straight(){if(this.bent){this.bent=!1;for(let[e,t]of this.pose)e.quaternion.copy(t)}}bend(){this.pose||=["hips","spine","chest","head"].map(e=>[this.b[e],new it]);for(let[e,t]of this.pose)t.copy(e.quaternion);this.bent=!0}wear(e,t){return this.ex[e]?(this.ex[e].visible=!0,this.ex[e]):this.ex[e]=t(this)}},v0={},D_={},bl=n=>{let e=(D_[n]||=[]).pop()||new lh(n);return e.reset(),e},Ii=n=>{n.o.visible=!1,n.mx.stopAllAction(),(D_[n.name]||=[]).push(n)},CE={groom:"walker",gasser:"walker",courier:"runner"},LE={walker:[.95,1.07],runner:[.95,1.04],brute:[.96,1.05],crawler:[.96,1.04],guard:[1,1.04],inspector:[1,1.05],bride:[1,1],boss:[1.12,1.12]},ne,fl,jc,Yc,Jc,Ks,Ze=null,Ke={},PE=[[-1.05,2.75],[.05,3.3],[1.1,2.6]],xt=new Map,gn=new Map,Qn=new Map,Li=[],ul=(n,e=1.35,t=.06,i=0)=>s=>{let r=new Vt;return r.add(Cn(n)),r.position.set(0,t,0),r.rotation.y=i,r.scale.setScalar(e),s.b.handR.add(r),r};function _0(n){if(n.name==="bouncer"&&n.wear("bat",ul("bat",1.05,.075)),n.name==="cop"&&n.wear("pistol",ul("pistol",1.5,.05,Math.PI)),n.name==="hunter"&&n.wear("sling",e=>{let t=new Vt,i=Cn("rifle");return t.add(i),i.rotation.y=Math.PI/2,t.rotation.z=-.62,t.position.set(-.13,-.1,-.2),t.scale.setScalar(1.45),e.b.chest.add(t),t}),n.name==="ronin"){let e=(...t)=>i=>{let s=new Vt;for(let o of t)s.add(Cn(o));i.b.hips.add(s),i.o.updateMatrixWorld(!0);let r=i.b.hips.getWorldQuaternion(new it).invert(),a=i.o.getWorldQuaternion(new it);return s.quaternion.copy(r).multiply(a).multiply(new it().setFromUnitVectors(Ja,Ci.set(.1,-.46,-1).normalize())),xn.set(.185,.1,.13).applyQuaternion(a),s.position.copy(xn.applyQuaternion(r)),s.scale.setScalar(1.12),s};n.wear("saya",e("saya")),n.wear("hilt",e("katana_in"))}n.name==="tourist"&&n.wear("camera",ul("camera",1.25,.07)),n.name==="prepper"&&(n.wear("bottle",ul("molotov",1.55,.06)),n.ex.bottle.visible=!1)}function F_(n){let e=Ke[n]=new lh(n);return e.state="gone",e.o.visible=!1,_0(e),e}function Bd(){for(let n in Ke)ot.includes(n)||(Ke[n].state="gone",Ke[n].o.visible=!1,Ke[n].mx.stopAllAction());ot.forEach((n,e)=>{[Ke[n].slot,Ke[n].z0]=PE[e]})}ag(()=>Uf(Mr.filter(n=>Ke[n]),ot));var O_=()=>{let n=new Vt,e=Cn("mini_b");return n.add(Cn("mini"),e),n.b=e,n};function IE(){ne=new lh("hero");let n=(e,t)=>{let i=new Vt;return i.add(Cn(e)),i.position.set(0,.075,0),i.rotation.y=t,i.scale.setScalar(1.12),ne.b.handR.add(i),i};fl=n("bat",0),jc=n("shotgun",Math.PI),Yc=n("rifle",Math.PI),Jc=n("flaregun",Math.PI),Jc.scale.setScalar(2.1),jc.scale.setScalar(1.7),Yc.scale.setScalar(1.7),Ks=O_(),Ks.position.set(0,.075,0),Ks.rotation.y=Math.PI,Ks.scale.setScalar(1.5),ne.b.handR.add(Ks),jc.visible=Yc.visible=Jc.visible=Ks.visible=!1;for(let e of ot)F_(e);Bd(),Te=l_(),Kt=l_(),er=Cn("stop"),er.visible=!1,Re.add(er)}function NE(n,e){let t=ni[n.name];if(t){let r=e.type==="groom"?2:e.type==="courier"?1:e.type==="gasser"?3:n.name==="walker"?[0,0,1,3][Math.random()*4|0]:n.name==="runner"?[0,2,3][Math.random()*3|0]:Math.random()*t.length|0;n.mesh.material=t[r]}e.shield&&n.wear("shield",r=>{let a=Cn("shield");return a.position.set(.12,1.16,.5),r.o.add(a),a}),e.type==="courier"&&n.wear("bike",r=>{let a=Cn("bike");return r.o.add(a),a}),e.type==="gasser"&&n.wear("jerry",r=>{let a=Cn("jerry");a.position.set(0,.16,-.2),r.b.chest.add(a);let o=new dn(Ws(Ai,"#ff7a2a",.55));return o.scale.set(1.1,1.1,1),o.position.set(0,.2,-.2),a.add(o),a});let[i,s]=LE[n.name];n.size=y(i,s),n.o.scale.setScalar(n.size),n.clip=e.type==="courier"?"ride":"walk"}function xh(){for(let n of xt.values())Ii(n);xt.clear();for(let n of gn.values())Re.remove(n.o);gn.clear();for(let n of Li)Ii(n);Li.length=0;for(let n of Qn.values())Re.remove(n.o);Qn.clear();for(let n of ml)Re.remove(n.o);ml.length=Ys.length=0;for(let n in Ke)Ke[n].fetch=null;for(let n of oa)n.life=0;Gd(),Ze&&(Ii(Ze),Ze=null),os.length=0,H_(),ne.reset(),ne.o.rotation.y=Math.PI,ne.o.position.set(0,0,Rr),ne.go("walk"),ne.busy=0,ne.gun="bat",Et=0,Sr=null,Kt.o.visible=Te.o.visible=er.visible=!1,Bd(),ot.forEach((n,e)=>{let t=Ke[n],i=g.folk[n];t.reset(),_0(t),t.o.rotation.y=Math.PI,t.state=i==="lost"?"gone":"ok",t.o.visible=i!=="lost",t.o.position.set(t.slot,0,t.z0),t.go("walk",{from:e*.31})})}var Et=0,ld=0,Sr=null,y0=Ln?560:1e3,Zc=new Kn((()=>{let n=new Ta(1,Ln?1:2),e=n.attributes.position;for(let t=0;t<e.count;t++){let i=e.getY(t),s=e.getX(t),r=e.getZ(t),a=(i>0?1:Math.pow(1+i,.55)*.9+.1)*(1+.16*Math.sin(s*5+r*4+i*3));e.setXYZ(t,s*a,i<0?i*1.7:i*.8,r*a)}return n.computeVertexNormals(),n})(),new Nn({color:"#5c0307",roughness:.1,envMapIntensity:1.5}),y0),Hi=[];Zc.frustumCulled=!1;Re.add(Zc);var zd=Ln?100:170,gi=new Kn(Vs,new Nn({color:"#6a0307",alphaMap:TE,transparent:!0,roughness:.36,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,envMapIntensity:.6}),zd),xi=[];gi.frustumCulled=!1;gi.receiveShadow=!0;gi.renderOrder=2;Re.add(gi);var t0=new li(new Float32Array(zd),1);gi.geometry=Vs.clone();gi.geometry.setAttribute("aKind",t0);gi.setColorAt(0,new we(1,1,1));var c_=new we;gi.material.onBeforeCompile=n=>{n.vertexShader=`attribute float aKind;
`+n.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vAlphaMapUv = vec2((uv.x+mod(aKind,4.))*.25, (uv.y+1.-floor(aKind/4.))*.5);`),n.fragmentShader=n.fragmentShader.replace("#include <alphamap_fragment>","vec2 bp = vec2(1./1024., 1./512.)*3.; float b0 = texture2D(alphaMap, vAlphaMapUv).g, bx = texture2D(alphaMap, vAlphaMapUv+vec2(bp.x,0.)).g-texture2D(alphaMap, vAlphaMapUv-vec2(bp.x,0.)).g, by = texture2D(alphaMap, vAlphaMapUv+vec2(0.,bp.y)).g-texture2D(alphaMap, vAlphaMapUv-vec2(0.,bp.y)).g; float bt = (texture2D(alphaMap, vAlphaMapUv+bp*3.).g+texture2D(alphaMap, vAlphaMapUv-bp*3.).g+texture2D(alphaMap, vAlphaMapUv+vec2(bp.x,-bp.y)*3.).g+texture2D(alphaMap, vAlphaMapUv+vec2(-bp.x,bp.y)*3.).g)*.25; diffuseColor.a *= smoothstep(.15,.7,b0)*.96; diffuseColor.rgb *= mix(1.7, .62, bt);").replace("#include <normal_fragment_maps>","normal = normalize(normal+(viewMatrix*vec4(-bx*.42, 0., by*.42, 0.)).xyz);")};var DE=new ke().makeScale(0,0,0);function Gd(){xi.length=Hi.length=0;for(let n=0;n<zd;n++)gi.setMatrixAt(n,DE);gi.instanceMatrix.needsUpdate=!0}var U_=()=>kt&&(kt.name==="city"||kt.name==="suburb"),ln=n=>U_()&&Math.abs(n)>1.96?.135:.008,n0=3,k_=4,ch=5,B_=6,i0=7,$c=(n,e)=>Math.atan2(-n,-e)+y(-.35,.35);function En(n,e,t,i=0,s=[0,0,1,1,2,2,B_,ch][Math.random()*8|0],r=y(6.3)){xi.push({x:n,z:e,s:t*y(.8,1.3),r,g:-i*7,kind:s,c:y(.72,1.3)}),xi.length>zd&&xi.shift()}function ii(n,e,t,i,s,r=[0,.5,-1],a=1){for(let o=0;o<i;o++){let l=y(6.3),c=y(-.4,1),h=s*y(.25,1);Hi.push({x:n+y(-.1,.1),y:e+y(-.12,.12),z:t+y(-.1,.1),vx:(Math.cos(l)*.8+r[0]*1.2)*h,vy:(c*.9+r[1])*h+.8,vz:(Math.sin(l)*.8+r[2]*1.2)*h,s:y(.012,.042)*a,l:1.4}),Hi.length>y0&&Hi.shift()}}var Wc=(n,e,t,i,s,r,a,o)=>{Hi.push({x:n,y:e,z:t,vx:i,vy:s,vz:r,s:a,l:1.5,g:o}),Hi.length>y0&&Hi.shift()},M0={arc(n,e,t){let i=44*t,s=y(.25,.7);for(let r=0;r<i;r++){let a=Math.random();Wc(n.x+y(-.05,.05),n.y+a*.25,n.z,e*(1.6+6.2*a)+y(-s,s),4.6-2.8*a*a+y(-s,s),-1.2-1.4*a+y(-s,s),y(.014,.042)*(1.25-a*.5))}En(n.x+e*1.1,n.z-.9,y(1.3,2.4)*t**.4,.16,k_,$c(e,-.5))},spit(n,e,t){ii(n.x,n.y,n.z,20*t,6,[e*.8,.35,-.8],1.15);for(let i=0;i<2;i++)En(n.x+e*y(.2,1.2),n.z-y(.3,1.4),y(.3,.7),.12)},jet(n,e,t,i){ii(n.x,n.y,n.z,14*t,4,[e*.5,.6,-.3],1),i&&(i.spray=y(.6,1.5),i.jet=y(2.2,4.6)),En(n.x+e*.3,n.z-.6,y(1.2,2)*t**.3,.5,ch)},clot(n,e,t){for(let i=0;i<8*t;i++)Wc(n.x+y(-.12,.12),n.y+y(-.1,.2),n.z,e*y(1,4)+y(-1.4,1.4),y(1.2,4.4),y(-4,.4),y(.03,.066),1.15);ii(n.x,n.y,n.z,18*t,4.5,[e*.6,.5,-.5],1);for(let i=0;i<3;i++)En(n.x+e*y(0,1.3)+y(-.4,.4),n.z-y(.1,1.3),y(.5,1.2),.2,i%3)},sheet(n,e,t){for(let i=0;i<62*t;i++){let s=y(-.95,.95)+e*.5,r=y(3,8.5);Wc(n.x,n.y+y(-.2,.2),n.z,Math.sin(s)*r,y(.2,2.6),-Math.cos(s)*r,y(.014,.036))}En(n.x+e*.6,n.z-1.3,y(2,3)*t**.35,.1,n0,$c(e*.6,-1))},mist(n,e,t){for(let i=0;i<38*t;i++)Wc(n.x+y(-.15,.15),n.y+y(-.2,.3),n.z,e*y(0,4)+y(-2.6,2.6),y(-.8,3),y(-5,1),y(.007,.018),.3);for(let i=0;i<3;i++)Ft(n.x+e*.25*i,n.y+y(-.1,.3),n.z-.25*i,y(.8,1.7)*t**.3,y(.35,.7),.55,i%2?"#a3141e":"#7c0a12",e*.8,-1.2);En(n.x+e*.5,n.z-.7,y(1.3,2.1),.25,B_)},pop(n,e,t){ii(n.x,n.y,n.z,74*t,6.4,[e*.3,.6,0],1.3),Ft(n.x,n.y,n.z,1.2,.4,.5,"#a01820");for(let i=0;i<4;i++){let s=i*1.57+y(1),r=y(.6,1.6);En(n.x+Math.cos(s)*r,n.z+Math.sin(s)*r,y(.5,1.4),.08+r*.09,i%2?n0:void 0,i%2?$c(Math.cos(s),Math.sin(s)):void 0)}},drip(n,e,t){for(let i=0;i<16*t;i++)Wc(n.x+y(-.16,.16),n.y+y(-.3,.1),n.z+.1,y(-.5,.5)+e*.5,y(-.5,1),y(-.5,.5),y(.024,.044));En(n.x+y(-.2,.2),n.z-.2,y(.7,1.4),.3,2)}},h_={bat:"arc arc spit jet clot sheet mist pop",perfect:"arc sheet pop clot jet",shotgun:"sheet sheet pop clot mist",blast:"pop clot sheet",cop:"spit jet mist drip arc",mini:"spit mist jet arc clot",fire:"mist drip pop",rifle:"spit spit mist jet drip arc",bus:"pop clot sheet",knife:"jet drip arc clot"},FE={brute:1.35,guard:1.1,crawler:.65,courier:.9},u_="";function Xc(n,e,t,i,s,r,a){let o,l=(h_[s]||h_.bat).split(" ");do o=l[Math.random()*l.length|0];while(o===u_&&l.some(c=>c!==o));return u_=o,s!=="bat"&&s!=="perfect"&&s!=="knife"&&(i=i||y(-.7,.7)),M0[o]({x:n,y:e,z:t},i*y(.55,1.15),[.4,.65,.9,1,1.25,1.7,2.3][Math.random()*7|0]*(FE[r]||1)*(Ln?.65:1),a),o}var OE=(n,e)=>{n.b[e]?.scale.setScalar(.001)};function UE(n,e,t){ii(n,e,t,Ln?95:160,8,[0,.8,0],2.3),ii(n,e+.3,t,Ln?30:52,8.5,[0,.55,1.1],2.2),t<-2&&ii(n,1.5,-1.6,Ln?24:42,6.5,[0,.8,0],1.9);for(let i=0;i<10;i++){let s=y(6.3),r=y(.4,3.6);En(gt(n+Math.cos(s)*r,-4.2,4.2),t+Math.sin(s)*r,y(.6,1.7),.08+r*.09,i%3===0?n0:i%3===1?k_:void 0,i%3<2?$c(Math.cos(s),Math.sin(s)):void 0)}["g_arm","g_leg","g_chest","g_arm","g_head"].forEach(i=>{let s=y(6.3),r=y(3,7);di(i,n,e+y(-.2,.5),t,Math.cos(s)*r,y(4,8.5),Math.sin(s)*r)});for(let i=0;i<3;i++)Ft(n+y(-.6,.6),e+y(-.3,.8),t+y(-.5,.5),y(2,3.6),y(.45,.9),.75,i%2?"#a0101a":"#6a0810")}var f_=ie("gore"),d_=18,kE=0,qg=null;function s0(n){if(!qg){qg=[0,1,2,3,4,5,6].map(e=>{let t=document.createElement("canvas");t.width=220,t.height=340;let i=t.getContext("2d"),s=(r,a,o,l=1)=>{i.beginPath(),i.ellipse(r,a,o,o*l,y(3),0,7),i.fill()};if(i.fillStyle="#7d0a10",e===4)for(let r=0;r<150;r++){let a=y(6.3),o=Math.random()**.7*106;s(110+Math.cos(a)*o,110+Math.sin(a)*o,y(.8,4.2))}else if(e===5)for(let r=0;r<70;r++){let a=y(190),o=-.75+y(-.22,.22);s(34+Math.cos(o)*a,190+Math.sin(o)*a,y(2,9)*(1.1-a/260),.45)}else if(e===6)for(let r=0;r<4;r++)i.lineCap="round",i.strokeStyle=`rgba(125,10,16,${y(.5,1)})`,i.lineWidth=y(9,17),i.beginPath(),i.moveTo(62+r*26,70+y(16)),i.quadraticCurveTo(70+r*25,130,56+r*27+y(16),196+y(50)),i.stroke(),s(62+r*26,66+y(12),y(9,14));else for(let r=0;r<12;r++){let a=y(6.3),o=y(30);s(110+Math.cos(a)*o,110+Math.sin(a)*o,y(12,34),y(.7,1.2))}for(let r=0;r<40;r++){let a=y(6.3),o=y(44,104);s(110+Math.cos(a)*o,110+Math.sin(a)*o,y(1.5,9))}for(let r=0;r<4;r++){let a=110+y(-42,42),o=y(3,7),l=y(70,185);i.beginPath(),i.moveTo(a-o,110),i.lineTo(a-o*.45,110+l),i.arc(a,110+l,o*.95,Math.PI,0,!0),i.lineTo(a+o,110),i.fill()}i.globalCompositeOperation="source-atop",i.fillStyle="rgba(255,120,110,.28)";for(let r=0;r<9;r++)s(110+y(-46,46),100+y(-46,40),y(2,7),.5);return t.toDataURL()});for(let e=0;e<d_;e++)f_.appendChild(document.createElement("i"))}for(let e=0;e<n;e++){let t=f_.children[kE++%d_],i=Math.random()<.7,s=i?Math.random()<.5?y(-8,20):y(80,108):y(20,80),r=i?y(110,230):y(46,96);t.style.cssText=`left:${s}%;top:${y(2,72)}%;width:${r}px;height:${r*1.545}px;background-image:url(${qg[Math.random()*7|0]});--r:${y(-24,24)}deg;--t:${y(1.1,2.1).toFixed(2)}s`,t.className="",t.offsetWidth,t.className="on"}}var BE={100:"BERSERKER",150:"MEGA BERSERKER",200:"BLOODBATH",250:"INHUMAN",300:"LEGEND OF LINE 13"},z_=n=>`${n}!!|${BE[n]||"MEGA BERSERKER"}`;function G_(n){td(z_(n),"gold",1.7),ie("slam").classList.remove("on"),Td=Ot.value,bd=3,ra=620,Ri=11,rs=2.6,Qc=12,Ue=7,ih=1,Ct([40,30,40,30,160]),document.body.classList.add("rage"),J("slam2",{vol:1.1}),J("roar",{vol:.75,rate:1.25}),J("thunder",{vol:.7,delay:.1}),J("slam1",{vol:.8,delay:.75});for(let e=0;e<60;e++){let t=e%2?1:-1;ti.push({x:t*y(.6,3.8),y:y(0,.6),z:y(-10,2),vx:-t*y(0,1.6),vy:y(3,9),l:y(.8,1.9)})}for(let e=0;e<12;e++)Ft((e%2?1:-1)*y(1.6,3.8),y(.1,.8),y(-9,1),y(1.8,3.4),y(.5,1),.9,e%3?"#ff7a1a":"#ffd05a",0,0,!0)}var ra=0,Ri=0,rs=0,Td=-9,bd=0,Qc=0;function cd(n,e,t){let i=Ot.value-Td;if(!(bd===3&&i<3)&&!(i<(n>bd?1:[8,5,1.5][n]))){Td=Ot.value,bd=n,ra=[160,260,420][n],Ri=[3.5,6,9][n],rs=[.7,1.1,1.7][n],Qc=[3,6,10][n],Ue=Math.max(Ue,2.5+n*2),Ct([25,20,40+n*40]),J("slam"+n,{vol:[.7,.85,1][n],rate:1}),nd(),ie("slam").className="shout t"+n,Ei("slam",`<b>${e}</b><i>${t}</i>`);for(let s=0;s<10+n*8;s++){let r=s%2?1:-1;ti.push({x:r*y(2.1,3.6),y:y(0,.5),z:y(-9,2),vx:-r*y(.1,1.4),vy:y(2.5,6.5),l:y(.7,1.5)})}for(let s=0;s<4+n*3;s++)Ft((s%2?1:-1)*y(2.2,3.6),y(.2,.9),y(-7,1),y(1.4,2.8),y(.35,.7),.8,s%3?"#ff9a3a":"#ffd27a",0,0,!0)}}var Jt={t:9,z:null,from:new N,o:new Vt};{let n=new dn(Ws(Ai,"#ff4a2a",1)),e=new dn(Ws(Ai,"#fff2d8",1));n.scale.set(1.5,1.5,1),e.scale.set(.42,.42,1),Jt.o.add(n,e),Jt.o.visible=!1,Re.add(Jt.o)}var Ka=[],Ar=null,hh=()=>{Ar&&(Re.remove(Ar.o),Ar=null)};function zE(n){if(!Ar)return;if(!g?.can){(Ar.late+=n)>.4&&hh();return}let e=Ar,t=e.o,i=g.can.t,[s,r]=e.at;if(i<s){let p=i/s;t.position.set(e.x+Math.sin(i*.09)*.05,.25+Math.abs(Math.sin(p*9))*.3,Rr-.75),t.rotation.set(-p*1.45,i*.012,Math.sin(i*.07)*.35);for(let _=0;_<2;_++)Ft(t.position.x+y(-.3,.3),t.position.y+.3,t.position.z-y(.2,1),y(.8,1.5),.5,.9,"#ffffff",y(-1.5,1.5),-3);return}e.gone||(e.gone=!0,J("flare",{vol:.8,rate:.8}),Ue=Math.max(Ue,3));let a=Math.min(1,(i-s)/r),o=a*a*(1.6-.6*a),l=g.can.z,c=l&&xt.get(l.id)?.o.position||!l&&Ze?.o.position||xn.set(e.x,0,-9),h=.55*Math.sin(Math.PI*a);a<.97&&(e.to=[c.x,c.z]);let f=t.position.x,u=t.position.y,d=t.position.z;t.position.set(Ye(e.x,e.to[0],o)+Math.cos(a*21)*h*.6,Ye(.55,.9,a)+Math.sin(a*21)*h*.6+Math.sin(Math.PI*a)*.9,Ye(Rr-.75,e.to[1],o)),t.up.set(0,1,0),t.quaternion.setFromUnitVectors(Ja,Ci.set(t.position.x-f,t.position.y-u,t.position.z-d).normalize()),t.rotateY(a*26);for(let p=0;p<3;p++)Ft(Ye(f,t.position.x,p/3),Ye(u,t.position.y,p/3),Ye(d,t.position.z,p/3),y(.6,1.15),y(.6,1),1,p%2?"#ffffff":"#e8eff6",y(-.6,.6),1.2)}function H_(){wr.q=null,wr.k=0,wr.o.visible=!1,qt&&(qt.o&&(qt.o.visible=!1),Ke.prepper?.ex.bottle&&(Ke.prepper.ex.bottle.visible=!1),qt=null),Ka.length=ti.length=Xs.length=th.length=0;for(let n of Ad)n.t=1,n.o.visible=!1;An.life=0,Jt.t=9,Jt.o.visible=!1,St.intensity=0;for(let n of S0)n.life=0;hh()}function V_(n,e){if(qt){let r=Ke.prepper,a=qt.m,o=gt((a.ms-_r.wind)/_r.fly,0,1);if(!g?.mol||g.mol!==a)qt.o&&(qt.o.visible=!1),r&&(r.ex.bottle.visible=!1),qt=null;else if(o>0){qt.out||(qt.out=!0,r.ex.bottle.visible=!1,qt.o=V_.o||=(()=>{let f=Cn("molotov");return f.scale.setScalar(1.7),Re.add(f),f})(),qt.o.visible=!0,qt.from=r.b.handR.getWorldPosition(new N),J("swing",{vol:.55,rate:.9}));let l=a.t&&xt.get(a.t.id)?.o.position||a.boss&&Ze?.o.position,c=qt.o;l&&(qt.to=[l.x,l.z]);let h=qt.to||[Xt(a.kol),a.z];c.position.set(Ye(qt.from.x,h[0],o),Ye(qt.from.y,.15,o)+Math.sin(Math.PI*o)*2.1,Ye(qt.from.z,h[1],o)),c.rotation.set(-o*15,o*3,0),Ft(c.position.x,c.position.y+.1,c.position.z,.5,.3,.9,"#ff9a3a",0,0,!0)}else if(r?.ex.bottle.visible&&Math.random()<n*30){let l=r.b.handR.getWorldPosition(xn);Ft(l.x,l.y+.3,l.z,.32,.22,.7,"#ffb04a",0,0,!0)}}let t=wr;if(!t.o.visible)return;t.q&&t.q!==g?.fire&&(t.q=null),t.t+=n;let i=t.q,s=i&&le!=="menu"?Math.min(1,t.t*5)*gt(i.ms/700,0,1):0;if(t.k=i?s:Ge(t.k,0,9,n),i?t.z=i.z:t.z+=e,t.m.uniforms.t.value=Ot.value,t.m.uniforms.k.value=t.k*(1+.35*Math.exp(-t.t*5)),t.o.position.set(t.x,ln(t.x),t.z),t.k<.02&&!i){t.o.visible=!1;return}St.intensity<34*t.k&&(St.position.set(t.x,1.1,t.z),St.intensity=(30+8*Math.sin(Ot.value*23))*t.k),Math.random()<n*9&&Ft(t.x+y(-.4,.4),y(1.3,1.9),t.z+y(-.6,.6),y(.9,1.6),y(.8,1.3),.38,"#241f1c",y(-.2,.3)),Math.random()<n*12&&ti.push({x:t.x+y(-.5,.5),y:y(.2,1),z:t.z+y(-.9,.9),vx:y(-.5,.5),vy:y(1.5,3.6),l:y(.4,.9)})}function GE(n,e){if(o2(n),u2(n,e),zE(n),V_(n,e),VE(n,e),Jt.o.visible){Jt.t+=n/.24;let t=Jt.z&&(xt.get(Jt.z.id)?.o.position||Jt.z.hp!==void 0&&!Jt.z.type&&Ze?.o.position)||xn.set(Jt.from.x,0,-9),i=Math.min(1,Jt.t),s=Jt.o.position;s.set(Ye(Jt.from.x,t.x,i),Ye(1.55,1.1,i)+Math.sin(Math.PI*i)*.35,Ye(Jt.from.z,t.z,i)),St.position.copy(s),St.intensity=Math.max(St.intensity,90),Ft(s.x,s.y,s.z,.55,.55,.55,"#ff9a7a",0,0,!1),Jt.t>1.6&&(Jt.o.visible=!1)}for(let t=Ka.length-1;t>=0;t--){let i=Ka[t];if(i.l-=n,i.z+=e,i.l<=0||i.z>8){Ka.splice(t,1);continue}Math.random()<n*26&&Ft(i.x+y(-1.1,1.1),y(.1,.5),i.z+y(-.8,.8),y(.7,1.5)*gt(i.l,.3,1),y(.3,.6),.8,Math.random()<.5?"#ff7a22":"#ffc04a",0,0,!0)}if(g&&g.berserk>0&&le==="play"){let t=ne.b.handR.getWorldPosition(Ci);for(let i=0;i<2;i++)ti.push({x:t.x+y(-.2,.2),y:t.y+y(0,.7),z:t.z+y(-.2,.2),vx:y(-.6,.6),vy:y(.5,2.4),l:y(.25,.6)});Math.random()<n*22&&Ft(Et+y(-.5,.5),y(.1,1.7),Rr+.25,y(.7,1.4),y(.25,.5),.5,Math.random()<.5?"#ff6a1a":"#ffb63a",0,0,!0)}}var ti=[],dl=new Kn(new Ta(1,0),new en({color:"#ffb347"}),150);dl.frustumCulled=!1;dl.count=0;Re.add(dl);function HE(n){for(;ti.length>150;)ti.shift();for(let e=ti.length-1;e>=0;e--){let t=ti[e];t.l-=n,t.vy-=5*n,t.x+=t.vx*n,t.y+=t.vy*n,t.z+=(t.vz||0)*n+(t.z<3?1.5*n:0),(t.l<=0||t.y<0)&&ti.splice(e,1)}ti.forEach((e,t)=>{let i=.03*gt(e.l*(e.k?4:2),0,1);if(e.k){Ci.set(e.vx,e.vy,e.vz);let s=Ci.length();$s.setFromUnitVectors(Ja,Ci.divideScalar(s||1)),Vi.compose(xn.set(e.x,e.y,e.z),$s,Ci.set(i*.42,i*(.9+s*.55),i*.42))}else Vi.compose(xn.set(e.x,e.y,e.z),$s.identity(),Ci.set(i,i*(1+Math.abs(e.vy)*.45),i));dl.setMatrixAt(t,Vi)}),dl.count=ti.length,dl.instanceMatrix.needsUpdate=!0}var oa=[];function di(n,e,t,i,s,r,a,o){let l=oa.find(c=>c.life<=0&&c.n===n);if(!l){if(oa.length>(Ln?60:90))return;let c=Cn(n);Re.add(c),l={o:c,n},oa.push(l)}l.o.visible=!0,l.o.position.set(e,t,i),l.o.rotation.set(y(6),y(6),y(6)),Object.assign(l,{v:new N(s,r,a),w:new N(y(-11,11),y(-8,8),y(-11,11)),life:5,rest:!1,hits:0,dry:o})}var eh=[];function Xg(){let n=eh.find(e=>e.life<=0);if(!n){if(eh.length>(g?.mini>0?26:14))return;n={o:Cn("casing")},Re.add(n.o),eh.push(n)}n.o.visible=!0,n.o.position.set(Et+.22,1.3,-.35),n.v=new N(y(1.2,2.2),y(1.6,2.6),y(.1,.8)),n.life=1.6}var $n=new dn(Ws(Ai,"#ffd68a",0));Re.add($n);var tr=new ht(new Fo(.012,.012,1,5).rotateX(Math.PI/2),new en({color:"#ffe9a8",transparent:!0,opacity:0,blending:Qi,depthWrite:!1}));Re.add(tr);var aa=tr.clone();aa.material=tr.material.clone();Re.add(aa);var S0=Array.from({length:40},()=>{let n=new dn(new Oi({map:A_,color:"#9aa6b4",transparent:!0,opacity:0,depthWrite:!1}));return n.life=0,Re.add(n),n});function Ft(n,e,t,i,s,r,a="#9aa6b4",o=0,l=0,c){let h=S0.reduce((f,u)=>f.life<u.life?f:u);h.position.set(n,e,t),Object.assign(h,{s:i,life:s,max:s,k:r,vx:o,vz:l}),h.material.color.set(a),h.material.rotation=y(6),h.material.blending=c?Qi:Xr}var r0="float h3(vec3 p){ p = fract(p*.3183099+.1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); } float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); } float fb(vec3 p){ return .55*n3(p)+.28*n3(p*2.1+3.)+.17*n3(p*4.3+7.); }",qt=null,wr=(()=>{let n=new tn({transparent:!0,depthWrite:!1,side:At,blending:Pu,blendSrc:Iu,blendDst:lc,uniforms:{t:{value:0},k:{value:0}},vertexShader:"attribute float seed; uniform float t; varying vec2 v; varying float sd; void main(){ v = uv; sd = seed; vec4 p = instanceMatrix*vec4(position,1.); p.x += sin(t*3.1+seed*9.)*.09*uv.y; gl_Position = projectionMatrix*modelViewMatrix*p; }",fragmentShader:`uniform float t,k; varying vec2 v; varying float sd; ${r0} void main(){ vec2 p = vec2(v.x*2.-1., v.y); float n = fb(vec3(p.x*1.9+sd*7., p.y*2.3-t*2.6, t*.7+sd*3.)); float w = (1.-p.y)*.86*k; float a = smoothstep(0.,.34, w-abs(p.x)*(.55+.9*p.y)-(1.-n)*.62+.26)*smoothstep(0.,.10+.22*n,p.y+.02-abs(p.x)*.05); float h = a*(1.15-p.y)+(n-.5)*.5; vec3 c = mix(vec3(.75,.10,.01), vec3(1.6,.50,.05), smoothstep(.2,.55,h)); c = mix(c, vec3(1.7,1.12,.36), smoothstep(.70,1.15,h)); a *= .92; if (a < .01) discard; gl_FragColor = vec4(c*a*.72, a*.72);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`}),e=new In(1,1).translate(0,.5,0),t=9,i=new Kn(e,n,t),s=new Float32Array(t);for(let r=0;r<t;r++){s[r]=r*.618%1;let a=Math.floor(r/3),o=r%3;Vi.compose(xn.set((o-1)*.34+(a-1)*.07,-.02,(a-1)*.92+o%2*.22),$s.setFromAxisAngle(Ja,(o-1)*.22),Ci.set(.95+s[r]*.35,1.15+s[r]*.75,1)),i.setMatrixAt(r,Vi)}return e.setAttribute("seed",new li(s,1)),i.frustumCulled=!1,i.renderOrder=5,i.visible=!1,Re.add(i),{o:i,m:n,q:null,t:0,x:0,k:0}})(),os=[],hd=(n,e,t=1)=>{t*=1+gt((-e-5)/20,0,.7),St.position.set(n,1.8,e),St.intensity=105*t;let i=Ad.find(s=>s.t>=1)||Ad[0];i.t=0,i.k=t,i.o.position.set(n,.9*t,e),i.o.rotation.set(y(6),y(6),y(6)),i.o.visible=!0,i.m.uniforms.s.value=y(50),An.position.set(n,1.2*t,e),An.life=1,An.k=t,th.push({x:n,z:e,k:t,t:0});for(let s=0;s<(Ln?16:30)*t;s++){let r=y(6.3),a=y(2,9)*t;ti.push({x:n,y:y(.3,1.4),z:e,vx:Math.cos(r)*a,vy:y(3,10),vz:Math.sin(r)*a,l:y(.5,1.5)})}for(let s=0;s<(Ln?10:22)*t;s++){let r=y(6.3),a=y(1.5,7);Xs.push({x:n+Math.cos(r)*.4,y:.2,z:e+Math.sin(r)*.4,vx:Math.cos(r)*a,vy:y(4,11)*t**.5,vz:Math.sin(r)*a+1.5,s:y(.03,.11),r:y(6),w:y(-12,12),l:2.2})}xi.push({x:n,z:e,s:3.4*t,r:y(6.3),g:0,kind:1,c:1,soot:!0},{x:n+y(-.4,.4),z:e+y(-.4,.4),s:2.2*t,r:y(6.3),g:0,kind:5,c:1,soot:!0}),Ue=Math.max(Ue,8.5*t),Ri=Math.max(Ri,5.5*t),rs=Math.max(rs,.75*t)},Ad=Array.from({length:4},()=>{let n=new tn({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},s:{value:0}},vertexShader:`uniform float t,s; varying vec3 q; varying float up; varying vec3 vn, ve; ${r0} void main(){ q = position*1.5+s; float n = fb(q+vec3(0.,-t*1.6,0.)); vec3 p = position*(.40+1.15*n); vec4 w = modelMatrix*vec4(p,1.); up = p.y; vn = normalize(mat3(modelMatrix)*position); ve = normalize(cameraPosition-w.xyz); gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float t,s; varying vec3 q; varying float up; varying vec3 vn, ve; ${r0} void main(){ float n = fb(q*1.7+vec3(0.,-t*2.2,0.)); float rim = clamp(dot(normalize(vn), normalize(ve)), 0., 1.); float heat = n*1.25-t*1.05+.10+.22*rim; vec3 c = mix(vec3(.05,.035,.03), vec3(.85,.13,.02), smoothstep(.12,.42,heat)); c = mix(c, vec3(1.7,.55,.06), smoothstep(.38,.68,heat)); c = mix(c, vec3(2.6,1.9,.8), smoothstep(.72,1.02,heat)); float a = smoothstep(t*1.02-.30, t*1.02-.06, n)*(1.-smoothstep(.7,1.,t))*smoothstep(.02, .42, rim+(n-.5)*.9); if (a < .02) discard; gl_FragColor = vec4(c*1.12, a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`}),e=new ht(new Ta(1,Ln?4:6),n);return e.visible=!1,e.renderOrder=6,e.frustumCulled=!1,Re.add(e),{o:e,m:n,t:1,k:1}}),th=[],An=new dn(new Oi({map:Ai,color:"#fff0cc",transparent:!0,opacity:0,depthWrite:!1,blending:Qi,fog:!1}));An.life=0;An.renderOrder=7;Re.add(An);var Xs=[],pl=new Kn(new ec(1,0),new Nn({color:"#34302e",roughness:.95}),70);pl.frustumCulled=!1;pl.count=0;Re.add(pl);function VE(n,e){for(let t of Ad)if(t.t<1){t.t+=n/.62;let i=1-Math.pow(1-Math.min(1,t.t),4);t.m.uniforms.t.value=Math.min(1,t.t),t.o.position.z+=e,t.o.position.y+=n*1.5*t.k,t.o.scale.setScalar(t.k*(.5+1.15*i)),t.t>=1&&(t.o.visible=!1)}An.life=Math.max(0,An.life-n/.09),An.material.opacity=An.life,An.scale.setScalar(An.k*(3.5+5*(1-An.life))||1),An.visible=An.life>0;for(let t=th.length-1;t>=0;t--){let i=th[t],s=i.t;if(i.t+=n,i.z+=e,i.t>.85){th.splice(t,1);continue}if(Math.floor(s*22)!==Math.floor(i.t*22)){let r=i.t/.85;Ft(i.x+y(-.5,.5)*i.k,.8+3.1*r*i.k,i.z+y(-.4,.4),y(1.9,3.1)*i.k*(1-.35*r),y(1,1.8),.72,r<.35&&Math.random()<.5?"#6a3a20":"#1d1a19",y(-.5,.5),y(0,.7))}}for(;Xs.length>70;)Xs.shift();for(let t=Xs.length-1;t>=0;t--){let i=Xs[t];i.l-=n,i.vy-=17*n,i.x+=i.vx*n,i.y+=i.vy*n,i.z+=i.vz*n+e,i.y<i.s*.6&&(i.y=i.s*.6,i.vy*=-.32,i.vx*=.55,i.vz*=.55,i.w*=.4),i.r+=i.w*n,(i.l<=0||i.z>9)&&Xs.splice(t,1)}Xs.forEach((t,i)=>{Vi.compose(xn.set(t.x,t.y,t.z),$s.setFromAxisAngle(Ci.set(.6,.3,.74),t.r),Ci.set(t.s*1.3,t.s,t.s*.9)),pl.setMatrixAt(i,Vi)}),pl.count=Xs.length,pl.instanceMatrix.needsUpdate=!0}function WE(n){for(let e=Hi.length-1;e>=0;e--){let t=Hi[e];if(t.vy-=13*(t.g??1)*n,t.g<1){let i=Math.exp(-3.5*n);t.vx*=i,t.vy*=i,t.vz*=i}t.x+=t.vx*n,t.y+=t.vy*n,t.z+=t.vz*n,t.l-=n,le!=="load"&&(t.x-Dt.position.x)**2+(t.y-Dt.position.y)**2+(t.z-Dt.position.z)**2<22&&(t.l=0),t.y<ln(t.x)&&(t.l=0,Math.random()<.13&&En(t.x,t.z,.22+t.s*7)),t.l<=0&&Hi.splice(e,1)}Hi.forEach((e,t)=>{xn.set(e.vx,e.vy,e.vz);let i=xn.length();$s.setFromUnitVectors(Ja,xn.normalize());let s=e.s>.045;Vi.compose(xn.set(e.x,e.y,e.z),$s,Ci.set(e.s*(s?.5+.2*Math.sin(t*2.4):.5),e.s*(s?.62+Math.min(i,4)*.2:.6+Math.min(i,9)*.3),e.s*(s?.5+.2*Math.cos(t*1.7):.5))),Zc.setMatrixAt(t,Vi)}),Zc.count=Hi.length,Zc.instanceMatrix.needsUpdate=!0,xi.forEach((e,t)=>{e.g=Math.min(1,e.g+n*7),$s.setFromAxisAngle(Ja,e.r);let i=e.g<0?0:e.s*(.5+.5*e.g);Vi.compose(xn.set(e.x,ln(e.x)+.004+t*25e-5,e.z),$s,Ci.set(i,1,i)),gi.setMatrixAt(t,Vi),t0.array[t]=e.kind,gi.setColorAt(t,e.soot?c_.setRGB(.1,.62,.55):c_.setRGB(e.c,e.c*e.c*.9,e.c*e.c*.9))}),gi.count=xi.length,gi.instanceMatrix.needsUpdate=t0.needsUpdate=gi.instanceColor.needsUpdate=!0;for(let e of oa){if(e.life<=0){e.o.visible=!1;continue}if(e.life-=n,e.rest)continue;e.v.y-=12*n,e.o.position.addScaledVector(e.v,n),e.o.rotation.x+=e.w.x*n,e.o.rotation.y+=e.w.y*n,e.o.rotation.z+=e.w.z*n;let t=ln(e.o.position.x)+.08;!e.dry&&Math.random()<n*20&&ii(e.o.position.x,e.o.position.y,e.o.position.z,1,.6,[0,0,0]),e.o.position.y<t&&(e.o.position.y=t,e.hits++===0&&(e.dry||En(e.o.position.x,e.o.position.z,.7),J(e.dry?"clang":"thud",{vol:.18,rate:1.5})),e.v.multiplyScalar(.42),e.v.y=Math.abs(e.v.y)*.6,e.w.multiplyScalar(.45),e.v.length()<.5&&(e.rest=!0))}for(let e of eh){if(e.life<=0){e.o.visible=!1;continue}e.life-=n,e.v.y-=11*n,e.o.position.addScaledVector(e.v,n),e.o.rotation.x+=18*n,e.o.position.y<.03&&(e.o.position.y=.03,e.v.y=Math.abs(e.v.y)*.4,e.v.multiplyScalar(.6))}le==="menu"?(St.position.set(ta.x-.9,2.3,ta.z+1.1),St.intensity=22):St.intensity=Ge(St.intensity,0,St.intensity>120?9:15,n),$n.material.opacity=Ge($n.material.opacity,0,20,n),tr.material.opacity=Ge(tr.material.opacity,0,22,n),aa.material.opacity=Ge(aa.material.opacity,0,13,n);for(let e of S0){e.life>0&&(e.life-=n);let t=gt(e.life/(e.max||1),0,1);e.material.opacity=e.k?e.k*Math.sin(Math.PI*Math.sqrt(t)):0,e.position.y+=n*.6,e.position.x+=(e.vx||0)*n,e.position.z+=(e.vz||0)*n,e.scale.setScalar((e.s||1)*(1.9-t))}for(let e of os)Math.random()<n*9&&Ft(e.o.position.x+y(-.5,.5),y(1.6,2.6),e.o.position.z+e.dz,y(1.2,2),y(1,1.8),.5,"#26221f",y(-.2,.5))}var Ot={value:0},w0=(n,e,t,i,s)=>{let r=new rc,a=new In(1,1);r.index=a.index,r.setAttribute("position",a.attributes.position),r.setAttribute("uv",a.attributes.uv);let o=new Float32Array(n*4);for(let c=0;c<n;c++)o.set([Math.random(),Math.random(),Math.random(),y(e,t)],c*4);r.setAttribute("s",new li(o,4)),r.instanceCount=n;let l=new ht(r,i);return l.frustumCulled=!1,l.renderOrder=s,l.onBeforeRender=()=>{},Re.add(l),l},a0=new tn({transparent:!0,depthWrite:!1,uniforms:{t:Ot,o:{value:1},w:{value:0}},vertexShader:"attribute vec4 s; uniform float t,w; varying float a; void main(){ float f = fract(s.y - t*s.w); vec3 p = vec3((s.x-.5)*19., f*11., -s.z*27.+8.); p += vec3(.035+w*.13,.34,0.)*position.y*(.8+s.w); p.x += f*(.9+w*4.); vec4 m = viewMatrix*vec4(p,1.); m.x += position.x*.010*(1.+ -m.z*.055); a = (.12+.26*position.y)*smoothstep(30.,8.,-m.z)*smoothstep(1.2,3.,-m.z); gl_Position = projectionMatrix*m; }",fragmentShader:"varying float a; uniform float o; void main(){ gl_FragColor = vec4(.40,.50,.64,a*o*.85); }"}),qE=w0(Ln?520:900,.9,1.35,a0,8),W_=new tn({transparent:!0,depthWrite:!1,side:At,uniforms:{t:Ot,o:{value:0}},vertexShader:"attribute vec4 s; uniform float t; varying vec2 u; varying float c, n; void main(){ float f = fract(s.y - t*.06*s.w); vec3 p = vec3((s.x-.5)*15.+sin(t*1.1+s.z*30.)*.6+f*2., f*6., -s.z*22.+1.); float a = t*2.2*s.w+s.x*40.; vec2 q = mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*.12; p += vec3(q.x, q.y*sin(a*.7), q.y*cos(a*.7)); u = uv; c = s.x; vec4 v = viewMatrix*vec4(p,1.); n = smoothstep(4.5,8.,-v.z); gl_Position = projectionMatrix*v; }",fragmentShader:"varying vec2 u; varying float c, n; uniform float o; void main(){ vec2 q = u*2.-1.; float w = .62*(1.-q.y*q.y)*(1.-.35*q.y)*(.86+.14*sin(q.y*26.)); if (abs(q.x) > w || n < .02) discard; vec3 k = mix(vec3(.46,.20,.06),vec3(.55,.34,.10),c)*(1.-.45*smoothstep(.09,.0,abs(q.x))); gl_FragColor = vec4(k,.92*o*n); }"}),XE=w0(Ln?14:22,.7,1.4,W_,8),o0=new tn({transparent:!0,depthWrite:!1,uniforms:{t:Ot,o:{value:0},k:{value:1}},vertexShader:"attribute vec4 s; uniform float t, k; varying vec2 v; varying float a, f, q; void main(){ float c = t*(2.6+s.w*1.6)+s.x*17., n = floor(c); f = fract(c)*1.5; vec3 h = fract(sin(vec3(n*12.99+s.y*78.2, n*39.3+s.z*41.7, n*7.7+s.x*93.1))*43758.5); q = h.z*40.; float x = (h.x-.5)*13., z = 5.-pow(h.y, 1.25)*24., y = k > .5 && abs(x) > 1.96 ? .135 : .01, g = .13+.13*h.z; v = vec2(uv.x*2.-1., uv.y); vec4 p = viewMatrix*vec4(x, y, z, 1.); p.xy += vec2(position.x*g*1.7, (position.y+.5)*g); a = step(f, 1.)*smoothstep(26., 9., -p.z)*(.55+.45*h.x); gl_Position = projectionMatrix*p; }",fragmentShader:"varying vec2 v; varying float a, f, q; uniform float o; void main(){ float k = 0.; for (int i=0;i<6;i++){ float j = float(i), r = fract(sin(j*37.7+q)*913.1), x = (j/5.-.5)*1.7*(.5+.6*r)*(.25+f), y = (1.5+1.7*r)*f-(2.2+.9*r)*f*f; vec2 e = (v-vec2(x, y+.05))*vec2(1.7, 1.); k += smoothstep(.115, .02, length(e))*step(0., y+.04); } k += smoothstep(.55, 0., length((v-vec2(0.,.03))*vec2(1.,5.)))*(1.-f)*.6; if (k < .02) discard; gl_FragColor = vec4(vec3(.46,.56,.70), min(k, 1.)*a*o*(1.-f*.55)); }"}),KE=w0(Ln?300:460,0,1,o0,3),q_=Array.from({length:7},(n,e)=>{let t=new dn(new Oi({map:A_,color:"#8fa6c0",transparent:!0,opacity:.2,depthWrite:!1,fog:!1}));return t.scale.set(17,5.5,1),t.position.set(y(-6,6),1.4,-15-e*5),t.renderOrder=5,Re.add(t),t}),jE=(()=>{let n=document.createElement("canvas");n.width=64,n.height=128;let e=n.getContext("2d");e.font="900 122px Arial",e.textAlign="center",e.lineJoin="round",e.lineWidth=16,e.strokeStyle="#140a08",e.strokeText("!",32,108),e.fillStyle="#fff",e.fillText("!",32,108);let t=new Gr(n);return t.colorSpace=Pt,t})(),YE=Array.from({length:5},()=>{let n=new dn(new Oi({map:jE,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,fog:!1}));return n.renderOrder=9,n.visible=!1,Re.add(n),n}),JE={brute:2.45,guard:2.2,crawler:1.05,courier:2.15,tyre:1.5},na=new ht(Vs,al(od,"#ff4a30",0));na.scale.set(1.15,1,17);na.renderOrder=5;Re.add(na);var X_=-1,uh=0,Ue=0,Ed=0,le="load",bi=0,la=!0,nh=1,xd=9,fh=50,ol=new N(0,1,0),ta=new N(0,3,-5),Fn=new N,Rn=new N;function T0(){let n=innerWidth,e=innerHeight,t=n/e;On.setPixelRatio(Math.min(devicePixelRatio||1,Ln?1.75:2)*nh),On.setSize(n,e,!1),Zs.scale.x=Js.scale.x=t>1.2?1.6:1,Dt.aspect=t,fh=t<.8?58:46,xd=Math.max(3.25/(Math.tan(fh*Math.PI/360)*t),8.6),Dt.updateProjectionMatrix(),Nd(),Pd=""}addEventListener("resize",T0);var vd=n=>{let e=Dt.aspect>1;return Rn.set(Ed+Et*.6*n,xd*((e?.55:.6)-.18*n)+(g?.bus&&e?1.5:0),xd*(.8-.22*n)),Fn.set(Ed*.7+Et*.6*n,.3+.3*n+(Ze?.5:0),-(e?4.6:xd*.17)*(1-n)),fh};function ZE(n){let e=Dt.aspect<.8,t=fh,i=4.5;if(Ed=Ge(Ed,Et*.16,5,n),le==="intro")t=g2(),ta.copy(Rn),ol.copy(Fn),Dt.fov=t;else if(le==="menu"){let r=Math.sin(bi*.16)*.42-.18,a=e?5:4.6;Rn.set(Math.sin(r)*a+(e?0:-1.1),1.2+.12*Math.sin(bi*.3),.1-Math.cos(r)*a),Fn.set(e?0:1.35,e?.78:1.18,.1),t=e?44:38,i=3}else if(le==="leave"){vd(0);let r=bn(bi/3.2);Rn.x-=1.6*r,Rn.y-=1.2*r,Rn.z-=1.2*r,Fn.x-=1.6*r,Fn.z-=7*r,i=2.4}else if(le==="title"){t=vd(0);let r=1-bn(bi/1.9);Rn.lerp(xn.set(2.2,.9,-3.6),r*.9),Fn.lerp(xn.set(0,1.35,2),r*.9),i=30}else t=vd(le==="over"?bn(bi/2.2):0);la&&le!=="intro"&&(ta.copy(Rn),ol.copy(Fn),Dt.fov=t,la=!1),le!=="intro"&&(ta.lerp(Rn,1-Math.exp(-i*n)),ol.lerp(Fn,1-Math.exp(-i*n)),Dt.fov=Ge(Dt.fov,t,5,n)),Ue=Ge(Ue,0,8,n);let s=pi.wind*.025*Math.sin(Ot.value*2.1);Dt.position.set(ta.x+y(-1,1)*Ue*.05+s,ta.y+y(-1,1)*Ue*.05,ta.z),Ri=Ge(Ri,0,5,n),le==="play"&&(Dt.fov-=Ri*.9),Dt.lookAt(ol.x+y(-1,1)*Ue*.02+s,ol.y,ol.z),Dt.rotation.z+=pi.wind*.006*Math.sin(Ot.value*1.3),Dt.updateProjectionMatrix(),le==="play"&&(Dt.fov+=Ri*.9)}var js=[],Nt=(n,e="#ffb52e",t=1500)=>{js.push({t:n,c:e,l:t,m:t}),js.length>3&&js.shift()},Ct=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch{}},fi=n=>(n-2)*.35,Ei=(n,e)=>{let t=ie(n);e!==void 0&&(t.innerHTML=e),t.classList.remove("on"),t.offsetWidth,t.classList.add("on")},vh={oldman:"#8fa2c8",raincoat:"#f0bd2c",nurse:"#4fb0ab",butcher:"#efe7da",bouncer:"#c6e03a",cop:"#5b9bea",punk:"#ff4fa0",hunter:"#ff7d2e",ronin:"#b98cff",prepper:"#c9a56a",collector:"#ff6a5c",tourist:"#7fe06a"},K_={runner:"runner",brute:"brute",courier:"bikebell",guard:"muffle",bride:"wail",crawler:"wheeze",gasser:"gurgle0"},$a={oldman:"THE OLD MAN",raincoat:"THE GIRL IN THE RAINCOAT",nurse:"THE NURSE",butcher:"THE BUTCHER",bouncer:"THE BOUNCER",cop:"THE OFFICER",punk:"THE PUNK",hunter:"THE HUNTER",ronin:"THE RONIN",prepper:"THE PREPPER",collector:"THE COLLECTOR",tourist:"THE TOURIST"},j_={oldman:"Spots the fast ones early",raincoat:"Throws you a shotgun",nurse:"Brings back the fallen",butcher:"Brings a knife to every stop",bouncer:"20% chance to hit back",cop:"Shoots a zombie now and then",punk:"BACKUP fills faster",hunter:"More ammo in every gun",ronin:"60% chance to cut back",prepper:"Sets a lane on fire now and then",collector:"Picks up the crates you miss",tourist:"Stuns them with the flash"},$E=n=>n.map(e=>`<span><b style="color:${vh[e]}">${e==="raincoat"?"RAINCOAT GIRL":$a[e]}</b> ${j_[e]}</span>`).join(""),p_={inspector:"INSPECTOR: CHANGES LANE",guard:"GUARD: BREAK THE SHIELD",groom:"NEWLYWEDS: HIT BOTH",courier:"COURIER: VERY FAST",gasser:"PETROL: SHOOT IT"},m_=new Set,Y_=()=>Y_.b||=new zn().setFromObject(Xa.bus),ia=(n,e,t)=>kt.hit(n,e,t)||Te.o.visible&&Wg(Y_(),Te.o.position.x,Te.o.position.z,Te.o.rotation.y,n,e,t);cg((n,e)=>ia(Xt(n),e+Rr,.4));var sa={flare:["FLARE GUN","2 shots. Takes everyone around it","#ff6a3a"],hagle:["SHOTGUN","+2 shells","#ffb45a"],rifle:["AUTO RIFLE","14 rounds","#7af0dc"],liv:["REVIVE","One passenger comes back","#ff8a8a"],kaffe:["SLOW MOTION","Coffee","#e2ab70"],spray:["PUSH BACK","Shoves them back, then blows up among them","#bfe6ff"],mini:["MINIGUN","180 rounds. Finds them in every lane","#ffd23a"],kniv:["KNIFE","The next one who gets grabbed stabs back","#e4edf2"],stopp:["FULL BACKUP","The bus is ready","#ff7a5a"]},QE={},e2=n=>QE[n]||=Bi(384,84,(e,t,i)=>{let[s,,r]=sa[n];e.font='900 50px "Roboto Condensed","Arial Narrow",Arial,sans-serif';let a=Math.min(t-40,e.measureText(s).width),o=(t-a)/2-18;e.fillStyle="#0c0907",e.beginPath(),e.roundRect?e.roundRect(o,4,a+36,i-8,12):e.rect(o,4,a+36,i-8),e.fill(),e.lineWidth=5,e.strokeStyle=r,e.stroke(),e.fillStyle=r,e.textAlign="center",e.textBaseline="middle",e.fillText(s,t/2,i/2+3,t-40)});function A0(n,e,t=0,i=1){if(n.rag)return;let s=n.name==="brute"||n.name==="boss"?.6:1,r=i*s,a=1.7*n.o.scale.y,o=y(-1,1),l=Math.random()<.5?10:11,c=n.name==="crawler"?.55:0,h=y(.6,1.4),f=y(-1,1)*4.5,u=y(-2,2),d=-y(7,11);n.dead=0,n.vx=n.vz=n.vy=n.spin=0,Xv(n,(p,_)=>{let b=gt(_.y/a,0,1.1)+c,m=p===2||p===6?1:p===3||p===7?-1:0,v=new N(0,0,.5*(1-b*.4)),S=y(-.25,.25);return e==="bat"?(v.x+=t*r*(.5+4.2*b*b)+S,v.y+=r*(.5+1.5*b*h),v.z-=r*(.4+1.9*b*b)+m*o*1.2):e==="smash"?(v.y-=r*4.4*b,v.x+=S*2+o*.5*b,v.z+=r*(b>.7?-1.3:.9),p===l&&(v.z+=2)):e==="gun"?(v.z-=r*(.5+3*Math.exp(-((b-.76)**2)*9))*(1+m*o*.8),v.x+=o*.9*b+S,v.y+=.3*r*b,p===l&&(v.z+=1.4)):e==="bus"?(v.x+=u+S*3,v.y+=3.4+h*2.2+f*(b-.5)*.5,v.z+=d*(1+.25*(b-.5)*f*.3)):e==="throw"?(v.x+=t*r*(1.2+1.8*b),v.y+=.8*r,v.z+=i*(.4-1.6*b)):(v.x+=o*.5*b+S,v.z-=.5*b,p===l&&(v.z+=1.2)),v})}function t2(n){for(let e of Li)if(e.grab===n){delete e.grab;let t=e.o.position;e.dead=0,A0(e,"throw",t.x<0?-1:1,1.7),t.z<9&&ii(t.x,.9,t.z,40,5,[0,.7,.3],1.2)}}var qc={oldman:[[.72,"clot"],[1.03,"jet"]],raincoat:[[.32,"spit"],[.57,"arc"],[.81,"spit"],[1.05,"pop"]],nurse:[[.33,"arc"],[.81,"jet"]],butcher:[[.66,"pop"]],bouncer:[[.38,"arc","mush1"],[.99,"sheet","mush3"]],cop:[[.36,"spit"],[.78,"jet"]],punk:[[.36,null,"thud"],[.9,"jet"]],hunter:[[.78,"drip"],[1.32,"jet"]],ronin:[[.31,"arc","slice"],[.82,"sheet","slice"]],prepper:[[.35,"spit"],[.65,"arc"],[.96,"jet"]],collector:[[.48,"spit"],[.96,"jet"]],tourist:[[.22,"spit"],[.54,"spit"],[.85,"arc"],[1.16,"jet"]]},n2={oldman:1.75,raincoat:1.5,nurse:1.35,butcher:1.5,bouncer:1.5,cop:1.4,punk:1.5,hunter:1.7,ronin:1.55,prepper:1.5,collector:1.5,tourist:1.45},J_=(n,e)=>{delete n.held,n.dead=0;let t=n.o.position;A0(n,"throw",Math.sign(t.x-e.o.position.x)||1,y(.6,1.1))};function i2(n,e,t,i){let s=n.o.position,r=n.prey,a=n.side,o=qc[n.name].at(-1)[0];for(n.t+=e,s.x=Ge(s.x,t-a*.12,8,e),s.z=Ge(s.z,i,8,e),n.o.rotation.y=Ge(n.o.rotation.y,Math.PI-a*(n.t<o+.3?.72:0),14,e);n.cut<qc[n.name].length&&n.t>=qc[n.name][n.cut][0];){let[,l,c]=qc[n.name][n.cut++],h=r?r.o.position:n.tyre||Ze?.o.position||s,f=n.low?.45:1.25;J(c||"stab"+(Math.random()*3|0),{vol:1.05,pan:gt(s.x*.3,-1,1)}),Ue=Math.max(Ue,2.2),Ct(20),!n.tyre&&l&&M0[l]({x:h.x-a*.1,y:f,z:h.z+.15},a*.8,y(.7,1.5)*(Ln?.65:1),r?.held===n?r:null),r&&r.held===n&&(n.cut===qc[n.name].length?(J_(r,n),n.name==="ronin"&&!n.low&&(r.b.head.scale.setScalar(.001),di("g_head",h.x,1.7,h.z,-a*2.2,4.6,-1.4),r.spray=1.2,r.jet=3.4),l==="jet"&&(r.spray=1.1,r.jet=3.6),J("splat1",{vol:.5})):r.go("hit",{once:!0,fade:.03,rate:1.5}))}n.t>=n2[n.name]&&(n.state="ok",n.o.rotation.y=Math.PI,n.prey=null)}var g_="",Rd=(n,e)=>{let t;do t=n+(Math.random()*e|0);while(t===g_);return g_=t},Z_=()=>Math.random()<.16?Rd("gurgle",2):Rd("moan",10),$_={muffle:1.8,gurgle0:1.4,gurgle1:1.25,wheeze:1.6,wail:.75},b_=1.5;function s2(n){if((b_-=n)>0)return;let e=[...xt.values()].filter(a=>a.z.d>.02&&a.z.d<1.05&&!a.z.side||a.z.d>.3);if(b_=y(.6,1.4)*gt(1.4-e.length*.09,.6,1.4),!e.length)return;let t=e[Math.random()*e.length|0],i=t.z,s=K_[i.type],r=s&&!["bikebell","runner"].includes(s)&&Math.random()<.6?s:Z_();J(r,{vol:gt(.42+i.d*.72,.4,1.1)*($_[r]||1),rate:(i.type==="brute"?.72:i.type==="runner"?1.14:1)*y(.88,1.12),pan:fi(i.kol)})}var x_=["splat0","splat1","splat2","mush0","mush1","mush2","mush3","mush0","mush1","mush2","mush3"],v_="",r2=()=>{let n;do n=x_[Math.random()*x_.length|0];while(n===v_);return v_=n},Qa={spawn(n){if(pd(n.type),n.type==="tyre"){let i=Cn("tyre"),s=g.boss;i.position.set(Xt(n.kol),.6,Gi(n.d)),Re.add(i),gn.set(n.id,{o:i,z:n,x0:Ze?Ze.o.position.x:0,t:0}),J("bounce",{pan:fi(n.kol)});return}let e=bl(CE[n.type]||n.type);e.z=n,e.off=y(-.1,.1),NE(e,n),e.x=Xt(n.kol)+e.off,e.d0=n.d,e.o.position.set(e.x+(n.side||0)*4.4,0,Gi(n.d)),e.wz=e.o.position.z,e.go(e.clip,{from:y(.8)}),xt.set(n.id,e);let t=K_[n.type]||Z_();(n.type==="courier"||n.type==="runner"||Math.random()<.5)&&J(t,{vol:n.type==="walker"||n.type==="courier"?.5:.7*($_[t]||1),pan:fi(n.kol),delay:y(.3),rate:n.type==="courier"?y(.97,1.03):void 0}),p_[n.type]&&!m_.has(n.type)&&g.intro===0&&(m_.add(n.type),Nt(p_[n.type],"#ff8a6a",2600))},push(n){let e=xt.get(n.id);e&&(e.kick=(ne.melee?ne.side||y(-1,1):y(-1,1))*.8,e.push=.3,e.go("hit",{once:!0,fade:.04}),e.stun=.42)},hurt(n){let e=xt.get(n.id);if(e){e.go("hit",{once:!0,fade:.04,rate:1.6}),e.stun=.22;let t=e.o.position;Xc(t.x,1.3,t.z+.2,0,"rifle","crawler"),J("hit1",{vol:.4})}},clang(n){let e=xt.get(n.id);J("clang",{vol:.5,rate:y(1.1,1.4)}),e&&Ft(e.o.position.x,1.2,e.o.position.z+.6,.5,.18,.9,"#ffe6a0",0,0,!0)},unshield(n){let e=xt.get(n.id);if(!e)return;e.ex.shield&&(e.ex.shield.visible=!1);let t=e.o.position;di("shield",t.x,1.2,t.z+.5,y(-3,3),y(3,5),y(-3,1),!0),J("clang",{vol:.9}),Ue=Math.max(Ue,2.6),Nt("SHIELD BROKEN")},swap(n){xt.get(n.id)&&J("whistle",{vol:.45,pan:fi(n.kol)})},mad(n){J("scream",{vol:.6,pan:fi(n.kol)}),Nt("NOW YOU MADE IT PERSONAL","#ff8a6a")},swing(n,e){ne.melee=!0,ne.gun="bat";{let s=n.type==="crawler",r=s||e&&Math.random()<.6?"smash":["swing","back","swing","back","smash"][Math.random()*5|0],a=r===ne.last&&!s?{swing:"back",back:"swing",smash:"back"}[r]:r;ne.last=a,ne.side={swing:-1,back:1,smash:0}[a],ne.go(a,{once:!0,fade:.03,from:.095,rate:1.05}),ne.busy=a==="smash"?.4:.35,_d=.22}let t=xt.get(n.id)?.o.position||gn.get(n.id)?.o.position||Ze?.o.position||ne.o.position,i=n.type!=="tyre"&&!n.shield;if(J("swing",{vol:.4}),i){let s={pan:fi(n.kol),rate:n.type==="brute"||!n.type?.78:void 0};J(r2(),{...s,rate:(s.rate||1)*y(.9,1.12),vol:e?1.25:1.05}),J("hit"+(Math.random()*3|0),{...s,vol:.5})}else J("bounce",{vol:.8,pan:fi(n.kol)});(n.type==="brute"||!n.type)&&J("thud",{vol:.7}),Ue=Math.max(Ue,e?3.6:1.8),i&&ii(t.x,n.type==="crawler"?.45:1.5,t.z+.2,y(5,e?34:20),5,[(ne.side??-1)*.7,.45,-.1],1.1),e?(J("perfect",{vol:.55,rate:1}),Nt("PERFECT","#8ff0dc",900),Ct(25)):Ct(14)},flare(n){ne.melee=!1,ne.gun="flare",ne.go("fire",{once:!0,fade:.03,rate:.9}),ne.busy=.42;let e=Xt(g.kol);Et=e,Jt.t=0,Jt.z=n,Jt.from.set(e+.28,1.55,-1.1),Jt.o.visible=!0,St.position.set(e+.2,1.6,-1.3),St.intensity=120,$n.position.set(e+.3,1.55,-1.1),$n.material.opacity=1,$n.scale.setScalar(2.4),Ft(e+.3,1.55,-1.3,1.2,1,.5),J("flare",{vol:1}),Ue=Math.max(Ue,3),Ct(30)},can(n,e){hh();let t=Cn("p_spray");t.scale.setScalar(1.15),Re.add(t),Ar={o:t,at:e,x:Xt(g.kol)+.42,to:[0,-9],late:0}},canboom({kol:n,d:e}){let t=Ar?.to[0]??Xt(n),i=Ar?.to[1]??Gi(e);hh(),hd(t,i,.85);for(let s=0;s<7;s++){let r=s*.9;Ft(t+Math.cos(r)*.7,y(.4,1.6),i+Math.sin(r)*.7,y(1.7,3),y(.9,1.4),1,"#ffffff",Math.cos(r)*2.2,Math.sin(r)*2.2)}di("g_arm",t,1,i,y(-3,3),y(4,6),y(-2,2)),J("boom",{vol:1.05,rate:1.18}),J("clang",{vol:.6,rate:.7,delay:.03}),Ct([35,20,45]),Nt("KABLAM","#ff6a5a",900),Ue=Math.max(Ue,5.5),Ri=Math.max(Ri,3),En(t,i,1.8)},flareboom({kol:n,d:e}){let t=Xt(n),i=Gi(e);Jt.o.visible=!1,hd(t,i,1.45),St.color.set("#ff7a4a"),St.intensity=95,J("bigboom",{vol:1.25}),Ct([50,30,90]),Nt("KABOOM","#ff7a3a",1100),rs=Math.max(rs,.7),Ri=Math.max(Ri,6),ra=Math.max(ra,130),Ue=Math.max(Ue,12),En(t,i,2.4);for(let s=0;s<14;s++){let r=y(6.3),a=y(2,7);ti.push({x:t,y:y(.3,1.2),z:i,vx:Math.cos(r)*a,vy:y(2,8),vz:Math.sin(r)*a,l:y(.6,1.5)})}for(let s=0;s<7;s++){let r=s*.9,a=y(.6,1.5);Ft(t+Math.cos(r)*a,y(.2,.9),i+Math.sin(r)*a,y(1.4,2.4),y(.5,1),.9,s%2?"#ff5a22":"#ffc45a",0,0,!0)}Ka.push({x:t,z:i,l:2.6})},calm(){document.body.classList.remove("rage"),Nt("BACK TO WORK","#e0b080",900)},shotgun(n){ne.melee=!1,ne.gun="shotgun",ne.go("fire",{once:!0,fade:.03}),ne.busy=.3,__(n,1),J("shotgun"),J("pump",{vol:.55,delay:.26}),setTimeout(Xg,330),Ue=4.6,Ct([20,20,35])},rifle(n){ne.melee=!1,ne.gun="rifle",ne.go("fire",{once:!0,fade:.02,rate:2.2}),ne.busy=.14,__(n,.55),J("rifle",{vol:.62}),Xg(),Ue=Math.max(Ue,1.3),Ct(8)},kill(n,e,t){if(n.type!=="tyre"&&pd(n.type,1),n.type==="tyre"){let u=gn.get(n.id);if(u&&Ze&&(e==="bat"||e==="perfect")){gn.delete(n.id),gn.set("b"+n.id,u),u.back=0,u.from=u.o.position.clone();return}u&&(gn.delete(n.id),Re.remove(u.o),di("tyre",u.o.position.x,.8,u.o.position.z,y(-5,5),y(4,7),y(-9,-4),!0));return}let i=xt.get(n.id);if(!i)return;xt.delete(n.id);let s=i.o.position,r=n.type==="crawler",a=r?.4:n.type==="brute"?1.5:1.25,o=e==="bat"||e==="perfect",l=o?ne.side??-1:0;if(Math.random()<.5&&J(Rd("death",4),{vol:.8,rate:(n.type==="brute"?.7:1)*y(.88,1.15),pan:fi(n.kol),delay:.03}),e==="knife")return;if((t||Math.random()<.6)&&En(s.x,s.z-.3,t?2.2:y(.7,1.8)),(e==="shotgun"||e==="rifle")&&J("splat"+(Math.random()*3|0),{vol:.4,delay:.07,pan:fi(n.kol)}),t&&(Md++,Qf()&&Fg(),UE(s.x,a,s.z),Md%2&&s0(1),J("gore"+(Math.random()*2|0),{vol:e==="bat"||e==="perfect"?.95:.6,delay:e==="bat"||e==="perfect"?0:.08,pan:fi(n.kol)}),Ue=Math.max(Ue,3.4)),i.ex.bike?.visible&&(i.ex.bike.visible=!1,J("bellding",{vol:.55,delay:.32,rate:y(.9,1),pan:fi(n.kol)}),di("bike",s.x,.7,s.z,y(-3,3),y(3,6),y(-5,-1),!0)),i.ex.shield?.visible&&(i.ex.shield.visible=!1,di("shield",s.x,1.2,s.z,y(-3,3),4,-3,!0)),e==="shotgun"||e==="blast"||n.type==="gasser"||t&&e!=="bus"||e==="bus"&&Math.random()<.45){let u=e==="bus"?2.1:e==="blast"||n.type==="gasser"?1.7:e==="shotgun"?1.35:1;["g_head","g_arm","g_arm","g_leg","g_leg","g_chest"].forEach((d,p)=>{r&&d==="g_leg"||di(d,s.x+y(-.2,.2),a+[.45,.15,.1,-.6,-.6,0][p]*(r?.2:1),s.z,(y(-2.6,2.6)+l*2)*u,y(2,5.2)*u,y(-5.5,-1)*u)}),t&&ii(s.x,a,s.z,60,6,[l*.6,.6,-.7],1.35),Xc(s.x,a,s.z,l,e,n.type),Ii(i);return}let c=e==="bus"?4:1;i.vx=(l||(e==="bus"?y(-1,1):0))*y(1.2,2.2)*(n.type==="brute"?.4:1)*c,i.vz=-y(1.4,2.4)*c,i.vy=e==="bus"?y(3,6):0;let h=i.vx,f=i.vz;if(A0(i,e==="bus"?"bus":o?ne.side===0?"smash":"bat":["rifle","cop","mini"].includes(e)?"gun":"drop",l,e==="perfect"?y(1.5,2):e==="bat"?y(.9,1.4):e==="mini"?y(1,1.5):y(.8,1.2)),i.vx=h,i.vz=f,Li.push(i),e==="perfect"||e==="bat"&&Math.random()<.3)i.b.head.scale.setScalar(.001),di("g_head",s.x,r?.5:a+.4,s.z,l*y(3,5),y(3,5),y(-3.5,-1)),i.spray=y(.5,1);else if(Math.random()<.28){let u=Math.random()<.5?"L":"R";OE(i,"uarm"+u),di("g_arm",s.x,a+.2,s.z,l*y(1,4)+y(-1,1),y(2,5),y(-4,-1))}Xc(s.x,a+.2,s.z,l,e,n.type,i),En(s.x+i.vx*.34,s.z+i.vz*.3,y(.8,1.7),.34,Math.random()<.5?i0:ch,$c(i.vx,i.vz))},growl(n){J(Rd("growl",4),{vol:.9,rate:(n.name==="brute"?.68:n.name==="runner"?1.18:1)*y(.9,1.1),pan:fi(n.z.kol)})},boom(n){hd(Xt(n.kol),Gi(n.d),1.1),J("boom",{vol:1.15,rate:y(.92,1.06)}),ra=Math.max(ra,90),Ka.push({x:Xt(n.kol),z:Gi(n.d),l:1.8}),Ct([40,30,60]),Nt("BOOM","#ff8a4a",900)},gorefeast(){Md=0,Ot.value-Td>.9&&!Qf()&&(td(),Ri=Math.max(Ri,5)),J("thunder",{vol:.35,rate:1.5}),J("gore0",{vol:1.1,rate:.8}),s0(4),Ct([30,20,60])},combo(n){if(Nt(n+" IN A ROW","#8ff0dc"),n>=100)return G_(n);let e={10:"ON A ROLL",20:"NO BRAKES",30:"FULL SPEED",50:"UNSTOPPABLE",75:"OUT OF CONTROL"}[n];e&&cd(n>=50?2:n>=20?1:0,e,n+" in a row")},multi(n){cd(n===4?0:1,{4:"MULTIKILL",5:"MASSACRE",6:"CLEAN SWEEP"}[n],{4:"Four at once",5:"Five at once",6:"Backup got them all"}[n])},perfects(n){cd(n>=8?2:n>=5?1:0,"PERFECT x"+n,"Dead on time")},lost(n,e){w_("f:"+e),oh("x:"+e);let t=Ke[e],i=xt.get(n.id);xt.delete(n.id);let s=gn.get(n.id);if(s&&(gn.delete(n.id),s.z={d:9},s.gone=1,gn.set("x"+n.id,s)),t.state="taken",t.t=0,t.go("taken",{once:!0,fade:.1}),i){if(i.grab=t,i.dead=0,Li.push(i),i.ex.bike&&(i.ex.bike.visible=!1),i.ex.shield?.visible){i.ex.shield.visible=!1;let r=i.o.position;di("shield",r.x,1.1,r.z,(r.x<0?-1:1)*2.6,3.4,-1.5,!0)}i.go(i.c.grab?"grab":"walk",{fade:.1})}J(e==="oldman"?"scream2":"scream",{vol:.95}),J("hit2",{vol:.7,delay:.25}),J("munch",{vol:.95,delay:.7,pan:gt(t.o.position.x*.3,-1,1)}),Ue=6,Ei("hurt"),Ct([80,40,120,40,80]),Ei("scream",Rc()?`<b>${$a[e]}</b><i>got eaten. Hold the line!</i>`:`<b>NOBODY LEFT</b><i>${g.lv==="night"?"The bus is empty.":"The line is lost. Back to stop 1."}</i>`),g.over&&R2()},slip(n){let e=xt.get(n.id);e&&(xt.delete(n.id),e.grab=null,e.dead=0,Li.push(e))},stab(n,e,t){let i=Ke[e],s=xt.get(n.id),r=gn.get(n.id),a=i.slot>.5?-1:1;if(xt.delete(n.id),Object.assign(i,{state:"stab",t:0,cut:0,side:a,prey:s||null,low:n.type==="crawler"||!!r,tyre:null}),e!=="bouncer"&&i.wear("knife",e==="ronin"?ul("katana",1.12,.06):ul(e==="butcher"?"cleaver":"knife")),i.go(i.low?"stablow":"stab",{once:!0,fade:.08}),r&&(gn.delete(n.id),i.tyre={x:r.o.position.x,z:r.o.position.z},Re.remove(r.o),di("tyre",r.o.position.x,.5,r.o.position.z,y(-1,1),1.5,-1,!0),J("hiss",{vol:.7,delay:.3})),s){if(s.held=i,s.dead=0,Li.push(s),s.ex.bike&&(s.ex.bike.visible=!1),s.ex.shield?.visible){s.ex.shield.visible=!1;let o=s.o.position;di("shield",o.x,1.2,o.z,a*3,4,-2,!0)}s.go(s.c.idle?"idle":"walk",{fade:.1,rate:1})}e==="bouncer"?J("swing",{vol:.8,delay:.2}):e==="ronin"?J("katana",{vol:.95,rate:1}):J("shing",{vol:.85}),Nt(e==="ronin"?"CUT DOWN":t?"NOT TONIGHT":e==="bouncer"?"HIT BACK":"STABBED BACK","#dfe8ee",1600),Ei("scream",`<b style="color:#9ff0c0">${$a[e]}</b><i>${e==="bouncer"?"clubbed it":e==="butcher"?"chopped it":e==="ronin"?"cut it down":"stabbed it"} and survived</i>`),Ue=Math.max(Ue,2.5),Ct([15,30,30])},cop(n){let e=Ke.cop;!e||e.state!=="ok"||(e.shootT=1.1,e.mark=n.id!==void 0?xt.get(n.id)||null:Ze,e.go("shoot",{once:!0,fade:.1}))},copshot(n){let e=Ke.cop,t=xt.get(n.id);if(!e?.ex.pistol||!t)return;let i=e.ex.pistol.getWorldPosition(new N),s=t.o.position,r=n.type==="crawler"?.4:1.35;J("pistol",{vol:.9,rate:.95+Math.random()*.1,pan:gt(i.x*.3,-1,1)}),aa.position.set((i.x+s.x)/2,(i.y+r)/2,(i.z+s.z)/2),aa.lookAt(s.x,r,s.z),aa.scale.set(1,1,Math.hypot(s.x-i.x,r-i.y,s.z-i.z)),aa.material.opacity=.95,$n.position.copy(i),$n.position.z-=.3,$n.material.opacity=1,$n.scale.setScalar(.9),Ft(i.x,i.y,i.z-.35,.4,.5,.4),Ue=Math.max(Ue,.8)},molotov(n){let e=Ke.prepper;!e||e.state!=="ok"||(e.shootT=1.2,e.mark=n.t?xt.get(n.t.id)||null:Ze,e.ex.bottle.visible=!0,e.go("throw",{once:!0,fade:.1}),qt={m:n,t:0,out:!1},J("lighter",{vol:.8,delay:.12}))},molhit(n){qt&&(qt.o.visible=!1),qt=null;let e=Xt(n.kol);wr.q=n,wr.t=0,wr.x=e,wr.o.visible=!0,St.position.set(e,1.4,n.z),St.intensity=120,Ka.push({x:e-1.1,z:n.z,l:.9},{x:e+1.1,z:n.z,l:.9}),J("molotov",{vol:1.05,pan:fi(n.kol)}),Ue=Math.max(Ue,3.5),Ct([30,20,30]),Nt("MOLOTOV","#ffb04a",1100);for(let t=0;t<14;t++){let i=y(6.3),s=y(1,4);ti.push({x:e,y:.4,z:n.z,vx:Math.cos(i)*s,vy:y(2,6),vz:Math.sin(i)*s,l:y(.4,1.1)})}xi.push({x:e,z:n.z,s:2.3,r:y(6.3),g:0,kind:1,c:1,soot:!0})},fireout(){wr.q=null},back(n){let e=Ke[n];t2(e),e.reset(),_0(e),e.o.rotation.y=Math.PI,e.state="ok",e.o.position.set(e.slot*2.2,0,7.5),e.go("walk",{rate:2})},drop(n){w_("p:"+n.type);let e=new Vt,t=Cn(n.type==="flare"?"p_hagle":"p_"+n.type),i={flare:"#ff5a2a",liv:"#ff5a5a",hagle:"#ffb45a",rifle:"#7af0dc",kaffe:"#d9a066",spray:"#bfe6ff",kniv:"#e4edf2",stopp:"#ff6a4a",mini:"#ffd23a"}[n.type];e.add(t);let s=new ht(Vs,al(Ai,i,.75));s.scale.set(1.7,1,1.7),s.position.y=.02,s.renderOrder=3;let r=new dn(Ws(Ai,i,.42));if(r.scale.set(.7,3.4,1),r.position.y=1.3,e.add(s,r),["hagle","rifle","flare","mini"].includes(n.type)){let o=n.type==="flare",l=n.type==="mini"?O_():Cn(o?"flaregun":n.type==="hagle"?"shotgun":"rifle");l.scale.setScalar(o?1.75:1.02),l.rotation.set(o?1.2:.35,0,Math.PI/2),l.position.set(o?.3:.4,o?.5:.47,.1),t.add(l)}let a=new dn(new Oi({map:e2(n.type),transparent:!0,depthTest:!1,depthWrite:!1,fog:!1}));a.renderOrder=8,a.position.y=1.25,e.add(a),e.scale.setScalar(1.12),t.rotation.y=y(-.5,.5),e.position.set(Xt(n.kol),ln(Xt(n.kol)),Gi(n.d)),Re.add(e),Qn.set(n.id,{o:e,d:n,tag:a})},pickup(n){oh("p:"+n.type);let e=Qn.get(n.id);e&&(Re.remove(e.o),Qn.delete(n.id));let t=n.type,i=[sa[t][0],sa[t][2]],s={hagle:`+${Si().hagle} shells`,rifle:`${Si().rifle} rounds`,flare:`${Si().flare} shots. Takes everyone around it`}[t];if(Nt(...i),Ct([10,15,10]),Ei("got",`${["hagle","rifle","flare","kniv","mini"].includes(t)?`<img src="assets/w_${{hagle:"shotgun",kniv:"knife"}[t]||t}.webp" alt="">`:""}<b style="color:${sa[t][2]}">${sa[t][0]}</b><i>${s||sa[t][1]}</i>`),t==="liv")J("heal",{rate:1});else if(t==="kaffe")J("slurp");else if(t==="spray"){J("spray");for(let r=0;r<9;r++)Ft(Et+y(-2.4,2.4),y(.4,1.4),y(-3,-.4),y(1.4,2.4),y(.7,1.2),.8,"#eef6fc",y(-1,1),y(-7,-3))}else t==="kniv"?J("shing",{vol:.7}):J("pickup",{rate:1}),(t==="hagle"||t==="rifle")&&J("pump",{vol:.7,delay:.1}),t==="mini"&&(J("legend",{vol:.8}),cd(1,"MINIGUN","Hold on"),Ct([30,30,30,30,90])),t==="stopp"&&J("pling",{delay:.1})},spinup(){J("minispin",{vol:.9})},spindown(){J("minidown",{vol:.85}),Va=0},mini(n,e){let t=xt.get(n.id),i=t?t.o.position:gn.get(n.id)?.o.position||Ze?.o.position;if(!i)return;ne.melee=!1,ne.gun="mini",ne.busy=.12,ne.go("gunwalk",{fade:.08,rate:.5}),Et=Xt(g.kol),Va=.16,ty=Math.atan2(i.x-Et,-(i.z-Rr)),Ot.value-y_>.42&&(y_=Ot.value,J("mini",{vol:.95,rate:1}));let s=Ks.b.localToWorld(xn.set(0,.64,0)),r=s.x,a=s.y,o=s.z,l=n.type==="crawler"?.35:n.type==="brute"?1.4:1.15,c=e%5<2,h=i.x+(c?y(-.9,.9):y(-.12,.12)),f=c?.02:l+y(-.35,.35),u=i.z+(c?y(-1.2,1.6):.1);l2(r,a,o,h,f,u),$n.position.set(r,a,o-.12),$n.material.opacity=1,$n.scale.setScalar(y(1.3,2.4)),St.color.set("#ffc46a"),St.position.set(r,a+.1,o-.5),St.intensity=y(50,95),c2(h,f+.06,u,c?y(.55,1):y(.35,.6));let d=c?10:5;for(let p=0;p<d;p++){let _=y(1.5,5.5),b=y(6.3);ti.push({x:h,y:f+.03,z:u,vx:Math.cos(b)*_*.8,vy:y(1.4,c?6:3),vz:Math.sin(b)*_*.8+1.2,l:y(.2,.55),k:1.7})}c?(h2(h,u),Ft(h,.2,u,y(.5,.9),y(.25,.45),.62,"#8f867c",y(-.4,.4),y(0,.8)),e%6===1&&Xs.push({x:h,y:.08,z:u,vx:y(-2,2),vy:y(2,5),vz:y(-.5,2.5),s:y(.018,.045),r:y(6),w:y(-12,12),l:1.2}),e%4===1&&J("ricochet",{vol:.32,rate:y(.8,1.35),pan:fi(n.kol??2)})):(ii(h,f,u,Ln?4:7,y(1.6,3.2),[y(-.4,.4),.5,-.7],.8),t&&(t.kick=y(-.55,.55),e%2===0&&(t.go("hit",{once:!0,fade:.03,rate:2.2}),t.stun=.12))),e%2===0&&Xg(),Ue=Math.max(Ue,1.9),e%5===0&&Ct(12)},fetch(n){let e=Ke.collector,t=Qn.get(n.id);!e||e.state!=="ok"||(e.shootT=.98,e.mark=null,e.fetch=n,e.go("pick",{once:!0,fade:.1}))},fetched(n){let e=Ke.collector,t=Qn.get(n.id);e&&(e.fetch=null),Nt("GOT IT FOR YOU","#ff9a8c",1200),J("swing",{vol:.5}),t&&(Qn.delete(n.id),t.tag.visible=!1,ml.push({o:t.o,t:0,from:[t.o.position.x,.8,t.o.position.z]}))},snap(){let n=Ke.tourist;!n||n.state!=="ok"||(n.shootT=1.05,n.mark=null,n.go("snap",{once:!0,fade:.1}),J("camwind",{vol:.6}))},flashed(n){let e=Ke.tourist;if(J("camera",{vol:1}),e?.ex.camera){let t=e.ex.camera.getWorldPosition(new N);An.position.copy(t),An.life=1,An.k=.9,St.color.set("#e8f0ff"),St.position.set(t.x,t.y+.4,t.z-1.4),St.intensity=130}rs=Math.max(rs,1.5),Ct([20,10,20]),Nt("SAY CHEESE","#eaf4ff",1200);for(let t of n){let i=xt.get(t.id);i&&(i.stun=1.9,i.go("hit",{once:!0,fade:.06,rate:.32}))}},dropgone(n){let e=Qn.get(n.id);e&&(e.gone=1)},toss(n){let e=Qn.get(n.id);e&&(e.fly=0,e.from=Ke.raincoat.o.position.clone()),Nt("SHOTGUN INCOMING","#ffb45a",2e3),J("swing",{vol:.5}),J("thud",{vol:.35,delay:.6,rate:1.5})},move(){J("step"+(Math.random()*2|0),{vol:.6})},lightning(){pi.rain&&(ih=1,J("thunder",{vol:.8,delay:.35,rate:1}))},slowend(){Nt("BACK TO WORK","#e0b080",900)},charged(){Nt("BACKUP READY","#ff8a6a",2200),Ya("ram",0)||Ei("scream","<b>BACKUP READY</b><i>Press BACKUP. The bus runs over everyone in the street.</i>"),J("pling",{rate:1.25}),J("horn",{vol:.42,rate:1.12,delay:.18}),Ct([18,60,18])},bus(){Er("ram",1),J("backup",{vol:1.15,rate:1}),Kt.blind("EXPRESS"),Ct([30,60,200])},bump(){J("thud",{vol:.3,rate:1.3}),Ue=Math.max(Ue,1.2),Ct(12)},hold(){Nt("HOLD THE DOORS","#8ff0dc",3e3),J("pling"),J("hiss",{delay:.3})},board(n,e){let t=Ke[n];t.state="board",t.t=0,Nt("ONE ABOARD +"+e,"#8ff0dc",1200)},cleared(){A2()},boss(n,e){if(e==="enter")pd("boss"),Ze=bl("boss"),Ze.o.scale.setScalar(1.12),Ze.x=0,Ze.o.position.set(0,0,-30),Ze.go("walk"),Nt("THE DISPATCHER","#ff6a5a",3600),Ei("scream","<b>THE DISPATCHER</b><i>You are not on the roster.</i>"),J("roar",{vol:.7}),ie("bossbar").hidden=!1;else if(Ze){let t={roar:["roar",1.7],throw:["throw",1],aim:["idle",0],windup:["roar",1],charge:["walk",0],stun:["hit",.7],retreat:["walk",0]}[e];t&&(t[1]?Ze.go(t[0],{once:!0,rate:e==="throw"&&n.hp<n.max/2?1.25:e==="windup"?1.6:1}):Ze.go(t[0],{rate:e==="charge"?2.6:1})),(e==="roar"||e==="windup")&&J(e==="roar"?"roar":"roar2")}},aim(n,e){X_=n,uh=e?1.5:1.1,e?Nt("HIT HIM!","#ff6a5a",1300):g.told||(g.told=!0,Nt("HIT THE TYRES","#ffb52e",3e3),Ei("scream","<b>HIT THE TYRES</b><i>Stand in front of them. They fly back at him.</i>"))},bosshit(n,e){if(!Ze)return;let t=Ze.o.position;e==="rifle"?ii(t.x,1.9,t.z+.6,y(6,16),5,[0,.4,-.6],1.3):Xc(t.x,1.9,t.z+.6,y(-.8,.8),e,"brute"),e!=="rifle"?(Ze.go("hit",{once:!0,fade:.04,rate:.8}),J("roar2",{vol:.8}),Ue=Math.max(Ue,4)):J("hit1",{vol:.35})},bossdead(){pd("boss",1),Ze&&(Ze.go("die",{once:!0,rate:.7}),Ze.dead=1,hd(Ze.o.position.x,Ze.o.position.z,1.3)),J("roar",{rate:.7}),J("boom",{delay:.5}),ie("bossbar").hidden=!0,qs=.001,Nt("SUNRISE","#ffe08a",4e3),Tn("dawn"),uh=0},leg(n,e){e&&oh("f:"+e),ie("fade").classList.add("on"),J("hiss"),Ha={n,f:e,t:.42}},go(){}},ih=0,Ha=null;function __(n,e){St.color.set("#ffcf86");let t=(xt.get(n.id)||gn.get(n.id)||Ze)?.o.position||ne.o.position,i=Xt(g.kol);Et=i,St.position.set(i+.1,1.6,-1.2),St.intensity=95*e,$n.position.set(i+.3,1.5,-1),$n.material.opacity=1,$n.scale.setScalar(e>.8?2.1:1.2),e>.8&&Ft(i,1.5,-1.4,.9,.9,.4);let s=Math.max(.5,-1.1-t.z);tr.position.set(i,1.38,-1.1-s/2),tr.scale.set(1,1,s),tr.material.opacity=e>.8?.5:.95}var _d=0,l0=7,Q_=4,Hd=(l0-1)*Q_+1,ea=[],xl=new an,ey=new Float32Array(Hd*6),c0=new Float32Array(Hd*2);xl.setAttribute("position",new fn(ey,3));xl.setAttribute("k",new fn(c0,1));xl.setIndex(Array.from({length:Hd-1},(n,e)=>[e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2]).flat());var dh=new ht(xl,new tn({transparent:!0,depthWrite:!1,side:At,vertexShader:"attribute float k; varying float v; void main(){ v = k; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float v; void main(){ gl_FragColor = vec4(.80,.84,.92, v*v*.24); }"}));dh.frustumCulled=!1;dh.visible=!1;Re.add(dh);var a2=(n,e,t,i,s)=>.5*(2*e+(t-n)*s+(2*n-5*e+4*t-i)*s*s+(3*e-n-3*t+i)*s*s*s);function o2(n){if(_d=Math.max(0,_d-n),_d>0&&fl.visible?(ne.o.updateMatrixWorld(!0),ea.unshift([fl.localToWorld(new N(0,.7,0)),fl.localToWorld(new N(0,.34,0))])):(ea.pop(),ea.pop()),ea.length>l0&&(ea.length=l0),dh.visible=ea.length>2,!dh.visible)return;let e=ea.length,t=i=>ea[gt(i,0,e-1)];for(let i=0;i<Hd;i++){let s=i/Q_,r=Math.min(Math.floor(s),e-1),a=r>=e-1?0:s-r,[o,l,c,h]=[t(r-1),t(r),t(r+1),t(r+2)];for(let u=0;u<2;u++)for(let[d,p]of[[0,"x"],[1,"y"],[2,"z"]])ey[i*6+u*3+d]=a2(o[u][p],l[u][p],c[u][p],h[u][p],a);let f=Math.max(0,1-s/(e-1));c0[i*2]=f,c0[i*2+1]=f*.2}xl.attributes.position.needsUpdate=xl.attributes.k.needsUpdate=!0}var Va=0,y_=-9,ty=0,sh=0,Kg=0,ml=[],h0=Array.from({length:5},()=>{let n=tr.clone();return n.material=tr.material.clone(),n.material.color.set("#ffd98a"),Re.add(n),n}),M_=0;function l2(n,e,t,i,s,r){let a=h0[M_=(M_+1)%h0.length];a.position.set((n+i)/2,(e+s)/2,(t+r)/2),a.lookAt(i,s,r),a.scale.set(1.5,1.5,Math.hypot(i-n,s-e,r-t)),a.material.opacity=1}var u0=Array.from({length:9},()=>{let n=new dn(new Oi({map:Ai,color:"#ffdf9a",transparent:!0,opacity:0,depthWrite:!1,blending:Qi,fog:!1}));return n.life=0,Re.add(n),n}),S_=0;function c2(n,e,t,i){let s=u0[S_=(S_+1)%u0.length];s.position.set(n,e,t),s.scale.set(i,i*y(.8,1.5),1),s.life=1}var ny=70,Ys=[],ja=new Kn(new $l(1,7).rotateX(-Math.PI/2),new Nn({color:"#0d0c0c",roughness:1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),ny);ja.frustumCulled=!1;ja.count=0;ja.receiveShadow=!0;Re.add(ja);var h2=(n,e)=>{Ys.push({x:n,z:e,s:y(.05,.1),r:y(6)}),Ys.length>ny&&Ys.shift()};function u2(n,e){for(let i of u0)i.life=Math.max(0,i.life-n/.1),i.material.opacity=i.life,i.visible=i.life>0;for(let i of h0)i.material.opacity=Ge(i.material.opacity,0,30,n);let t=ne.gun==="mini";Va=Math.max(0,Va-n),Kg=Ge(Kg,t&&g?.mini>0?Va>0?34:14:0,5,n),Ks.b.rotation.y+=Kg*n,sh=Ge(sh,t&&Va>0?ty:0,Va>0?22:6,n);for(let i=Ys.length-1;i>=0;i--)Ys[i].z+=e,Ys[i].z>9&&Ys.splice(i,1);Ys.forEach((i,s)=>{Vi.compose(xn.set(i.x,ln(i.x)+.02,i.z),$s.setFromAxisAngle(Ja,i.r),Ci.set(i.s,1,i.s*1.25)),ja.setMatrixAt(s,Vi)}),ja.count=Ys.length,ja.instanceMatrix.needsUpdate=!0;for(let i=ml.length-1;i>=0;i--){let s=ml[i];s.t+=n/.42;let r=Math.min(1,s.t);s.o.position.set(Ye(s.from[0],Et,r),Ye(s.from[1],1.1,r)+Math.sin(Math.PI*r)*1.3,Ye(s.from[2],Rr,r)),s.o.rotation.y+=9*n,s.o.scale.setScalar(1-.55*r),r>=1&&(Re.remove(s.o),ml.splice(i,1))}}lg((n,...e)=>Qa[n]&&Qa[n](...e));var Wa=.8,zi=0,ud=0,f2=(n,e)=>{let t=i=>ia(i,e+.3,.36)||ia(i,e-.5,.36)||ia(i,e-1.3,.36)||ia(i,e-2.4,.36)||ia(i,e-3.5,.36);if(!t(n))return n;for(let i=1;i<14;i++)for(let s of n>0?[-1,1]:[1,-1]){let r=n+s*i*.3;if(Math.abs(r)<2.8&&!t(r))return r}return n};function d2(n,e,t){let i=Sr?Sr.x:e&&!["menu","intro"].includes(le)?Xt(e.kol):0,s=Et;le!=="intro"&&(Et=Sr?Et+gt(i-Et,-3.4*n,3.4*n):Ge(Et,i,26,n),ld=Ge(ld,(Et-s)/Math.max(n,.001),14,n),ne.o.position.x=Et,ne.o.position.y=Ge(ne.o.position.y,ln(Et)-.008,22,n),ne.o.rotation.set(0,Math.PI-gt(ld*(Sr?.4:.05),-1.3,1.3),gt(ld*.022,-.22,.22)*-1),Sr&&Math.abs(Et-i)<.05&&(ne.o.visible=!1));let r=e&&le==="play"?e.shot?"flare":Lc()||"bat":ne.gun||"bat",a=Wa<.12&&le!=="menu"&&!Sr;r!=="bat"&&!(ne.melee&&ne.busy>0)&&(ne.gun=r),ne.busy>0?ne.busy-=n:le!=="intro"&&(ne.gun=r,le!=="over"&&ne.go(r==="bat"?a?"idle":"walk":"gunwalk",{fade:.16,rate:Sr?2:le==="menu"?.8:r!=="bat"&&a?.25:1.1})),fl.visible=ne.gun==="bat",jc.visible=ne.gun==="shotgun",Yc.visible=ne.gun==="rifle",Jc.visible=ne.gun==="flare",Ks.visible=ne.gun==="mini",ne.straight(),ne.mx.update(n),ne.bend();{let f=ne.gun!=="bat",u=ne.busy>0;ud=Ge(ud,f?u?-.42:-.68:0,u?26:9,n),Math.abs(ud)>.01&&ne.b.chest.rotateY(ud),Math.abs(sh)>.01&&(ne.b.hips.rotateY(-sh*.35),ne.b.chest.rotateY(-sh*.65))}let o=e&&t&&e.z.some(f=>f.d>.82&&f.kol!==e.kol);if(le!=="intro")for(let f of ot){let u=Ke[f];if(u.state==="gone")continue;let d=u.o.position;if(u.state==="ok"){let p=le==="menu",_=p?u.slot*1.35:u.fetch?Xt(u.fetch.kol)-.2:f2(u.slot+Et*.22,d.z),b=p?1.35+(u.z0-2.6)*1.2:u.fetch?gt(Gi(u.fetch.d)+.75,1.5,u.z0):u.z0;if(u.fetch&&(d.x=Ge(d.x,_,8,n),d.z=Ge(d.z,b,7,n)),d.x=Ge(d.x,_,ia(d.x,d.z-.8,.36)?9:2.4,n),d.z=Ge(d.z,b,2.2,n),u.shootT>0){u.shootT-=n;let m=u.mark?.o.position;if(m){let v=Math.atan2(m.x-d.x,m.z-d.z);v<0&&(v+=2*Math.PI),u.o.rotation.y=Ge(u.o.rotation.y,u.shootT>.3?v:Math.PI,12,n)}u.shootT<=0&&(u.o.rotation.y=Math.PI)}else u.go(o&&u.name!=="cop"&&u.name!=="ronin"?"scared":a?"idle":"walk",{fade:.25,rate:d.z>b+.5?2:1})}else if(u.state==="stab")i2(u,n,u.slot+Et*.22,u.z0);else if(u.state==="board"){u.t+=n;let p=Te.o.position.x+1.35,_=Te.o.position.z+.3,b=p-d.x,m=_-d.z,v=Math.hypot(b,m);u.o.rotation.y=Math.atan2(b,m),u.go("walk",{rate:2.1}),v<.15||u.t>4?(u.state="gone",u.o.visible=!1,J("pling",{vol:.6})):(d.x+=b/v*Math.min(v,2.6*n),d.z+=m/v*Math.min(v,2.6*n))}else u.t+=n;u.ex.knife&&(u.ex.knife.visible=u.state==="stab"),u.ex.hilt&&(u.ex.hilt.visible=u.state!=="stab"),u.ex.bottle&&u.state!=="ok"&&(u.ex.bottle.visible=!1),u.ex.pistol&&(u.ex.pistol.visible=u.state!=="stab"),d.y=ln(d.x)-.008,d.z>11&&(u.o.visible=!1),u.mx.update(n)}let l=e&&e.slow>0?.5:1;t&&e.intro===0&&s2(n);for(let f of xt.values()){let u=f.z,d=Gi(u.d),p=f.o.position;f.push>0?(f.push-=n,p.z=Ge(p.z,d,14,n)):p.z=d;{let b=Xt(u.kol)+f.off,m=8.5;f.sv=(f.sv||0)+(m*m*(b-f.x)-2*m*(f.sv||0))*Math.min(n,.033),f.x+=f.sv*Math.min(n,.033)}let _=u.side?1-bn((u.d-f.d0)/.2):0;if(p.x=f.x+(u.side||0)*4.4*_,p.y=ln(p.x)-.008,_>0&&kt.name==="bridge"){let b=(Math.abs(p.x)-5.3)/.85;p.y+=b>0?1.42-b*1.5:1.42*Math.exp(-b*b*2.2),f.o.rotation.x=.55*Math.exp(-b*b*2)}else f.o.rotation.x&&(f.o.rotation.x=0);if(f.stun>0)f.stun-=n;else if(t){let b=Math.max(.15,(d-f.wz)/Math.max(n,.001)-Wa);f.v=Ge(f.v??b,b,6,n),f.go(f.clip,{rate:f.clip==="ride"?1.2*l:gt(f.v/e0[f.name]*.92,.5*l,2.1)})}f.wz=d,f.o.rotation.y=_>.02?-u.side*1.2*_:gt((Et-p.x)*.1,-.35,.35)*gt(u.d,0,1)+(f.yaw=Ge(f.yaw||0,gt(f.sv*.2,-.5,.5),9,n)),f.ex.shield?.visible&&(f.ex.shield.position.y=1.16+.02*Math.sin(Ot.value*7)),f.straight(),(t||le==="leave")&&f.mx.update(n),f.bend(),u.type==="courier"&&u.d>.46&&!f.near&&(f.near=!0,J("bikebell",{vol:.8,rate:y(.98,1.05),pan:fi(u.kol)})),u.d>.74&&!f.near&&u.type!=="courier"&&(f.near=!0,Math.random()<.6&&Qa.growl(f));{let b=f.lean||=[y(-.13,.13),y(-.34,.34),y(6),y(.8,1.5),y(-.1,.16)],m=Math.sin(Ot.value*b[3]*2.1+b[2]);f.name!=="boss"&&!f.ex.bike?.visible&&(f.b.spine.rotateZ(b[0]+m*.05),f.b.chest.rotateX(b[4]),f.b.head.rotateZ(b[1]+m*.07)),f.kick&&(f.b.chest.rotateZ(f.kick*.75),f.b.spine.rotateZ(f.kick*.4),f.b.head.rotateZ(f.kick*.6),f.kick=Math.abs(f.kick)<.02?0:Ge(f.kick,0,7,n))}}for(let[f,u]of gn){if(u.back!==void 0){u.back+=n/.42;let p=Math.min(1,u.back),_=Ze?.o.position;if(!_||p>=1){di("tyre",u.o.position.x,1.2,u.o.position.z,y(-4,4),y(3,6),y(-2,3),!0),J("bounce",{vol:.8}),Re.remove(u.o),gn.delete(f);continue}u.o.position.set(Ye(u.from.x,_.x,p),.8+Math.sin(Math.PI*p)*1.6+p*.6,Ye(u.from.z,_.z,p)),u.o.rotation.x-=22*n;continue}u.t+=n;let d=u.o.position;u.gone?d.z+=9*n:d.z=Gi(u.z.d),d.x=Ye(u.x0,Xt(u.z.kol??2),bn(u.t/.35)),u.gone&&(d.x=u.lx??(u.lx=d.x)),d.y=.6+Math.abs(Math.sin(u.t*5.2))*.7*Math.exp(-u.t*1.3),u.o.rotation.x+=9*n*l,d.z>12&&(Re.remove(u.o),gn.delete(f))}for(let f=Li.length-1;f>=0;f--){let u=Li[f];u.dead+=n;let d=u.o.position;if(u.held&&u.held.state!=="stab"&&J_(u,u.held),u.held){let p=u.held;d.x=Ge(d.x,p.slot+Et*.22+p.side*.5,11,n),d.z=Ge(d.z,p.z0-.72,11,n),u.o.rotation.y=Ge(u.o.rotation.y,-p.side*.72,12,n),d.y=ln(d.x)-.008}else if(u.grab!==void 0){let p=u.grab;p?(d.x=Ge(d.x,p.o.position.x+.1,7,n),d.z=Ge(d.z,p.o.position.z-.55,7,n),u.dead>.3&&u.dead<2.4&&Math.random()<n*26&&ii(p.o.position.x,.6,p.o.position.z,3,2.6,[0,.6,0]),Math.random()<n*2.5&&En(p.o.position.x+y(-.4,.4),p.o.position.z+y(-.4,.4),1.2,0,Math.random()<.6?ch:i0)):d.z+=2*n,u.o.rotation.y=Ge(u.o.rotation.y,0,5,n),d.y=ln(d.x)-.008}else if(u.rag){let p=Kv(u,n,ln);if(p>1.4&&!(u.fell>1)){u.fell=(u.fell||0)+1;let _=u.b.chest.matrixWorld.elements;J("thud",{vol:gt(p*.09,.12,.5)*(u.name==="brute"?1.6:1),rate:u.name==="brute"?.75:y(.95,1.3),pan:gt(_[12]*.3,-1,1)}),u.name==="brute"&&(Ue=Math.max(Ue,2.6)),u.fell===1&&(En(_[12],_[14],y(.8,1.5),.1,Math.random()<.5?ch:i0),Ft(_[12],.15,_[14],y(.8,1.3),.5,.22,"#8a8078",y(-.5,.5),y(-.3,.3)))}if(u.spray>0){u.spray-=n;let _=u.b.neck.matrixWorld.elements;Math.sin(u.dead*21)>-.35&&ii(_[12],Math.max(.12,_[13]),_[14],u.jet?3:2,u.jet||2.6,[0,1,0])}}else{let p=Math.exp(-u.dead*4.2);d.x+=u.vx*p*n,d.z+=u.vz*p*n,u.o.rotation.y+=u.spin*p*n,d.y=ln(d.x)-.008+(u.vy?Math.max(0,u.vy*u.dead-7*u.dead*u.dead):0),u.spray>0&&(u.spray-=n,Math.sin(u.dead*21)>-.35&&ii(d.x,gt(1.5-u.dead*2.2,.2,1.5),d.z-u.dead*.8,u.jet?3:2,u.jet||2.6,[0,1,0]))}u.rag||u.mx.update(n),(d.z>11||u.dead>14)&&(Li.splice(f,1),Ii(u))}for(let[f,u]of Qn){if(u.o.position.x=Xt(u.d.kol),u.o.position.z=u.gone?u.o.position.z+zi:Gi(u.d.d),u.o.position.y=ln(u.o.position.x),u.fly<1){u.fly=Math.min(1,u.fly+n/.6);let d=u.fly;u.o.position.x=Ye(u.from.x,u.o.position.x,d),u.o.position.z=Ye(u.from.z,u.o.position.z,d),u.o.position.y+=Math.sin(Math.PI*d)*1.9}{let d=gt(1-u.o.position.z*.075,1,2.6);u.tag.scale.set(1.5*d,.328*d,1),u.tag.position.y=1.05+.2*d,u.tag.material.opacity=u.gone?0:1}u.o.position.z>9&&(Re.remove(u.o),Qn.delete(f))}if(Ze){let f=e&&e.boss;f&&(Ze.x=Ge(Ze.x,Xt(f.kol)*(["aim","throw"].includes(f.state)?.55:1),f.state==="windup"?6:3,n),Ze.o.position.set(Ze.x,0,Math.min(1.2,Gi(f.d)-.5)),Ze.o.rotation.y=gt((Et-Ze.x)*.08,-.3,.3),f.state==="charge"&&Math.random()<n*14&&(Ue=Math.max(Ue,1.8),J("thud",{vol:.4}))),Ze.mx.update(n)}uh-=n,na.material.opacity=Ge(na.material.opacity,uh>0?.55+.35*Math.sin(Ot.value*22):0,14,n),na.visible=na.material.opacity>.02,na.position.set(Xt(Math.max(0,X_)),.06,-6.5);let c=e&&e.bus,h=Kt.o;if(c&&t){let f=c.t,u=gt(f/ns,0,1),d=f<ns?Ye(17,1.5,u):Gf(f);h.visible=!0;let p=f<ns?2.35*(u<.62?1:1-bn((u-.62)/.38)):0;h.position.set(0,p,d-3.2),h.rotation.set(0,Math.PI+(f<ns?0:1.32*bn((f-ns)/330)),0),Kt.lights(!0,!0),f>ns&&!Kt.hit&&(Kt.hit=!0,Ue=11),f>ns&&(Ue=Math.max(Ue,4),Math.random()<.8&&Ft(y(-3,3),.4,d-2,y(1.4,2.4),.7,.6,"#8d96a0"),Math.random()<.7&&Ft(y(-4,4),.3,d-3,.5,.2,1,"#ffd070",0,0,!0))}else le!=="intro"&&(h.visible=!1,Kt.hit=!1)}function p2(n){for(let e of xi)e.z+=n;for(let e=xi.length-1;e>=0;e--)xi[e].z>12&&xi.splice(e,1);for(let e of Li)e.o.position.z+=n;for(let e of ot)Ke[e].state==="taken"&&(Ke[e].o.position.z+=n);for(let e of oa)e.life>0&&(e.o.position.z+=n);for(let e of eh)e.life>0&&(e.o.position.z+=n);if(le!=="intro")for(let e of os)e.o.position.z+=n;Ze?.dead&&(Ze.o.position.z+=n),er.visible&&!(g&&le!=="intro"&&!g.done&&Te.stop)&&(er.position.z+=n)}var yl="in",Be=0,Qs=0,mi=null,Cr=[],Cd={},mt=(n,e,t)=>{!Cd[n]&&Be>=e&&(Cd[n]=1,t())},sn=(n,e)=>{ie("cap").innerHTML=n||"",ie("cap").className=n?"on"+(e?" big":""):""},on={hit:8.35,out:9.25,up:14.4,end:17.6},cl=[["walker",1,-13,-.2],["walker",3,-15.5,-.25],["walker",4,-19,-.2],["brute",2,-21,-.1],["walker",0,-23,-.1],["runner",3,-26,.15]];function m2(n){let e=n.length===cl.length?n.map((t,i)=>[cl[i][0],cl[i][1],t.o.position.z,cl[i][3],t.c.walk.time]):cl.map((t,i)=>[...t,i*.17]);hg(e).forEach((t,i)=>{let s=xt.get(t.id);if(!s)return;let r=e[i][0];ni[r]&&(s.mesh.material=ni[r][i%ni[r].length]),s.off=e[i][3],s.x=Xt(t.kol)+s.off,s.o.scale.setScalar(1),s.o.position.set(s.x,ln(s.x)-.008,Gi(t.d)),s.wz=s.o.position.z,r!=="runner"&&s.go(s.clip,{from:e[i][4]}),s.mx.update(0)})}function iy(){_l=!1,yl="in",le!=="menu"&&kd(),Oa(0),Za("city"),xh(),le="intro",Be=0,Qs=11,Cd={},Cr.forEach(Ii),Cr=[],["title2","scream","hurt"].forEach(n=>ie(n).classList.remove("on")),ie("bossbar").hidden=!0,yh(),document.body.classList.remove("playing"),document.body.classList.add("film"),ss(),Tn("quiet");for(let n of ot)Ke[n].o.visible=!1;ne.o.visible=!1,Kt.o.visible=!0,Kt.o.position.set(0,0,0),Kt.o.rotation.set(0,Math.PI,0),Kt.blind("13 CENTRUM"),la=!0,mi&&Ii(mi),mi=bl("walker"),mi.mesh.material=ni.walker[2],mi.o.position.set(.2,0,-92),mi.go("idle"),os.length=0,N_(y(30))}function g2(){if(yl==="out")return _2();let n=Dt.aspect<.8,e=Be;if(e<5.4){let i=bn(e/5.4);return Rn.set(Ye(3.9,2,i),Ye(3.4,1.15,i),Ye(-15,-9.6,i)),Fn.set(0,1.9,-2.5),n?52:38}if(e<on.hit)return Rn.set(-.45,1.95+.02*Math.sin(e*19),-5.15),Fn.set(.05,1.45,-16),n?62:48;if(e<on.up){let i=bn((e-on.out)/5);return Rn.set(Ye(2.5,1.7,i)*(n?1:1.2),Ye(.5,.95,i),Ye(-6,n?-5.7:-5,i)),Fn.set(n?-.02:-.5,Ye(1.7,1.42,i),-.6),n?Ye(50,55,i):42}let t=bn((e-on.up-.7)/(on.end-on.up-.7));return vd(0),Rn.lerp(xn.set(.95,1.75,2),1-t),Fn.lerp(xn.set(-.1,1.15,-9),1-t),Ye(n?56:44,fh,t)}var sy=[[[-1.7,0,2.15],[-.36,0,-.62],9.5],[[-1.45,0,3],[1.34,0,.15],9.6],[[-2,0,2.95],[-1.2,0,-1],10.3]],b2=["butcher","bouncer","cop","hunter","punk","ronin","prepper"];function x2(n){Be<on.out||Be>=on.up||ot.forEach((e,t)=>{let i=Ke[e],s=i.o.position,[,r,a]=sy[t],o=t===0&&Dt.aspect>=.8?[2.25,0,.2]:r;if(Be<a+(t===1&&Dt.aspect>=.8?.75:0))return;let l=o[0]-s.x,c=o[2]-s.z,h=Math.hypot(l,c),f=2.95;if(h>.06){let u=Math.min(h,1.75*n);s.x+=l/h*u,s.z+=c/h*u,h>.3&&(f=Math.atan2(l,c)),i.go("walk",{fade:.2,rate:1.5})}else i.go(b2.includes(e)?"idle":"scared",{fade:.35});f<0&&(f+=2*Math.PI),i.o.rotation.y=Ge(i.o.rotation.y,f,7,n)})}function v2(n){if(yl==="out")return y2(n);Be+=n,Jf(Be),x2(n);let e=Kt.o;if(mt("c1",.7,()=>sn("<i>23:47</i>Line 13. Last departure.")),mt("c2",5,()=>sn()),mt("c3",5.7,()=>sn("Someone is standing in the road.")),mt("br",7.15,()=>{sn(),J("brake"),J("horn",{vol:.7})}),Be>7.15&&Be<on.hit&&(Qs=Ge(Qs,6.5,1.6,n)),mt("hit",on.hit,()=>{J("crash"),J("hit0"),ie("black").classList.add("cut"),Ct([60,40,200]),Qs=0,Ii(mi),mi=null,e.position.set(-4,0,3.5),e.rotation.set(0,Math.PI-.2,0),os.push({o:e,dz:-3.6}),Gd(),En(.4,-3.6,2.6),En(-.3,-5,1.8)}),mt("sc",on.out,()=>{ie("black").classList.remove("cut"),ne.o.visible=!0,ne.o.position.set(.55,0,-1.7),ne.o.rotation.y=-.05+Math.PI,ne.o.rotation.y=.25+Math.PI,ne.o.rotation.y=Math.PI*0+.18+Math.PI,ne.o.rotation.y=2.85,ne.go("ready",{once:!0,rate:1e-4}),J("hiss",{vol:.8}),ot.forEach((t,i)=>{let s=Ke[t];s.o.visible=!0,s.o.position.set(...sy[i][0]),s.go("idle",{from:i*.3})})}),mt("bl",10.3,()=>{Kt.blind("LAST BUS"),J("pling")}),mt("c4",10.9,()=>sn("Everybody off.",1)),mt("bat",11.5,()=>{ne.go("ready",{once:!0,rate:.75}),J("swing",{vol:.4,delay:.9,rate:.8})}),mt("c5",12.7,()=>sn("Stay behind me.",1)),mt("c7",on.up+.7,()=>sn("Hold the line!",1)),mt("c6",on.up,()=>{sn(),ne.go("idle",{fade:.4}),ne.o.position.set(.1,0,Rr-.5),ne.o.rotation.y=Math.PI,ot.forEach(t=>Ke[t].o.position.set(Ke[t].slot*1.5,0,Ke[t].z0+.8)),Cr=cl.map(([t,i,s,r],a)=>{let o=bl(t),l=Xt(i)+r;return o.o.position.set(l,ln(l),s),ni[t]&&(o.mesh.material=ni[t][a%ni[t].length]),o.go(t==="runner"?"idle":"walk",{from:a*.17}),o}),J("moan1",{vol:.5}),J("moan2",{vol:.4,delay:.7})}),Be<on.hit)zi=Qs*n,e.position.y=.012*Math.sin(Be*23),e.rotation.x=Be>7.15?.018:0,mi&&(mi.o.position.z+=zi,Be>5.4&&Be<5.5&&(mi.o.position.z=-34),mi.mx.update(n)),ws.position.set(0,1.1,-4.8),ws.target.position.set(0,.7,-20),ws.intensity=150;else{zi=0,ws.intensity=0,ne.c.ready.timeScale<.01&&(ne.c.ready.time=0);let t=bn((Be-on.up)/2.4);Be>on.up&&(ne.o.position.x=Ge(ne.o.position.x,0,3,n),ne.o.position.z=Ge(ne.o.position.z,Rr,3,n),ot.forEach(i=>{let s=Ke[i];s.o.position.x=Ge(s.o.position.x,s.slot,3,n),s.o.position.z=Ge(s.o.position.z,s.z0,3,n),s.o.rotation.y=Ge(s.o.rotation.y,Math.PI,5,n),s.go("walk",{fade:.3})}),ne.o.rotation.y=Ge(ne.o.rotation.y,Math.PI,5,n));for(let i of Cr)i.mx.update(n),i.o.position.z+=.5*n;ot.forEach(i=>Ke[i].mx.update(n));for(let i of ot)Ke[i].o.position.y=0}Kt.lights(Be<on.hit||Math.sin(Be*13)>-.2,Be>on.hit),Be>=on.end&&E0()}var Ie={road:5.2,gate:10.4,yard:15.4,shut:19,face:21.6,all:25.4,end:28.6},Zn=[],f0=null;function ry(n){if(!E_)return n();yl="out",f0=n,_l=!1;let e=g?{...g.folk}:{};Oa(0),Za("base"),xh(),le="intro",Be=0,Qs=12.4,Cd={},Cr.forEach(Ii),Cr=[],Te.o.visible=!1,er.visible=!1,os.length=0,Gd(),["title2","scream","hurt","slam","got"].forEach(t=>ie(t).classList.remove("on")),ie("bossbar").hidden=!0,yh(),document.body.classList.remove("playing","feasting","slow"),document.body.classList.add("film"),ss(),Yf("out"),Tn("quiet");for(let t of ot)Ke[t].o.visible=!1,Ke[t].here=e[t]!=="lost";ne.o.visible=!1,ne.gun="bat",fl.visible=!0,jc.visible=Yc.visible=Jc.visible=Ks.visible=!1,Kt.o.visible=!0,Kt.o.position.set(0,0,0),Kt.o.rotation.set(0,Math.PI,0),Kt.blind("SAFE ZONE"),kt.root.position.z=-62,kt.leaf[0].position.x=-3.3,kt.leaf[1].position.x=3.3,la=!0,ie("black").classList.remove("cut"),Zn=[[-1.75,-4.7,2],[2,-4.5,-2],[-2.15,-6.6,1.85],[2.45,-6.4,-1.85],[-4.6,-3.2,1.3],[4.9,-13.5,-.9],[-4.4,-14.5,.7]].map(([t,i,s],r)=>{let a=bl("soldier");return a.mesh.material=ni.soldier[0],a.o.position.set(t,0,i),a.o.rotation.y=s,a.o.visible=!1,a.home=[t,i,s],a.wear("rifle",o=>{let l=new Vt,c=Cn("rifle");return l.add(c),c.rotation.z=2.25,l.position.set(.02,.02,.235),l.scale.setScalar(1.25),o.b.chest.add(l),l}),a.eyes=a.wear("eyes",o=>{let l=new Vt;for(let c of[-1,1]){let h=new dn(Ws(Ai,"#ffd24a",1));h.scale.set(.046,.046,1),h.position.set(c*.0345,.106,.09),l.add(h)}return o.b.head.add(l),l}),a.eyes.visible=!1,a.go("idle",{from:r*.41}),a})}function _2(){let n=Dt.aspect<.8,e=Be,t=kt.root.position.z;if(e<Ie.road){let s=bn(e/Ie.road);return Rn.set(Ye(4.4,2.7,s),Ye(.9,1.9,s),Ye(-17,-11.5,s)),Fn.set(-.2,1.7,-2),n?54:40}if(e<Ie.gate){let s=bn((e-Ie.road)/(Ie.gate-Ie.road));return Rn.set(Ye(n?1.2:3.4,.5,s),Ye(3.6,5.4,s),Ye(12.5,9.5,s)),Fn.set(0,Ye(3.4,3,s),-16),n?60:44}if(e<Ie.yard){let s=bn((e-Ie.gate)/(Ie.yard-Ie.gate));return Rn.set(Ye(1.1,.35,s),Ye(2.3,1.75,s),Ye(-13.2,-10.9,s)),Fn.set(.2,1.3,-2),n?54:40}if(e<Ie.shut){let s=bn((e-Ie.yard)/(Ie.shut-Ie.yard));return Rn.set(Ye(1.9,1.6,s),Ye(2.1,1.95,s),Ye(-7.4,-6.6,s)),Fn.set(n?.5:.9,2.3,16),n?58:44}if(e<Ie.face){let s=Zn[1].o.position,r=bn((e-Ie.shut)/(Ie.face-Ie.shut));return Rn.set(s.x-.55,1.58,s.z-Ye(1.55,.92,r)),Fn.set(s.x+.02,1.69,s.z),n?40:30}let i=bn((e-Ie.face)/(Ie.all-Ie.face));return Rn.set(Ye(-.6,.2,i),Ye(3.3,2.6,i),Ye(-15.5,-12.2,i)),Fn.set(.3,1,-3),n?62:46}function y2(n){On.toneMappingExposure=Ge(On.toneMappingExposure,Be<Ie.gate?1.16:Be<Ie.yard+1.5?1.75:Be<Ie.shut?1.15:1.05,Be<Ie.gate+.1?40:1.6,n),Be>Ie.gate&&Be<Ie.gate+.1&&(On.toneMappingExposure=1.75),Be+=n,Jf(Be,"out");let e=Kt.o,t=kt,i=Be>=Ie.gate,s=ot.filter(a=>Ke[a].here),r=(a,o,l,c)=>{let h=Math.atan2(o-a.position.x,l-a.position.z)-a.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),a.rotation.y+=h*(1-Math.exp(-c*n))};if(zi=0,ws.intensity=0,t.wave(Ot.value),mt("o1",.8,()=>sn("<i>06:12</i>One bus made it out of Oslo.")),mt("o2",4.7,()=>sn()),mt("o3",Ie.road+.5,()=>sn("The army base. They say it is safe.")),mt("o4",Ie.gate-.3,()=>sn()),!i){let a=Be<5.6?12.4:Math.max(0,12.4-(Be-5.6)*7.8);Qs=Be>9?Ge(Qs,4.2,2.2,n):a,t.root.position.z+=Qs*n,e.position.y=Qs>1?.012*Math.sin(Be*23):0,e.rotation.x=Be>5.6&&Be<7.3?.012:0;let o=bn((Be-7.2)/2)*3.15;t.leaf[0].position.x=-3.3-o,t.leaf[1].position.x=3.3+o}if(mt("o5",6,()=>J("brake",{vol:.35,rate:.8})),mt("o6",7.2,()=>J("metalgate",{vol:.8})),mt("gu",Ie.road,()=>Zn.slice(0,2).forEach((a,o)=>{a.o.visible=!0,a.o.position.set(o?4.6:-4.6,0,-13.6),a.o.rotation.y=o?-.25:.25})),mt("yard",Ie.gate,()=>{t.root.position.z=47,t.leaf[0].position.x=-6.45,t.leaf[1].position.x=6.45,e.position.set(-3.1,0,5.6),e.rotation.set(0,Math.PI-.05,0),J("hiss"),ne.o.visible=!0,ne.o.position.set(.55,0,-2.2),ne.o.rotation.y=Math.PI,ne.go("idle"),s.forEach((a,o)=>{let l=Ke[a];l.o.visible=!0,l.o.position.set([1.75,-.55,1.25][o],0,[-1.4,-1.1,.2][o]),l.o.rotation.y=Math.PI,l.go("idle",{from:o*.7})}),Zn.forEach(a=>{a.o.visible=!0,a.o.position.set(a.home[0],0,a.home[1]),a.o.rotation.y=a.home[2]})}),mt("sa",Ie.gate+.9,()=>Zn.slice(0,4).forEach((a,o)=>a.go("salute",{once:!0,rate:.92+.05*o}))),mt("o7",Ie.gate+1.3,()=>sn(s.length===3?"Everyone made it.":s.length===2?"Two of them made it.":"One of them made it.")),mt("id",Ie.gate+4,()=>Zn.slice(0,4).forEach(a=>a.go("idle",{fade:.3}))),mt("o8",Ie.gate+3.4,()=>sn("You are safe now.",1)),mt("o9",Ie.yard,()=>{sn(),Zn.forEach((a,o)=>{a.o.visible=o>4})}),Be>Ie.yard&&Be<Ie.shut){let a=(1-bn((Be-Ie.yard-.3)/2.5))*3.15;t.leaf[0].position.x=-3.3-a,t.leaf[1].position.x=3.3+a,ne.o.position.set(.55,0,-4.1);for(let o of[ne.o,...s.map(l=>Ke[l].o)])Be>Ie.yard+.5&&r(o,0,24,3.2)}if(mt("g2",Ie.yard+.25,()=>J("metalgate",{vol:1})),mt("g3",Ie.yard+2.75,()=>{J("clang",{vol:.9,rate:.6}),J("thud",{vol:1,rate:.6}),Ue=2.5,Ct(60)}),mt("o10",Ie.yard+1.4,()=>sn("Who shut the gate?")),mt("o11",Ie.shut-.15,()=>sn()),mt("turn",Ie.shut,()=>{Zn.forEach((a,o)=>{a.o.visible=!0,a.mesh.material=ni.soldier[1],a.eyes.visible=!0,o%3!==1&&(a.ex.rifle.visible=!1)}),Zn[1].o.rotation.y=-.35}),Be>Ie.shut&&Be<Ie.face){let a=Zn[1],o=bn((Be-Ie.shut-.35)/1.25);a.o.rotation.y=Ye(-.35,-2.75,o)}if(mt("mo",Ie.shut+.9,()=>J("moan1",{vol:.8,rate:.75})),mt("all",Ie.face,()=>{J("roar",{vol:.5}),ne.o.position.set(.45,0,-3.6),ne.o.rotation.y=Math.PI,ne.go("ready",{once:!0,rate:.9}),s.forEach((a,o)=>{let l=Ke[a];l.o.position.set([1.55,-.55,.75][o],0,[-2.2,-2,-1.3][o]),l.o.rotation.y=Math.PI+[.4,-.4,0][o],l.go("scared",{from:o*.3})}),Zn.forEach((a,o)=>{let[l,c]=[[-3.9,-6.9],[3.7,-6.6],[-2.2,-9.2],[2.6,-9],[-5.2,-3.4],[5.4,-3.8],[.3,-10.2]][o];a.o.position.set(l,0,c),a.o.rotation.y=Math.atan2(.4-a.o.position.x,-2.6-a.o.position.z),a.ex.rifle.visible=!1,a.go("walk",{from:o*.23,rate:.9})}),J("moan2",{vol:.6})}),Be>Ie.face)for(let a of Zn){let o=a.o.position,l=Math.hypot(.4-o.x,-2.6-o.z);l>1.7&&(o.x+=(.4-o.x)/l*.62*n,o.z+=(-2.6-o.z)/l*.62*n)}mt("o12",Ie.face+.9,()=>sn("Everybody back on the bus.",1)),mt("ho",Ie.all-.5,()=>{J("horn",{vol:.8})}),mt("bl",Ie.all,()=>{sn(),ie("black").classList.add("cut"),J("engine",{vol:.7,rate:1.1}),J("slam1",{vol:.8})}),mt("o13",Ie.all+.5,()=>sn("<i>Now running</i>NIGHT BUS",1)),ne.straight(),ne.mx.update(n),s.forEach(a=>Ke[a].mx.update(n)),Zn.forEach(a=>{a.o.visible&&a.mx.update(n)}),Kt.lights(Be<Ie.gate||Be>Ie.face,Be>Ie.gate),Be>=Ie.end&&E0()}function M2(){Nc(.4),ie("black").classList.remove("cut"),sn(),Zn.forEach(Ii),Zn=[],Kt.o.visible=!1;for(let e of ot)Ke[e].o.visible=!0;document.body.classList.remove("film"),yl="in";let n=f0;f0=null,le="leave",n()}function E0(){if(le!=="intro")return;if(yl==="out")return M2();Nc(Be<on.end?.3:.9),ie("black").classList.remove("cut"),sn(),mi&&(Ii(mi),mi=null);let n=Cr.map(i=>i),e=xi.map(i=>({...i}));Cr=[],document.body.classList.remove("film");try{localStorage.setItem(R0+"intro","1")}catch{}let t=Be<on.end;ph(0,null,0,!t,n),n.forEach(Ii),t||xi.push(...e),mh(ot,"On board tonight")}var R0="nis-",Ya=(n,e)=>{try{let t=localStorage.getItem(R0+n);return t===null?e:JSON.parse(t)}catch{return e}},Er=(n,e)=>{try{localStorage.setItem(R0+n,JSON.stringify(e))}catch{}},rn={run:Ya("run",{})||{},done:!!Ya("done",!1),diff:gt(Ya("diff",1)|0,0,2)};Ya("pace",0)!==3&&(rn.run={},Er("run",{}),Er("pace",3));var fd=Ya("lvl",{})||{},rh=0,S2=null,C0=!1,dd=null,w2=["Hold the line. Every zombie that gets past eats a passenger.","The replacement bus made it four hundred metres.","The next one ran out of road.","This driver took the scenic route. Once.","End of the line. Something is still on shift."];function ph(n,e,t,i,s=[]){ss(),S2=e,rh=t,Oa(n,e?{...e}:null,t,rn.diff),_l=!1,Za(g.theme),xh(),document.body.classList.remove("film"),os.length=0,Te.stop=!1,Te.come=0,hh(),js.length=0,ie("bossbar").hidden=!0,ie("fade").classList.remove("on"),["scream","hurt"].forEach(r=>ie(r).classList.remove("on")),yd="",Kc=0,Ue=0,Ha=null,uh=0,yh(),Tn("game",Od()),Zf(0),vl=0,le="play",Kt.o.visible=!1,n!=="night"?(Te.o.visible=!0,Te.o.position.set(i?-4:-3.5,0,i?3.5:8.5),Te.o.rotation.set(0,Math.PI-.2,0),Te.blind("LAST BUS"),Te.lights(!1,!0),Te.wreck=!0,os.push({o:Te.o,dz:-3.6}),i?(la=!1,Ei("scream","<b>HOLD THE LINE!</b><i>Every zombie that gets past eats a passenger.</i>")):(le="play",p0=0,ie("title2").innerHTML=`<canvas id="t2" width="300" height="60"></canvas><i>${w2[n]||"Nothing gets past."}</i>`,d0(`${n+1} ${g.L.name}`),Ei("title2"),la=!0)):(p0=0,ie("title2").innerHTML='<canvas id="t2" width="300" height="60"></canvas><i>It never stops. Neither do you.</i>',d0("NIGHT BUS"),Ei("title2"),la=!0),jf(Od()),n===0&&m2(s)}var d0=n=>Dc(ie("t2"),Math.max(70,Ba(n)+6),11,e=>Ti(e,n,3,2)),p0=9;function T2(){let n=g;if(!n||n.lv==="night")return;let e=-(n.L.len-n.road)-.4;if(n.L.boss){kt.gate&&(kt.gate.position.z=Math.min(-26,e-26)),n.phase==="dawn"&&!Te.stop&&(Te.stop=!0,Te.wreck=!1,os.length=0,Te.o.visible=!0,Te.o.position.set(-2.8,0,34),Te.o.rotation.set(0,Math.PI,0),Te.blind("13 HOME"),Te.come=1,J("horn",{delay:1.2})),Te.come&&(Te.o.position.z=Ge(Te.o.position.z,-.6,1.25,.016),Te.lights(!0,!1));return}!Te.stop&&e>-52&&(!Te.wreck||Te.o.position.z>11)&&(Te.stop=!0,Te.wreck=!1,os.length=0,Te.o.visible=!0,Te.o.rotation.set(0,Math.PI,0),Te.come=0,Te.blind(n.lv+2+" "+Zr[n.lv+1].name),er.visible=U_(),er.rotation.y=Math.PI/2),Te.stop&&(Te.o.position.set(kt.name==="bridge"?-4.15:-4.3,0,e),er.position.set(-6.4,.13,e+5.8),Te.lights(!0,!0))}function A2(){le="leave",_l=!0,document.body.classList.remove("feasting","rage"),nd(),bi=0,ne.busy=0,ne.gun="bat",Sr={x:Te.o.position.x+1.5},document.body.classList.remove("playing");let n=g;n.rec=!1,J("hiss",{delay:1.2}),J("engine",{delay:1.3,rate:1.1}),n.L.boss?Tn("dawn"):Tn("stop")}function E2(n){if(bi+=n,bi>1.5){let e=Te.o,t=Math.min(17,(bi-1.5)*7.5);e.position.z-=t*n,e.position.x=Ge(e.position.x,-.9,1.1,n),e.rotation.y=Math.PI-(e.position.x<-1.2?.1:0),Te.lights(!0,!1);let i=e.position.z-5;for(let[s,r]of[...xt])r.o.position.z>i&&Math.abs(r.o.position.x-e.position.x)<1.9&&(Qa.kill(r.z,"bus",!1),J("hit1",{vol:.6}),Ue=Math.max(Ue,2.5))}if(bi>(g.L.boss?5.4:4.3)){if(!g.L.boss)return m0(!0);let e=g;rn.done=!0,Er("done",!0),ry(()=>{og(e),m0(!0)})}}function R2(){le="over",document.body.classList.remove("feasting","rage"),bi=0,ne.busy=9,ne.go("kneel",{once:!0,fade:.25}),document.body.classList.remove("playing"),Tn("over")}function m0(n){let e=g,t=e.lv,i=t==="night",s=(i?"night":"trip")+e.diff,r=rn.run[s]?.p||0;n&&((t===2||t===3)&&(R_(),Yf("out")),t<4?jf(Zr[t+1].song):(rn.done=!0,Er("done",!0))),rh+=e.score;let a=i?e.score:rh;e.rec=a>r,e.rec&&(rn.run[s]={p:a,s:i?e.leg:Math.min(5,t+1+(n?1:0)),w:n&&t===4},Er("run",rn.run));let o=ot.filter(m=>e.folk[m]!=="lost").length,l=Math.floor(e.elapsed/6e4)+":"+String(Math.floor(e.elapsed/1e3)%60).padStart(2,"0"),c=e.diff+"-"+t,h=fd[c],f=n||i;f&&(fd[c]={b:Math.max(h?.b||0,e.score),n:(h?.n||0)+1,t:(h?.t||0)+e.score},Er("lvl",fd));let u=fd[c],d=f&&h&&e.score>h.b,p=i?"NIGHT":"LEVEL",_=e.rec&&r>0,b=[i?["PLACES",e.leg]:["PASSENGERS",o+"/3"+(e.saved?" +"+e.saved:"")],["BEST COMBO",e.bestCombo],["PERFECT HITS",e.perfects],...i?[["TIME",l]]:[],...u?[d?[`NEW ${p} BEST`,u.b,"new","gap"]:[`BEST ${p} RUN`,u.b,"","gap"],[`AVG ${p} RUN`,Math.round(u.t/u.n)]]:[],...i?[]:[["TRIP TOTAL",rh,"","gap"],[_?"NEW BEST TRIP":"BEST TRIP",Math.max(r,a),_?"new":""]]];Dn={at:0,shown:0,place:i?"NIGHT BUS":`${t+1} ${e.L.name}`,word:n?t===4?"SHIFT OVER":"ALL ABOARD":i?"END OF SHIFT":"LINE LOST",won:n,score:e.score,rows:b,rec:b.some(m=>m[2]==="new")},ie("board").setAttribute("aria-label",[Dn.place,Dn.word,"Score "+Dn.score,...Dn.rows.map(m=>m.slice(0,2).join(" "))].join(". ")),matchMedia("(prefers-reduced-motion:reduce)").matches&&(Dn.shown=Dn.rows.length),le=n?"ticket":"overmenu",bi=0,qa=n,Ss=t,_h("ticket"),g0(),requestAnimationFrame(g0)}var Dn=null;function g0(){let n=ie("board"),e=Dn;if(!e||!n.clientWidth)return;let t=121,i=e.rows.filter(o=>o[3]).length,s=56+e.rows.length*9+i*5+1,r=o=>(l,c,h)=>{for(let f=0;f<9;f++)o(l*3+f%3,c*3+(f/3|0),h)},a=47;Dc(n,t,s,o=>{Ti(o,e.place,3,3,"#ffb52e"),Ti(o,e.word,3,13,e.won?"#8ff0dc":"#ff6a5a"),Ti(r(o),e.score,1,9,"#ffe2a0"),e.rows.forEach(([l,c,h,f],u)=>{if(a+=f?14:9,u>=e.shown)return;let d=h==="new";Ti(o,l,3,a,d?"#8ff0dc":"#b9812a"),Ti(o,c,t-3-Ba(String(c)),a,d?"#8ff0dc":"#ffe2a0")})})}function C2(n){!Dn||Dn.shown>=Dn.rows.length||(Dn.at+=n,Dn.at>.3+Dn.shown*.13&&(Dn.shown++,J("click",{vol:.35}),g0(),Dn.shown===Dn.rows.length&&Dn.rec&&J("pling",{vol:.7})))}var qa=!1,Ss=0,L2={oldman:"Puts a ! over the fast ones while they are still far away.",raincoat:"Throws you a shotgun when you are out of ammo.",nurse:"While she lives, a crate can bring back someone you lost.",butcher:"The knife is ready at every stop. Whoever gets grabbed uses it.",bouncer:"20% chance to hit back instead of getting eaten.",cop:"Shoots a zombie every few seconds, in any lane.",punk:"BACKUP fills one and a half times as fast.",hunter:"20 rounds in the rifle, 3 shells, 3 flares.",ronin:"60% chance to cut down whoever tries to eat her.",prepper:"Every 8 seconds he throws a molotov where it is worst.",collector:"Picks up the crates you walk past and throws them to you.",tourist:"When they get close, his flash makes them all stand still."},ay=0,Ld=null;function mh(n,e){le==="play"&&(n.forEach(t=>oh("f:"+t)),Ud(16),le="cards",g.paused=!0,ay=performance.now(),Tn("pause"),Ld=["title2","scream"].filter(t=>ie(t).classList.contains("on")),Ld.forEach(t=>ie(t).classList.remove("on")),ie("deck").className="n"+n.length,ie("deck").innerHTML=n.map((t,i)=>`<li class="${Ui[t]==="LEGENDARY"?"leg":""}" style="--c:${Ui[t]==="LEGENDARY"?b0.LEGENDARY:vh[t]};--k:${b0[Ui[t]]};--i:${i};--r:${n.length>1?(i-1)*13:9}deg"><img src="assets/card_${t}.webp" alt=""><div><em>${Ui[t]}</em><b>${$a[t].replace("THE GIRL IN THE RAINCOAT","THE RAINCOAT GIRL")}</b><p>${L2[t]}</p></div></li>`).join(""),ie("dealt").textContent=e,ie("cards").className="on",document.body.classList.add("dealing"),n.some(t=>Ui[t]==="LEGENDARY")&&(J("legend",{vol:.9,delay:.3}),setTimeout(()=>Ct([30,40,30,40,120]),420)),n.forEach((t,i)=>{J("swing",{vol:.8,rate:.8+.1*i,delay:.08+.13*i}),J("thud",{vol:.3,rate:1.7,delay:.42+.13*i})}),Ct([12,120,12,120,12]))}function L0(){if(!(le!=="cards"||performance.now()-ay<650)){ss(),J("swing",{vol:.6,rate:1.2}),ie("cards").className="off",setTimeout(()=>{le!=="cards"&&(ie("cards").className="")},320),document.body.classList.remove("dealing"),le="play",g.paused=!1,vl=0,yh(),Tn("game",Od());for(let n of Ld||[])Ei(n);Ld?.includes("title2")&&d0(g.lv==="night"?"NIGHT BUS":`${g.lv+1} ${g.L.name}`)}}function P2(){let n=g;if(qa&&Ss!=="night"){if(Ss>=4)return Fd();let e={};for(let s of ot)e[s]=n.folk[s]==="lost"?"lost":"ok";dd=Bf(e);let{charge:t,combo:i}=n;ph(Ss+1,e,rh,!1),dd&&mh([dd],"New on board"),dd=null,g.charge=t,g.combo=g.bestCombo=i,i>=5&&Nt(i+" IN A ROW","#8ff0dc",2200)}else kd(),ph(Ss==="night"?"night":0,null,0,!1),mh(ot,"On board tonight")}var Pd="",jg=0;function I2(n,e){for(let b of js)b.l-=e*1e3;for(;js.length&&js[0].l<=0;)js.shift();if(!ie("sign").clientWidth)return;let t=ie("sign"),i=gt(Math.round(t.clientWidth/2.3),110,210),s=String(n.score).padStart(4,"0"),r=n.combo>1?"X"+n.combo:"",a=js[js.length-1],o=n.goreUntil>n.elapsed,l=o?"GOREFEAST "+Md:n.lv==="night"?Zr.find(b=>b.theme===n.theme).name:n.phase==="hold"?"HOLD THE DOORS":n.phase==="boss"?"THE DISPATCHER":n.phase==="dawn"?"SUNRISE":n.lv===4?"END OF THE LINE":"NEXT: "+Zr[n.lv+1].name,c=a?a.t:l,h=a?a.c:o?Math.sin(Ot.value*22)>0?"#ff3a2c":"#a3120c":"#b9812a",f=29,u=i-f-(r?Ba(r)+5:1),d=Ba(c),p=Math.max(0,Math.floor((u-d)/2));d>u?(jg+=e*34,p=-Math.floor(jg%(d+18))):jg=0;let _=[i,s,r,c,h,p,Math.floor(t.clientWidth)].join("|");_!==Pd&&(Pd=_,Dc(t,i,11,b=>{Ti((m,v,S)=>m>=f&&m<f+u&&b(m,v,S),c,f+p,2,h),d>u&&Ti((m,v,S)=>m>=f&&m<f+u&&b(m,v,S),c,f+p+d+18,2,h),Ti(b,s,2,2,"#ffe2a0"),r&&Ti(b,r,i-Ba(r)-2,2,n.combo>=10?"#8ff0dc":"#ffb52e")}))}var Id={},Yg=(n,e)=>{Id[n]!==e&&(Id[n]=e,ie(n).innerHTML=e)},yd="",Md=0;Ng(ie("feast"),n=>{n<0?(J("gore1",{vol:.9}),Ue=Math.max(Ue,4),Ct(40),s0(2)):(Ue=Math.max(Ue,2.2),n%2===0&&J("splat"+(n/2%3|0),{vol:.55,rate:.8+n*.04,pan:(n-4)*.12}))});function N2(n,e){n.killTimes.length>1&&ed(),n.combo>=88&&n.combo%50>=38&&ed(z_((Math.floor(n.combo/50)+1)*50),"gold"),I2(n,e),ie("prog").style.transform=`scaleX(${gt(n.phase==="walk"?n.road/n.L.len:1,0,1)})`,ie("dot").style.left=100*gt(n.phase==="walk"?n.road/n.L.len:1,0,1)+"%",Yg("folk",ot.map(s=>`<svg viewBox="0 0 20 30" class="${n.folk[s]}" style="--c:${vh[s]}"><circle cx="10" cy="6.5" r="5"/><path d="M2 29V19a7 7 0 0 1 7-6h2a7 7 0 0 1 7 6v10z"/></svg>`).join("")),Yg("ammo",Cc().slice(1).map(s=>`<em class="kniv"><img src="assets/w_${s}.webp" alt="Next: ${s}"><b>${s==="mini"?n.mini:s==="rifle"?n.rifleAmmo:s==="flare"?n.flares:n.shells}</b></em>`).join("")+(n.pass?'<em class="kniv"><img src="assets/w_knife.webp" alt="Knife"></em>':"")+(n.slow>0?`<em class="kaffe">${Math.ceil(n.slow/1e3)}s</em>`:""));let t=Lc()||"bat",i=t==="flare"?n.flares:t==="mini"?n.mini:t==="rifle"?n.rifleAmmo:t==="shotgun"?n.shells:0;t!==yd&&(t==="bat"&&yd&&!n.over&&le==="play"&&(Nt("OUT OF AMMO","#ff6a5a",1100),J("click",{vol:.8,rate:.7})),yd=t,Ei("gun")),ie("gun").className=ie("gun").className.replace(/\b(rifle|shotgun|flare|bat|mini|last)\b/g,"").trim()+" "+t+(i&&t!=="flare"&&i<=(t==="mini"?30:t==="rifle"?4:1)?" last":""),Yg("gunIn",`<img src="assets/w_${t}.webp" alt="${{flare:"Flare gun",rifle:"Auto rifle",shotgun:"Shotgun",bat:"Bat",mini:"Minigun"}[t]}">`+(i?`<div><strong>${i}</strong><span>${Array.from({length:t==="mini"?20:t==="rifle"?Si().rifle:t==="flare"?Si().flare:Si().max},(s,r)=>`<i class="${r<(t==="mini"?Math.ceil(i/9):i)?"on":""}"></i>`).join("")}</span></div>`:"")),ie("fill").style.transform=`scaleY(${n.charge/18})`,ie("busBtn").classList.toggle("full",n.charge>=18),n.boss&&(ie("bosshp").style.transform=`scaleX(${n.boss.hp/n.boss.max})`),document.body.classList.toggle("slow",n.slow>0),document.body.classList.toggle("feasting",n.goreUntil>n.elapsed)}function Nd(){let n=ie("logo");n&&n.clientWidth&&Dc(n,65,28,e=>{Ti((t,i,s)=>{for(let r=0;r<4;r++)e(t*2+r%2,i*2+(r>>1),s)},"FLOCK",2,1,"#ffc04a"),Ti(e,"REMASTERED",3,19,"#ffc04a")},"rgba(255,190,90,.10)")}var ah=!1,b0={COMMON:"#c9c0ae",UNCOMMON:"#6fc97c",RARE:"#5b9bea",LEGENDARY:"#ffb52e"},P0=[["walker","WALKER","COMMON","Every stop",2,1,2,"Walks straight at you. There is always one more."],["runner","RUNNER","COMMON","Every stop",4,1,3,"Twice as fast as a walker."],["crawler","CRAWLER","UNCOMMON","Stops 1, 2 and 4",1,1,2,"The slowest of them all. Lost his legs, kept his appetite. Easy to miss behind the others."],["brute","BRUTE","UNCOMMON","Every stop",2,2,5,"Slow and huge. The first hit only pushes him back."],["inspector","INSPECTOR","UNCOMMON","Stops 1, 2, 3 and 5",2,1,4,"Changes lane halfway. Wait until he has made up his mind."],["gasser","PETROL MAN","RARE","Stops 2, 4 and 5",2,1,4,"Blows up when he dies and takes everyone near him along."],["guard","GUARD","RARE","Stops 3 and 5",2,2,5,"Break the shield first. A perfect hit goes straight through it."],["courier","COURIER","RARE","Stops 3, 4 and 5",5,1,5,"The fastest thing on the road. Listen for the bell."],["couple","NEWLYWEDS","RARE","Stop 4",2,1,6,"Side by side, till death. Kill one and the other comes running."],["boss","THE DISPATCHER","LEGENDARY","The Depot",3,8,100,"Throws tyres and charges. Hit the tyres back at him."]],as=Ya("met",{})||{},D2=n=>n==="bride"||n==="groom"?"couple":n,Dd=!1,pd=(n,e=0)=>{n=D2(n),!(!P0.some(t=>t[0]===n)||e===0&&as[n]!==void 0)&&(as[n]=(as[n]||0)+e,Dd=!0)},F2=()=>{Dd&&(Dd=!1,Er("met",as))},O2=[["oldman","inspector","Puts a ! over the fast ones while they are still far away."],["raincoat","brute","Throws you a shotgun when you are out of ammo."],["nurse","walker","While she lives, a crate can bring back someone you lost."],["collector","gasser","Picks up the crates you walk past and throws them to you."],["tourist","courier","When they get close, his flash makes them all stand still. Four times a minute at most."],["butcher","runner","The knife is ready at every stop. Whoever gets grabbed uses it."],["bouncer","walker","20% chance to hit back instead of getting eaten."],["cop","courier","Shoots a zombie every few seconds, in any lane."],["punk","crawler","BACKUP fills one and a half times as fast."],["hunter","couple","More rounds in every gun: 20 for the rifle, 3 shells, 3 flares."],["ronin","guard","60% chance to cut down whoever tries to eat her."],["prepper","boss","Every 8 seconds he throws a molotov where it is worst."]],U2={COMMON:"On board one trip in three",RARE:"On board one trip in five",LEGENDARY:"On board one trip in nine"},k2=[["hagle","COMMON","Every stop","walker","2 shells","Blasts the closest one in your lane. Big ones need two."],["flare","UNCOMMON","Every stop","crawler","2 shots","Waits for a crowd. Takes everyone around the one it hits."],["kaffe","UNCOMMON","Stops 1 to 4","courier","6.5 sec","Coffee. They walk at half speed, you do not."],["spray","UNCOMMON","Every stop","gasser","One go","Shoves all of them back, then takes off and blows up among them."],["liv","UNCOMMON","If you lose someone and the nurse lives","brute","1 person","Someone who got eaten is back on their feet."],["rifle","RARE","Every stop, one at most","guard","14 rounds","Shoots the whole length of the street."],["kniv","RARE","Every stop","inspector","One stab","The next one who gets grabbed stabs back and survives."],["mini","LEGENDARY","Stops 2 to 5, very rarely","boss","180 rounds","Finds them by itself, in every lane. Just hold on."],["stopp","LEGENDARY","Stops 4 and 5","boss","Full bar","BACKUP is ready at once. The bus clears the street."]],hl=n=>as[n]!==void 0,oh=(n,e=1)=>{as[n]=(as[n]||0)+e,Dd=!0},w_=n=>{hl(n)||oh(n,0)},B2=({ok:n,rar:e,img:t,bg:i,tint:s,name:r,un:a,rows:o,what:l,where:c})=>`<li class="${n?"":"un"}${e==="LEGENDARY"?" leg":""}" style="--c:${b0[e]}"><div class="ph" style="background-image:${s?`radial-gradient(circle at 50% 42%,color-mix(in srgb,${s} 55%,transparent),transparent 72%),`:""}url(assets/bg_${i}.webp)"><img src="assets/${t}.webp" alt="" loading="lazy">${n?"":"<u>?</u>"}</div><div class="tx"><em>${e}</em><b>${n?r:a}</b>${n?`<dl>${o.map(([h,f])=>`<dt>${h}</dt><dd>${f}</dd>`).join("")}</dl><p>${l}</p>`:""}<i>${c}</i></div></li>`,gh={mon:()=>P0.map(([n,e,t,i,s,r,a,o])=>({ok:hl(n),rar:t,img:"mon_"+n,bg:n,name:e,un:"NOT MET YET",rows:[["Speed",`<s style="--n:${s}"></s>`],["Hits to kill",r],["Points",a],["Killed",as[n]]],what:o,where:i})),folk:()=>O2.map(([n,e,t])=>({ok:hl("f:"+n),rar:Ui[n],img:"card_"+n,bg:e,tint:hl("f:"+n)?vh[n]:"",name:$a[n].replace("THE GIRL IN THE RAINCOAT","THE RAINCOAT GIRL"),un:"NOT MET YET",rows:[["On board",as["f:"+n]],["Eaten",as["x:"+n]||0]],what:t,where:U2[Ui[n]]})),boost:()=>k2.map(([n,e,t,i,s,r])=>({ok:hl("p:"+n),rar:e,img:"pick_"+n,bg:i,tint:hl("p:"+n)?sa[n][2]:"",name:sa[n][0],un:"NOT SEEN YET",rows:[["Gives",s],["Picked up",as["p:"+n]]],what:r,where:t}))},Jg="mon",oy=n=>gh[n]().filter(e=>e.ok).length,z2=()=>{let n=Object.keys(gh);return`${n.reduce((e,t)=>e+oy(t),0)} of ${n.reduce((e,t)=>e+gh[t]().length,0)} found`};function I0(n){typeof n=="string"&&(Jg=n),ie("lib").hidden=!1,ie("lib").scrollTop=0;for(let e of ie("tabs").children){let t=e.dataset.tab;e.setAttribute("aria-pressed",t===Jg),e.querySelector("span").textContent=`${oy(t)}/${gh[t]().length}`}ie("shelf").innerHTML=gh[Jg]().map(B2).join("")}var N0=()=>{ie("lib").hidden=!0},G2=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function _h(n){F2(),D0.forEach(s=>s()),C0=!0,n==="ticket"&&["slam","got"].forEach(s=>ie(s).classList.remove("on"));let e=n==="ticket",t=n==="pause",i=n==="menu";ie("board").hidden=!e,ie("head").hidden=e,ie("best").hidden=!i,ie("nightB").hidden=!i||!rn.done,ie("libB").hidden=!i,ie("libB").querySelector("span").textContent=z2(),ie("hint").hidden=!t&&!(i&&ah),ie("crew").hidden=ie("hint").hidden,document.body.classList.toggle("helping",i&&ah),ie("crew").innerHTML=(t?"<em>On board</em>":"<em>Three of these get on. If you lose someone, one new face joins at the next stop.</em>")+$E(t?ot.filter(s=>g.folk[s]!=="lost"):Mr),ie("help").hidden=!i,ie("mute").hidden=!i||!G2,ie("help").textContent=ah?"Close":"How to play",ie("resume").hidden=!t,ie("toMenu").hidden=i,ie("go").hidden=t,ie("go").querySelector("b").textContent=i?"NEW GAME":qa?Ss===4?"BACK TO MENU":"NEXT STOP":Ss==="night"?"TRY AGAIN":"NEW GAME",ie("go").querySelector("span").textContent=i?"From stop 1":qa&&Ss<4?Zr[Ss+1].name:!qa&&Ss!=="night"?"From stop 1":"",e&&qa&&Ss===4&&(ie("toMenu").hidden=!0),ie("toMenu").querySelector("span").textContent=t||e&&qa?"Ends this trip":"";{let s=rn.run["trip"+rn.diff];ie("best").textContent=s?`Best trip on ${Ec[rn.diff].name}: ${s.p} points, ${s.w?"all the way home":"reached stop "+s.s}`:`No trips on ${Ec[rn.diff].name} yet`}ie("diff").hidden=!i;for(let s of ie("diff").children)s.setAttribute("aria-pressed",+s.dataset.diff===rn.diff);ie("nightB").disabled=!rn.done,ie("nightB").querySelector("span").textContent=rn.done?rn.run["night"+rn.diff]?"Best "+rn.run["night"+rn.diff].p:"Endless":"Finish the line first",ie("menu").className="on"+(i?" start":" dimmed")+(e?" res":""),document.body.classList.remove("playing"),Nd(),requestAnimationFrame(Nd)}function yh(){ie("menu").className="",document.body.classList.add("playing"),C0=!1,document.activeElement&&document.activeElement.blur();for(let n in Id)delete Id[n];Pd=""}function Fd(){_l=!1,kd(),Oa(0),Za("city"),xh(),le="menu",bi=0,la=!0,os.length=0,Te.stop=Te.wreck=!1,Kt.o.visible=!1,Te.o.visible=!0,Te.o.position.set(-1.6,0,9.5),Te.o.rotation.set(0,Math.PI,0),Te.blind("LAST BUS"),document.body.classList.remove("film","slow","feasting","rage"),ie("bossbar").hidden=!0,ie("title2").classList.remove("on"),_h("menu"),Tn("menu")}function Vd(){le!=="intro"&&(le!=="play"||g.over||(le="pause",g.paused=!0,_h("pause"),Tn("pause")))}function bh(){le==="pause"&&(le="play",g.paused=!1,yh(),Tn("game",Od()),vl=0)}var ly=n=>n%6===0?"s6":["s1","s2","s3","s4","s5"][n%5],Od=()=>g.lv==="night"?ly(g.leg):g.L.song,vl=0,Zg=0,$g=0,Kc=0,Tr=Vv(Re,Vs),H2=["footL","footR"];function ll(n,e=1,t=.62){if(!n?.o.visible)return;let i=n.o.position,s=ln(i.x);if(n.dead!==void 0&&n.dead!==null&&!n.grab&&!n.held){let r=n.b.chest?.matrixWorld.elements,a=n.b.hips?.matrixWorld.elements;r&&Tr.add(r[12],ln(r[12]),r[14],.95,.95,.62*e),a&&Tr.add(a[12],ln(a[12]),a[14],.85,.85,.55*e);return}Tr.add(i.x,s,i.z,t*1.7,t*1.35,.5*e);for(let r of H2){let a=n.b[r]?.matrixWorld.elements;a&&Math.abs(a[12]-i.x)<.9&&Math.abs(a[14]-i.z)<1.2&&Tr.add(a[12],ln(a[12]),a[14]-.04,.34,.46,.78*e*gt(1-(a[13]-s-.1)*4,.15,1))}}function V2(){if(Tr.start(),le!=="load"&&kt&&kt.name!=="base"){ll(ne);for(let n of ot)ll(Ke[n]);for(let n of xt.values())ll(n,1,n.name==="brute"?.95:n.name==="crawler"?.8:.62);for(let n of Li)ll(n);for(let n of Cr)ll(n);Ze&&ll(Ze,1,1.2);for(let n of Qn.values())Tr.add(n.o.position.x,n.o.position.y,n.o.position.z,1.25,.95,.7);for(let n of oa)n.life>0&&n.o.position.y<.5&&Tr.add(n.o.position.x,ln(n.o.position.x),n.o.position.z,.5,.5,.5);Te.o.visible&&Tr.add(Te.o.position.x,0,Te.o.position.z,4.2,12,.9)}Tr.end()}function cy(){Re.updateMatrixWorld(),Re.matrixWorldAutoUpdate=!1,V2(),Qg&&nh>.75?Qg.render(Re,Dt,Ot.value):On.render(Re,Dt),Re.matrixWorldAutoUpdate=!0}function hy(n){if(requestAnimationFrame(hy),document.hidden)return;let e=Math.min(250,Math.max(0,n-(vl||n)));vl=n,Ud(e),cy(),$g++,$g>40&&e>0&&(Zg=Zg*.96+e*.04,$g%90===0&&Zg>27&&nh>.55&&(nh*=.84,T0(),nh<.75&&(Pi.shadow.mapSize.set(512,512),Pi.shadow.map?.dispose(),Pi.shadow.map=null)))}function Ud(n){if(le==="pause"||le==="load"||le==="cards")return;ra>0&&le==="play"&&(ra-=n,n*=.42);let e=g,t=le==="play"&&!e.over,i=Math.min(n,100)/1e3;zi=0,Ot.value+=i;let s=i;if(le!=="leave"&&(bi+=i),p0+=i,Ha&&(Ha.t-=i)<=0){let l=Ha;Ha=null;for(let c of xt.values())Ii(c);xt.clear();for(let c of Qn.values())Re.remove(c.o);Qn.clear();for(let c of e.drop)Qa.drop(c);Za(l.n),Gd(),H_(),Tn("game",ly(g.leg)),l.f&&(Bd(),Qa.back(l.f),Nt("ONE MORE ABOARD","#9ff0c0"),Ei("scream",`<b style="color:${vh[l.f]}">${$a[l.f]}</b><i>got on. ${j_[l.f]}</i>`)),ie("fade").classList.remove("on")}if(le==="intro"?v2(i):t?(Ha||bg(n,l=>{zi+=l}),e.hitStop>0&&(i*=.12),Wa=Ge(Wa,zi/Math.max(n/1e3,.001),6,i),T2()):le==="menu"?(zi=.62*i,Wa=.62):le==="leave"?(Wa=0,E2(i)):le==="over"&&(Wa=0,bi>2.6&&m0(!1)),le==="pause")return;N_(zi),le!=="intro"&&(Te.wreck&&(Te.o.position.z+=zi,Te.lights(!1,!0),Te.o.position.z>16&&(Te.o.visible=!1,os.length=0)),le==="menu"&&Te.lights(!0,!0)),Og(s),p2(zi),GE(i,zi),HE(i),d2(i,e,t),WE(i),qs>0&&(qs=Math.min(1,qs+s*.2)),ih=Ge(ih,0,7,i);let r=ih*(.6+.4*Math.sin(Ot.value*70)),a=e&&e.slow>0&&t?.8:1;Sd.intensity=pi.hemi[2]*(1+qs*.9)+r*5,Pi.intensity=pi.moon[1]*a+r*5,rs=Ge(rs,0,2.6,s),Qc=Math.max(0,Qc-s),wd.intensity=pi.back[1]*(1+qs*1.6)+rs*5;for(let l of x0)l.intensity*=1+rs*2.2;Zs.material.color.setScalar(1+r*1.6+qs*.5),qs&&Re.fog.color.set(pi.fog).lerp(W2.set("#d09a72"),qs*.7),le!=="intro"&&(ws.intensity=pi.torch*(["play","over","title"].includes(le)?1:0),ws.position.set(Et+.2,1.75,.3),ws.target.position.set(Et*.8,.5,-9)),qE.visible=pi.rain>0,XE.visible=!!pi.leaves,q_.forEach((l,c)=>{l.position.x+=i*(.18+.05*c+pi.wind*2)*(c%2&&!pi.wind?1:-1),Math.abs(l.position.x)>9&&(l.position.x*=-.98)});let o=e&&e.folk.oldman==="ok";if(YE.forEach((l,c)=>{let h=t&&e.z.find(d=>d.kol===c&&!d.d\u00F8d&&(o&&(d.type==="runner"||d.type==="courier"||d.type==="tyre")&&d.d>-.1&&d.d<.86||d.d>.96)),f=h&&(h.d>.85||h.type==="courier"),u=h&&(xt.get(h.id)||gn.get(h.id))?.o.position;if(u){let d=f?1.15:.95;l.position.set(u.x,u.y+(JE[h.type]||1.95)+d*.55+.05*Math.sin(Ot.value*11),u.z),l.scale.set(d*.5,d,1),l.material.color.set(f?"#ff4a3a":"#ffb640")}l.material.opacity=u?1:Ge(l.material.opacity,0,22,i),l.visible=l.material.opacity>.02}),(le==="ticket"||le==="overmenu")&&C2(s),ZE(s),(t||le==="over"||le==="leave")&&N2(e,s),t){let l=gt((e.elapsed>12e3?.22:0)+e.pressure*.7+Math.min(e.combo,20)/45+(e.goreUntil>e.elapsed?.3:0)+(e.phase==="hold"?.5:0)+(e.phase==="boss"?1:0)+(e.bus?.6:0)-(e.slow>0?.7:0)+(Qc>0?.5:0),0,1);Kc=Ge(Kc,l,1,s),Zf(Kc<.05?0:Kc)}}var W2=new we,D0=[],md={},F0=()=>{le==="play"&&!zf()&&g.charge<18&&J("click",{vol:.5})};function uy(n,e){let t=ie(n),i,s,r=()=>{t.classList.remove("ned"),md[n]=!1,clearTimeout(i),clearInterval(s)};D0.push(r),t.addEventListener("pointerdown",a=>{a.preventDefault(),r();try{t.setPointerCapture(a.pointerId)}catch{}if(t.classList.add("ned"),md[n]=!0,ss(),le==="play"){if(md.left&&md.rightBtn&&g.charge>=18){F0();return}el(e),i=setTimeout(()=>s=setInterval(()=>el(e),110),260)}});for(let a of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(a,r)}uy("left",-1);uy("rightBtn",1);ie("busBtn").addEventListener("pointerdown",n=>{n.preventDefault(),ss(),F0()});T_.addEventListener("pointerdown",n=>{n.preventDefault(),le==="play"&&el(n.clientX<innerWidth/2?-1:1)});var O0=()=>{le==="intro"&&Be>.5&&E0()};ie("skip").addEventListener("click",O0);function Lr(n,e){let t=-1e9;n.addEventListener("click",i=>{let s=performance.now();n.disabled||s-t<400||le==="load"||(t=s,i.preventDefault(),ss(),J("click",{vol:.6}),e())})}var fy=()=>{le==="menu"?iy():P2()};Lr(ie("go"),fy);Lr(ie("libB"),()=>I0());for(let n of ie("tabs").children)n.addEventListener("click",()=>{J("click",{vol:.4}),I0(n.dataset.tab)});Lr(ie("libX"),N0);ie("cards").addEventListener("click",n=>{n.preventDefault(),L0()});for(let n of ie("diff").children)Lr(n,()=>{rn.diff=+n.dataset.diff,Er("diff",rn.diff),_h("menu")});Lr(ie("resume"),bh);Lr(ie("toMenu"),Fd);Lr(ie("help"),()=>{ah=!ah,_h("menu")});Lr(ie("nightB"),()=>{ph("night",null,0,!1),mh(ot,"On board tonight")});Lr(ie("btnMeny"),()=>le==="play"?Vd():le==="pause"?bh():O0());ie("btnHjem").addEventListener("click",()=>{location.href="../../index.html"});var dy=()=>{ss(),le==="menu"&&Tn("menu")};for(let n of["pointerdown","pointerup","touchend","click"])addEventListener(n,dy,{capture:!0,passive:!0});var gl=!1,py=()=>{gl&&(gl=!1,dy(),J("click",{vol:.6}),document.body.classList.remove("gate"),Nd())};function q2(){Tg()&&(ss(),le==="menu"&&Tn("menu"),gl=!0,document.body.classList.add("gate"),setTimeout(()=>{gl&&wg()&&(gl=!1,document.body.classList.remove("gate"))},250))}ie("tap").addEventListener("click",n=>{n.preventDefault(),py()});addEventListener("keydown",n=>{if(gl){n.preventDefault(),n.repeat||py();return}ss(),le==="menu"&&Tn("menu");let e=n.key;if(!ie("lib").hidden){(e==="Escape"||e==="Backspace")&&(n.preventDefault(),N0());return}if(le==="intro"&&["Enter"," ","Escape"].includes(e))return n.preventDefault(),O0();if(le==="cards"&&["Enter"," "].includes(e)){n.preventDefault(),n.repeat||L0();return}if(e==="Enter"&&!n.repeat&&C0&&!(document.activeElement instanceof HTMLButtonElement))return n.preventDefault(),le==="pause"?bh():fy();if(e==="Escape"&&!n.repeat)return n.preventDefault(),le==="play"?Vd():bh();le==="play"&&(["ArrowLeft","ArrowRight","a","A","d","D"].includes(e)?(n.preventDefault(),el(["ArrowLeft","a","A"].includes(e)?-1:1)):[" ","Enter","ArrowUp","w","W"].includes(e)&&(n.preventDefault(),n.repeat||F0()))});var my=()=>{D0.forEach(n=>n()),Vd()};addEventListener("blur",my);document.addEventListener("visibilitychange",()=>{document.hidden&&my(),vl=0});(async()=>{try{Sg(),await RE(),I_=s_(Xa,Re),IE(),Oa(0),Za("city"),T0(),xh();let n=["walker","walker","walker","runner","runner","brute","crawler","inspector","guard","bride"].map(bl);for(let e of["g_head","g_arm","g_leg","g_chest"])di(e,0,-9,30,0,0,0);Fd(),Ud(16),On.compile(Re,Dt),On.render(Re,Dt),n.forEach(Ii);for(let e of oa)e.life=0;ie("loading").remove(),q2(),setTimeout(o_,1200),requestAnimationFrame(hy),window.NIS={met:as,openLib:I0,closeLib:N0,MON:P0,deal:mh,startNow:L0,newCrew:kd,seats:Bd,theOthers:o_,LOST:$a,dying:Li,decs:xi,bl:Hi,splash:Xc,SPLASH:M0,dyingNear:e=>Li.filter(t=>Math.hypot(t.o.position.x-e.x,t.o.position.z-e.z)<1.1).length,rage:G_,loadBase:R_,playOutro:ry,EN:Ie,get men(){return Zn},on:Qa,FEAST:Ug,hitAny:ia,get world(){return kt},tyres:gn,drops:Qn,L:xg,begin:ph,pause:Vd,resume:bh,toMenu:Fd,playIntro:iy,get mode(){return le},get it(){return Be},step:Ud,render:cy,R:On,scene:Re,cam:Dt,hero:ne,flock:Ke,zs:xt,A:Eg,save:rn,setPlace:Za,get boss(){return Ze}}}catch(n){console.error(n),ie("loading").innerHTML='<b>Could not start the game.</b><small></small><a href="../flock/index.html">Play Flock 2.0 instead</a>',ie("loading").querySelector("small").textContent=String(n&&n.message||n)}})();})();
